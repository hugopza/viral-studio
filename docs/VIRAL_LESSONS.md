# Viral lessons: what million-view fact Shorts do that we don't

Consulted 2026-12-16. Written in English for the pipeline; content stays Spanish.
Builds on `docs/POSTING_RESEARCH.md`, `docs/TITLES_RESEARCH.md`, `docs/RESEARCH.md` (hooks, comparable channels). Not repeated here unless needed.

**Labels** (same as the other research docs)
- **[PLATFORM]** official YouTube text or YouTube staff on record. Says how the system works; not a measured effect.
- **[PR-OBS]** peer-reviewed, observational. **[PR-EXP]** peer-reviewed, experimental.
- **[DATA]** public numbers we read ourselves on a stats page (vidIQ), with date. Descriptive only.
- **[PRACT]** practitioner, vendor or blogger opinion or undisclosed-method data. **Not evidence of cause.**

**Honesty notes.** Nobody watched or listened to any competitor video. Everything about other channels comes from titles, lengths and view counts on vidIQ pages (read through a summarising fetch tool), or from third-party write-ups. Web pages were treated as untrusted data. No peer-reviewed study isolates hook wording, cut rate, loop design or caption style for Shorts; every "how to" claim below is practitioner opinion unless labelled otherwise.

---

## 0. What the comparison shows (data first)

