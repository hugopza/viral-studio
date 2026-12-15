"""Narration: script.json -> narration.wav + timing.json (real word times) + subtitles.srt."""
import zlib
import difflib, json, re, unicodedata
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import resample_poly

ROOT = Path(__file__).resolve().parents[2]
SR, LEAD = 24000, 0.12


def norm(w: str) -> str:
    w = unicodedata.normalize("NFD", w.lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in w if not unicodedata.combining(c)))


def trim(a, sr, thr=0.012, keep=0.03):
    idx = np.flatnonzero(np.abs(a) > thr)
    if not len(idx):
        raise RuntimeError("TTS returned silence")
    k = int(keep * sr)
    return a[max(0, idx[0] - k): idx[-1] + k]


def map_words(script_words, heard, start, end):
    """Place every script word on heard word times; interpolate the ones the ASR got differently."""
    a, b = [norm(w) for w in script_words], [norm(h[0]) for h in heard]
    out, hits = [None] * len(a), 0
    for m in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for i in range(m.size):
            out[m.a + i] = [heard[m.b + i][1], heard[m.b + i][2]]
            hits += 1
    i = 0
    while i < len(out):
        if out[i] is None:
            j = i
            while j < len(out) and out[j] is None:
                j += 1
            lo = out[i - 1][1] if i else start
            hi = max(lo, out[j][0] if j < len(out) else end)
            size = np.cumsum([0] + [len(a[k]) + 1 for k in range(i, j)])
            for k in range(i, j):
                out[k] = [lo + (hi - lo) * size[k - i] / size[-1], lo + (hi - lo) * size[k - i + 1] / size[-1]]
            i = j
        i += 1
    for i in range(1, len(out)):  # the ASR sometimes gives a word no length: share the previous word's span
        if out[i][1] - out[i][0] < 0.05:
            lo, hi = out[i - 1][0], max(out[i][1], out[i - 1][0] + 0.1)
            mid = lo + (hi - lo) * len(a[i - 1]) / max(1, len(a[i - 1]) + len(a[i]))
            out[i - 1], out[i] = [lo, mid], [mid, hi]
    return out, hits / max(1, len(a))


def srt_time(t):
    ms = round(t * 1000)
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"


LEADS = set("a al con de del el en la las le lo los mas para por que se sin sobre su sus un una unos y o ni como"
             " dos tres cuatro cinco seis siete ocho nueve diez veinte treinta cuarenta cincuenta sesenta setenta ochenta noventa cien mil".split())


def chunk_cost(ws, max_chars, last, n_clause=2):
    """How bad a caption made of these words is: too long, ends on a word that leads on, one lonely word, too fast to read."""
    text = " ".join(w["w"] for w in ws)
    if len(text) > max_chars and len(ws) > 1:
        return float("inf")
    cps = len(text) / max(0.25, ws[-1]["end"] - ws[0]["start"])
    return (1 + (0 if last or norm(ws[-1]["w"]) not in LEADS else 12) + (8 if len(ws) == 1 and n_clause > 1 else 0)
            + max(0.0, cps - 24) * 2 + max(0.0, cps - 26) * 40 + abs(len(text) - 17) / 12)  # past 26 c/s fails QA


def captions(words, max_chars=26):
    """Group words into short captions: split each clause (up to punctuation or line end) where the chunks read best."""
    clauses, cur = [], []
    for w in words:
        if cur and w["line"] != cur[-1]["line"]:
            clauses.append(cur); cur = []
        cur.append(w)
        if re.search(r"[.,:;?!…]$", w["w"]):
            clauses.append(cur); cur = []
    if cur:
        clauses.append(cur)
    caps = []
    for cl in clauses:  # dynamic programming over the split points of one clause
        n, best = len(cl), [(0.0, 0)] + [(float("inf"), 0)] * len(cl)
        for b in range(1, n + 1):
            for a in range(max(0, b - 6), b):
                c = best[a][0] + chunk_cost(cl[a:b], max_chars, b == n, n)
                if c < best[b][0]:
                    best[b] = (c, a)
        cuts, b = [], n
        while b:
            cuts.append(b); b = best[b][1]
        prev = 0
        for b in reversed(cuts):
            caps.append(cl[prev:b]); prev = b
    out = []
    for c in caps:  # too brief to read on its own: join it to the next one
        p = out[-1] if out else None
        if p and p[-1]["line"] == c[0]["line"] and p[-1]["end"] - p[0]["start"] < 0.6 and not re.search(r"[.?!…]$", p[-1]["w"]) and len(" ".join(w["w"] for w in p + c)) <= max_chars:
            p += c
        else:
            out.append(c)
    return out


