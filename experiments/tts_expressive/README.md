# Expressive Spanish TTS trial

**Nobody has listened to these WAVs.** Every number below is an automated proxy. A wider pitch range can mean lively intonation or it can mean squeaks, glitches or a wrong accent. Whisper agreeing with the script says the words are intelligible, not that they sound natural. Only a listening pass can say whether any variant sounds less monotone than the current voice.

Run on 2026-12-15. Windows 11, i7-1165G7 (4 cores, no NVIDIA GPU), 15.7 GiB RAM shared with other agents that were rendering with ffmpeg at the same time, so **synthesis times are noisy** (the same Chatterbox line took 31 s in one run and 74 s in another). Four torch/ONNX threads.

## Test text

> ¿Sabías que una vez casi estalla una guerra... por un cerdo? Pues sí. En 1859, un granjero vio a un cerdo comiéndose sus patatas. Y le disparó. El problema: el cerdo era británico. Y el granjero, estadounidense.

Each engine gets the six sentences as six calls, as `src/studio/voice.py` does with script lines. Each line is trimmed with the same silence trim, then joined with pauses. The year is written as "mil ochocientos cincuenta y nueve" for every engine, because neither engine has a Spanish number normaliser (the production script would need the same spelling). "Plain" variants use 0.30 s pauses. "Directed" variants use per-line pauses (0.25–0.50 s) and per-line engine parameters:

| Line | Intent | Chatterbox exaggeration / cfg_weight | Supertonic speed |
|---|---|---|---|
| ¿Sabías que … por un cerdo? | hook question | 0.80 / 0.40 | 1.00 |
| Pues sí. | aside | 0.60 / 0.50 | 0.90 |
| En mil ochocientos … patatas. | calm explanation | 0.40 / 0.50 | 1.08 |
| Y le disparó. | surprise | 0.90 / 0.30 | 0.88 |
| El problema: el cerdo era británico. | setup | 0.70 / 0.40 | 1.00 |
| Y el granjero, estadounidense. | punchline | 0.80 / 0.30 | 0.92 |

Every WAV is loudness matched to −21 LUFS integrated (pyloudnorm, BS.1770). The target is low so that peaky Supertonic output needs no limiting.

## Results

| Variant | WAV s | Load s | Synth s | RTF | Peak RSS MiB | Word match | WER | F0 p5-p95 st | F0 std st | Line-median spread st | Whisper small transcript |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| [supertonic_m1](../../output/voice_expressive/supertonic_m1.wav) | 15.54 | 2.2 | 13.2 | 0.85 | 714 | 1.00 | 0.00 | 14.9 | 3.97 | 1.14 | ¿Sabías que una vez casi estalla una guerra por un cerdo? Pues sí, en 1859 un granjero vio a un cerdo comiéndose sus patatas. Y le disparó el problema, el cerdo era británico y el granjero estadounidense. |
| [supertonic_directed](../../output/voice_expressive/supertonic_directed.wav) | 15.54 | 1.3 | 10.7 | 0.69 | 712 | 1.00 | 0.00 | 12.9 | 4.00 | 2.65 | ¿Sabías que una vez casi estalla una guerra por un cerdo? Pues sí, en 1859 un granjero vio a un cerdo comiéndose sus patatas y le disparó. El problema, el cerdo era británico y el granjero estadounidense. |
| [chatterbox_default_int8](../../output/voice_expressive/chatterbox_default_int8.wav) | 33.53 | 29.1 | 322.7 | 9.62 | 3,849 | 0.71 | 0.80 | 16.2 | 5.31 | 2.63 | ¿Sabías que una vez casi está la una guerra? ¿Por un cerdo? ¡Bu sí! En 1850 y nube, un gran cerdo vio a un cerdo comiéndose sus patatas. ¡Eh! ¡Ait-coc! ¡Ait-coc! ¡Ait-coc! ¡Ait-coc! ¡Ait-coc! ¡Se llaban ná! ¡Va! El problema, el cerdo, era británico. La bura dusa... ¡Ah! Y el gran cerdo, estaba idén. Está... |
| [chatterbox_default](../../output/voice_expressive/chatterbox_default.wav) | 22.70 | 9.4 | 216.5 | 9.54 | 3,436 | 0.98 | 0.02 | 18.1 | 6.31 | 2.81 | ¿Sabías que una vez casi estalló una guerra por un cerdo? Pues sí. En 1859, un granjero vio a un cerdo comiéndose sus patatas y le disparó. El problema el cerdo era británico. Y el granjero estadounidense. |
| [chatterbox_directed](../../output/voice_expressive/chatterbox_directed.wav) | 21.95 | 17.4 | 412.6 | 18.80 | 3,294 | 0.98 | 0.12 | 17.1 | 5.49 | 2.12 | ¿Sabías que una vez casi estalla una guerra por un cerdo? Pues sí. En 1859, un granjero vio un cerdo comiéndose sus patatas. Y le disparó. El problema, el cerdo era británico. Tuque yo que no, y el granjero estadounidense. |
| [chatterbox_m1ref_directed](../../output/voice_expressive/chatterbox_m1ref_directed.wav) | 17.80 | 67.0 | 275.5 | 15.48 | 4,209 | 1.00 | 0.00 | 12.3 | 3.57 | 1.86 | Sabías que una vez casi estalla una guerra por un cerdo? Pues sí, en 1859 un granjero vio a un cerdo comiéndose sus patatas. Y le disparó. El problema, el cerdo era británico. Y el granjero estadounidense. |
| [chatterbox_eses_directed](../../output/voice_expressive/chatterbox_eses_directed.wav) | 20.05 | 44.8 | 398.0 | 19.85 | 3,198 | 0.98 | 0.10 | 21.7 | 6.90 | 2.72 | ¿Sabías que una vez casi estalla una guerra por un cerdo? Pues sí. Pues sí. En 1859, un granjero vio a un cerdo comiéndose sus patatas. ¿Y le disparó? El problema. El cerdo era británico. Y el granjero, estadumidense, baló. |
| [chatterbox_eses_m1ref_directed](../../output/voice_expressive/chatterbox_eses_m1ref_directed.wav) | 17.51 | 15.7 | 493.9 | 28.21 | 4,175 | 1.00 | 0.00 | 11.3 | 4.16 | 0.99 | ¿Sabías que una vez casi estalla una guerra por un cerdo? Pues sí, en 1859 un granjero vio a un cerdo comiéndose sus patatas y le disparó. El problema, el cerdo era británico y el granjero estadounidense. |