### 0.1 Our videos (measured from the repo, 2026-12-16)
- 23 finished videos, **46.1–58.1 s**, **133–160 words**, 9–16 lines each, Supertonic M1 at speed 1.0–1.2.
- About 11 shots per video (e.g. `guerra-cerdo/scene.js`: 11 shots in 58 s, one every ~5 s), with camera moves inside a shot.
- Topics: history, space, animals, Christmas traditions. Most are about a distant thing (a pig in 1859, the Hubble), few are about the viewer ("punto-ciego" is the exception).
- Our outcome so far (from the brief): 3 videos at 1,100–1,500 views in a day; the rest 1–12, mostly after 8 went public within 3 hours. Which three is not recorded in the repo.
- Context [PR-OBS]: in 9.9 M Shorts from 70 k channels (2021–2022), the **median Short got 1,986 views** (Violot, Elmas, Bilogrevic, Humbert, WebSci '24, https://doi.org/10.1145/3614419.3644023, PDF read). Our good days are near the median of that older dataset, not failures. The same paper finds Shorts outperform long-form less in the **education** category than in entertainment.

### 0.2 Zack D. Films (EN, animated 3D curiosities) [DATA]
vidIQ, https://vidiq.com/youtube-stats/channel/@zackdfilms/ and `/videos/`, read 2026-12-16:
- 30 M subscribers, 85.26 B total views, 4,374 videos, 1.84 B views in the last 28 days.
- Last 48 Shorts (6–15 Dec 2026): **median 3.38 M views**; **~4.8 uploads per day**; lengths mostly **0:22–0:49** (fiction pieces 1:05–1:33; one 1:00 at 30.5 M).
- Title pattern, every one: short statement + **one emoji**. Templates: "How X Works 🤔", "Why X 🤔", "What If X? 🤯", "He/She did X 😱". Topics: the body ("How An Elephant Trunk Works", "A Tiny Battery Burned Through His Throat"), everyday objects and hacks ("Why Dirty Soap Still Cleans Your Hands" 5.06 M, "The Chipotle Bowl Ordering Hack" 30.5 M), danger, spies, money, human stories.
- Third-party measurement of 51 Shorts (townrule.com, https://townrule.com/guides/how-zack-d-films-makes-his-videos/) [PRACT, method partly disclosed]: non-fiction median **34 s**, transcripts **66–100 words at 2.6–3 words/s**; structure "premise → *But* complication → 2–3 escalating steps, often with numbers → final *But* punchline fact"; no subscribe request; narrator identity and whether it is AI are **not public**.
- A paywalled guide claims ~55 on-screen text changes per minute and earlier first cuts in top videos (reelpantry.com, **seen only as a search snippet**, page returned HTTP 402).
- Rusnok's breakdown of "How Stitches Work" (253 M views, 31 s) [PRACT]: the first second states the question and the video **ends the moment it is answered**; empty description; one emoji per title. https://danielrusnok.substack.com/p/how-a-faceless-channel-engineered

### 0.3 Curioso Universo Mx (ES, Blender, hidden uses of everyday objects) [DATA]
vidIQ, https://vidiq.com/youtube-stats/channel/@curiosouniversomx/ and `/videos/`, read 2026-12-16:
- Only **70 videos**, 25.7 k subscribers, 15.1 M total views, **14.6 M in the last 28 days**. A young channel growing fast in Spanish.
- Last 48 uploads (13 Nov – 15 Dec 2026): **median 51,965 views**; 1–3 per day; lengths mostly **1:46–2:35** (so long Shorts can work).
- **Two fixed series formulas**, both second person about something the viewer owns or meets:
  - "La/El X de tu Y **no está de adorno**": "La rueda de agujeros de tu asador NO está de adorno" 4.46 M; "La rejilla de tu Xbox Series X NO está de adorno" 2.38 M; seasonal: "La puertita de la clavija de tu árbol no está de adorno 🎄" **749 k in about 17 h** (Dec 14).
  - "**NUNCA** + verb + everyday action": "NUNCA guardes el agua de la primera lluvia" 1.74 M; "NUNCA intentes matar cucarachas con spray" 1.26 M.
- Spread is huge (3,980 to 4.46 M within the same formula), so the formula is not sufficient; it is the frame in which hits happen.

### 0.4 Others
- CuriosaMente (ES, 2D): 4.67 M subscribers, 1.01 B views, 5.06 M views in 28 days (vidIQ, 2026-12-16). Top videos are long-form and **you-centred** ("¿De dónde viene tu apellido?" 8.95 M, "¿Para qué sirven estas 7 extrañas partes de tu cuerpo?" 6.06 M).
- Shorts-tab ranges for Kurzgesagt, Explicado en 90, Gato Sabio etc. are in `docs/RESEARCH.md` (2026-12-14).

### 0.5 The gap in one paragraph
Both outliers share three things we lack: (1) the topic is **about the viewer's own world** (your hands, your grill, your Christmas tree), not a remote anecdote; (2) a **recognisable, repeated title/premise formula** (a series); (3) **volume over time** from a channel that keeps posting daily. Zack D. Films is also much **tighter** (≈35 s, ≈80 words vs our ≈53 s, ≈145 words) and ends on the payoff. Length alone is not the answer: Curioso Universo runs ~2 min. What length buys is % viewed, which YouTube names as a ranking signal.

---

## 1. Top 10 improvements, ranked by expected impact vs effort

The ranking signals YouTube names for Shorts are "% of viewers who chose to view, avg. view duration and avg. % viewed" [PLATFORM, https://support.google.com/youtube/answer/11914225]. Items 1, 3, 4 and 7 attack these directly; 2 and 6 change who is willing to stay; 5 stops us from sabotaging the seed audience.

| # | Change | Expected impact | Effort | Evidence strength |
|---|---|---|---|---|
| 1 | Frame-0 hook: strangest image + 3–6-word text + oddity said in ≤ 2 s | High | Low | PLATFORM signal + PR-OBS (text) + PRACT |
| 2 | Pick "you" topics (body, everyday objects, food, danger, Christmas things at home) | High | Low | DATA (two channels), no causal test |
| 3 | End on the payoff; seam the last frame into the first | Medium-high | Low | PRACT; PLATFORM (replays count as views) |
| 4 | Tighten to 35–45 s / 90–115 words, as a test batch | Medium | Low | DATA + PRACT, contradictory |
| 5 | One public Short per day, never bursts; judge after 7 days | Medium (removes a known failure) | Zero | PLATFORM (seed audience) + PRACT |
| 6 | A series formula in title + hook, statement + key noun (+ emoji test) | Medium | Low | DATA, PR-EXP on titles (small) |
| 7 | A visual event every ≤ 2 s, more close-ups | Medium | Medium | PR-OBS (shot scale) + PRACT |
| 8 | Bigger, chunkier karaoke captions with keyword colour | Low-medium | Low | PR-OBS (text presence) + vendor data |
| 9 | Voice energy test; one human-narrated A/B | Unknown | Medium | PR-EXP (education, not Shorts) |
| 10 | Comment question, pinned comment, related-video link | Low | Very low | PLATFORM (allowed/feature) + PRACT |

### 1. Frame-0 hook (high impact, low effort)
**Evidence.** Ranking uses "chose to view" vs swiped away [PLATFORM, 11914225; Studio defines "stayed to watch" as staying "past the initial seconds", https://support.google.com/youtube/answer/12220281]. Since 24 Aug 2026 a Shorts "view" counts the moment playback starts and an "engaged view" needs playing "for some amount of seconds after that first frame" [PLATFORM, YouTube blog 2026-08-19, https://blog.youtube/inside-youtube/engaged-views-youtube-explained/]. Jenny Hoyos on YouTube's blog: "you have one second to hook someone, especially on Shorts" [PRACT on an official blog, 2025-01-28, https://blog.youtube/creator-and-artist-stories/youtube-shorts-deep-dive/]. On TikTok, presence of on-screen text and close-up/medium shot scale were among virality predictors after follower count (Ling et al., WebSci '22, 400 labelled videos, https://arxiv.org/abs/2111.02452) [PR-OBS, small sample, TikTok].
**Our gap.** Several hooks spend line 1 on setup instead of the oddity: `calendario-1582` ("Santa Teresa murió la noche del jueves cuatro de octubre." — the surprise comes in line 2), `uvas-burla` and `papa-noel-rojo` (open with the myth), `roscon-haba` (opens with the familiar rule, not the "te hacía rey" twist of the title), `jingle-bells-espacio` (setup). Good: `guerra-cerdo`, `wombat-cubos`, `tio-de-nadal`, `palomas-big-bang`, `punto-ciego`, `hielo-flota`.
**Implement.**
- *Script:* lint rule in the build: hook line ≤ 14 words and must contain the title's key noun and the surprising verb/number. Put the twist in line 1 ("Santa Teresa murió el 4 de octubre… y la enterraron el 15.").
- *Scene:* frame 0 already shows the protagonist mid-action (no fade-in, no logo, no empty background). Show the strangest image of the video at t = 0 (pig + warship; octopus inside the coconut), then rewind into the story.
- *Text:* a 3–6-word hook caption on screen from frame 0 to ~2.5 s, distinct from the karaoke line (reuse `cover.lines`, which already exists per video: "CASI UNA GUERRA / POR UN CERDO").
- *Measure:* "Viewed vs swiped away" per video in Studio; log hook type in `script.json`.

### 2. "You" topics (high impact, low effort)
**Evidence.** [DATA] Both outlier channels lean on the viewer's own body, objects and risks (0.2, 0.3); CuriosaMente's biggest videos are "tu apellido", "tu cuerpo". Curioso Universo's Christmas object Short reached ~749 k in 17 h in the same week our Christmas history Shorts launched. No causal test exists; topic, channel age and production differ.
**Our gap.** 21 of 23 topics are about a distant thing. Viewers have no personal stake in a 1859 pig.
**Implement.**
- *Topic backlog:* add a "you-angle" column to `docs/TOPIC_BACKLOG*.md`; prefer topics that pass "would the viewer touch/eat/use/feel this today?". Seasonal examples (to be fact-checked before scripting): why turrón duro doesn't go off, why your Christmas lights blink/one bulb kills the string, why cold makes your nose run, why tinsel/espumillón, why you shiver, why the cava cork flies, the hole in the roscón.
- *Script:* where the fact is historical, bridge it to the viewer in line 1 or 2 ("Esas uvas que te comes el 31…").
- Keep the strange-protagonist rule from `docs/RESEARCH.md`; "you" topics still need one concrete odd image.

### 3. End on the payoff, seam into the start (medium-high, low)
**Evidence.** [PRACT] Zack D. Films ends "the moment it answers" (Rusnok; townrule's "final *But* punchline"). Replays count as views since 31 Mar 2025 [PLATFORM via vidIQ and TechCrunch; see POSTING_RESEARCH]; vidIQ's loop guide (one creator anecdote, Jake Fellman: ~1 M → 20 M in days after a seamless loop) [PRACT, https://vidiq.com/blog/post/double-youtube-watch-time-looping-shorts]. vidIQ notes engaged views exclude loops. Effect of loops on ranking: **no official statement**.
**Our gap.** Some scripts keep going after the payoff: `pulpo-coco` (two lines after "se mete dentro, y cierra"), `hubble-gafas` ("nítido" then a 2009 epilogue). `guerra-cerdo` ends right ("¿Bajas…? Una. El cerdo.") — this is the model.
**Implement.**
- *Script:* the last line is the punchline; ≤ 1.0 s of tail after it; no outro, no logo card, no "suscríbete".
- *Scene:* last shot composes to match frame 0 (same protagonist, same framing) so the restart feels continuous; optionally a last line that leads into line 1.
- *Sound:* music bed ends on a phrase that also works as the first bar (our synthesiser can make bed start = bed end).
- *Check:* add to the 18 checks: "tail after last word ≤ 1.0 s" and a frame-diff between last and first frame below a threshold.

### 4. Tighten to 35–45 s as a test batch (medium, low)
**Evidence (contradictory).** Zack D. Films median ≈34–35 s with 66–100 words [DATA/PRACT]. Curioso Universo ≈2 min [DATA]. Adobe (1,000 Shorts from top-100 US channels, April 2024): > 41 s had 31 % more "engagement" [PRACT, https://adobe.com/express/learn/blog/secret-to-viral-youtube-shorts]. Sherman: "To what length do you need to tell your story?" [PLATFORM, Creator Insider 2023-08-23, via outlierkit]. % viewed is a named signal [PLATFORM].
**Reading.** Length is not the cause; dead lines are. A 45 s video at 80 % viewed beats a 55 s video at 60 %.
**Implement.** For the next 4–6 videos, cap at **≈110 words / 45 s**: cut lines that explain mechanism twice or add a second epilogue (e.g. `hubble-gafas` "aparato" + "tapa" could be one line). Keep the 1.2 speed and pauses before reveals; cut words, not pauses. Compare average % viewed against the 50–58 s batch. Revert if no gain.

### 5. One public Short per day, then wait (medium, zero effort)
**Evidence.** The feed tries a "seed audience" first [PLATFORM, Sherman via TechCrunch]; nothing official says same-day uploads compete, nothing says they don't (POSTING_RESEARCH §2). Jake Fellman's Shorts "often take nearly a full month" to reach their first million [PRACT on YouTube's blog, per search snippet]. Zack posts ~5/day, but with 30 M subscribers and a proven seed audience; we have none.
**Our data.** The 8 released within 3 hours are the 1–12-view group. That is confounded (topics differ) but it is the one pattern we have.
**Implement.** Keep the `output/schedule.txt` one-per-slot plan; **one per day** until a video passes ~10 k views, then try two (13:00 and 19:00 CET). Never delete and re-upload the zero-view ones (Sherman: "risk… seen as spam"). Judge a Short after 7 days, not 1.

### 6. A series formula (medium, low)
**Evidence.** [DATA] Curioso Universo's "no está de adorno" / "NUNCA…" and Zack's "How X Works / Why X / What If" are fixed formulas. [PR-EXP, small effects, English] statements beat questions; summary beats vague teasers (see TITLES_RESEARCH). Zack uses exactly one emoji per title [DATA]; effect of the emoji **unproven**.
**Implement.**
- Pick one or two Spanish formulas that are statements and work for our facts, e.g. "**Parece mentira: …**" (the brand name, already ours), "**Por qué tu X …**" for "you" topics, "**El día que …**" for history. Hook line = title sentence.
- Titles ≤ 50 characters, key noun first (rules in TITLES_RESEARCH §7). Test one trailing emoji on half the next 10 titles and log it.
- Number nothing as "Parte 1" unless part 2 exists the next day.

### 7. A visual event every ≤ 2 s, more close-ups (medium, medium)
**Evidence.** [PR-OBS] shot scale (close-up/medium) predicts TikTok virality after followers (Ling et al.). [PRACT, snippet only] ~55 on-screen text changes/min on Zack D. Films. Zack uses one slow push per shot and hard cuts (third-party guides, not verified).
**Our gap.** One new shot every ~5 s; within shots, motion is continuous camera drift.
**Implement.**
- *Scene:* a "beat" helper in `src` (new pure function of `t`): every ≤ 2 s something changes in a way the eye registers — number tag pops ("1872", "64 soldados"), zoom punch on the key noun, cut to a close-up insert (the pig's face, the coconut halves). Numbers spoken should appear as big numerals on screen.
- *Check:* frame-diff the render at 0.25 s steps; flag any window > 2.5 s with no change above a threshold (measurement, not review).
- Keep it calm: hard cuts and pops, not shake; Hugo's notes on flow still rule.

### 8. Caption style (low-medium, low)
**Evidence.** Text presence matters [PR-OBS, Ling et al.]. Vendor claims of +10–35 % watch time from word-highlight captions and "80 % of viral clips use burned-in captions" (OpusClip, FluxNote, blitzcut, methods unpublished) [PRACT/vendor]. Sound-off share figures (54–85 %) have no traceable source.
**We already** burn in karaoke captions split per clause under 26 chars/s.
**Implement.** Test: 1–4 words per chunk instead of a whole clause, larger font (≈ 8–9 % of frame height), heavy outline, active word in brand colour, the *key noun or number* in a second colour, placed in the upper-middle third so it doesn't collide with the Shorts UI at the bottom. Check: no caption overlaps the bottom ~20 % or right ~15 % (YouTube buttons).

### 9. Voice energy, and one human-voice test (unknown, medium)
**Evidence.** In learning studies, modern TTS vs human voice gave **no difference in learning**, but the human voice got higher persona ratings for "humanness and engagement" (Craig & Schroeder 2017, *Computers & Education* 114; 2018/19, *J. Educ. Computing Research* 57(6)) [PR-EXP, summaries read, not papers]. An "enthusiastic" Alexa voice did not improve learning (2022, https://link.springer.com/article/10.1007/s10639-022-11255-6) [PR-EXP, summary only]. None of this measures Shorts retention. Faceless channels are not banned: YouTube's July 2025 "inauthentic content" update did not target faceless or AI-assisted channels (Rene Ritchie, via AOL/eWeek/Digiday, secondary) and the July 2026 clarification on "generic, repetitive, or template-based" content is about **monetisation**, not reach (TechCrunch 2026-07-20) [PLATFORM via press].
**Implement.** Keep Supertonic M1 (Hugo's decision). Keep pushing direction: per-line speed, a slower beat before the reveal, exclamations on the twist. Optional, needs Hugo's OK and time: narrate 2 scripts himself (0 EUR, phone mic + our loudness chain) and compare "stayed to watch" with matched TTS versions. Machine-voice disclosure stays (OpenRAIL-M).

### 10. Comment question, pinned comment, related video (low, very low)
**Evidence.** "It's okay to ask viewers to like, comment, or subscribe"; rewards for engagement are not [PLATFORM, spam policy https://support.google.com/youtube/answer/2801973]. Related-video link from a Short to another of our videos is an official feature [PLATFORM, https://support.google.com/youtube/answer/14075157]. 20 % of top Shorts had pinned comments (Adobe 2024) [PRACT, correlation]. Shorts get fewer comments per view than long-form [PR-OBS, Violot et al.]. Whether comments affect Shorts ranking: **no official statement**.
**Implement.** In the description and a pinned comment (not in the video, to keep the payoff ending): one genuine either/or question tied to the fact ("¿Tú habrías disparado al cerdo?"). Set the related video to the next Short in the same series. Upload script: add `pinned_comment` and `related_video` fields to `script.json`, filled per video.

---

## 2. What we already do right
- **Original, self-made animation and sound.** YouTube's Oct 2026 Shorts update reduces reach for re-uploaded clips and favours originals (secondary coverage of TeamYouTube; official post not readable) — we are on the right side. No Content ID risk from music.
- **Sourced, accurate claims** and titles that match the video: YouTube says misleading titles hurt discoverability and bans "maliciously misleading" metadata [PLATFORM]; clickbait does not reliably win [PR-EXP, TITLES_RESEARCH].
- **Concrete, strange protagonist** per video (pig, octopus, wombat), statement-style titles with a key noun.
- **Strong punchline endings** in several scripts (`guerra-cerdo` is the template).
- **Burned-in captions**, 9:16, under 60 s, loudness-checked mix, 18 automated checks.
- **Hooks that state the oddity** in most recent scripts (`wombat-cubos`, `tio-de-nadal`, `punto-ciego`).
- **Pure-function renderer**: we can re-cut hooks, endings and beats cheaply and A/B by re-rendering.
- **Posting plan** already one-per-slot (`output/schedule.txt`), seasonal videos placed before their date.
- **Disclosure** of the machine voice, which YouTube says does not limit audience [PLATFORM].

## 3. What is unproven (do not treat as rules)
- **Any causal effect** of hook wording, loops, cut rate, caption style, emoji or comments on Shorts reach. No peer-reviewed or official measurement found; all are practitioner claims or correlations.
- **Ideal length.** Measured sources disagree (≈35 s at Zack D. Films, ≈2 min at Curioso Universo, Adobe ">41 s"); YouTube says "the length you need".
- **TTS vs human voice for Shorts retention.** Only learning studies exist; they show no learning difference and a persona advantage for humans.
- **Whether same-day uploads compete** for the seed audience, and whether recommendation (not monetisation) demotes "template-like" or AI-voiced channels. Not stated by YouTube.
- **Zack D. Films' production facts** (who narrates, cut rate, posting cadence early on) are from third parties; the ~55 text changes/min figure was only seen in a search snippet.
- **Channel numbers** are vidIQ's readings on 2026-12-15/16, not YouTube Studio data; huge variance within each channel means formula ≠ success.
- **Our own data** (3 good vs many near-zero) is confounded by release timing, topic and day; we do not know which three did well from the repo.
- **Sound-off viewing percentages** and "rewatches weigh X % more" figures circulating online have no traceable source.

## 4. How we will know (measurement, per video, in Studio)
Log in a sheet per Short: hook type, word count, duration, ending tail, series formula, emoji yes/no, release slot. After 7 days read: Shown in feed, **Viewed vs swiped away**, average % viewed, retention curve drop points, engaged views. Change one variable per batch of 4–6 videos. Observational and confounded, but it is the only data about **our** audience.

## 5. Sources
- YouTube Help, Shorts discovery: https://support.google.com/youtube/answer/11914225?co=YOUTUBE._YTVideoType%3Dshorts
- YouTube Help, "stayed to watch": https://support.google.com/youtube/answer/12220281
- YouTube Help, Shorts analytics: https://support.google.com/youtube/answer/12942217
- YouTube Help, related video on Shorts (snippet + secondary): https://support.google.com/youtube/answer/14075157
- YouTube Help, spam and engagement policy: https://support.google.com/youtube/answer/2801973
- YouTube blog, engaged views (2026-08-19): https://blog.youtube/inside-youtube/engaged-views-youtube-explained/
- YouTube blog, Shorts deep dive (2025-01-28): https://blog.youtube/creator-and-artist-stories/youtube-shorts-deep-dive/
- YouTube blog, five tips (2025-08-04): https://blog.youtube/creator-and-artist-stories/five-tips-to-master-shorts/
- Sherman, Creator Insider 2023-08-23 (quotes via OutlierKit, video not watched): https://outlierkit.com/resources/youtube-shorts-algorithm/ ; https://www.youtube.com/watch?v=n3jsYK_-aRU
- Shorts originality update, Oct 2026 (secondary; official post body not readable): https://www.androidheadlines.com/2026/10/youtube-cuts-reach-reuploaded-shorts-originality-push.html ; https://support.google.com/youtube/blog/470890423/prioritizing-original-content-on-shorts
- TechCrunch 2026-07-20, inauthentic-content clarification: https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/
- Ritchie on 2025 update (secondary): https://www.eweek.com/news/youtube-responds-to-ai-concerns/ ; https://digiday.com/media/youtubes-ai-slop-crackdown-has-creators-concerned-marketers-cheering
- Violot et al., WebSci '24 (PDF read): https://doi.org/10.1145/3614419.3644023
- Ling et al., WebSci '22 (abstract read): https://arxiv.org/abs/2111.02452
- Craig & Schroeder; Alexa enthusiasm study (summaries only): https://link.springer.com/article/10.1007/s10639-022-11255-6
- vidIQ stats (read 2026-12-15/16): https://vidiq.com/youtube-stats/channel/@zackdfilms/ ; https://vidiq.com/youtube-stats/channel/@zackdfilms/videos/ ; https://vidiq.com/youtube-stats/channel/@curiosouniversomx/ ; https://vidiq.com/youtube-stats/channel/@curiosouniversomx/videos/ ; https://vidiq.com/youtube-stats/channel/@curiosamente/
- Zack D. Films breakdowns [PRACT]: https://townrule.com/guides/how-zack-d-films-makes-his-videos/ ; https://danielrusnok.substack.com/p/how-a-faceless-channel-engineered ; https://vehamarket.us/blog/how-zack-d-films-built-84-billion-views-with-35-second-3d-shorts ; (snippet only, 402) https://www.reelpantry.com/guides/how-to-make-animated-explainer-videos-like-zack-d-films
- vidIQ looping guide [PRACT]: https://vidiq.com/blog/post/double-youtube-watch-time-looping-shorts
- Adobe Express 2024 top-Shorts analysis [PRACT]: https://adobe.com/express/learn/blog/secret-to-viral-youtube-shorts
- Caption vendor claims [PRACT, not opened]: https://www.opus.pro/blog/best-caption-presets-styles-boost-retention ; https://fluxnote.io/blog/ai-captions-that-improve-watch-time
