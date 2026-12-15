"""Voice tasting: the same hook + a lively line in every local Spanish voice, loudness-matched, for a human to choose by ear.
Also measures what a machine can: Whisper word match (intelligibility) and pitch range (a rough proxy for liveliness).
python experiments/tts/tasting.py  ->  output/voice_tasting/*.wav + report.md"""
import sys, time
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import resample_poly

R = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(R / "src"))
from studio.voice import synthesizer, norm, SR  # noqa: E402

TEXT = ("¿Ves este coco? Pues mira quién lo lleva. Un pulpo, con la casa a cuestas. "
        "¿Y para qué los carga, entonces? Para luego. Si aparece un peligro, junta las dos mitades, se mete dentro, y cierra.")
VOICES = [("kokoro", v, 1.04) for v in ("em_alex", "em_santa", "ef_dora")] + \
         [("supertonic", f"{g}{i}", 1.05) for g in "MF" for i in range(1, 6)]
OUT = R / "output/voice_tasting"


def pitch_range(a):
    import parselmouth
    p = parselmouth.Sound(a.astype(np.float64), SR).to_pitch(time_step=0.01, pitch_floor=75, pitch_ceiling=500)
    f = p.selected_array["frequency"]; f = f[f > 0]
    return 12 * np.log2(np.percentile(f, 95) / np.percentile(f, 5))


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    from faster_whisper import WhisperModel
    asr = WhisperModel("small", device="cpu", compute_type="int8", download_root=str(R / "models/whisper"))
    rows, ref = [], [norm(w) for w in TEXT.split()]
    import difflib
    for eng, name, speed in VOICES:
        t0 = time.time()
        a = synthesizer({"engine": eng, "name": name})(TEXT, speed)
        dt = time.time() - t0
        a = a / np.sqrt((a[np.abs(a) > .01] ** 2).mean()) * .1
        a *= min(1, .95 / np.abs(a).max())
        sf.write(OUT / f"{eng}_{name}.wav", a, SR)
        segs, _ = asr.transcribe(resample_poly(a, 2, 3).astype(np.float32), language="es", beam_size=5)
        heard = " ".join(s.text.strip() for s in segs)
        match = difflib.SequenceMatcher(None, ref, [norm(w) for w in heard.split()], autojunk=False).ratio()
        rows.append((eng, name, len(a) / SR, dt, match, pitch_range(a), heard))
        print(rows[-1][:6], flush=True)
    md = ["# Voice tasting (nobody has listened yet)", "", f"Text: {TEXT}", "",
          "| File | Seconds | Synth s | Whisper match | Pitch p5-p95 (semitones) | Heard |", "|---|---:|---:|---:|---:|---|"]
    md += [f"| {e}_{n}.wav | {d:.1f} | {s:.1f} | {m:.3f} | {p:.1f} | {h} |" for e, n, d, s, m, p, h in rows]
    (OUT / "report.md").write_text("\n".join(md) + "\n", "utf8")


if __name__ == "__main__":
    main()
