# Research: Clever Hans, the horse that "did arithmetic" (working slug `caballo-hans`)

Consulted 2026-12-15. Research is in English; proposed lines are in Spanish. Chosen from `docs/TOPIC_BACKLOG.md` (row 3, listed there as `hans-listo`).

## Method

How the quotes were checked:
- **"Verbatim: yes"**: the page or plain-text file was fetched with curl, tags were stripped, and the sentence was found in the text.
- **"Wikipedia only"**: the claim was read on English Wikipedia (raw wikitext, curl) and no better source was read for it.

No quote comes from memory. Pfungst's book was read **only in the 1911 English translation** (Carl L. Rahn). The 1907 German original, *Das Pferd des Herrn von Osten (Der Kluge Hans)*, was not opened.

## Source types

- **[PRIMARY-TR]** English translation of the contemporary scientific report.
- **[PR]** peer-reviewed article.
- **[WIKI]** Wikipedia, used only to locate sources or flag disagreements.

## Short codes

- **[PF]** Oskar Pfungst, *Clever Hans (The Horse of Mr. Von Osten): A Contribution to Experimental Animal and Human Psychology*, trans. Carl L. Rahn, introduction by C. Stumpf, prefatory note by James R. Angell. New York: Henry Holt, 1911. Project Gutenberg #33936: https://www.gutenberg.org/cache/epub/33936/pg33936.txt [PRIMARY-TR]. Public domain (US, 1911). Contains, as supplements:
  - **[SEPT]** the Commission report of 12 September 1904 (Supplement II);
  - **[DEC]** Stumpf's report of 9 December 1904 (Supplement IV).
- **[LAP]** Lapuschkin, Wäldchen, Binder, Montavon, Samek, Müller, "Unmasking Clever Hans predictors and assessing what machines really learn", *Nature Communications* 10:1096 (online 11 March 2019). doi:10.1038/s41467-019-08987-4 , https://www.nature.com/articles/s41467-019-08987-4 [PR, open access, CC licence]
- **[SG]** Samhita & Gross, "The 'Clever Hans Phenomenon' revisited", *Communicative & Integrative Biology* 6(6):e27122 (2013). doi:10.4161/cib.27122 , https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3921203/ [PR, short commentary]
- **[LIT]** Lit, Schweitzer, Oberbauer, "Handler beliefs affect scent detection dog outcomes", *Animal Cognition* 14(3):387–394 (2011). doi:10.1007/s10071-010-0373-2 , PMID 21225441 (abstract read via PubMed E-utilities) [PR]
- **[WIKI]** "Clever Hans", English Wikipedia: https://en.wikipedia.org/wiki/Clever_Hans [WIKI]

---

## 1. What Hans seemed to do

Claim: in a Berlin courtyard, a horse answered questions in German by tapping his right forefoot: sums, fractions, the calendar, even spelling with a number code. Shows were free.

ES: «En un patio de Berlín, un caballo respondía preguntas dando golpes con la pezuña. Sumas, fracciones, fechas del calendario…»

- [PF]: "an exhibition which was given daily before a select company at about the noon hour in a paved courtyard surrounded by high apartment houses in the northern part of Berlin. No fee was ever taken."
- [PF]: "His chief mode of expression was tapping with his right forefoot."
- [PF]: "The four fundamental processes were entirely familiar to him. Common fractions he changed to decimals, and _vice versa_".
- [PF]: "\"How much is 2/5 plus 1/2?\" Answer: 9/10. (In the case of all fractions Hans would first tap the numerator, then the denominator; in this case, therefore, first 9, then 10)."
- [PF]: "\"If the eighth day of a month comes on Tuesday, what is the date for the following Friday?\""
- [PF] footnote E: "All examples mentioned are cited from extant works of various observers." So these are what observers *reported*, not what Pfungst measured.
- [PF] on the horse: "a Russian trotting horse", managed "not by means of the whip, but by gentle encouragement and frequent reward of bread or carrots."
- [PF] on von Osten: "a man between sixty and seventy years of age. His white head was covered with a black, slouch hat."

Verbatim: yes. Confidence: high that this is what was claimed and shown.

Arithmetic (mine): Tuesday the 8th → Friday the 11th, so Hans would tap 11. [WIKI] says the same; [PF] does not state the answer in that passage.

## 2. The September 1904 commission found no trick

Claim: on 12 September 1904, 13 people (including a circus manager, the director of the Berlin Zoo and the psychologist Carl Stumpf) signed a report saying no intentional signals were involved, and that known unintentional signals were also excluded. They asked for further investigation.

ES: «Trece expertos lo examinaron: un director de circo, el director del zoo, profesores… Conclusión: no hay truco.»

