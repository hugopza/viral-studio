"""Expressive Spanish TTS trial: same text, per-line direction, measured proxies.

Usage (from experiments/tts_expressive, with .venv/Scripts/python.exe):
    python bench.py run <variant>      # synth in a guarded subprocess, then analyze
    python bench.py analyze <variant>  # re-run Whisper + pitch on an existing WAV
    python bench.py table              # print the Markdown table from the JSON files
"""

import argparse
import contextlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import time
import unicodedata

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
MODELS = HERE / "models"
OUT = ROOT / "output" / "voice_expressive"
TARGET_LUFS = -21.0  # low enough that peaky Supertonic output needs no limiting

# The brief's text, split the way src/studio/voice.py receives it (one call per script line).
# The year is spelled out because neither engine has a Spanish number normaliser;
# the production script would carry the same spelling.
SCRIPT = (
    "¿Sabías que una vez casi estalla una guerra... por un cerdo? Pues sí. "
    "En 1859, un granjero vio a un cerdo comiéndose sus patatas. Y le disparó. "
    "El problema: el cerdo era británico. Y el granjero, estadounidense."
)
YEAR_WORDS = "mil ochocientos cincuenta y nueve"
# (text, chatterbox exaggeration, chatterbox cfg_weight, supertonic speed, pause after in s)
LINES = [
    ("¿Sabías que una vez casi estalla una guerra... por un cerdo?", 0.80, 0.40, 1.00, 0.35),
    ("Pues sí.", 0.60, 0.50, 0.90, 0.30),
    (f"En {YEAR_WORDS}, un granjero vio a un cerdo comiéndose sus patatas.", 0.40, 0.50, 1.08, 0.25),
    ("Y le disparó.", 0.90, 0.30, 0.88, 0.50),
    ("El problema: el cerdo era británico.", 0.70, 0.40, 1.00, 0.30),
    ("Y el granjero, estadounidense.", 0.80, 0.30, 0.92, 0.00),
]
PLAIN_PAUSE = 0.30
REF_TEXT = (  # reference prompt for Chatterbox voice cloning, synthesised by Supertonic M1
    "Este pulpo se lleva la casa a cuestas. Y la lleva desmontada. "
    "Es un pulpo venoso, y vive en un fondo de arena donde no hay ni una roca para esconderse."
)
VARIANTS = {
    "supertonic_m1": "Supertonic 3, M1, speed 1.0, 8 steps, uniform 0.30 s pauses (current production)",
    "supertonic_directed": "Supertonic 3, M1, per-line speed 0.88-1.08 and per-line pauses",
    "chatterbox_default_int8": "As chatterbox_default but T3 Linear layers dynamic int8 (renamed output of a CHATTERBOX_FP32=0 run)",
    "chatterbox_default": "Chatterbox Multilingual v2, built-in voice, exaggeration 0.5, cfg 0.5, uniform pauses",
    "chatterbox_directed": "Chatterbox Multilingual v2, built-in voice, per-line exaggeration 0.4-0.9 / cfg 0.3-0.5, per-line pauses",
    "chatterbox_m1ref_directed": "Chatterbox Multilingual v2, cloned from a Supertonic M1 clip, per-line exaggeration/cfg, per-line pauses",
    "chatterbox_eses_directed": "Chatterbox V3 Spain-Spanish finetune (t3_es_es + s3gen_v3), base repo built-in voice, per-line exaggeration/cfg, per-line pauses",
    "chatterbox_eses_m1ref_directed": "Chatterbox V3 Spain-Spanish finetune (t3_es_es + s3gen_v3), cloned from the M1 clip, per-line exaggeration/cfg, per-line pauses",
}
CHATTERBOX_DIR = MODELS / "chatterbox-mtl-v2"
ES_ES_DIR = MODELS / "chatterbox-es-es"  # V3 Single Language Pack, Spain Spanish
# Opt-in only: dynamic int8 T3 made the model babble (see README), and was not faster.
INT8_T3 = os.environ.get("CHATTERBOX_INT8") == "1"
SUPERTONIC_DIR = ROOT / "models" / "supertonic-3"  # production copy, read only
REF_WAV = OUT / "ref_supertonic_m1.wav"


