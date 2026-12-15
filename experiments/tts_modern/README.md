# Local Spanish TTS benchmark

**Nobody has listened to these WAVs.** The Whisper transcript and pitch measurements are automated. They cannot establish natural prosody or explain whether a transcript error came from the synthesizer or the recognizer.

Windows 11, Intel Core i7-1165G7, 15.7 GiB RAM, Python 3.12.7, four CPU inference threads. The source text was passed to each engine as one string using its Spanish setting and a built-in voice.

> Este pulpo se lleva la casa a cuestas. Y la lleva desmontada. Es un pulpo venoso, y vive en un fondo de arena donde no hay ni una roca para esconderse.

| Model | Voice | WAV seconds | Synthesis seconds | RTF | Peak RSS (MiB) | Whisper small transcript | F0 p5–p95 (semitones) | Code licence | Weights licence |
|---|---|---:|---:|---:|---:|---|---:|---|---|
| [Supertonic 3 ONNX](../../output/tts_modern/supertonic.wav) | M1 | 10.87 | 6.68 | 0.614 | 519.2 | Este pulpo se lleva a la casa acuestas y la lleva desmontada, es un pulpo venoso y vive en un fondo de arena donde no hay ni una roca para esconderse. | 13.25 | [`MIT`](https://github.com/supertone-oss-archive/supertonic-py/blob/main/LICENSE) | [`openrail` (BigScience Open RAIL-M)](https://huggingface.co/Supertone/supertonic-3/blob/main/LICENSE) |
| Chatterbox Multilingual V3 | Bundled default, planned | — | — | — | — | Skipped on memory estimate | — | [`MIT`](https://github.com/resemble-ai/chatterbox/blob/master/LICENSE) | [`MIT`](https://huggingface.co/ResembleAI/chatterbox) |
| [Qwen3-TTS 12Hz 0.6B CustomVoice](../../output/tts_modern/qwen.wav) | Ryan | 13.04 | 275.50 | 21.127 | 3,049.5 | Este pulpo se lleva a la casa acuestas y la lleva desmontada. Es un pulpo venoso y vive en un fondo de arena donde no hay ni una roca para esconderse. | 9.82 | [`Apache-2.0`](https://github.com/QwenLM/Qwen3-TTS/blob/main/LICENSE) | [`Apache-2.0`](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice) |

Supertonic had the lower RTF and wider measured pitch range. Whisper gave both clips the same words after ignoring punctuation and case. In each, it inserted an “a” before “la casa” and joined “a cuestas.” The earlier Kokoro and Piper benchmark used a different script, so these results leave the Kokoro quality comparison and the pronunciation of “arrugan” open.

## Official releases and memory decisions

Checked the official repositories and model cards on 2026-12-14.

- **Supertonic 3** is the latest public ONNX weights release documented in the project's archive. The official SDK is installed with `pip install supertonic` and supports Spanish via `lang="es"`. Its roughly 99M parameters made it the first run. The downloaded ONNX files, M1 preset and licence match the archive revision by file hash. The weights terms allow commercial use subject to use restrictions. Attachment A(e) requires express, intelligible disclosure when placing machine-generated content in context. [Official repository](https://github.com/supertone-oss-archive/supertonic) · [Model card](https://huggingface.co/Supertone/supertonic-3) · [Archived weights](https://huggingface.co/supertone-oss-archive/supertonic-3/tree/aafc6e32416a594460b32413efc49d7fe4ce6d46) · [Weights terms](https://huggingface.co/Supertone/supertonic-3/blob/main/LICENSE)
- **Chatterbox Multilingual V3** is the latest general multilingual checkpoint. The official install is `pip install chatterbox-tts` or an editable checkout, with Python 3.11 used upstream. The CPU API accepts `language_id="es"` and can use the checkpoint's built-in conditioning. The official CPU loader retains the roughly 2.14 GB T3 state dict after copying it into the model, then loads and copies the roughly 1.06 GB S3Gen checkpoint. Two copies of each can put about 6.4 GB of tensor storage in play before runtime overhead. That is a loading estimate from the checkpoint sizes and source. [Official repository](https://github.com/resemble-ai/chatterbox) · [Checkpoint files](https://huggingface.co/ResembleAI/chatterbox/tree/main) · [CPU loader](https://github.com/resemble-ai/chatterbox/blob/master/src/chatterbox/mtl_tts.py)
- **Qwen3-TTS 0.6B CustomVoice** is installed with `pip install -U qwen-tts`. Its nine preset voices include Ryan, whose native language is English. Spanish is supported and there is no native Spanish preset in this release. The benchmark uses CPU PyTorch with bfloat16 and SDPA, with a 512-token generation cap. The SDK emitted startup warnings about SoX and FlashAttention. Preset synthesis completed without either. [Official repository](https://github.com/QwenLM/Qwen3-TTS) · [Model card](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice)

## Reproduce

Run in PowerShell from the repository root. Download and run each candidate serially. The script pins model revisions, downloads anonymously into the gitignored `experiments/tts_modern/models/` directory, and loads the existing Whisper small cache at `models/whisper/` offline.

```powershell
Set-Location experiments/tts_modern
$env:UV_CACHE_DIR = "$PWD/.cache/uv"
$env:UV_PYTHON_INSTALL_DIR = "$PWD/.cache/python"
$env:TEMP = "$PWD/.cache/tmp"
$env:TMP = $env:TEMP
New-Item -ItemType Directory -Force $env:TEMP | Out-Null
uv venv --python 3.12 .venv
$benchPython = ".venv/Scripts/python.exe"
uv pip install --python $benchPython supertonic==1.3.1 onnxruntime==1.32.0 faster-whisper==1.2.1 ctranslate2==4.9.3 huggingface-hub==2.7.0 tokenizers==0.23.3 numpy==2.5.5 scipy==1.18.1 soundfile==0.14.0 praat-parselmouth==0.4.7 psutil==7.2.2
& $benchPython bench.py fetch supertonic
& $benchPython bench.py run supertonic

uv pip install --python $benchPython --index https://download.pytorch.org/whl/cpu torch==2.9.1+cpu torchaudio==2.9.1+cpu
uv pip install --python $benchPython qwen-tts==0.1.1 huggingface-hub==0.36.2 tokenizers==0.22.2 numpy==2.2.6 scipy==1.16.3
& $benchPython bench.py fetch qwen
& $benchPython bench.py run qwen --timeout 720 --max-rss-mib 4500
```

WAVs and per-model JSON are written to [`output/tts_modern/`](../../output/tts_modern/). The WAV length is measured from the saved sample count. RTF is generation wall time divided by WAV length. Peak RSS is the synthesis process's Windows peak working set and includes import, model load, and generation. Whisper and F0 analysis start after the synthesis process exits. Whisper small uses CPU int8 and receives a mono 16 kHz float32 array decoded by SoundFile and resampled by SciPy. Pitch is estimated by Praat autocorrelation at a 10 ms step with a 75–500 Hz search range. The table gives `12 × log2(p95 / p5)` over voiced frames.