- [SEPT]: "After a careful investigation they are unanimously agreed that such signs are out of the question under the conditions which were maintained during this investigation."
- [SEPT]: "the undersigned are of the opinion that unintentional signs of the kind which are at present familiar, are likewise excluded. They are unanimously agreed that this much is certain: This is a case which appears in principle to differ from any hitherto discovered, and has nothing in common with training, in the usual sense of that word, and therefore is worthy of a serious and incisive investigation."
- Signed "BERLIN, September 12, 1904." by 13 names (counted by me): Paul Busch (circus manager), Count zu Castell-Rüdenhausen, Dr. A. Grabow, Robert Hahn (teacher), Dr. Ludwig Heck (Director of the Zoological Garden), Dr. Oscar Heinroth, Dr. Richard Kandt, Major F. W. von Keller, Major-General Th. Köring, Dr. Miessner (veterinary college), Prof. Nagel, Prof. C. Stumpf, Henry Suermondt.

Verbatim: yes. Confidence: high.

Precision notes:
- **Nobody appointed it.** Stumpf: "the commission--which, by the way, did not give itself this name, since it had been delegated by no one". [WIKI] says "the German board of education" appointed it; that contradicts the primary. **Do not say «el gobierno / el ministerio creó una comisión».** Say «un grupo de trece expertos».
- **It did not say Hans could think.** Stumpf: "the commission maintained neither the one, nor the other." Say «no encontraron ningún truco», not «confirmaron que era listo».

## 3. Pfungst's tests: Hans fails when nobody knows the answer

Claim: in autumn 1904, Oskar Pfungst, working with Stumpf and Erich von Hornbostel, tested Hans with and without the questioner knowing the answer. With knowledge, almost all correct; without, almost all wrong.

ES: «Entonces un joven psicólogo, Oskar Pfungst, hizo una prueba sencilla: que el que pregunta no sepa la respuesta. Y Hans empezó a fallar.»

- [PF] numeral cards: "in all there were 49 tests in which procedure was without knowledge, and 42 in which procedure was with knowledge. In the case of the former there were 8% correct responses, whereas in the case of the latter 98% of the answers were right."
- [PF] example rows with von Osten himself asking: card 8 → "Without knowledge … 14"; "With … 8".
- [PF]: "Whenever the questioner knew the solution, nearly all of the horse's answers were correct; but when the answers were unknown to the questioner, the horse's responses were, with only a few exceptions, quite unsuccessful."
- [DEC] (Stumpf, 9 December 1904): "The horse failed in his responses whenever the solution of the problem that was given him was unknown to any of those present. … Therefore he can neither count, nor read, nor solve problems in arithmetic."

Verbatim: yes. Confidence: high.

## 4. The blinders: Hans fails when he can't see the questioner

- [PF]: "A total of 102 tests were made in which large blinders were used. In 35 of these, the experimenter certainly was \"not seen\" in 56 cases he was \"seen\" and the remaining 11 are \"undecided\". Under the first of these categories 6% of Hans's answers were correct (i. e. only two), under the second head 89% were correct".
- [PF]: "the horse was at a loss the moment he was prevented from seeing the questioner".
- [PF]: Hans "would make the most strenuous efforts to get a view of the questioner".

ES: «Con anteojeras grandes, si no veía a quien preguntaba, acertaba 2 de 35.»

Verbatim: yes. Confidence: high. (2 of 35 is the book's own "only two"; 6% is the book's rounding.)

## 5. The cue: a tiny head movement

Claim: when the question was asked, the questioner leaned slightly forward; when Hans reached the right number, the questioner made a tiny, involuntary upward jerk of the head. Hans stopped there.

ES: «Al preguntar, todos se inclinaban un poquito hacia delante. Y al llegar al número correcto, levantaban la cabeza… un milímetro. Sin darse cuenta. Hans paraba ahí.»

- [PF]: "These signs are minimal movements of the head on the part of the experimenter. As soon as the experimenter had given a problem to the horse, he, involuntarily, bent his head and trunk slightly forward and the horse would then put the right foot forward and begin to tap … As soon as the desired number of taps was given, the questioner would make a slight upward jerk of the head."
- [PF], size: "These movements seldom were pronounced enough to be compared to motion through a distance of one millimeter, in a very few cases only did they attain to the magnitude of one or two millimeters".
- [PF], speed: "The greater the angle at which the body inclined forward, the greater" the tapping rate (sentence continues on the next line; seen in context).
- [DEC]: Hans learned "to attend ever more closely, while tapping, to the slight changes in bodily posture with which the master unconsciously accompanied the steps in his own thought-processes, and to use these as closing signals. The motive … was the regular reward in the form of carrots and" bread.