def peak_rss_mib():
    import psutil

    m = psutil.Process().memory_info()
    return getattr(m, "peak_wset", m.rss) / 1024**2


# ---------------------------------------------------------------- engines

def supertonic_engine(directed):
    from supertonic import TTS

    tts = TTS(model="supertonic-3", model_dir=str(SUPERTONIC_DIR), auto_download=False,
              intra_op_num_threads=4, inter_op_num_threads=1)
    style = tts.get_voice_style("M1")

    def speak(i, text):
        speed = LINES[i][3] if directed else 1.0
        a, _ = tts.synthesize(text, voice_style=style, lang="es", total_steps=8, speed=speed)
        return a, tts.sample_rate

    return speak


@contextlib.contextmanager
def skip_init():
    """Build modules without running random init, so the weights we are about to
    replace are never touched (untouched pages do not enter the working set)."""
    import torch

    saved = {n: getattr(torch.Tensor, n) for n in ("normal_", "uniform_")}
    for n in saved:
        setattr(torch.Tensor, n, lambda self, *a, **k: self)
    try:
        yield
    finally:
        for n, f in saved.items():
            setattr(torch.Tensor, n, f)


def load_chatterbox_lowmem(t3_path=None, s3gen_path=None):
    """Same as ChatterboxMultilingualTTS.from_local(dir, 'cpu') but with no second
    copy of each checkpoint: skip init, mmap the files, assign tensors in place.
    t3_path / s3gen_path swap in a finetune (ve.pt, conds.pt, tokenizer stay from the base repo)."""
    import torch
    from safetensors.torch import load_file
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS, Conditionals
    from chatterbox.models.s3gen import S3Gen
    from chatterbox.models.t3 import T3
    from chatterbox.models.t3.modules.t3_config import T3Config
    from chatterbox.models.tokenizers import MTLTokenizer
    from chatterbox.models.voice_encoder import VoiceEncoder

    d = CHATTERBOX_DIR
    ve = VoiceEncoder()
    ve.load_state_dict(torch.load(d / "ve.pt", map_location="cpu", weights_only=True))
    ve.eval()
    with skip_init():
        t3 = T3(T3Config.multilingual())
    path = t3_path or d / "t3_mtl23ls_v2.safetensors"
    if not INT8_T3:
        t3.load_state_dict(load_file(path), assign=True, strict=True)
    else:
        # Stream the checkpoint one tensor at a time and turn each nn.Linear into a
        # dynamic int8 Linear as soon as its weights arrive, so the 2.1 GB of fp32
        # weights never sit in memory together (int8 T3 is about 0.55 GB).
        from safetensors import safe_open
        from torch.ao.nn.quantized.dynamic import Linear as QLinear

        modules = dict(t3.named_modules())
        names = {n for n, _ in t3.named_parameters()}
        linears = {n: m for n, m in modules.items() if type(m) is torch.nn.Linear}
        # The int8 result is cached next to the checkpoint (~0.6 GB) so later loads
        # never map the fp32 file at all.
        cache = path.with_suffix(".int8.pt")
        if cache.exists():
            for n, m in linears.items():
                parent, _, child = n.rpartition(".")
                setattr(modules[parent] if parent else t3, child,
                        QLinear(m.in_features, m.out_features, bias_=m.bias is not None, dtype=torch.qint8))
            t3.load_state_dict(torch.load(cache, map_location="cpu", weights_only=False), assign=True, strict=True)
        else:
            with safe_open(str(path), framework="pt") as f:
                assert set(f.keys()) == names, "checkpoint keys differ from the model"
                for k in sorted(names):
                    owner, _, attr = k.rpartition(".")
                    if owner not in linears:
                        setattr(modules[owner], attr, torch.nn.Parameter(f.get_tensor(k), requires_grad=False))
                for n, m in linears.items():
                    m.weight = torch.nn.Parameter(f.get_tensor(f"{n}.weight"), requires_grad=False)
                    if m.bias is not None:
                        m.bias = torch.nn.Parameter(f.get_tensor(f"{n}.bias"), requires_grad=False)
                    m.qconfig = torch.ao.quantization.default_dynamic_qconfig
                    parent, _, child = n.rpartition(".")
                    setattr(modules[parent] if parent else t3, child, QLinear.from_float(m))
                    m.weight, m.bias = None, None  # drop the fp32 copy; the dicts above still hold m
            torch.save(t3.state_dict(), cache)
        del modules, linears
        T3.device = property(lambda self: torch.device("cpu"))  # upstream reads speech_head.weight.device
    t3.eval()
    print(f"t3 loaded, peak {peak_rss_mib():.0f} MiB", flush=True)
    with skip_init():
        s3gen = S3Gen()
    # The official es-es Space loads s3gen_v3.pt with strict=False; do the same but report.
    res = s3gen.load_state_dict(
        torch.load(s3gen_path or d / "s3gen.pt", map_location="cpu", weights_only=True, mmap=True),
        assign=True, strict=s3gen_path is None,
    )
    if res.missing_keys or res.unexpected_keys:
        print(f"s3gen missing={res.missing_keys} unexpected={res.unexpected_keys}", flush=True)
    s3gen.eval()
    print(f"s3gen loaded, peak {peak_rss_mib():.0f} MiB", flush=True)
    # The Chinese Cangjie converter would fetch a pkuseg model into ~/.pkuseg and
    # query the Hub; neither is used for Spanish, so skip both.
    from chatterbox.models.tokenizers.tokenizer import ChineseCangjieConverter

    ChineseCangjieConverter._init_segmenter = lambda self: None
    ChineseCangjieConverter._load_cangjie_mapping = lambda self, model_dir=None: None
    tok = MTLTokenizer(str(d / "grapheme_mtl_merged_expanded_v1.json"))
    conds = Conditionals.load(d / "conds.pt", map_location="cpu")
    return ChatterboxMultilingualTTS(t3, s3gen, ve, tok, "cpu", conds=conds)


