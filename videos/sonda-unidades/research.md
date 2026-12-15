# Research: Mars Climate Orbiter, the probe lost to a units mix-up (working slug `sonda-unidades`)

Consulted 2026-12-15. Research is in English; proposed lines are in Spanish. Chosen from `docs/TOPIC_BACKLOG.md` (row 4, listed there as `mars-climate-orbiter`). Backlog note respected: engineers stay anonymous; companies are named only as the official documents name them.

## Method

How the quotes were checked:
- **"Verbatim: yes"**: the PDF was converted with `pdftotext -layout`, or the HTML page was fetched with curl and its tags stripped, and the sentence was found in the text. Line breaks and hyphenation from the PDF layout are joined.
- **"Wikipedia only"**: read in English Wikipedia raw wikitext (curl) and not confirmed elsewhere.
- **"Press only"**: read in a 1999 newspaper/wire article, not in a NASA document.

No quote comes from memory. The two 1999 JPL press releases were read from Wayback Machine copies of the original `mars.jpl.nasa.gov/msp98/news/` pages, because the current NASA URL for the 10 Nov release now redirects to an unrelated Mars Polar Lander page.

## Source types

- **[PRIMARY-OFF]** official investigation report (NASA Mishap Investigation Board).
- **[PR-NASA]** official NASA/JPL press release or press kit of the time.
- **[NASA-WEB]** current NASA web page (secondary summary by NASA).
- **[PRESS]** contemporary newspaper or wire story.
- **[WIKI]** Wikipedia, used only to locate sources or explain a figure.

## Short codes