Verbatim: yes. Confidence: high. **Wording:** it was head and trunk posture, not "facial expression". Say «la cabeza», not «la cara» or «la mirada». [WIKI] adds "facial expression"; [PF] centres on head/trunk.

## 6. Pfungst could not stop doing it either; then he played the horse

- [PF]: "I myself for some time made these involuntary movements quite unwittingly and even after I had discovered the nature of these movements … I still succeeded in giving the signs in the earlier naive involuntary manner."
- [PF], laboratory at the Psychological Institute of the University of Berlin, from November 1904: Pfungst tapped "in human fashion with my right hand, rather than with my foot--and continued until I believed that I had perceived a final signal. I thus tested, all in all, twenty-five persons, of every age and sex (including children of five and six years) … None of them was aware of the purpose of the experiments." "With the exception of two persons, they all made the same involuntary movements … the most important of which was the sudden slight upward jerk of the head when the final number was reached."
- [PF]: "Nor did any of the laboratory subjects … discover the true nature of affairs. They were thoroughly astonished when the facts of the case were explained to them."

ES: «Pfungst hizo de caballo: le pedía a la gente que pensara un número y daba golpecitos con la mano. Casi todos le daban la señal de parar sin saberlo.»

Verbatim: yes. Confidence: high. This is the best "aha" beat: the trick works on humans.

## 7. Was von Osten a fraud? No (per Pfungst)

- [PF] conclusion: "everything would indicate that we have here not an intention to deceive the public, but a case of pure self-deception."
- [PF]: "Mr. von Osten would then be a fraud, but also a genius of first rank. In truth he probably was neither".
- [PF] portrait: "A former instructor of mathematics in a German gymnasium, a passionate horseman and hunter … He is fanatic in his conviction".
- [PF]: Hans answered others "in the absence of Mr. von Osten", and [DEC] says Schillings and Pfungst got correct answers "without their being in any way conscious of having given any kind of signal". That is the key argument against fraud: the cue did not need von Osten.
- [PF]: "No fee was ever taken."

ES: «Y su dueño no era un estafador: estaba convencido. Tampoco cobraba entrada.»

Verbatim: yes. Confidence: high that Pfungst judged it self-deception. Note Pfungst says "probably" and declines to "pass a moral judgment": say «no engañaba a propósito», not «era un hombre honrado» as a fact.

## 8. The "Clever Hans effect" today

**a) Animal cognition: handler beliefs.** [LIT] (peer-reviewed): 18 detection-dog teams searched rooms with **no** drug or explosive scent. "Handlers were falsely told that two conditions contained a paper marking scent location". "There were 225 incorrect responses". "Within marked conditions, handlers reported that dogs alerted more at marked locations than other locations." "This confirms that handler beliefs affect outcomes of scent detection dog deployments." Verbatim: yes (abstract only). The paper does not name Clever Hans in the abstract; the link is ours. **Use with care**; police dogs are a sensitive add-on, better left out of a 50 s family short.

**b) Double-blind design.** [WIKI] says Clever Hans effects are why experiments are made "double-blind". This is a standard textbook link, but I read no peer-reviewed source saying it in those words. Phrase loosely: «Por eso hoy, en muchos experimentos, ni el que pregunta sabe la respuesta.» That sentence describes Pfungst's own method ("procedure without knowledge"), which is verified.

**c) Machine learning: the computer that recognised horses by a label.** [LAP]:
- "In psychology the reliance on such spurious correlations is typically referred to as the Clever Hans phenomenon".
- Figure caption: "The Fisher vector classifier trained on the PASCAL VOC 2007 data set focuses on a source tag present in about one-fifth of the horse figures. Removing the tag also removes the ability to classify the picture as a horse. Furthermore, inserting the tag on a car image changes the classification from car to horse."
- "If we take instead a correctly classified image of a Ferrari and then add to it a source tag, we observe that the FV's prediction swiftly changes from 'car' to 'horse'".
- "a clear case of 'Clever Hans' behavior."

ES: «Y en 2019, unos investigadores descubrieron que un programa reconocía caballos… fijándose en una etiqueta pequeñita en la esquina de las fotos. Le ponían la etiqueta a un coche y decía: "caballo".»

Verbatim: yes. Confidence: high. **Precision:** it was one specific older model (a "Fisher vector" classifier), not "la inteligencia artificial" in general. The paper says a deep network on the same data did **not** do this. It is a "source tag", not specifically a copyright notice: say «una etiqueta» or «una marca en la esquina». The car is "a Ferrari" in the paper; draw a generic red sports car with no logo.

