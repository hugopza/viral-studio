"""Generate and measure Spanish speech from official local TTS presets."""

import argparse
import json
import os
from pathlib import Path
import subprocess
import sys
import time


HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
MODELS = HERE / "models"
OUT = ROOT / "output" / "tts_modern"
TEXT = (
    "Este pulpo se lleva la casa a cuestas. Y la lleva desmontada. "
    "Es un pulpo venoso, y vive en un fondo de arena donde no hay ni una roca para esconderse."
)
PRESETS = {"supertonic": "M1", "chatterbox": "bundled default", "qwen": "Ryan"}
ASSETS = {
    "supertonic": (
        "Supertone/supertonic-3",
        "3cadd1ee6394adea1bd021217a0e650ede09a323",
        "supertonic-3",
        ["onnx/*", "voice_styles/M1.json", "LICENSE"],
    ),
    "chatterbox": (
        "ResembleAI/chatterbox",
        "5bb1f6ee58e50c3b8d408bc82a6d3740c2db6e18",
        "chatterbox-v3",
        [
            "ve.pt", "t3_mtl23ls_v3.safetensors", "s3gen.pt", "conds.pt",
            "grapheme_mtl_merged_expanded_v1.json", "Cangjie5_TC.json",
        ],
    ),
    "qwen": (
        "Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice",
        "85e237c12c027371202489a0ec509ded67b5e4b5",
        "qwen3-tts-0.6b-customvoice",
        ["*.json", "merges.txt", "model.safetensors", "speech_tokenizer/*"],
    ),
}


def fetch(model):
    from huggingface_hub import snapshot_download

    repo, revision, directory, patterns = ASSETS[model]
    snapshot_download(
        repo, revision=revision, local_dir=MODELS / directory,
        allow_patterns=patterns, max_workers=1, token=False,
    )


def peak_rss():
    if sys.platform == "win32":
        import psutil

        return psutil.Process().memory_info().peak_wset

    import resource

    peak = resource.getrusage(resource.RUSAGE_SELF).ru_maxrss
    return peak if sys.platform == "darwin" else peak * 1024


def load_generator(model, threads):
    path = MODELS / ASSETS[model][2]
    voice = PRESETS[model]
    if model == "supertonic":
        from supertonic import TTS

        tts = TTS(
            model="supertonic-3", model_dir=path, auto_download=False,
            intra_op_num_threads=threads, inter_op_num_threads=1,
        )
        style = tts.get_voice_style(voice)

        def generate():
            wav, _ = tts.synthesize(TEXT, voice_style=style, lang="es")
            return wav, tts.sample_rate

        return generate

    import torch

    torch.manual_seed(0)
    torch.set_num_threads(threads)
    torch.set_num_interop_threads(1)
    if model == "chatterbox":
        from chatterbox.mtl_tts import ChatterboxMultilingualTTS

        tts = ChatterboxMultilingualTTS.from_local(path, "cpu", t3_model="v3")

        def generate():
            wav = tts.generate(TEXT, language_id="es")
            return wav.detach().cpu().float().numpy(), tts.sr

        return generate

    from qwen_tts import Qwen3TTSModel

    tts = Qwen3TTSModel.from_pretrained(
        str(path), device_map="cpu", dtype=torch.bfloat16,
        attn_implementation="sdpa", local_files_only=True,
    )

    def generate():
        wavs, sample_rate = tts.generate_custom_voice(
            text=TEXT, language="Spanish", speaker=voice, max_new_tokens=512,
        )
        return wavs[0], sample_rate

    return generate


def synthesize(model, threads):
    import numpy as np
    import soundfile as sf

    np.random.seed(0)
    OUT.mkdir(parents=True, exist_ok=True)
    print(f"Loading {model}", flush=True)
    generate = load_generator(model, threads)
    print(f"Synthesizing {model}", flush=True)
    start = time.perf_counter()
    wav, sample_rate = generate()
    elapsed = time.perf_counter() - start
    wav = np.asarray(wav, dtype=np.float32).squeeze()
    if wav.ndim != 1 or not np.isfinite(wav).all() or not np.any(wav):
        raise ValueError(f"{model} returned invalid mono audio")

    wav_file = OUT / f"{model}.wav"
    sf.write(wav_file, wav, sample_rate, subtype="PCM_16")
    seconds = len(wav) / sample_rate
    result = {
        "model": model,
        "voice": PRESETS[model],
        "wav": wav_file.name,
        "sample_rate_hz": sample_rate,
        "threads": threads,
        "seconds": seconds,
        "synthesis_seconds": elapsed,
        "rtf": elapsed / seconds,
        "peak_rss_mib": peak_rss() / 1024**2,
    }
    save_metrics(model, result)


