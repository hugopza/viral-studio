"""Viral Studio CLI.

  python main.py build <video-id>            voice -> sound -> render -> mux -> checks (reuses unchanged narration)
  python main.py build <video-id> --voice    force a new narration
  python main.py sheet <video-id> 1.5 12 40  contact sheet of given times
  python main.py tiktok <video-id> [--mode draft|queue|now] [--dry-run]   via Buffer; a Buffer draft by default
  python main.py yt-status | yt-analytics       privacy, views and watch time of uploaded videos
  python main.py schedule <video-id> 2026-12-18T19:00:00+01:00   make a private video public at that time
  python main.py make-private <youtube-id>          hide an old published copy (not deleted)
  python main.py thumbnail <video-id>          render the cover from script.json and set it on YouTube
  python main.py youtube-auth                 sign in to YouTube once (browser)
  python main.py upload <video-id> [--privacy private|unlisted|public] [--dry-run]   private by default

Offline and deterministic: no AI calls happen here (upload is the only network step, and only on request). Script, sources and scene live in videos/<id>/.
"""
import argparse
import hashlib
import json
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "src"))


def load_script(vid: str) -> dict:
    d = ROOT / "videos" / vid
    script, src = (json.loads((d / f).read_text("utf8")) for f in ("script.json", "sources.json"))
    for ln in script["lines"]:
        if not ln["claims"]:
            raise SystemExit(f"line {ln['id']} declares no claims")
        for c in ln["claims"]:
            refs = src["claims"].get(c, {}).get("support")
            if not refs or any(r not in src["sources"] for r in refs):
                raise SystemExit(f"line {ln['id']}: claim '{c}' has no valid source")
    return script


def build(vid: str, force_voice=False, workers=3):
    from studio import qa, render, sound, voice
    script, out, work, phases = load_script(vid), ROOT / "output" / vid, ROOT / "output/voice" / vid, {}
    out.mkdir(parents=True, exist_ok=True)
    key = hashlib.sha256(json.dumps([script["voice"], script["lines"]], ensure_ascii=False).encode() + (ROOT / "src/studio/voice.py").read_bytes()).hexdigest()
    stamp, t = work / "key.txt", time.time()
    if force_voice or not stamp.exists() or stamp.read_text() != key or not all((work / f).exists() for f in ("narration.wav", "timing.json", "subtitles.srt")):
        voice.build(ROOT / "videos" / vid, work)
        stamp.write_text(key)
        phases["voice_s"] = round(time.time() - t, 1)
    timing = json.loads((work / "timing.json").read_text("utf8"))
    render.invariants(vid)
    t = time.time()
    meta = render.render(vid, out / "silent.mp4", workers=workers)
    phases["render_s"] = round(time.time() - t, 1)
    t = time.time()
    snd = sound.build_mix(work / "narration.wav", meta["cues"], out / "mix.wav", meta["music"])
    phases["sound_s"] = round(time.time() - t, 1)
    t = time.time()
    mp4 = out / "video.mp4"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(out / "silent.mp4"), "-i", str(out / "mix.wav"), "-c:v", "copy", "-af", "apad", "-c:a", "aac", "-b:a", "256k", "-ar", "48000",
                    "-t", str(meta["duration"]), "-movflags", "+faststart", "-metadata", f"title={script['title']}", "-metadata:s:a:0", "language=spa", str(mp4)], check=True)
    (out / "silent.mp4").unlink()
    (out / "subtitles.srt").write_bytes((work / "subtitles.srt").read_bytes())
    report = qa.check(mp4, timing, meta["cues"], meta["shots"], snd)
    phases["mux_qa_s"] = round(time.time() - t, 1)
    report.update(phases=phases, incremental_cost_eur=0, sha256=hashlib.sha256(mp4.read_bytes()).hexdigest())
    (out / "quality-report.json").write_text(json.dumps(report, ensure_ascii=False, indent=1), "utf8")
    print(json.dumps(report, ensure_ascii=False, indent=1))
    print(mp4)
    return 0 if report["passed"] else 1


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    b = sub.add_parser("build"); b.add_argument("video"); b.add_argument("--voice", action="store_true"); b.add_argument("--workers", type=int, default=3)
    s = sub.add_parser("sheet"); s.add_argument("video"); s.add_argument("times", type=float, nargs="+")
    sub.add_parser("youtube-auth")
    th = sub.add_parser("thumbnail"); th.add_argument("video")
    sub.add_parser("yt-status"); sub.add_parser("yt-analytics"); sub.add_parser("make-private").add_argument("youtube_id")
    sc = sub.add_parser("schedule"); sc.add_argument("video"); sc.add_argument("when")
    k = sub.add_parser("tiktok"); k.add_argument("video"); k.add_argument("--mode", default="draft"); k.add_argument("--dry-run", action="store_true")
    u = sub.add_parser("upload"); u.add_argument("video"); u.add_argument("--privacy", default="private"); u.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    if a.cmd == "build":
        raise SystemExit(build(a.video, a.voice, a.workers))
    if a.cmd == "tiktok":
        from studio import buffer
        print(json.dumps(buffer.post(a.video, a.mode, a.dry_run), ensure_ascii=False, indent=1))
        return
    if a.cmd in ("yt-status", "yt-analytics", "schedule", "make-private"):
        from studio import youtube
        r = youtube.status() if a.cmd == "yt-status" else youtube.analytics() if a.cmd == "yt-analytics" else youtube.make_private(a.youtube_id) if a.cmd == "make-private" else youtube.schedule(a.video, a.when)
        print(json.dumps(r, ensure_ascii=False, indent=1))
        return
    if a.cmd == "thumbnail":
        from studio import youtube
        print(youtube.thumbnail(a.video))
        return
    if a.cmd in ("youtube-auth", "upload"):
        from studio import youtube
        if a.cmd == "youtube-auth":
            youtube.credentials(interactive=True); print("YouTube sign-in saved in secrets/youtube_token.json")
        else:
            print(json.dumps(youtube.upload(a.video, a.privacy, a.dry_run), ensure_ascii=False, indent=1))
        return
    from studio import render
    dst = ROOT / "output/review" / f"{a.video}-sheet.jpg"
    render.sheet(a.video, a.times, dst)
    print(dst)


if __name__ == "__main__":
    main()
