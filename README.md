# Viral Studio (working name)

Original animated, narrated Spanish shorts, produced locally from code at no incremental cost.

## Setup (Windows, no GPU needed)
```powershell
uv venv --python 3.12 .venv
uv pip install --python .venv -r requirements.lock
.venv\Scripts\python -m playwright install chromium
# models/kokoro/: kokoro-v1.0.onnx and voices-v1.0.bin from
# https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
# models/supertonic-3/: onnx/ and voice_styles/ from https://huggingface.co/Supertone/supertonic-3
```
FFmpeg must be on PATH. Whisper small (about 500 MB) downloads on first use.

## Use
```powershell
$env:PYTHONUTF8=1
.venv\Scripts\python main.py build pulpo-coco        # everything -> output/pulpo-coco/video.mp4
.venv\Scripts\python main.py sheet pulpo-coco 1.5 12  # contact sheet
```
The narration is reused until the script or voice changes, so re-rendering needs no AI. Use `--workers 2` if memory is short.

## How a video is made
1. `videos/<id>/script.json`: lines, each with the claims it makes. `sources.json`: a quote and URL per claim. A line without a source stops the build.
2. `src/studio/voice.py`: narration (Supertonic 3 or Kokoro, set in script.json), then Whisper gives the real time of every word.
3. `videos/<id>/scene.js`: choreography. Actions are keyed to spoken words; a word that is not in the script stops the build.
4. `src/stage/engine.js`: drawing kit (characters, sea, camera, captions). Every frame is a pure function of time.
5. `src/studio/render.py`, `sound.py`, `qa.py`: frames, music and effects, measurements.

Steps 1 and 3 are written by agents (Claude or Codex) today; the rest is deterministic code.