def chatterbox_engine(directed, reference, finetune=False):
    import torch

    if finetune:
        tts = load_chatterbox_lowmem(ES_ES_DIR / "t3_es_es.safetensors", ES_ES_DIR / "s3gen_v3.pt")
    else:
        tts = load_chatterbox_lowmem()
    if reference:
        tts.prepare_conditionals(str(REF_WAV), exaggeration=0.5)

    def speak(i, text):
        _, ex, cfg, _, _ = LINES[i]
        if not directed:
            ex, cfg = 0.5, 0.5
        torch.manual_seed(1000 + i)
        wav = tts.generate(text, language_id="es", exaggeration=ex, cfg_weight=cfg)
        return wav.squeeze(0).numpy(), tts.sr

    return speak


def make_engine(variant):
    if variant.startswith("supertonic"):
        return supertonic_engine(directed=variant == "supertonic_directed")
    return chatterbox_engine(directed="directed" in variant, reference="m1ref" in variant,
                             finetune="eses" in variant)


# ---------------------------------------------------------------- synthesis

def trim(a, sr, thr=0.012, keep=0.03):
    """Same silence trim as src/studio/voice.py."""
    import numpy as np

    idx = np.where(np.abs(a) > thr)[0]
    if not idx.size:
        return a
    k = int(keep * sr)
    return a[max(0, idx[0] - k): idx[-1] + k]


def loudness_match(a, sr):
    import numpy as np
    import pyloudnorm as pyln

    meter = pyln.Meter(sr)
    a = pyln.normalize.loudness(a, meter.integrated_loudness(a), TARGET_LUFS)
    peak = float(np.max(np.abs(a)))
    if peak > 0.97:  # limit by plain gain so no clipping; report the actual loudness
        a = a * (0.97 / peak)
    return a.astype(np.float32), float(meter.integrated_loudness(a))


def write_reference():
    import numpy as np
    import soundfile as sf

    speak = supertonic_engine(directed=False)
    a, sr = speak(0, REF_TEXT)
    a = trim(np.asarray(a, np.float32).squeeze(), sr)
    OUT.mkdir(parents=True, exist_ok=True)
    sf.write(REF_WAV, a, sr, subtype="PCM_16")


