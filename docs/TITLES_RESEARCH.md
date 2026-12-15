# Titles research: what the evidence says, and what it means for our Shorts

Consulted 2026-12-15. Research in English; proposed titles in Spanish.
Every quote below was read by Claude on the page or PDF named, unless marked otherwise. Pages that could not be opened are listed in "Not verified".

**Evidence labels**
- **[PR-EXP]** peer-reviewed, randomized (A/B tests or controlled experiment): the strongest kind we have.
- **[PR-OBS]** peer-reviewed, observational or correlational.
- **[PLATFORM]** official YouTube or TikTok guidance. It is authoritative about how the platform works, but it is not a measured effect.
- **[PRACT]** practitioner or vendor analysis, not peer-reviewed. This is opinion or correlation and is **not evidence** of cause.

---

## 1. Headline A/B tests (Upworthy)

### 1.1 The Upworthy Research Archive [dataset, PR]
Matias, Munger, Aubin Le Quere, Ebersole (2021), *Scientific Data* 8:195. https://www.nature.com/articles/s41597-021-00934-7

> "This archive records the stimuli and outcome for every A/B test fielded by Upworthy between January 24, 2013 and April 30, 2015. In total, the archive includes 32,487 experiments, 150,817 experiment arms, and 538,272,878 participant assignments."

> "Each experiment tested variations in a headline and image “package,” recording how many randomly-assigned viewers selected each variation."

Caveats from the paper: the outcome is clicks on a package on a US website between 2013 and 2015, not watch time. Packages were "sometimes placed at the bottom of a page, outside the initial phone or desktop viewscreen". Upworthy's house style was itself clickbait.

### 1.2 Robertson et al. (2023), "Negativity drives online news consumption" [PR-EXP]
*Nature Human Behaviour* 7:812–822. https://www.nature.com/articles/s41562-023-01538-4

> "we conducted our analyses using a series of randomized controlled trials ( N = 22,743). Our dataset comprises ~105,000 different variations of news stories from Upworthy.com that generated ∼5.7 million clicks across more than 370 million overall impressions."

> "For a headline of average length (14.965 words), this implies that for each negative word, the CTR increases by 2.3%." … "for each positive word in a headline of average length, the CTR decreases by 1.0%."

On emotions (NRC lexicon):
> "A one standard deviation increase in sadness increases the odds of a user clicking the headline by 0.7%, while a one standard deviation increase in joy or fear decreases the odds of a user clicking on a headline by 0.9% and 0.7%, respectively."

Anger was not significant. The authors' own limitation:
> "Upworthy differs from more traditional news sources due to its use of ‘click-bait’ headlines."

**Effect size in plain words:** these are *relative* changes. At the dataset's median CTR of about 1.07%, +2.3% moves it to about 1.09%. The effect is real and pre-registered, but small.

### 1.3 Gligorić, Lifchits, West, Anderson (2023), registered report [PR-EXP]
*PLoS ONE* 18(3): e0281682. https://doi.org/10.1371/journal.pone.0281682. Data: the Upworthy archive.

Confirmatory results (pre-registered, α = 0.01):
- Negative-emotion words: "positively associated with headline success (β = 0.18, p = 1.61x10 -14 )".
- Positive-emotion words: no evidence of an effect at the pre-registered level.
- Length: "length is positively associated with headline success (β = 0.07, p = 7.57x10 -8 )". These are English web headlines of about 15 words; see the YouTube truncation guidance below.
- Readability: no significant effect.
- Generality: "We find evidence in support of H5a (β = 0.12 …)", meaning indefinite articles ("un/una") help.
- First-person singular pronouns help (β = 0.24); first-person plural pronouns hurt (β = −0.15).
- **Predictability is low:**
> "the accuracy is significantly higher compared to the random baseline, we note that it is still low, i.e., 54% for all pairs, and less than 60% even for the pairs with the largest difference in the actual click-through rate."

> "identifying better headlines based on linguistic features is an inherently hard problem, not merely a sample size issue."

### 1.4 Banerjee and Urminsky, "The Language That Drives Engagement" [PR-EXP]
*Marketing Science* 44(3):566–592 (2025), https://doi.org/10.1287/mksc.2021.0018. The published abstract was read only as a summary (IDEAS/RePEc): textual cues from research and industry advice do affect clicks, but that advice "does not always provide useful guidance". The open 2021 working paper (https://home.uchicago.edu/ourminsky/Banerjee_Urminsky_Headlines.pdf) says verbatim:
> "the prior research does not provide useful guidance as to the direction of the effects"

