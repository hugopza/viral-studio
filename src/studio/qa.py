"""Technical checks on the finished MP4. These are measurements, not an artistic review."""
import json
import re
import subprocess
from pathlib import Path


def _run(*a):
    r = subprocess.run(a, capture_output=True, text=True, encoding="utf8", errors="replace")
    if r.returncode:
        raise RuntimeError(r.stderr[-2000:])
    return r


def check(mp4: Path, timing: dict, cues: list, shots: list, sound: dict) -> dict:
    p = json.loads(_run("ffprobe", "-v", "error", "-show_streams", "-show_format", "-count_packets", "-of", "json", str(mp4)).stdout)
    v = next(s for s in p["streams"] if s["codec_type"] == "video")
    a = next((s for s in p["streams"] if s["codec_type"] == "audio"), None)
    det = _run("ffmpeg", "-hide_banner", "-i", str(mp4), "-vf", "blackdetect=d=0.1:pix_th=0.06,freezedetect=n=0.0008:d=0.4", "-af", "silencedetect=n=-50dB:d=1.0,volumedetect", "-f", "null", "-").stderr
    dur, caps, words = float(p["format"]["duration"]), timing["captions"], timing["words"]
    peak = float(re.search(r"max_volume: ([-\d.]+)", det).group(1))
    starts = [s["start"] for s in shots]
    lines = {ln["id"]: ln for ln in timing["lines"]}
    cps = max(len(" ".join(w["w"] for w in c["words"])) / max(0.01, c["end"] - c["start"]) for c in caps)
    checks = {
        "h264_yuv420p": v["codec_name"] == "h264" and v["pix_fmt"] == "yuv420p",
        "size_1080x1920": (v["width"], v["height"]) == (1080, 1920),
        "fps_30": v["r_frame_rate"] == "30/1",
        "frame_count": abs(int(v["nb_read_packets"]) - dur * 30) <= 2,
        "aac_48k": bool(a) and a["codec_name"] == "aac" and a["sample_rate"] == "48000",
        "av_length_match": bool(a) and abs(float(v["duration"]) - float(a["duration"])) < 0.1,
        "duration_30_60": 30 <= dur <= 60,
        "no_black": "black_start" not in det,
        "no_freeze": "freeze_start" not in det,
        "no_silence_1s": "silence_start" not in det,
        "no_clipping": peak <= -0.5,
        "speech_over_bed": sound.get("speech_to_bed_db", 99) >= 10,
        "words_monotonic": all(x["end"] - x["start"] > 0.03 for x in words) and all(x["end"] <= y["start"] + 0.02 for x, y in zip(words, words[1:])),
        "captions_no_overlap": all(x["end"] <= y["start"] + 1e-6 for x, y in zip(caps, caps[1:])),
        "caption_speed_ok": cps <= 26,
        "asr_matches_script": min(r["match"] for r in timing["asr"]) >= 0.8,
        # every line opens its own shot just before it is spoken; extra shots inside a line are allowed, in time order
        "shots_follow_lines": [s["name"] for s in shots if s["name"] in lines] == list(lines) and shots[0]["start"] == 0
            and all(0 <= lines[s["name"]]["start"] - s["start"] < 0.3 for s in shots if s["name"] in lines)
            and all(x["start"] < y["start"] for x, y in zip(shots, shots[1:])),
        "cues_inside": all(0 <= c["t"] < dur for c in cues),
    }
    return {"passed": all(checks.values()), "checks": checks, "measures": {
        "duration_s": round(dur, 3), "frames": int(v["nb_read_packets"]), "size_mb": round(int(p["format"]["size"]) / 1e6, 1), "video_mbps": round(int(v["bit_rate"]) / 1e6, 2),
        "peak_dbfs": peak, "caption_max_cps": round(cps, 1), "longest_shot_s": round(max(b - a for a, b in zip(starts, starts[1:] + [dur])), 2), "sound": sound},
        "not_checked": ["naturalness of the voice", "musical quality", "humour", "motion as a person perceives it"]}