def synthesize(variant):
    import numpy as np
    import soundfile as sf

    OUT.mkdir(parents=True, exist_ok=True)
    if "m1ref" in variant and not REF_WAV.exists():
        write_reference()
    t0 = time.perf_counter()
    speak = make_engine(variant)
    load_s = time.perf_counter() - t0
    directed = "directed" in variant
    parts, spans, t, synth_s, sr = [], [], 0.0, 0.0, None
    for i, (text, *_rest, pause) in enumerate(LINES):
        s = time.perf_counter()
        a, sr = speak(i, text)
        synth_s += time.perf_counter() - s
        a = trim(np.asarray(a, np.float32).squeeze(), sr)
        spans.append({"text": text, "start": t, "end": t + len(a) / sr})
        gap = np.zeros(int((pause if directed else (PLAIN_PAUSE if i < len(LINES) - 1 else 0)) * sr), np.float32)
        parts += [a, gap]
        t += (len(a) + len(gap)) / sr
        print(f"line {i + 1}/{len(LINES)} done, {synth_s:.1f}s synth, peak {peak_rss_mib():.0f} MiB", flush=True)
    wav = np.concatenate(parts)
    if not np.isfinite(wav).all() or not np.any(wav):
        raise ValueError("invalid audio")
    wav, lufs = loudness_match(wav, sr)
    sf.write(OUT / f"{variant}.wav", wav, sr, subtype="PCM_16")
    seconds = len(wav) / sr
    save(variant, {
        "variant": variant, "description": VARIANTS[variant], "wav": f"{variant}.wav",
        "sample_rate_hz": sr, "seconds": seconds, "load_seconds": load_s,
        "synthesis_seconds": synth_s, "rtf": synth_s / seconds,
        "peak_rss_mib": peak_rss_mib(), "lufs": lufs,
        "chatterbox_t3_int8": INT8_T3 if variant.startswith("chatterbox") else None, "lines": spans,
    })


def save(variant, result):
    target = OUT / f"{variant}.json"
    tmp = target.with_suffix(".tmp")
    tmp.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(target)


def run_guarded(variant, timeout, max_rss_mib, min_avail_mib):
    import psutil

    worker = subprocess.Popen([sys.executable, "-u", str(__file__), "_synthesize", variant])
    proc, deadline = psutil.Process(worker.pid), time.monotonic() + timeout
    try:
        while worker.poll() is None:
            if time.monotonic() > deadline:
                raise RuntimeError(f"timeout after {timeout} s")
            avail = psutil.virtual_memory().available / 1024**2
            if avail < min_avail_mib:
                raise RuntimeError(f"system available memory fell to {avail:.0f} MiB")
            try:
                for p in [proc, *proc.children(recursive=True)]:
                    m = p.memory_info()
                    if getattr(m, "peak_wset", m.rss) / 1024**2 > max_rss_mib:
                        raise RuntimeError(f"worker passed {max_rss_mib} MiB")
            except psutil.NoSuchProcess:
                pass
            time.sleep(0.2)
        if worker.returncode:
            raise RuntimeError(f"worker exit code {worker.returncode}")
    finally:
        if worker.poll() is None:
            for c in proc.children(recursive=True):
                with contextlib.suppress(psutil.NoSuchProcess):
                    c.kill()
            worker.kill()
            worker.wait()


# ---------------------------------------------------------------- analysis

def words(s):
    s = s.replace("1859", YEAR_WORDS)
    s = "".join(c for c in unicodedata.normalize("NFD", s.lower()) if unicodedata.category(c) != "Mn")
    return re.findall(r"[a-zñ0-9]+", s)


def wer(ref, hyp):
    d = list(range(len(hyp) + 1))
    for i, r in enumerate(ref, 1):
        prev, d[0] = d[0], i
        for j, h in enumerate(hyp, 1):
            prev, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, prev + (r != h))
    return d[-1] / len(ref)