def save_metrics(model, result):
    payload = json.dumps(result, ensure_ascii=False, indent=2)
    target = OUT / f"{model}.json"
    temp = target.with_suffix(".tmp")
    temp.write_text(payload + "\n", encoding="utf-8")
    temp.replace(target)
    print(payload, flush=True)


def analyze(model, threads):
    import numpy as np
    import parselmouth
    import soundfile as sf
    from faster_whisper import WhisperModel
    from scipy.signal import resample_poly

    result = json.loads((OUT / f"{model}.json").read_text(encoding="utf-8"))
    wav, sample_rate = sf.read(OUT / result["wav"], dtype="float32")
    pitch = parselmouth.Sound(wav, sampling_frequency=sample_rate).to_pitch(
        time_step=0.01, pitch_floor=75, pitch_ceiling=500,
    )
    hz = pitch.selected_array["frequency"]
    voiced = hz[hz > 0]
    if voiced.size:
        p5, p95 = np.percentile(voiced, [5, 95])
        result.update(
            f0_p5_hz=float(p5), f0_p95_hz=float(p95),
            f0_range_semitones=float(12 * np.log2(p95 / p5)),
        )
    else:
        result["f0_range_semitones"] = None

    audio_16k = resample_poly(wav, 16000, sample_rate).astype(np.float32)
    whisper = WhisperModel(
        "small", device="cpu", compute_type="int8", cpu_threads=threads,
        download_root=str(ROOT / "models" / "whisper"), local_files_only=True,
    )
    segments, _ = whisper.transcribe(audio_16k, language="es", beam_size=5)
    result["whisper_transcript"] = "".join(segment.text for segment in segments).strip()
    save_metrics(model, result)


def run_synthesis(model, threads, timeout, max_rss_mib):
    import psutil

    worker = subprocess.Popen(
        [sys.executable, "-u", str(__file__), "_synthesize", model, "--threads", str(threads)],
    )
    deadline = time.monotonic() + timeout
    process = psutil.Process(worker.pid)
    try:
        while worker.poll() is None:
            if time.monotonic() >= deadline:
                raise RuntimeError(f"Synthesis worker exceeded {timeout} seconds")
            try:
                # Windows can launch the interpreter through a venv redirector.
                for member in [process, *process.children(recursive=True)]:
                    memory = member.memory_info()
                    peak = getattr(memory, "peak_wset", memory.rss)
                    if peak >= max_rss_mib * 1024**2:
                        raise RuntimeError(f"Synthesis worker reached {peak / 1024**2:.0f} MiB RSS")
            except psutil.NoSuchProcess:
                pass
            time.sleep(0.1)
        if worker.wait():
            raise RuntimeError(f"Synthesis worker exited with code {worker.returncode}")
    finally:
        if worker.poll() is None:
            for child in process.children(recursive=True):
                try:
                    child.kill()
                except psutil.NoSuchProcess:
                    pass
            worker.kill()
            worker.wait()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stage", choices=("fetch", "run", "analyze", "_synthesize"))
    parser.add_argument("model", choices=PRESETS)
    parser.add_argument("--threads", type=int, default=4)
    parser.add_argument("--timeout", type=int, default=600, help="Synthesis worker limit in seconds")
    parser.add_argument("--max-rss-mib", type=int, default=5700, help="Synthesis worker RSS guard")
    args = parser.parse_args()
    os.environ["HF_HOME"] = str(MODELS / ".hf")
    os.environ["HF_HUB_DISABLE_IMPLICIT_TOKEN"] = "1"
    os.environ["HF_HUB_DISABLE_TELEMETRY"] = "1"
    os.environ["HF_HUB_OFFLINE"] = "0" if args.stage == "fetch" else "1"
    os.environ["OMP_NUM_THREADS"] = str(args.threads)
    os.environ["OPENBLAS_NUM_THREADS"] = str(args.threads)
    os.environ["MKL_NUM_THREADS"] = str(args.threads)
    if args.stage == "fetch":
        fetch(args.model)
    elif args.stage == "run":
        run_synthesis(args.model, args.threads, args.timeout, args.max_rss_mib)
        analyze(args.model, args.threads)
    elif args.stage == "analyze":
        analyze(args.model, args.threads)
    else:
        synthesize(args.model, args.threads)


if __name__ == "__main__":
    main()