That version is marked "PRELIMINARY RESULTS FROM AN EXPLORATORY DATASET". I did not read the published version's specific effect sizes, so none are quoted.

---

## 2. Curiosity gap and clickbait

### 2.1 Loewenstein (1994) [PR, theory/review]
"The Psychology of Curiosity: A Review and Reinterpretation", *Psychological Bulletin* 116(1):75–98. The abstract was read from the scanned PDF (https://www.andrew.cmu.edu/user/gl20/GeorgeLoewenstein/Papers_files/pdf/PsychofCuriosity.pdf):
> "The new account interprets curiosity as a form of cognitively induced deprivation that arises from the perception of a gap in knowledge or understanding."

This is a theory, not a headline test. It explains *why* a gap can pull, but it gives no effect size for titles.

### 2.2 Scacco and Muddiman (2020), "The curiosity effect" [PR-EXP + field]
*New Media & Society* 22(3):429–448. https://doi.org/10.1177/1461444819863408. Abstract via Crossref:
> "summary headlines heighten perceptions of headline information adequacy, which increase expectations that an article will provide clear information, which in turn increase anticipated audience engagement with news compared to some curiosity headlines. Study 2 determines that individuals’ selection behavior on nine local newspaper websites also favors summary headlines."

Molina et al. (below) describe this field analysis as covering "5288 headlines". The curiosity styles tested were questions and forward-referencing.

### 2.3 Molina, Sundar, Rony, Hassan, Le, Lee (2021), CHI '21 [PR-EXP]
"Does Clickbait Actually Attract More Clicks? Three Clickbait Studies You Must Read." https://pike.psu.edu/publications/chi21.pdf
> "Studies 1 and 2 revealed that clickbait did not generate more curiosity than non-clickbait."

Study 3 found "a slight preference for a few clickbait characteristics (demonstrative adjectives, "wh" words, and listicles)" in sharing data, with caveats.

### 2.4 Kuiken, Schuth, Spitters, Marx (2017) [PR-OBS]
"Effective Headlines of Newspaper Articles in a Digital Environment", *Digital Journalism* 5(10):1300–1314. https://pure.uva.nl/ws/files/20924776/Effective_Headlines_of_Newspaper_Articles_in_a_Digital_Environment.pdf

Setting: Dutch Blendle newsletters, 1,836 items, Aug 2015 to Apr 2016. Editors rewrote headlines and the authors compared rewritten with original headlines. **This is not randomized.** The rewrite was not assigned at random, and the authors tested features with Mann–Whitney tests. Results, verbatim from Table 5 (performance = log-ratio of actual vs expected clicks, "percentage points" difference):
- H1 longer headlines (>50 characters): p = 0.297, **no effect**.
- H2 shorter words (≤7 characters per word): **+33**.
- H3 question: significant, but in the wrong direction. "headlines that do not contain a question achieve better results" (−17).
- H6 signal words such as "wat" (what) and "waarom" (why), i.e. forward reference: **+16**.
- H7 personal or possessive pronouns: **+25**.
- H9 negative sentimental words: **+17**.
- H10 contains a number: p = 0.202, **no effect**.
- Prediction: "None of the regression models performed significantly better than the baseline".

The study is in Dutch, so it is the closest thing to non-English evidence we have.

### 2.5 Craig, Tsang, Vijaykumar (2026), "The clickbait paradox" [PR-EXP, self-report]
*PLoS ONE*, DOI 10.1371/journal.pone.0361560. Read via the EurekAlert release (https://www.eurekalert.org/news-releases/1152366) and SMC Spain (https://www.sciencemediacentre.es/node/8320). The paper itself was not opened, and the Northumbria portal returned 403.
> "Clickbait doesn't just fail to boost engagement – it actively reduces it" … "Strikingly, this cost falls hardest on accurate content".

The sample was 203 UK young adults; the two sources disagree on the age range (18–35 vs 18–31). The outcomes were rated credibility and willingness to engage, **not real clicks**. SMC experts call it hard to generalise.

### 2.6 Nickl, Moussaïd, Lorenz-Spreen (2025) [PR-OBS, style only]
"The evolution of online news headlines", *Humanities and Social Sciences Communications* 12:364. Read via the MPG release (https://www.mpg.de/24742557/journalism-online-headlines-shift-from-concise-to-click-worthy). The study covers about 40 million English headlines over two decades, which became longer, "more negative", and use more "how/what/why". It describes how headline style changed, **not what gets clicks**.

---

## 3. YouTube and Shorts: official guidance [PLATFORM]

**Thumbnail & title tips** (https://support.google.com/youtube/answer/12340300):
> "Make sure your title accurately represents the video. If not, viewers may stop watching, which can impact discoverability."
> "Viewers may only see part of your title. So aim to keep it short and put the most important words near the beginning."
> "Intriguing titles that spark curiosity and appeal to viewers who may not be looking for topic-specific content." vs "Searchable titles that clearly outline what to expect".

**Performance FAQ** (https://support.google.com/youtube/answer/141805). Avoid titles that are:
> "Deceiving, misleading, clickbaity or sensational: Misrepresents the content of the video" … "Loud: Uses ALL CAPS or !!!!! to overemphasize titles"

**Title limit** (https://support.google.com/youtube/answer/57404): "Video titles have a character limit of 100 characters".

**How Shorts are discovered** (https://support.google.com/youtube/answer/11914225, Shorts version):
> "Shorts are ranked based on performance and viewer personalization." … "Our systems use the signals for % of viewers who chose to view, avg. view duration and avg. % viewed to inform ranking."
> Search ranks on factors including "how well the metadata matches the viewers’ search".

**Shorts analytics** (https://support.google.com/youtube/answer/12942217): "How many chose to view … the percentage of times that viewers viewed your Shorts versus swiped away." None of these Shorts pages says anything about titles.

**A/B testing** (https://support.google.com/youtube/answer/16391400): "A/B testing is not available for Shorts." For long-form, "we optimize tests for overall watch time over other metrics, like click-through-rate."

**YouTube Blog, Shorts deep dive** (https://blog.youtube/creator-and-artist-stories/youtube-shorts-deep-dive/). This is a creator's opinion published on the official blog, so it counts as [PRACT]. Jenny Hoyos says: "Thumbnails are not important because 99.9% of the views are coming from the Shorts feed" and "you have one second to hook someone, especially on Shorts." The 99.9% figure is her claim, not YouTube data.

**TikTok** (https://newsroom.tiktok.com/en-us/how-tiktok-recommends-videos-for-you) lists "Video information, which might include details like captions, sounds, and hashtags" alongside user interactions. It gives no weights for them.

**What this means:** in the Shorts feed, the viewer sees the first second of the video before, or instead of, the title. The ranking signal YouTube names is "chose to view" versus swiped away, which the opening frame and hook line drive. The title matters for search (metadata match), the Home and Subs tabs, the channel page and shared links. **In the feed, our spoken and written hook is the real headline.** The title's job is to be accurate, searchable, and consistent with the hook.

---

## 4. YouTube-specific title studies

- No peer-reviewed study was found that causally tests YouTube title length, numbers, questions or capital letters against views. One peer-reviewed corpus study of clickbait features in YouTube titles exists (*Studia Communicationis*-type venue, 2022, https://reference-global.com/article/10.2478/sc-2022-0007). I did not open it, and per the search snippet it describes features without measuring views.
- [PRACT] vidIQ "title formulas" (https://vidiq.com/research/youtube-title-formulas-study/), which I did not open; this is from a search snippet only. It reports titles ending in a question at about 0.82× average views, correlational. This agrees in direction with Kuiken and Scacco, but it is **not evidence** of cause.
- [PRACT] Pew Research 2019 (keywords associated with views): correlational, older.

## 5. Spanish-language evidence
**None found.** I found no peer-reviewed A/B test of Spanish headlines or titles with click data. The Spanish work found was descriptive (linguistic analyses of clickbait in Spanish media) or a master's thesis (Amer Orfila 2018, UB; I did not open it). Everything above is English (Upworthy, US papers, UK) or Dutch (Kuiken), so applying it to Spanish is an assumption.

---

## 6. Strength of evidence (summary)

The best evidence, from Upworthy's randomized tests, is solid but narrow. It covers English web headlines from 2013 to 2015, clicks rather than watch time, with small effects: about +2% relative CTR per negative word, and positive words slightly negative. Even with all features combined, models pick the better headline only 54% of the time. Peer-reviewed experiments on curiosity or clickbait styles (questions, vague teasers) find they do **not** reliably beat informative headlines and can lose. Dutch observational data also find questions doing worse, and length and numbers showing no effect. For Shorts specifically, YouTube's own documentation says ranking runs on whether viewers choose to view and keep watching. Titles are mentioned only for search, and no study measures title effects on Shorts at all. Spanish-specific evidence does not exist.

---

## 7. Rules for our titles (checklist)

1. **True to the video, word by word.** Every noun and verb in the title must be backed by `sources.json`. No implied claims either: a "who heard X" type title must be literally true. [PLATFORM + PR-EXP: misleading titles are against guidance; clickbait does not reliably win and may cost trust]
2. **The surprising concrete thing goes in the first ~40 characters**, the whole title in ≤ 60 (the hard limit is 100). [PLATFORM: "put the most important words near the beginning"]
3. **State the oddity; withhold only the explanation.** Give a specific fact that opens a gap, such as "the pulpo carries cocos", and leave the *why* or *how* for the video. Avoid empty teasers like "no creerás…" or "esto…". [PR-EXP: summary beats vague curiosity headlines; Loewenstein for why the gap pulls]
4. **Prefer statements to questions.** [PR-EXP Scacco and Muddiman; PR-OBS Kuiken −17; PRACT vidIQ, same direction]
5. **Include one searchable key noun** a Spanish speaker would type: pulpo, Big Bang, Guerra del Cerdo. [PLATFORM: search ranks on metadata match]
6. **A real conflict or danger word may help a little** (guerra, peligro, baja, sin). Only use one if it is true, and do not stack them. Avoid gushing positive words (increíble, precioso). [PR-EXP Robertson, Gligorić: small effects]
7. **Short, plain words; no ALL CAPS, no "!!!", no emoji clutter. Use numbers only if the number is the surprise.** [PLATFORM "Loud"; PR-OBS Kuiken: short words +33, numbers n.s.]
8. **Title and hook line say the same thing.** In the feed, the first second of the video does the title's work, so put the effort there. We cannot A/B test Shorts titles, so we log the title style per video and compare "chose to view" and views across videos. Treat that as weak, confounded evidence. [PLATFORM: Shorts ranking signals; A/B not available for Shorts]

---

## 8. Proposed titles

Character counts include spaces. All claims are checked against each video's `sources.json`.

### 8.1 pulpo-coco. Current: "El pulpo que se lleva la casa a cuestas" (39)
The current title is true and concrete, but it does not mention cocos, the searchable and surprising noun.

| # | Title | Chars | Rule applied |
|---|---|---|---|
| A | El pulpo que carga cocos para esconderse después | 48 | Key nouns first (pulpo, cocos). States the oddity and leaves the *how* open (rules 2, 3, 5); "para luego" is in the script and supported by the claims `carry` and `assemble`. |
| B | Sin escondites en la arena, este pulpo trae el suyo | 51 | A true danger/lack framing ("sin escondites": `habitat`), as a statement (rules 4, 6). |
| C | Un pulpo pasea dos mitades de coco y se mete dentro | 51 | Indefinite "un" (Gligorić generality). Concrete action plus payoff (rules 3, 7). It says "mitades", not "cocos", to match `carry` ("coconut shell halves"). |

### 8.2 guerra-cerdo. Current: "La guerra que empezó por un cerdo" (33)
Caveat: no fighting happened. The hook itself says "casi entran en guerra", and NPS writes "war" in quotes. The name "Guerra del Cerdo" is the established one, so the current title is defensible, but "casi" is more exact.

| # | Title | Chars | Rule applied |
|---|---|---|---|
| A | EE. UU. y Gran Bretaña, casi en guerra por un cerdo | 51 | Matches the hook word for word (rule 8). Real conflict word (rule 6). Supported by `crisis`. |
| B | La Guerra del Cerdo: la única baja fue el cerdo | 47 | Searchable proper name first (rule 5). The surprise is a stated fact (`casualty`: "the only casualty was a pig"). |
| C | Un cerdo, unas patatas y casi una guerra | 40 | Short plain words, concrete nouns (rule 7). The gap is *how* potatoes lead to war (rule 3). Supported by `shot` and `crisis`. |

### 8.3 palomas-big-bang. Current: "Las palomas que oyeron el Big Bang" (34)
**Accuracy flag:** the pigeons did not "hear" anything. They were a suspected source of noise, and the noise remained after they were removed. Read literally, the title implies something the sources do not support, so rule 1 suggests replacing it.

| # | Title | Chars | Rule applied |
|---|---|---|---|
| A | Limpiaban caca de paloma y hallaron el eco del Big Bang | 55 | Same as the hook (rule 8). Concrete and surprising contrast. "Eco" is supported by `echo` (NASA COBE) and `pigeons`. |
| B | No eran las palomas: era el eco del Big Bang | 44 | Statement, with the searchable term at the end but within 44 characters (rules 4, 5). Supported by `remained` and `cmb`. |
| C | Una antena, dos palomas y el eco del Big Bang | 45 | Indefinite article, concrete list, short words (rule 7). Supported by `pigeons` ("A pair of pigeons") and `antenna`. |

None of these titles has been tested with viewers. They follow the evidence; they are not proven winners.

---

## 9. Not verified / limits
- The Robertson and Upworthy archive pages were read from the Nature HTML (curl). The Loewenstein abstract was read from a scanned PDF image.
- Banerjee and Urminsky (2025, published version): only a summary of the abstract was read; the quotes are from the 2021 working paper.
- Craig et al. (2026): the full paper was not read (press release and SMC only), and the two sources give different age ranges.
- Nickl et al. (2025): read via the MPG press release only.
- The YouTube clickbait corpus study (sc-2022-0007), vidIQ, Pew 2019 and the UB master's thesis were not opened; they are cited from search snippets only.
- YouTube Help pages were read through a summarising fetch tool, not the raw HTML. Help pages change over time.
- No source measures title effects on YouTube Shorts or TikTok specifically.

## 10. Sources
- Matias et al. 2021, Upworthy Research Archive: https://www.nature.com/articles/s41597-021-00934-7
- Robertson et al. 2023: https://www.nature.com/articles/s41562-023-01538-4
- Gligorić et al. 2023: https://doi.org/10.1371/journal.pone.0281682 ; https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0281682
- Banerjee & Urminsky 2025: https://doi.org/10.1287/mksc.2021.0018 ; https://ideas.repec.org/a/inm/ormksc/v44y2025i3p566-592.html ; working paper https://home.uchicago.edu/ourminsky/Banerjee_Urminsky_Headlines.pdf
- Loewenstein 1994: https://www.andrew.cmu.edu/user/gl20/GeorgeLoewenstein/Papers_files/pdf/PsychofCuriosity.pdf (DOI 10.1037/0033-2909.116.1.75)
- Scacco & Muddiman 2020: https://doi.org/10.1177/1461444819863408
- Molina et al. 2021 (CHI): https://pike.psu.edu/publications/chi21.pdf
- Kuiken et al. 2017: https://pure.uva.nl/ws/files/20924776/Effective_Headlines_of_Newspaper_Articles_in_a_Digital_Environment.pdf (DOI 10.1080/21670811.2017.1279978)
- Craig et al. 2026: https://www.eurekalert.org/news-releases/1152366 ; https://www.sciencemediacentre.es/node/8320 (DOI 10.1371/journal.pone.0361560)
- Nickl et al. 2025: https://www.mpg.de/24742557/journalism-online-headlines-shift-from-concise-to-click-worthy
- YouTube Help, Thumbnail & title tips: https://support.google.com/youtube/answer/12340300
- YouTube Help, Performance FAQ: https://support.google.com/youtube/answer/141805
- YouTube Help, Edit video settings (100-character limit): https://support.google.com/youtube/answer/57404
- YouTube Help, Shorts search and discovery tips: https://support.google.com/youtube/answer/11914225?co=YOUTUBE._YTVideoType%3Dshorts
- YouTube Help, Shorts content tab analytics: https://support.google.com/youtube/answer/12942217?co=YOUTUBE._YTVideoType%3Dshorts
- YouTube Help, A/B test titles and thumbnails: https://support.google.com/youtube/answer/16391400
- YouTube Blog, Shorts deep dive: https://blog.youtube/creator-and-artist-stories/youtube-shorts-deep-dive/
- TikTok Newsroom, How TikTok recommends videos: https://newsroom.tiktok.com/en-us/how-tiktok-recommends-videos-for-you
- (Not opened) vidIQ: https://vidiq.com/research/youtube-title-formulas-study/ ; YouTube clickbait corpus: https://reference-global.com/article/10.2478/sc-2022-0007