def analyze(variant):
    import numpy as np
    import parselmouth
    import soundfile as sf
    from faster_whisper import WhisperModel
    from scipy.signal import resample_poly

    r = json.loads((OUT / f"{variant}.json").read_text(encoding="utf-8"))
    wav, sr = sf.read(OUT / r["wav"], dtype="float32")
    pitch = parselmouth.Sound(wav.astype(np.float64), sampling_frequency=sr).to_pitch(
        time_step=0.01, pitch_floor=75, pitch_ceiling=500)
    hz, times = pitch.selected_array["frequency"], pitch.xs()
    voiced = hz > 0
    st = 12 * np.log2(hz[voiced] / np.median(hz[voiced]))
    p5, p95 = np.percentile(hz[voiced], [5, 95])
    line_medians = []
    for ln in r["lines"]:
        m = voiced & (times >= ln["start"]) & (times <= ln["end"])
        if m.sum() >= 5:
            line_medians.append(float(np.median(12 * np.log2(hz[m] / np.median(hz[voiced])))))
    r.update(
        f0_median_hz=float(np.median(hz[voiced])), f0_p5_hz=float(p5), f0_p95_hz=float(p95),
        f0_range_semitones=float(12 * np.log2(p95 / p5)), f0_std_semitones=float(st.std()),
        line_median_spread_semitones=float(np.std(line_medians)) if line_medians else None,
    )
    whisper = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=4,
                           download_root=str(ROOT / "models" / "whisper"), local_files_only=True)
    segs, _ = whisper.transcribe(resample_poly(wav, 16000, sr).astype(np.float32), language="es", beam_size=5)
    r["whisper_transcript"] = "".join(s.text for s in segs).strip()
    ref = words(" ".join(ln[0] for ln in LINES))
    hyp = words(r["whisper_transcript"])
    r["wer"] = wer(ref, hyp)
    r["word_match"] = sum(b.size for b in __import__("difflib").SequenceMatcher(None, ref, hyp).get_matching_blocks()) / len(ref)
    save(variant, r)
    print(json.dumps({k: v for k, v in r.items() if k != "lines"}, ensure_ascii=False, indent=2))


def table():
    rows = ["| Variant | WAV s | Load s | Synth s | RTF | Peak RSS MiB | Word match | WER | F0 p5-p95 st | F0 std st | Line-median spread st | Whisper small transcript |",
            "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|"]
    for v in VARIANTS:
        f = OUT / f"{v}.json"
        if not f.exists():
            rows.append(f"| {v} | failed or not run |||||||||||")
            continue
        r = json.loads(f.read_text(encoding="utf-8-sig"))
        rows.append(
            f"| [{v}](../../output/voice_expressive/{r['wav']}) | {r['seconds']:.2f} | {r['load_seconds']:.1f} | "
            f"{r['synthesis_seconds']:.1f} | {r['rtf']:.2f} | {r['peak_rss_mib']:,.0f} | {r['word_match']:.2f} | "
            f"{r['wer']:.2f} | {r['f0_range_semitones']:.1f} | {r['f0_std_semitones']:.2f} | "
            f"{r['line_median_spread_semitones']:.2f} | {r['whisper_transcript']} |")
    print("\n".join(rows))


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("stage", choices=("run", "analyze", "table", "_synthesize"))
    ap.add_argument("variant", nargs="?", choices=VARIANTS)
    ap.add_argument("--timeout", type=int, default=1800)
    ap.add_argument("--max-rss-mib", type=int, default=4500)
    ap.add_argument("--min-avail-mib", type=int, default=500)
    a = ap.parse_args()
    os.environ.update(HF_HUB_OFFLINE="1", HF_HUB_DISABLE_TELEMETRY="1", OMP_NUM_THREADS="4",
                      MKL_NUM_THREADS="4", HF_HOME=str(MODELS / ".hf"))
    if a.stage == "table":
        table()
    elif a.stage == "_synthesize":
        import torch  # noqa: F401  (set threads before any model code)
        torch.set_num_threads(4)
        synthesize(a.variant)
    else:
        if a.stage == "run":
            run_guarded(a.variant, a.timeout, a.max_rss_mib, a.min_avail_mib)
        analyze(a.variant)


if __name__ == "__main__":
    main()