Column notes. *WAV s* includes the pauses. *Synth s* is generation wall time for the six lines, without model load. *RTF* = Synth s / WAV s. *Peak RSS* is the synthesis process's Windows peak working set, including model load (and, for `chatterbox_m1ref_directed`, the Supertonic run that made the reference clip in the same process). *Word match* is the share of script words found in order in the Whisper small transcript; *WER* is word error rate against the script, after lower-casing, stripping accents and punctuation, and mapping "1859" to the spelled year. *F0* uses Praat autocorrelation (10 ms step, 75–500 Hz). *p5–p95 st* is `12·log2(p95/p5)` over voiced frames, the same measure as `experiments/tts_modern`. *F0 std st* is the standard deviation of voiced F0 in semitones around the clip median. *Line-median spread st* is the standard deviation of the six per-line median pitches, a rough proxy for whether sentences differ from each other in pitch.

## What the proxies say

- **The proxies are noisy.** The same Supertonic M1 audio measured 13.2 st p5–p95 in a first run that was peak-limited to −19.6 LUFS and 14.9 st after loudness matching to −21 LUFS: level alone moved Praat's voicing decisions by 1.7 st. Treat differences of a couple of semitones as noise.
- **Chatterbox with its built-in voice measures the widest pitch movement.** `chatterbox_default` (v2) gave 18.1 st p5–p95 and 6.3 st std, and the Spain-Spanish finetune with direction (`chatterbox_eses_directed`) 21.7 st and 6.9 st, against 14.9 st and 4.0 st for the current Supertonic M1. `chatterbox_default` is the only Chatterbox run that is both wider and clean by Whisper (one word: "estalló" for "estalla").
- **The reference voice matters more than the knobs.** Cloned from a Supertonic M1 clip, Chatterbox measures *narrower* than Supertonic M1 itself (12.3 st v2, 11.3 st Spain-Spanish finetune), and both clones were word-perfect. Chatterbox copies the prosody of its reference. A lively Spanish reference recording would be needed to get a lively cloned voice; we do not have a licensed one.
- **High exaggeration buys range at the cost of errors.** Both directed runs with the built-in voice added or repeated words: `chatterbox_directed` inserted a phrase Whisper heard as "Tuque yo que no" (WER 0.12); `chatterbox_eses_directed` said "Pues sí" twice, turned "Y le disparó" into a question, and ended with "estadumidense, baló" (WER 0.10). Exaggeration 0.8–0.9 with cfg 0.3 is what the model card suggests for drama, and here it was the riskiest setting. With direction, the v2 range did not widen (17.1 st against 18.1 st default).
- **Supertonic per-line speed changes pacing only.** The pitch range stayed within noise (12.9 st against 14.9 st). The line-median spread went up (2.65 against 1.14 st), but that measure moved between 1.6 and 2.4 st on the same two variants in the first run, so it is not evidence. Supertonic has no emotion or style input beyond the voice preset.
- Chatterbox costs about **10–28× real time** on this CPU in these runs, against 0.7–0.9× for Supertonic. A 60 s narration would take roughly 10–28 minutes, at the limit of the 25-minute budget when the machine is busy.

