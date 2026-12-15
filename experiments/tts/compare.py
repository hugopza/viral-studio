"""Same paragraph through every local Spanish voice: wall time, RTF, loudness-matched WAV, Whisper round-trip."""
import json, time, wave, sys
from pathlib import Path
import numpy as np, soundfile as sf
R = Path(__file__).resolve().parents[2]; OUT = R / "output/tts"
TEXT = ("¿Por qué se te arrugan los dedos en el agua? No, no es porque la piel se empape como una esponja. "
        "Tu cerebro lo hace a propósito. Cuando a una persona se le corta un nervio del dedo, ese dedo ya no se arruga.")
res = []
def save(name, a, sr, dt):
    a = np.asarray(a, dtype=np.float32); a = a / np.abs(a).max() * .8
    sf.write(OUT / f"{name}.wav", a, sr); d = len(a) / sr
    res.append(dict(voice=name, seconds=round(d, 2), synth_s=round(dt, 2), rtf=round(dt / d, 3)))
from kokoro_onnx import Kokoro
k = Kokoro(str(R / "models/kokoro/kokoro-v1.0.onnx"), str(R / "models/kokoro/voices-v1.0.bin"))
for v in ("ef_dora", "em_alex", "em_santa"):
    t = time.time(); a, sr = k.create(TEXT, voice=v, speed=1.05, lang="es"); save("kokoro_" + v, a, sr, time.time() - t)
del k
from piper_tts import PiperVoice, SynthesisConfig
for n, spk in (("es_ES-davefx-medium", None), ("es_ES-sharvard-medium", 0), ("es_ES-sharvard-medium", 1), ("es_MX-claude-high", None)):
    p = PiperVoice.load(str(R / f"models/piper/{n}.onnx")); t = time.time()
    a = np.concatenate([c.audio_float_array for c in p.synthesize(TEXT, SynthesisConfig(speaker_id=spk))])
    save(f"piper_{n}_{spk}", a, p.config.sample_rate, time.time() - t)
from faster_whisper import WhisperModel
from scipy.signal import resample_poly
def load16k(p):  # decoded here: faster-whisper 1.2.1 breaks with the installed PyAV
    a, sr = sf.read(p, dtype="float32"); return resample_poly(a, 16000, sr).astype(np.float32)
w = WhisperModel("small", device="cpu", compute_type="int8", download_root=str(R / "models/whisper"))
for r in res:
    segs, _ = w.transcribe(load16k(OUT / (r["voice"] + ".wav")), language="es", word_timestamps=True)
    ws = [x for s in segs for x in s.words]
    r["asr"] = "".join(x.word for x in ws).strip(); r["asr_conf"] = round(float(np.mean([x.probability for x in ws])), 3)
(OUT / "results.json").write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf8")
for r in res: print(json.dumps(r, ensure_ascii=False))