- **[MIB1]** Mars Climate Orbiter Mishap Investigation Board, *Phase I Report*, 10 November 1999 (chair: Arthur G. Stephenson). https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf [PRIMARY-OFF]. US government work.
- **[MIB2]** Mars Climate Orbiter Mishap Investigation Board, *Report on Project Management in NASA* (Phase II), 13 March 2000. https://discovery.larc.nasa.gov/PDF_FILES/mars_climate_orbiter_phaseII.pdf [PRIMARY-OFF]. Only searched for specific passages, not read in full.
- **[PR0923]** JPL, "NASA's Mars Climate Orbiter Believed To Be Lost", 23 Sept 1999. https://web.archive.org/web/2000/http://mars.jpl.nasa.gov/msp98/news/mco990923.html (also reproduced at https://nssdc.gsfc.nasa.gov/planetary/news/mco_19990923.html) [PR-NASA]
- **[PR0930]** NASA Release 99-113, "Mars Climate Orbiter Team Finds Likely Cause of Loss", 30 Sept 1999. https://web.archive.org/web/2000/http://mars.jpl.nasa.gov/msp98/news/mco990930.html ; current copy: https://www.jpl.nasa.gov/news/mars-climate-orbiter-team-finds-likely-cause-of-loss/ (not fetched: jpl.nasa.gov returned 403 to curl) [PR-NASA]
- **[PR1110]** NASA Release 99-134, "Mars Climate Orbiter Failure Board Releases Report…", 10 Nov 1999. https://web.archive.org/web/2000/http://mars.jpl.nasa.gov/msp98/news/mco991110.html [PR-NASA]
- **[KIT98]** NASA, *1998 Mars Missions Press Kit*, December 1998. https://www.jpl.nasa.gov/news/press_kits/mars98launch.pdf [PR-NASA]
- **[KIT99]** NASA, *Mars Climate Orbiter Arrival Press Kit*, September 1999. https://www.jpl.nasa.gov/news/press_kits/mcoarrivehq.pdf [PR-NASA]
- **[NSSDC]** NASA Space Science Data Coordinated Archive, "Mars Climate Orbiter" (1998-073A). https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1998-073A [NASA-WEB]
- **[SCI-MCO]** NASA Science, "Mars Climate Orbiter". https://science.nasa.gov/mission/mars-climate-orbiter/ [NASA-WEB]
- **[SCI-MPL]** NASA Science, "Mars Polar Lander / Deep Space 2" (the old URL https://mars.nasa.gov/msp98/news/mco991110.html now redirects here). [NASA-WEB]
- **[AP]** Associated Press via Deseret News, "Metric miscalculation becomes cosmic blunder for Mars probers", 1 Oct 1999. https://www.deseret.com/1999/10/1/19468365/metric-miscalculation-becomes-cosmic-blunder-for-mars-probers/ [PRESS]
- **[LAT]** Robert Lee Hotz, *Los Angeles Times*, "Mars Probe Lost Due to Simple Math Error", 1 Oct 1999, third-party PDF copy: https://www.wecanfigurethisout.org/ENERGY/Web_notes/Introduction/US_Energy_Production_and_Consumption_Supporting_Files/LA%20Times%20-%20Mars%20Probe%20Lost%20Due%20to%20Simple%20Math%20Error%20-%201999.pdf [PRESS]
- **[WIKI]** "Mars Climate Orbiter", English Wikipedia (raw wikitext). https://en.wikipedia.org/wiki/Mars_Climate_Orbiter [WIKI]

---

## 1. The mission and the dates

Claim: launched 11 December 1998; meant to be the first interplanetary weather satellite and a relay for Mars Polar Lander; lost on 23 September 1999 during Mars orbit insertion.

ES: «En 1998, la NASA lanzó una sonda para estudiar el tiempo en Marte. Nueve meses de viaje.»

- [MIB1]: "The MCO Mission objective was to orbit Mars as the first interplanetary weather satellite and provide a communications relay for the MPL which is due to reach Mars in December 1999. The MCO was launched on December 11, 1998, and was lost sometime following the spacecraft's entry into Mars occultation during the Mars Orbit Insertion (MOI) maneuver. The spacecraft's carrier signal was last seen at approximately 09:04:52 UTC on Thursday, September 23, 1999."
- [MIB1]: "The MOI engine start occurred at 09:00:46 (UTC) on September 23, 1999. All systems performed nominally until Mars's occultation loss of signal at 09:04:52 (UTC), which occurred 49 seconds earlier than predicted. Signal was not reacquired following the 21 minute predicted occultation interval."
- [KIT98]: "Weight: 629 kg (1,387 lbs) total, consisting of 338-kg (745-lb) spacecraft plus 291 kg (642 lbs) fuel"; "wingspan of solar array 5.5 meters (18 feet) tip to tip".

Verbatim: yes. Confidence: high.

Precision: losing the signal behind Mars was **planned**; the problem is that it never came back (and it went behind Mars 49 s early, a sign of the lower path). The "first interplanetary weather satellite" wording is the board's.

## 2. The root cause: pound-force seconds vs newton-seconds

Claim: a ground software program (SM_FORCES) wrote thruster impulse data in pound-force seconds; the interface specification required newton-seconds and the navigation software assumed newton-seconds. The effect of each small thruster firing was underestimated by a factor of 4.45.

ES: «Un programa en tierra daba los datos de los propulsores en libras. El programa de navegación los leía como si fueran newtons. Cada empujoncito contaba 4,45 veces menos de lo real.»

- [MIB1] executive summary: "the root cause for the loss of the MCO spacecraft was the failure to use metric units in the coding of a ground software file, "Small Forces," used in trajectory models. Specifically, thruster performance data in English units instead of metric units was used in the software application code titled SM_FORCES (small forces)."
- [MIB1] §4: "The output from the SM_FORCES application code as required by a MSOP Project Software Interface Specification (SIS) was to be in metric units of Newton-seconds (N-s). Instead, the data was reported in English units of pound-seconds (lbf-s)." … "Subsequent processing of the data from AMD file by the navigation software algorithm therefore, underestimated the effect on the spacecraft trajectory by a factor of 4.45, which is the required conversion factor from force in pounds to Newtons."
- [MIB1] §5: "The AMD software installed on the spacecraft used metric units for the computation and was correct. In the case of the ground software, the impulse bit reported to the AMD file was in English units of pounds (force)-seconds (lbf-s) rather than the metric units specified." "Mismodeling only occurred in the ground software."
- [MIB1] §2: "the small forces ΔV's reported by the spacecraft engineers for use in orbit determination solutions was low by a factor of 4.45 (1 pound force=4.45 Newtons) because the impulse bit data contained in the AMD file was delivered in lb-sec instead of the specified and expected units of Newton-sec." (The Δ is lost in the PDF text; context makes it "ΔV".)
- [PR0930]: "one team used English units (e.g., inches, feet and pounds) while the other used metric units for a key spacecraft operation."

Verbatim: yes. Confidence: high.

Arithmetic note (mine): 1 lbf = 4.448 N, so a number written as "1" in lbf·s is really 4.45 N·s; read as "1 N·s" it is 4.45 times too small. The board rounds to 4.45.

**Precision notes:**
- The **onboard** software was correct; only a **ground** program was wrong. Say «un programa en tierra», not «la nave estaba programada en libras».
- It was not the main engine or the big manoeuvres: it was the **small thruster firings** used to unload the reaction wheels (AMD, "angular momentum desaturation"). Say «pequeños encendidos de los propulsores».
- **Who wrote SM_FORCES.** [MIB1] does not name, in the passages read, which organisation coded SM_FORCES. It says the data were "reported by the spacecraft engineers" and that the navigation team was at JPL. [PR0930] says the error was in "a transfer of information between the Mars Climate Orbiter spacecraft team in Colorado and the mission navigation team in California". [MIB1] §1 says "Lockheed Martin Astronautics (LMA) of Denver, Colorado was selected as the prime contractor" and "LMA performs all spacecraft operations functions". 1999 press ([AP] snippet, CNN per search snippet only) say "a Lockheed Martin team". **Recommendation:** in the video say «el equipo de la nave, en Colorado» and «el de navegación, en California», as NASA's own release does. Do not name the company on screen; if needed in the description, quote [PR0930].
- [MIB2] attributes the root cause partly to inexperience and training: "Training of some new, inexperienced development team members was inadequate. … This team's inexperience was a key factor in the root cause of the mission failure". Do not turn this into «un becario» or any person.

## 3. Why such a tiny error grew: many more small firings than expected

Claim: the small firings happened 10–14 times more often than the navigators expected, because the solar array was on one side; so a small per-firing error accumulated over nine months.

ES: «Y esos empujoncitos se repetían muchísimo más de lo previsto. Nueve meses sumando un error pequeñito.»

- [MIB1]: "These Angular Momentum Desaturation (AMD) events occurred 10-14 times more often than was expected by the operations navigation team. This was because the MCO solar array was asymmetrical relative to the spacecraft body as compared to Mars Global Surveyor (MGS) which had symmetrical solar arrays."
- [MIB1]: "The increased AMD events coupled with the fact that the angular momentum (impulse) data was in English, rather than metric, units, resulted in small errors being introduced in the trajectory estimate over the course of the 9-month journey."
- [MIB1]: a daily 180° flip ("so-called "barbecue" mode") was planned to cancel the build-up, then "deleted from the spacecraft operations plan", and this was "not communicated to the operations navigation team."
- [MIB1] on why tracking didn't show it: "the major component of thrust during an AMD event was perpendicular to the line-of-sight", so Doppler measurements from Earth saw little of it.

Verbatim: yes. Confidence: high. The "barbecue mode" is a lovely detail but adds time; optional.

## 4. Planned vs actual closest approach

Claim: after the last planned correction (TCM-4), the first periapsis was targeted at 226 km; estimates dropped to 150–170 km in the final week and to about 110 km an hour before arrival; after the fact, with corrected data, the estimate was 57 km. Minimum survivable: 80 km.

ES: «Tenía que pasar a 226 kilómetros de Marte. Pasó, según los cálculos posteriores, a unos 57. Por debajo de 80, no sobrevivía.»

- [MIB1] §2: TCM-4 "was expected to adjust the trajectory such that soon after the Mars orbital insertion (MOI) burn, the first periapse altitude (point of closest approach to the planet) would be at a distance of 226km."
- [MIB1]: "orbit determination processing by the operations navigation team indicated that the first periapse distance had decreased to the range of 150-170km".
- [MIB1]: "Approximately one hour prior to MOI … the first periapse altitude was calculated to be as low as 110km. The minimum periapse altitude considered survivable by MCO is 80 km."
- [MIB1]: "after the fact navigation estimates, using all available data through loss of signal, with corrected values for the small forces ΔV's, indicated an initial periapsis (lowest point of orbit) of 57 km which was judged too low for spacecraft survival."
- [MIB1] executive summary: "At the time of Mars insertion, the spacecraft trajectory was approximately 170 kilometers lower than planned."

Verbatim: yes. Confidence: high for the board's figures. 226 − 57 = 169 km (mine), consistent with "approximately 170".

**Conflicting figures (do not mix):**
- [PR0923] (day of loss, before the cause was known) quotes the project manager: "We had planned to approach the planet at an altitude of about 150 kilometers (93 miles)… It appears that the actual altitude was about 60 kilometers (37 miles)… the minimum survivable altitude for the spacecraft would have been 85 kilometers (53 miles)." These are first-day numbers; the 150 km matches the board's "150-170km" late estimate, not the original 226 km target.
- [NSSDC] says it missed "its target altitude at Mars by 80 to 90 km, instead entering the martian atmosphere at an altitude of 57 km". The "80 to 90 km" miss is consistent only with the ~150 km figure, not with 226.
- **Use the board's set (226 / 57 / 80) consistently.** Always say 57 km was an estimate («según los cálculos posteriores» / «unos 57»).

## 5. Destroyed, or bounced off into space?

- [MIB1]: "MCO either was destroyed in the atmosphere or re-entered heliocentric space after leaving Mars' atmosphere."
- [SCI-MCO] (current NASA page) says more firmly: "an investigation found that the spacecraft burned up in Mars' atmosphere." The board report itself does not say that.
- [PR0923]/[NSSDC]: "if MCO did indeed enter Mars atmosphere at 60 km atmosphere it was almost certainly destroyed" (NSSDC commentary).

ES: «Nadie sabe si se desintegró en la atmósfera… o si rebotó y salió disparada al espacio, dando vueltas al Sol.»

Confidence: high that the board left both options open. This uncertainty is itself a good beat.

## 6. Warning signs that were noticed but not resolved

Claim: discrepancies were noticed months before arrival but handled informally; a last-minute correction (TCM-5) was discussed but not performed.

ES: «Y hubo avisos. Durante meses, algunos números no cuadraban. Se comentó por correo… pero nunca se abrió una alarma formal.»

- [MIB1] §2: "Throughout spring and summer of 1999, concerns existed at the working level regarding discrepancies observed between navigation solutions. Residuals between the expected and observed Doppler signature of the more frequent AMD events was noted but only informally reported." … "The Doppler-only solutions consistently indicated a flight path insertion closer to the planet. These discrepancies were not resolved."
- [MIB1] §5: "it was not until April 1999 that the operations team could begin using the correctly formatted files. Almost immediately (within a week) it became apparent that the files contained anomalous data that was indicating underestimation of the trajectory perturbations due to desaturation events."
- [MIB1]: "When conflicts in the data were uncovered, the team relied on e-mail to solve problems, instead of formal problem resolution processes such as the Incident, Surprise, Anomaly (ISA) reporting procedure. Failing to adequately employ the problem tracking system contributed to this problem "slipping through the cracks.""
- [MIB1]: "An early comparison of these spacecraft-generated data with the tracking data might have uncovered the units problem".
- [MIB1] TCM-5: "A request to perform a TCM-5 was discussed verbally shortly before the MOI onboard procedure was initiated, but was never executed." Reasons given: no prepared analysis/procedures, the onboard MOI timeline took priority, and "The criticality to perform TCM-5 was not fully understood".
- [MIB1] lists **eight contributing causes** (navigation team unfamiliar with spacecraft, TCM-5 not performed, systems engineering, communications, staffing, training, verification and validation).

Verbatim: yes. Confidence: high.

**Precision:** the board says the anomaly was noticed ("some type of mismodeling") but **not** that anyone knew it was a units error before the loss. The units error was found on **29 September 1999**, six days after. Do not say «sabían que estaba mal y no hicieron nada». Say «algo no cuadraba, se comentó, pero no se resolvió».

## 7. The official moral: the process, not one person

- [PR0930], Edward Weiler (NASA Associate Administrator for Space Science): "People sometimes make errors… The problem here was not the error, it was the failure of NASA's systems engineering, and the checks and balances in our processes to detect the error. That's why we lost the spacecraft."
- [MIB1] / [PR1110]: "The Board recognizes that mistakes occur on spacecraft projects. However, sufficient processes are usually in place on projects to catch these mistakes before they become critical to mission success. Unfortunately for MCO, the root cause was not caught by the processes in-place in the MCO project."
- [PR0930], Edward Stone (JPL director): "Our inability to recognize and correct this simple error has had major implications".

ES payoff source: «El problema no fue el error. Fue que nadie lo pilló.» (paraphrase of Weiler; quoting him by name is fine since it is an on-record public statement by an official.)

Verbatim: yes. Confidence: high. This is the anti-blame framing the board itself uses; it fits AGENTS.md.

## 8. Cost: which number means what

| Figure | What it covers | Source | Status |
|---|---|---|---|
| $193.1M | Spacecraft development, **orbiter + lander together** (Mars Surveyor '98) | [KIT98], [KIT99], [NSSDC] | Verbatim, official |
| $42.8M | Mission operations, orbiter + lander | [KIT98], [KIT99], [NSSDC] | Verbatim, official |
| $235.9M | "total … for both orbiter and lander (not including launch vehicles or Deep Space 2)" | [KIT98] | Verbatim, official |
| $91.7M | "Launch costs are estimated at 91.7 million dollars" (both launches, per context) | [NSSDC] | Verbatim, official web |
| **$327.6M** | 193.1 + 42.8 + 91.7: **both missions (orbiter + Polar Lander) incl. launches** | [WIKI] sums it; the sum is not stated in any NASA document I read | Arithmetic checks out (mine). **Not the cost of MCO alone.** |
| **$125M** | Widely reported as the cost of the orbiter alone | [AP]: "NASA is blaming the loss of its $125 million Mars Climate Orbiter"; [LAT]: "NASA lost its $125-million Mars Climate Orbiter" | **Press only.** I found no NASA document stating $125M. |

**Recommendation:** avoid a dollar figure on screen. If one is wanted: «una misión de cientos de millones de dólares (junto con su gemela)» is true but clunky; safer is «una nave de unos 125 millones de dólares, según la prensa de la época» only in the description. Never say «la NASA perdió 327 millones por una conversión».

## 9. Extra: Mars Polar Lander (different cause, do not mix)

- [MIB1]: the Phase I report's whole focus was protecting the Mars Polar Lander landing "scheduled for December 3, 1999". It recommended: "Verify the consistent use of units throughout the MPL spacecraft design and operations".
- [SCI-MPL]: "Mars Polar Lander and Deep Space 2 were lost on arrival Dec. 3, 1999." "An investigation found that it was mostly likely a false signal, that the spacecraft had landed, that shut down the main engines and caused the spacecraft to crash into the Martian surface." (sic: "mostly likely").

Verbatim: yes (NASA web summary). The JPL Special Review Board report on MPL was **not opened**. Confidence: medium-high.

ES (optional, 1 line): «Dos meses después, NASA perdió también el aterrizador. Pero eso… fue otro error distinto.» Use only if time allows; it risks confusing the single clean twist.

## 10. Small ironic extra: the press kit itself mixes units

- [KIT98] describes MCO's thrusters as "Four larger thrusters, each of which puts out 22 newtons (5 pounds) of thrust" and the main engine as "640 newtons (144 pounds)". Verbatim: yes.
- Use with care: this is normal bilingual unit labelling for the public, **not** a cause or a clue. At most a visual Easter egg.

---

## Safe to use
1. Launched 11 Dec 1998; meant to be "the first interplanetary weather satellite"; lost 23 Sept 1999 when it went behind Mars during orbit insertion and never came back. [MIB1]
2. A ground program (SM_FORCES) gave thruster impulse in pound-force seconds; the spec and the navigation software expected newton-seconds; effect underestimated by a factor of 4.45. [MIB1]
3. The spacecraft's own onboard software was correct. [MIB1]
4. Those small firings happened 10–14 times more often than expected, so the error accumulated over nine months. [MIB1]
5. Target 226 km; estimated after the fact ~57 km; minimum survivable 80 km; "approximately 170 kilometers lower than planned". [MIB1]
6. It "either was destroyed in the atmosphere or re-entered heliocentric space". [MIB1]
7. Discrepancies were noticed from spring 1999 but "only informally reported", handled by e-mail, "not resolved"; an emergency correction (TCM-5) was discussed but not done. [MIB1]
8. The units error was found on 29 Sept 1999, six days after the loss. [MIB1]
9. Weiler: "The problem here was not the error, it was the failure of NASA's systems engineering…" [PR0930]
10. One team in Colorado, the navigation team in California. [PR0930]

## Use with care (and how to phrase it)
- 57 km: always «unos 57» or «según los cálculos posteriores».
- Lockheed Martin: NASA's release says "spacecraft team in Colorado"; the board names LMA only as prime contractor and spacecraft operator. Keep the company out of the voice-over and on-screen text.
- «Se quemó en Marte»: [SCI-MCO] says so, the board doesn't. Prefer «se desintegró… o rebotó al espacio».
- Cost: $125M is press only; $327.6M is both missions including launches. Keep out of the video.
- Mars Polar Lander: different cause; one line at most, clearly labelled «otro error distinto».
- «Avisos ignorados»: say «algo no cuadraba y no se resolvió», not «lo sabían».
- Press-kit "22 newtons (5 pounds)": joke only, not evidence.

## Do not use
- «Un ingeniero / un becario se equivocó» or any named person.
- «La culpa fue de Lockheed Martin» (the board frames it as a process failure with eight contributing causes).
- «La NASA perdió 327 millones por no convertir unidades».
- «La nave estaba programada en libras» (onboard software was metric).
- «150 km previstos» mixed with «57 km reales» (different sources and stages).
- «Se estrelló contra Marte» (it passed through or skimmed the atmosphere; no surface impact is claimed).
- «Sabían que eran libras y no hicieron nada».
- Mixing up MPL's cause (engine shutdown signal) with MCO's (units).

---

## Hook lines (Spanish, 1–2 s; state the oddity, hold back the why)
1. «La NASA perdió una nave en Marte por un problema de unidades.»
2. «Un programa hablaba en libras. El otro, en newtons. Y la nave lo pagó.»
3. «Tenía que pasar a 226 kilómetros de Marte. Pasó a unos 57.»

## Closing payoff (Spanish)
«No fue un cálculo difícil. Fue un número sin su unidad. Y como dijo la propia NASA: el problema no fue el error… fue que nadie lo pilló a tiempo. Por eso hoy, en las misiones, las unidades se revisan como si fueran un motor más.»

Note: the last sentence is a generalisation; the verified version is the board's recommendation to "Verify the consistent use of units" for MPL. Safer ending: «…fue que nadie lo pilló a tiempo.»

Short alternative: «4,45 veces. Nueve meses. Una nave.»

## Suggested beat order for about 50 s
A suggestion only; the script owner decides.

| Time | Beat |
|---|---|
| 0–3 s | Hook |
| 3–9 s | Launch Dec 1998; «el primer satélite meteorológico de otro planeta»; nine months of cruise |
| 9–20 s | The mix-up: two teams, two programs; ground program outputs «1 lbf·s», navigation reads «1 N·s»; ×4,45 gap visual |
| 20–28 s | Tiny firings, 10–14× more often; the error accumulates; path drifts down |
| 28–35 s | Warning signs: numbers that don't match, e-mails, no formal alarm |
| 35–43 s | 23 Sept: 226 km planned → ~57 km; 80 km survival line; goes behind Mars 49 s early; silence |
| 43–47 s | Destroyed or bounced into space: nobody knows |
| 47–52 s | Payoff: Weiler's line |

## Title proposals
Rules from `docs/TITLES_RESEARCH.md`: true word for word, key noun early, a statement not a question, ≤ 60 characters, at most one real danger word.

| # | Title | Chars | Rules applied / support |
|---|---|---|---|
| A | La NASA perdió una sonda en Marte por un fallo de unidades | 58 | Searchable nouns first (NASA, sonda, Marte) (rules 2, 5). States the oddity, withholds the how (rule 3). Statement (rule 4). "Perdió" is a true loss word (rule 6). Matches hook 1 (rule 8). Items 1, 2. |
| B | Una sonda a Marte, perdida por confundir libras y newtons | 57 | Indefinite "una" (Gligorić generality). Concrete contrast libras/newtons (rule 7). True per [MIB1]: lbf·s vs N·s. Matches hook 2. |
| C | La sonda de la NASA que se perdió por usar libras | 49 | Short plain words (rule 7). "Por usar libras" is literally true for the ground program (item 2); gap = how libras can kill a probe. |

Recommendation: **A** for search and hook match; **B** if the libras/newtons contrast tests better in the opening frame. Put "Mars Climate Orbiter" in the description for search. Character counts measured with Python `len`. These titles are untested; they follow the evidence and are not proven winners.

## What to animate
- **Cast:** no real people. Two generic teams as simple icons: a mountain-and-sun badge «Colorado» and a palm-tree badge «California». No company logos, no NASA meatball logo (draw a generic probe; NASA insignia use has rules, not checked).
- **The probe:** original drawing based on [KIT98]: box body ~2 m, a single solar wing on **one side** (5.5 m tip to tip). The asymmetry is the point of beat 3: sunlight pushes the wing, the probe slowly twists, a tiny thruster puff corrects it.
- **The unit mix-up:** a data "envelope" travelling from Colorado to California with «1» on it; the sender's label says «lbf·s», the receiver's reader shows «N·s». Then a bar comparison: real push (4,45 bars) vs what navigation thinks (1 bar).
- **Accumulation:** puff counter = `floor((t - t0) / puffPeriod)`; drift between planned (dashed) and real (solid) path grows as `drift(t) = k * puffs(t)`; all pure in `t`, no state, no `Math.random`.
- **Arrival diagram:** Mars cross-section with altitude lines: 226 km (planned, green dashed), 80 km (red «límite»), ~57 km (real path, labelled «≈57 km (estimado)»). Not to scale; label «(no a escala)», as [MIB1] Figure 4 also does.
- **Behind Mars:** probe slips behind the planet; a clock shows the signal loss «49 s antes de lo previsto»; then a waiting "radio static" ring with no reply.
- **Fate:** split screen: left, glowing re-entry streak; right, probe tumbling off into space around the Sun; a big «?» between.
- **Warning signs:** e-mail envelopes piling up on a desk with a red «?» while a big "ALARMA" button stays unpressed (abstract, no people).
- **Payoff:** quote card with Weiler's line in Spanish translation, attributed «Edward Weiler, NASA, 1999».
- **Safe-area note:** keep diagrams and labels in the upper-middle band, clear of the right-hand UI column (per the punto-ciego layout notes).
- **Avoid:** explosion imagery that implies a surface crash; any faces of real engineers; company names on screen.

---

## Not verified / limits
- [MIB1] was read as text extracted from the NASA LLIS PDF; figures and Greek letters (Δ) are lost in extraction. Figure 4 was not inspected visually.
- [MIB2] (Phase II) was only searched for specific passages.
- Which organisation coded SM_FORCES is not stated in the [MIB1] passages read; Lockheed Martin attribution comes from 1999 press (AP/CNN snippets), not read in a NASA document.
- $125M appears only in 1999 press ([AP], [LAT]); no NASA source for it was found. $327.6M is a Wikipedia sum of NASA figures and covers orbiter + lander + launches.
- The CNN 1999 article was not opened (search snippet only).
- The JPL Special Review Board report on Mars Polar Lander was not opened; MPL cause is from NASA's current web summary.
- The current JPL page for Release 99-113 returned 403 to curl; the Wayback copy of the original 1999 page was read instead.
- The 1 lbf = 4.448 N conversion and 226 − 57 = 169 are my arithmetic.

## URLs read
- **OK (curl):**
  - [MIB1] llis.nasa.gov PDF (pdftotext)
  - [MIB2] discovery.larc.nasa.gov PDF (pdftotext, searched)
  - [PR0923], [PR0930], [PR1110] via web.archive.org copies of mars.jpl.nasa.gov/msp98/news/
  - nssdc.gsfc.nasa.gov/planetary/news/mco_19990923.html
  - [KIT98] jpl.nasa.gov press kit PDF; [KIT99] jpl.nasa.gov arrival press kit PDF
  - [NSSDC] catalogue page 1998-073A
  - [SCI-MCO] science.nasa.gov; [SCI-MPL] via redirect of mars.nasa.gov/msp98/news/mco991110.html
  - [AP] deseret.com; [LAT] third-party PDF copy
  - [WIKI] Mars_Climate_Orbiter raw wikitext
- **Not opened:** jpl.nasa.gov/news/mars-climate-orbiter-team-finds-likely-cause-of-loss (403); CNN 1999; IEEE Spectrum "Why the Mars Probe went off course"; JPL MPL Special Review Board report; sunnyday.mit.edu copy of [MIB1] (timed out).