## Recommendation (pending a listening test)

Listen first to `supertonic_m1`, `chatterbox_default` and `chatterbox_eses_directed`. If the built-in Chatterbox voice sounds more alive and its accent is acceptable, the proxies favour Chatterbox Multilingual (MIT code and weights) at moderate settings (exaggeration 0.5–0.7, cfg 0.5). Pair it with an automatic Whisper check per line, because the more exaggerated settings added words. If it does not sound better, Supertonic stays: it is 10–30× faster and word-perfect here, and Chatterbox cloned from Supertonic measured flatter than Supertonic itself.

## Failures and things that did not work

- **Int8 Chatterbox babbles.** Dynamic int8 quantisation of every `nn.Linear` in the T3 model (to save ~1.5 GB) produced hallucinated syllables ("¡Ait-coc!" repeated) and a 33.5 s clip for 15 s of text (WER 0.80), and it was not faster. Kept as `chatterbox_default_int8` for the record; the loader keeps it opt-in only (`CHATTERBOX_INT8=1`).
- **The first fp32 Chatterbox attempt was stopped** by the script's guard when system available memory fell below 500 MiB while other agents' ffmpeg jobs were running. The later runs use a 350 MiB guard.
- **Chatterbox's Chinese tokenizer path downloads a pkuseg model into `~/.pkuseg`** on first use, even for Spanish. That happened once (from explosion's official GitHub release) and the folder was deleted; the script now disables the Chinese segmenter and the Cangjie Hub lookup.
- **`resemble-perth` needs `setuptools<81`** (it imports `pkg_resources`); without it the watermarker class is `None` and Chatterbox crashes.
- **Qwen3-TTS 0.6B ignores `instruct`.** The official `qwen_tts` 0.1.1 code drops the instruction for 0.6B models (`if self.model.tts_model_size in "0b6": instruct = None`). Only the 1.7B CustomVoice and VoiceDesign models follow style instructions, and their weights are 3.6 GiB plus a 0.65 GiB speech tokenizer; with runtime overhead that exceeds the 4.5 GB limit, and the 0.6B model already ran at RTF 21 (`experiments/tts_modern`). Not run.

## Candidates considered (checked 2026-12-15)