## 9. Dates and life facts (lower confidence)

| Fact | Source | Status |
|---|---|---|
| Pfungst's German book published 1907 | [SG] "Finally in 1907"; [WIKI] "Originally published in German, 1907" | Peer-reviewed secondary + wiki; original not seen. **Use with care.** The decisive tests and Stumpf's report are **1904** (verified). |
| Von Osten lived 1838–1909 | [SG] caption only | **Use with care.** Don't put on screen. |
| Hans an "Orlov trotter", c. 1895–c. 1916 | [SG] caption; [PF] says "Russian trotting horse" | Breed consistent; dates approximate. |
| Hans drafted in WWI, "killed in action in 1916 or was consumed by hungry soldiers" | [SG]; [WIKI] quotes [SG] | Unsourced within [SG]. **Do not use** (unverified and not family-friendly). |
| Pfungst a "professor", "biologist" | [SG] | [PF] calls him "Mr. Pfungst". Say «un joven psicólogo» or «un estudiante de Stumpf»; I did not verify his age, so prefer «el psicólogo Oskar Pfungst». |
| Hans worked "for the last four years" only with his master | [PF] | Verified, but not needed. |

---

## Safe to use
1. A Berlin horse answered sums, fractions and calendar questions by tapping his right forefoot; shows were free. [PF]
2. On 12 September 1904, 13 signatories (circus manager, Berlin Zoo director, Stumpf…) found no trick. [SEPT]
3. With the answer known to the questioner, 98% right; unknown, 8% (numeral cards). [PF]
4. With large blinders, when he could not see the questioner: 2 right out of 35. [PF]
5. The cue: questioners leaned forward slightly, then made a tiny upward jerk of the head at the right number, usually under a millimetre, without noticing. [PF]
6. Pfungst himself kept giving the cue involuntarily; he then "played the horse" with 25 people, and all but two gave the same signal. [PF]
7. Von Osten was not deceiving the public: Pfungst calls it "pure self-deception". [PF]
8. In 2019, a published study found an image classifier that recognised "horse" by a small source tag; put the tag on a car and it said "horse". [LAP]

## Use with care (and how to phrase it)
- 1907 for the book: «Pfungst lo publicó en un libro» without a year, or «en 1907» only in the description. The on-screen year should be **1904**.
- «Por eso hoy los experimentos se hacen a ciegas»: general and true, but sourced only to [WIKI]. Prefer «ni el que pregunta sabe la respuesta».
- The ML example: «un programa», not «la IA». Do not imply modern chatbots do this.
- Detection dogs [LIT]: true, but leave it out or keep to one line («incluso a perros de rastreo») with no police imagery.
- Von Osten's character: «estaba convencido» is safe; avoid adjectives like «honrado» or «loco».

## Do not use
- «El gobierno alemán creó una comisión» (Stumpf: "delegated by no one").
- «La comisión confirmó que el caballo pensaba» (it explicitly did not).
- «Von Osten era un estafador / hacía trampa» (contradicts [PF]).
- «Hans leía la cara / la mirada» (it was head and trunk posture).
- Hans's death in WWI or being eaten.
- «Hans sabía contar hasta X» or any claim that he could count at all.
- Calling Pfungst «profesor».
- «Copyright» for the tag in [LAP]; it says "source tag".

---

## Hook lines (Spanish, 1–2 s; state the oddity, hold back the why)
1. «Este caballo resolvía sumas con la pezuña… y acertaba casi siempre.»
2. «Trece expertos examinaron a este caballo y no encontraron ningún truco.»
3. «Hans acertaba casi todas las sumas. Menos cuando nadie sabía la respuesta.»

## Closing payoff (Spanish)
«Hans no sabía sumar. Sabía algo más difícil: leer a las personas. Y su dueño nunca lo supo. Por eso hoy, en muchos experimentos, ni el que pregunta sabe la respuesta. Y en 2019 pillaron a un programa haciendo lo mismo: reconocía caballos… por una etiqueta en la esquina de la foto.»

Short alternative: «No contaba. Te miraba a ti.»

## Suggested beat order for about 50 s
A suggestion only; the script owner decides.

| Time | Beat |
|---|---|
| 0–3 s | Hook |
| 3–11 s | Berlin courtyard 1904: «¿Cuánto es 2/5 más 1/2?» Tap ×9… tap ×10. Crowd gasps |
| 11–17 s | 13 experts, magnifying glasses: «Ningún truco.» |
| 17–27 s | Pfungst: question card hidden from everyone → wrong taps. Blinders → 2 of 35 |
| 27–37 s | The cue: slow-motion questioner; lean forward, tiny head lift at the right tap; Hans stops |
| 37–43 s | Pfungst "plays the horse" with people; they all nod without knowing. Von Osten «estaba convencido» |
| 43–52 s | Payoff: blind experiments; the 2019 program and the tag on the car |