def synthesizer(v: dict):
    """Return speak(text, speed) -> float32 mono at SR for the script's voice settings."""
    if v["engine"] == "kokoro":
        from kokoro_onnx import Kokoro
        k = Kokoro(str(ROOT / "models/kokoro/kokoro-v1.0.onnx"), str(ROOT / "models/kokoro/voices-v1.0.bin"))

        def speak(text, speed):
            a, sr = k.create(text, voice=v["name"], speed=speed, lang="es")
            assert sr == SR
            return np.asarray(a, np.float32)
        return speak
    if v["engine"] == "supertonic":  # weights: OpenRAIL-M, requires disclosing machine-generated content
        from supertonic import TTS
        tts = TTS(model="supertonic-3", model_dir=str(ROOT / "models/supertonic-3"), auto_download=False)
        style = tts.get_voice_style(voice_name=v["name"])

        def speak(text, speed):
            np.random.seed(zlib.crc32(f"{text}|{speed}".encode()))  # Supertonic samples noise from np.random: fix it per line
            a, _ = tts.synthesize(text=text, lang="es", voice_style=style, total_steps=v.get("steps", 8), speed=speed)
            a = np.asarray(a, np.float32).squeeze()
            return a if tts.sample_rate == SR else resample_poly(a, SR, tts.sample_rate).astype(np.float32)
        return speak
    raise ValueError(f"unknown voice engine {v['engine']}")


def build(video_dir: Path, work: Path) -> dict:
    script = json.loads((video_dir / "script.json").read_text("utf8"))
    v = script["voice"]
    speak = synthesizer(v)
    parts, lines, t = [np.zeros(int(LEAD * SR), np.float32)], [], LEAD
    for ln in script["lines"]:
        a = trim(speak(ln["text"], ln.get("speed", v["speed"])), SR)
        lines.append({"id": ln["id"], "text": ln["text"], "start": t, "end": t + len(a) / SR, "audio": a})
        gap = np.zeros(int(ln["pause"] * SR), np.float32)
        parts += [a, gap]
        t += (len(a) + len(gap)) / SR
    del speak
    from faster_whisper import WhisperModel
    asr = WhisperModel("small", device="cpu", compute_type="int8", download_root=str(ROOT / "models/whisper"))
    words, report = [], []
    for ln in lines:
        a16 = resample_poly(ln.pop("audio"), 2, 3).astype(np.float32)
        segs, _ = asr.transcribe(a16, language="es", word_timestamps=True, beam_size=5)
        heard = [(w.word, w.start + ln["start"], w.end + ln["start"]) for s in segs for w in s.words]
        sw = ln["text"].split()
        times, ratio = map_words(sw, heard, ln["start"], ln["end"])
        report.append({"line": ln["id"], "match": round(ratio, 3), "heard": "".join(h[0] for h in heard).strip()})
        words += [{"w": w, "line": ln["id"], "start": round(s, 3), "end": round(e, 3)} for w, (s, e) in zip(sw, times)]
    audio = np.concatenate(parts)
    audio *= 0.8 / np.abs(audio).max()
    work.mkdir(parents=True, exist_ok=True)
    sf.write(work / "narration.wav", audio, SR)
    caps = [{"start": c[0]["start"], "end": c[-1]["end"], "words": [{k: w[k] for k in ("w", "start", "end")} for w in c]} for c in captions(words)]
    for c, n in zip(caps, caps[1:]):  # hold a caption across tiny gaps so it does not flicker
        c["end"] = n["start"] if n["start"] - c["end"] < 0.3 else c["end"] + 0.15
    timing = {"duration": round(len(audio) / SR, 3), "lines": lines, "words": words, "captions": caps, "asr": report}
    (work / "timing.json").write_text(json.dumps(timing, ensure_ascii=False, indent=1), "utf8")
    (work / "subtitles.srt").write_text("\n".join(
        f"{i}\n{srt_time(c['start'])} --> {srt_time(c['end'])}\n{' '.join(w['w'] for w in c['words'])}\n" for i, c in enumerate(caps, 1)), "utf8")
    return timing


if __name__ == "__main__":
    import sys
    vid = sys.argv[1]
    r = build(ROOT / "videos" / vid, ROOT / "output/voice" / vid)
    print(r["duration"], *[f"\n{x['line']:8} {x['match']} {x['heard']}" for x in r["asr"]])
    for c in r["captions"]:
        print(f"{c['start']:6.2f} {c['end']:6.2f}", " ".join(w["w"] for w in c["words"]))