| Model | Spanish | Expressiveness control | Code licence | Weights licence | Decision |
|---|---|---|---|---|---|
| Chatterbox Multilingual V2 (0.5B) | yes | `exaggeration`, `cfg_weight`, voice cloning | [MIT](https://github.com/resemble-ai/chatterbox/blob/master/LICENSE) | [MIT](https://huggingface.co/ResembleAI/chatterbox) | **Run** |
| Chatterbox V3 Single Language Pack, Spain Spanish | yes (es-ES) | same | [MIT](https://github.com/resemble-ai/chatterbox/blob/master/LICENSE) | [MIT](https://huggingface.co/ResembleAI/Chatterbox-Multilingual-es-es) | **Run** (also a [LatAm pack](https://huggingface.co/ResembleAI/Chatterbox-Multilingual-es-mx-latam), MIT, not run) |
| Supertonic 3 (current) | yes | voice preset, speed | [MIT](https://github.com/supertone-oss-archive/supertonic-py/blob/main/LICENSE) | [OpenRAIL-M](https://huggingface.co/Supertone/supertonic-3/blob/main/LICENSE) (disclosure of machine-generated content required) | **Run** (baseline and per-line speed) |
| Qwen3-TTS 1.7B CustomVoice / VoiceDesign | yes | natural-language `instruct` | [Apache-2.0](https://github.com/QwenLM/Qwen3-TTS/blob/main/LICENSE) | [Apache-2.0](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign) | Rejected: ~4.3 GiB weights, over the memory limit; slower than 0.6B (RTF 21) |
| Fun-CosyVoice3 0.5B (2512) | yes (9 languages) | instruct text, zero-shot cloning | [Apache-2.0](https://github.com/FunAudioLLM/CosyVoice) | [Apache-2.0](https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512) | Rejected: the files needed at runtime (llm.pt 1.9 GiB, flow.pt 1.2 GiB, speech_tokenizer_v3.onnx 0.9 GiB, hift) total ~4.1 GiB in fp32 before runtime overhead; the official requirements pin torch 2.3.1 and a long training-oriented list; the model card's emotion examples are Chinese only |
| VoxCPM2 (~2B) | yes (30 languages) | voice design, cloning | Apache-2.0 | [Apache-2.0](https://huggingface.co/openbmb/VoxCPM2) | Rejected: ~2B parameters, official package targets CUDA |
| IndexTTS 2 / 2.5 | 2.5 adds Spanish | emotion vectors / text | Apache-2.0 code | [bilibili Model Use License](https://github.com/index-tts/index-tts); README asks commercial users to contact bilibili | Rejected on weights licence |
| Voxtral TTS (Mistral) | yes | emotion steering | — | [CC BY-NC 4.0](https://mistral.ai/news/voxtral-tts/) | Rejected: non-commercial |
| Zonos v0.1 | yes | emotion vector, pitch, rate | Apache-2.0 | Apache-2.0 | Not run: needs eSpeak NG installed system-wide (outside the venv); size not re-verified |
| Kokoro (installed) | yes | speed only | Apache-2.0 | Apache-2.0 | Not run: no emotion control; known from `experiments/tts` |

Licences for Zonos, Kokoro, IndexTTS code and Fish Audio S2 were not re-checked today. Fish Audio S2 was skipped without a licence check because of its size.

## Chatterbox licences and provenance

- Code: `chatterbox-tts` 0.1.7 from PyPI, MIT ([LICENSE](https://github.com/resemble-ai/chatterbox/blob/master/LICENSE)).
- Weights: [`ResembleAI/chatterbox`](https://huggingface.co/ResembleAI/chatterbox) at revision `5bb1f6ee58e50c3b8d408bc82a6d3740c2db6e18` (files `t3_mtl23ls_v2.safetensors`, `s3gen.pt`, `ve.pt`, `conds.pt`, `grapheme_mtl_merged_expanded_v1.json`), card licence MIT. [`ResembleAI/Chatterbox-Multilingual-es-es`](https://huggingface.co/ResembleAI/Chatterbox-Multilingual-es-es) at revision `7262b364e3222ba9446c9289e7485eadc47ed902` (files `t3_es_es.safetensors`, `s3gen_v3.pt`), card licence MIT. Both downloaded anonymously, no token.
- Watermark: every Chatterbox output carries Resemble's imperceptible Perth watermark ([`resemble-perth`](https://github.com/resemble-ai/Perth), MIT). It does not replace the visible AI disclosure the project already makes.
- Not documented by Resemble that I found: the training data of the multilingual models, and the identity and consent of the speaker behind the built-in `conds.pt` voice. The model card says outputs can inherit the accent of the reference clip's language; the built-in voice's language is not stated.
- The es-es finetune ships no usage code. The official demo Space ([`ResembleAI/Chatterbox-Multilingual-TTS-es-es`](https://huggingface.co/spaces/ResembleAI/Chatterbox-Multilingual-TTS-es-es), revision `f7991c03`) loads it with the base repo's `ve.pt`, tokenizer and `conds.pt`, and loads `s3gen_v3.pt` with `strict=False`. This script does the same; the only keys missing were `tokenizer._mel_filters` and `tokenizer.window`, buffers the module computes itself.

## Memory: loading Chatterbox under 4.5 GB

The upstream loader builds each model with random initial weights and then copies the checkpoint in, holding two copies. `bench.py` builds the modules with `Tensor.normal_`/`uniform_` disabled (so the throwaway weights are never written and never enter the working set), loads T3 with `safetensors.load_file` (memory-mapped) and S3Gen with `torch.load(mmap=True)`, and calls `load_state_dict(assign=True)`. Load-time peak fell to about 0.7 GB; the fp32 peak during generation was 3.2–3.4 GB with the built-in voice and 4.1–4.2 GB when cloning a reference clip.

## Reproduce

PowerShell, from the repository root. The Supertonic variants read the production model at `models/supertonic-3`; Whisper small is loaded offline from `models/whisper`.

```powershell
Set-Location experiments/tts_expressive
$env:UV_CACHE_DIR = "$PWD/.cache/uv"
$env:UV_PYTHON_INSTALL_DIR = "$PWD/.cache/python"
uv venv --python 3.11 .venv
uv pip install --python .venv/Scripts/python.exe --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple --index-strategy unsafe-best-match chatterbox-tts==0.1.7 "torch==2.6.0+cpu" "torchaudio==2.6.0+cpu" faster-whisper==1.2.1 praat-parselmouth==0.4.7 psutil soundfile pyloudnorm==0.2.0 supertonic==1.3.1 onnxruntime==1.32.0 "setuptools<81"

$env:HF_HOME = "$PWD/models/.hf"; $env:HF_HUB_DISABLE_IMPLICIT_TOKEN = "1"
.venv/Scripts/python.exe -c "from huggingface_hub import snapshot_download as s; s('ResembleAI/chatterbox', revision='5bb1f6ee58e50c3b8d408bc82a6d3740c2db6e18', local_dir='models/chatterbox-mtl-v2', allow_patterns=['ve.pt','t3_mtl23ls_v2.safetensors','s3gen.pt','conds.pt','grapheme_mtl_merged_expanded_v1.json','Cangjie5_TC.json','README.md'], max_workers=1, token=False)"
.venv/Scripts/python.exe -c "from huggingface_hub import snapshot_download as s; s('ResembleAI/Chatterbox-Multilingual-es-es', revision='7262b364e3222ba9446c9289e7485eadc47ed902', local_dir='models/chatterbox-es-es', allow_patterns=['t3_es_es.safetensors','s3gen_v3.pt','grapheme_mtl_merged_expanded_v1.json','README.md'], max_workers=1, token=False)"

# one model at a time; each run synthesises in a guarded subprocess, then runs Whisper + pitch
foreach ($v in "supertonic_m1","supertonic_directed","chatterbox_default","chatterbox_directed","chatterbox_m1ref_directed","chatterbox_eses_directed","chatterbox_eses_m1ref_directed") {
  .venv/Scripts/python.exe bench.py run $v --min-avail-mib 350
}
# the int8 record: $env:CHATTERBOX_INT8 = "1"; run chatterbox_default; rename its WAV/JSON to chatterbox_default_int8
.venv/Scripts/python.exe bench.py table
```

The guard kills the synthesis worker above 4,500 MiB peak working set, when system available memory falls below the `--min-avail-mib` value, or after 30 minutes. `chatterbox_m1ref_directed` first writes `output/voice_expressive/ref_supertonic_m1.wav` (Supertonic M1 reading the pulpo text from `experiments/tts_modern`), which the `m1ref` variants use as the cloning reference. Chatterbox is seeded per line (`torch.manual_seed(1000 + line)`); runs on another machine or thread count may still differ.

## How it would plug into `synthesizer()`

Not done: `src/` is outside this experiment. A sketch for the integrator:

```python
if v["engine"] == "chatterbox":  # code + weights MIT; outputs carry the Perth watermark
    tts = load_chatterbox_lowmem(...)            # the loader from bench.py, moved into src/
    if v.get("reference"):
        tts.prepare_conditionals(v["reference"])  # a licensed Spanish clip, ~10 s
    def speak(text, speed, emotion=None):         # speed is ignored: Chatterbox has no rate input
        e = {**v.get("emotion", {}), **(emotion or {})}
        torch.manual_seed(v.get("seed", 0))
        wav = tts.generate(text, language_id="es",
                           exaggeration=e.get("exaggeration", 0.5), cfg_weight=e.get("cfg", 0.5))
        a = wav.squeeze(0).numpy()
        return resample_poly(a, SR, tts.sr).astype(np.float32)   # tts.sr is 24 kHz
    return speak
```

`build()` would pass `ln.get("emotion")` from each `script.json` line, e.g. `{"exaggeration": 0.8, "cfg": 0.4}` for a hook and `{"exaggeration": 0.4, "cfg": 0.5}` for an explanation. Because the model can add or drop words, `build()` should compare the Whisper transcript of each line with its text (it already runs Whisper for captions) and regenerate a line with a new seed when they differ.
