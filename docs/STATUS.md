# Status and decisions (single source of truth)

Updated 2026-12-15. Phase 1: Hugo watched cut 1, liked the story, asked for a stronger hook and another voice. Cut 2 done. Public repo: https://github.com/hugopza/viral-studio

## Who did what
| Work | By |
|---|---|
| Topic choice (octopus), independent engine opinion, sound module and its tests, modern TTS benchmark, critical review of cut 1, Blender variant | Codex CLI 0.170, `gpt-6.2-sol` |
| Script and sources, engine, rig, choreography, voice and timing, renderer, checks, integration | Claude Opus 5.5 |

## Decisions
- Canvas 2D in headless Chromium, not Remotion: both agents reached it independently. Revisit if iteration in an editor becomes the bottleneck.
- Voice: Supertonic 3 `M4` at speed 1.12 (final line 1.02), provisional until Hugo listens. Tasting of 11 voices with the new hook: `experiments/tts/tasting.py` -> `output/voice_tasting/` (report.md). Every Kokoro voice lost the question in "¿Ves este coco?" (Whisper heard "Es este coco"); M4 was the only one transcribed word for word. Supertonic weights are OpenRAIL-M: each published video must disclose that the voice is machine-generated.
- Hook (cut 2): "¿Ves este coco? Pues mira quién lo lleva. Un pulpo, con la casa a cuestas." A bare stack of shells; the octopus peeks out on "Pues", arms come out on "quién", it walks on "pulpo". Codex ranked this reveal first and advised against opening on the closed sphere (it would spoil the danger payoff).
- Repo authors use the GitHub noreply address, not a personal email.
- No framework, database, dashboard or permanent agents yet.

## Review of cut 1 (Codex: FIX FIRST)
Applied: both halves visible from frame 0; exactly eight arms, gestures reuse them; arms hold both shells until they close; tighter shots of the exposed body and the question; "¡Sin protección!" instead of "0 %"; "Lo han filmado en Indonesia" instead of "Vive en"; Julian Finn named; zero-length word, cache key and shot-coverage bugs.
Not applied: rewriting the hook (loses the joke) and removing the tools gag (the octopus throws them away).

## Known limits
- **Nobody has listened to the audio or watched the film in motion.** Agents reviewed still frames and measurements.
- The 2009 paper itself was not read (HTTP 403, and an author copy with a broken certificate). Codex cited a page of it but could not reopen it, so those citations were discarded. Claims rest on the Cell Press release, CORDIS, National Geographic and NBC.
- Whisper hears "se lleva a la casa" in the hook and "Julian Fane" for "Finn": check both by ear.
- `tests/test_sound.py` was written and run by Codex (5 of 5, as it reported); Claude has not run it.
- One topic does not prove the engine generalises. Sea, octopus, shells, fish and diver are reusable; another topic needs new drawings.

## Waiting for Hugo
1. Art direction: this 2D style, or the 3D variant.
2. Voice.
3. Channel name. Checked 2026-12-15 by a subagent (handle pages, no accounts created): "Pues Mira" (@puesmira free on YouTube, taken on TikTok; @puesmiratv free on both), "Mira Quién Lleva" (free on both), "Dato Majara" (free on both). Not a trademark search.

## Next
Two more topics in different worlds (for instance one historical, one about the human body) to find out what really is reusable, before automating topic discovery.

## Measurements, cut 2 (2026-12-15)
50.8 s, 18 of 18 checks, -14.0 LUFS, voice 15.6 dB above the bed, fastest caption 24.4 chars/s. Whisper match per line 0.93 to 1.0. Build 4 min 16 s. Nobody has listened to it yet.

## Measurements, cut 1 (2026-12-14)
50.5 s, 1080x1920, 30 fps, H.264 + AAC, -13.9 LUFS, -1.3 dBTP, voice 15.7 dB above the bed, 18 of 18 checks. Phases: voice 77 s, render 150 s, sound 6 s, mux and checks 9 s. Incremental cost 0 EUR. Codex calls: 6 (5 useful; the sixth could not reopen the paper).
3D variant of the first 3.67 s (Codex, EEVEE): 5.4 s per frame against about 0.1 s in 2D; a 50 s film would take over 2 h. Its author also recommends 2D.
