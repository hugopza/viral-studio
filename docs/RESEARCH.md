# Research (consulted 2026-12-14)

## Comparable channels
Public figures read from each channel's Shorts tab on 2026-12-14: the first 10 Shorts listed per channel. Views are whatever YouTube displayed. **Not collected:** publish dates, retention, revenue, likes. Nobody watched the videos, so nothing here describes their pacing or sound.

| Channel | Format (own description or title) | Views on those 10 Shorts |
|---|---|---|
| [Zack D. Films](https://www.youtube.com/@zackdfilms/shorts) (EN) | animated curiosities | 3.9 k to 28 M, most over 1 M |
| [Kurzgesagt](https://www.youtube.com/@kurzgesagt/shorts) (EN) | 2D science | 275 k to 1.5 M |
| [Curioso Universo Mx](https://www.youtube.com/@CuriosoUniversoMx/shorts) (ES) | Blender, hidden uses of everyday objects | 7.3 k to 852 k |
| [CuriosaMente](https://www.youtube.com/@CuriosaMente/shorts) (ES) | 2D, history and science | 13 k to 236 k |
| [Explicado en 90](https://www.youtube.com/@Explicadoen90/shorts) (ES) | 3D stories | 1.1 k to 18 k |
| [Gato Sabio](https://www.youtube.com/@GatoSabio-f9p/shorts) (ES) | science questions | 2 to 2.4 k |
| [CuriosaMenteHumano](https://www.youtube.com/channel/UChFwuYzkVhDzYiM1OCzKqIA/shorts) (ES) | stickman | 12 to 1 k |
| [Yurem Curioso](https://www.youtube.com/@YuremCuriosoMX/shorts) (ES, 14 subscribers) | "¿Por qué...?" questions | 0 to 10 |

Observed: the same generic question ("¿Por qué las nubes flotan...?") appears on channels with almost no views. Channel age and size confound everything, so this is not evidence of cause.

Hypotheses to test later: (1) one concrete, strange protagonist beats a generic "why" question; (2) a visual joke per sentence holds attention better than illustrating the sentence; (3) an ending that matches the first frame earns replays.

## Technology decisions
| Area | Choice | Why | Rejected, and why |
|---|---|---|---|
| Animation | Canvas 2D in headless Chromium, `draw(t)` pure function, frames piped to FFmpeg | Claude and Codex proposed deterministic Chromium independently. ~170 s for 49 s of 1080p30 on this laptop, no licence, agents can write new scenes as code | Remotion: free for individuals and companies up to 3, no need yet. Manim: for diagram-led episodes. Blender: see `experiments/blender/` |
| Voice | Kokoro v1.0 `em_alex` (provisional) | Whisper heard all test words correctly; RTF 0.9 to 2.4 | Piper `davefx`: heard as "abugan" for "arrugan". Qwen3-TTS 0.6B: RTF 21. Chatterbox: estimated over 6 GB. Supertonic 3: fast, still a candidate |
| Word times | faster-whisper small on each line, matched to the script | times come from the real audio | |
| Music, SFX | synthesised by `src/studio/sound.py` | no third-party rights | |

## Licences
| Item | Code | Weights or data |
|---|---|---|
| Kokoro v1.0 | Apache-2.0 (kokoro-onnx: MIT) | Apache-2.0; part of the training data is CC BY, source table **not reviewed in full** |
| espeak-ng (phonemes, used by Kokoro) | GPL-3.0, runs locally, not redistributed | |
| Whisper small / faster-whisper | MIT | MIT |
| Supertonic 3 (narration from cut 2) | MIT | OpenRAIL-M; asks to disclose machine-generated content |
| Lilita One | SIL OFL 1.1, `assets/fonts/LilitaOne-OFL.txt` | |
| Drawings, music, SFX | ours | |

## Platforms
- YouTube asks to disclose *realistic* AI content; "Creators don't need to disclose non-realistic content that's made with AI" ([source](https://support.google.com/youtube/answer/14328491)). Nothing found specifically about TTS.
- YouTube does not monetise "content that is repetitive or mass-produced", naming AI content from "generic or unoriginal templates" ([source](https://support.google.com/youtube/answer/1311392)). Hence new scenes per topic.
- TikTok requires labels on realistic-looking AI content ([source](https://www.tiktok.com/community-guidelines/en/integrity-authenticity)). API posts from unaudited clients stay private ([source](https://developers.tiktok.com/doc/content-posting-api-get-started/)), so start with manual upload.

## Hooks: what the evidence says (subagent, 2026-12-15)
No peer-reviewed study isolates what to say or show in the first seconds of a short video. What exists:
- TikTok's official ads guidance: hook in the first 6 s, "introduce your content proposition in the first 3 seconds", use text overlays. Unquantified. https://ads.tiktok.com/help/article/creative-best-practices?lang=en
- YouTube defines "stayed to watch" (past the first seconds of a Short) but publishes no benchmark or hook advice. https://support.google.com/youtube/answer/12220281
- Mukherjee, Dutta & De Bruyn (2022), J. Acad. Marketing Science 50(3): clickbait headlines raised perceived missing information but got fewer shares in a field study of 19,386 articles. Headlines, not video. https://pmc.ncbi.nlm.nih.gov/articles/PMC8799425
- Loewenstein (1994) information-gap theory supports opening a question; not tested on video hooks (papers not read, summaries only).
Working rules: state the premise in the first sentence; open a question the video answers; keep the promise; on-screen text that adds context instead of repeating the narration; then compare "stayed to watch" between variants in YouTube Studio.
