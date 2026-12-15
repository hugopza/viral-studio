"""Same two script lines in each candidate voice, loudness-matched, for a human to choose by ear.
Run once with .venv (kokoro, piper) and once with experiments/tts_modern/.venv (supertonic): python samples.py <engine>"""
import sys, json
from pathlib import Path
import numpy as np, soundfile as sf
R = Path(__file__).resolve().parents[2]; OUT = R / "output/voice_samples"; OUT.mkdir(parents=True, exist_ok=True)
L = json.loads((R / "videos/pulpo-coco/script.json").read_text("utf8"))["lines"]; TEXT = " ".join(x["text"] for x in L[:2])
def save(n, a, sr):
    a = np.asarray(a, np.float32).squeeze(); a *= .1 / np.sqrt((a[np.abs(a) > .01] ** 2).mean()); a *= min(1, .95 / np.abs(a).max()); sf.write(OUT / f"{n}.wav", a, sr); print(n, round(len(a) / sr, 2))
if sys.argv[1] == "kokoro":
    from kokoro_onnx import Kokoro
    k = Kokoro(str(R / "models/kokoro/kokoro-v1.0.onnx"), str(R / "models/kokoro/voices-v1.0.bin"))
    for v in ("em_alex", "ef_dora", "em_santa"): save("kokoro_" + v, *k.create(TEXT, voice=v, speed=1.04, lang="es"))
else:
    from supertonic import TTS
    t = TTS(model="supertonic-3", model_dir=sys.argv[2], auto_download=False) if len(sys.argv) > 2 else TTS(auto_download=True)
    for v in ("M1", "M3", "F1", "F3"):
        w, d = t.synthesize(text=TEXT, lang="es", voice_style=t.get_voice_style(voice_name=v), total_steps=8, speed=1.05); save("supertonic_" + v, w, t.sample_rate)