## Title proposals
Rules from `docs/TITLES_RESEARCH.md`: true word for word, key noun early, a statement not a question, ≤ 60 characters, at most one real danger word.

| # | Title | Chars | Rules applied / support |
|---|---|---|---|
| A | El caballo que acertaba sumas si tú sabías la respuesta | 55 | Key noun "caballo" first (rules 2, 5). States the oddity, withholds the cue (rule 3). Statement (rule 4). "Acertaba", not "sumaba", so it is literally true (rule 1). Matches hook 3 (rule 8). Items 3, 4. |
| B | Clever Hans no sabía contar, pero sabía cuándo parar | 52 | Searchable proper name first (rule 5). Concrete contrast; the "how he knew" is left for the video (rule 3). Short plain words (rule 7). Items 3, 5 ([DEC]: "he can neither count"). |
| C | Clever Hans: el caballo que no contaba, miraba tu cabeza | 56 | Searchable name first; tells the mechanism, so less gap but very accurate (rules 1, 5). "Cabeza", not "cara", per item 5. |

Recommendation: **A** for the feed hook match; **B** if searchability for "Clever Hans" matters more (the Spanish name «el caballo Hans» / «Hans el listo» is less fixed; put both in the description). Character counts measured with Python `len`. These titles are untested; they follow the evidence and are not proven winners.

## What to animate
- **Cast:**
  - Hans: a cartoon trotter, face-friendly, with a big right forefoot "tapper". No 1904 photo needed (the photo on Wikimedia is old but its licence was not checked: draw our own).
  - Von Osten: an original old man with a white beard-free face, white hair, black slouch hat (per [PF]). No portrait likeness.
  - Pfungst: an original young man with a notebook. No likeness.
  - The 13 experts: a row of silhouettes with hats, one with a circus top hat, one with zoo keys, one with a magnifying glass.
- **Tap counter:** a number above Hans equal to `floor((t - t0) / tapPeriod)`, clamped; no stored state. The tap period shrinks with the questioner's lean angle (item 5), so `tapPeriod = f(leanAngle(t))`, all pure in `t`.
- **The cue in slow motion:** a "zoom lens" circle on the questioner's head; a tiny upward arrow labelled «1 mm» at the right tap. Exaggerate the motion visually but label it «(exagerado)».
- **Hidden-card test:** a card facing Hans only; the questioner's thought bubble shows «?». Hans taps 14 for an 8 ([PF] example row).
- **Blinders:** big square blinders; Hans straining his neck to peek (per [PF]). Score board «2 / 35».
- **Pfungst as horse:** Pfungst tapping a table with his hand, a person across nodding up at the target number.
- **ML payoff:** a grid of horse photos, some with a little grey tag in the corner; then a red generic sports car + tag → label «CABALLO». No real dataset images, no brand logos.
- **Rewards:** carrots and bread, per [PF]. No whips ([PF]: "Never was a whip applied").
- **Avoid:** WWI, soldiers, any death of the horse, police-dog scenes.
- **Safe-area note:** keep the tap counter and score boards in the upper-middle band, clear of the right-hand UI column (per the punto-ciego layout notes).

---

## Not verified / limits
- Pfungst's book was read **only in Rahn's 1911 English translation**. The German original (1907) was not opened; its year comes from [SG] and [WIKI].
- Von Osten's dates (1838–1909) and Hans's dates (c. 1895–c. 1916) come only from a caption in [SG], a short commentary that gives no source for them.
- The WWI fate of Hans is unsourced in [SG]; not used.
- [LIT] was read as the PubMed abstract only; the full paper was not opened.
- The double-blind link is general knowledge read only on [WIKI].
- The New York Times 1904 articles cited by [WIKI] were not opened.
- The Tuesday-8th → Friday-11th answer and the count of 13 signatories are my own reading/arithmetic of [PF].
- Licence of the 1904 photo of Hans on Wikimedia was not checked; plan is to draw our own.

## URLs read
- **OK (curl):**
  - [PF] Gutenberg 33936 (plain text)
  - [LAP] nature.com article HTML
  - [SG] PMC3921203
  - [LIT] PubMed E-utilities abstract (PMID 21225441)
  - [WIKI] Clever_Hans raw wikitext
- **Not opened:** German original of Pfungst; NYT TimesMachine PDFs (1904-09-04, 1904-10-02); skepdic.com.
