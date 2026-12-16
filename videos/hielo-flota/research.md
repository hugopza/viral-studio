# Research: ice floats, and that is rare (working slug `hielo-flota`)

Consulted 2026-12-16. Research is in English; proposed lines are in Spanish. Chosen from `docs/TOPIC_BACKLOG_INVIERNO.md` (row 13, score 26). Evergreen winter science: the backlog slots it **from 7 Jan 2027**, but nothing in it is date-bound.

**Headline findings:**
1. **«Único» is false.** Water is not the only substance whose solid floats on its own liquid. A University of Illinois physics Q&A lists **five elements** (arsenic, bismuth, gallium, germanium, silicon) whose liquid is denser than their solid, and says "a number of compound materials (like salts and alloys)" do it too. Say **«casi todo»** / **«muy pocas sustancias»**, never «solo el agua».
2. **Watch the 9 % wording.** Water **expands about 9 % in volume** when it freezes (LibreTexts). That makes ice about **8 % less dense**, not 9 %: 0.9168 / 0.9998 ≈ 0.917, so the density drops 8.3 % and the volume grows 9.05 % (my arithmetic on the LibreTexts CK-12 table). USGS writes "the density of ice decreases by about 9 percent", which is loose. On screen say **«ocupa un 9 % más»**, not «es un 9 % menos denso».
3. **Pipes:** the popular explanation is "ice expands and splits the pipe". Live Science (quoting the mechanism) says the pipe usually bursts **where there is little or no ice**, from water pressure trapped between the ice plug and a closed tap. This is a nice twist, but it rests on a press source (see section 6).

## Method

How the quotes were checked:
- **"Verbatim: yes"**: the page was fetched with curl, tags were stripped, and the sentence was found in the text.
- **"Via search summary"**: seen only in a search-engine summary. Not read.

No quote comes from memory.

Some sources could not be read:
- **Encyclopaedia Britannica** (`/science/ice`, `/science/water`) returned HTTP 403 to curl, and the fetch tool and search tool both refuse the domain. **No Britannica quote is used.**
- **LSBU water site** (Martin Chaplin, `water.lsbu.ac.uk`, named in the backlog) refused the connection to curl and reset the fetch tool. Known from a search summary only.
- **NOAA**: no NOAA page on ice density was found (`oceanservice.noaa.gov/facts/ice-float.html` is a 404). NOAA's "fish freeze" page **was** read and is used for the fish.
- **USGS** `.../ice-and-water-density` is a 404; the content now lives on the "Water Density" page, which **was** read.
- **RSC** worksheet PDF (`edu.rsc.org/download?ac=17458`) was downloaded but could not be parsed (no PDF text tool). The RSC HTML experiment pages **were** read.
- **Chemistry World** articles returned pages with no readable article text. Not used.

## Source types

- **[GOV]** US federal agency (USGS, NOAA) or state agency (Iowa DNR).
- **[EDU-TEXT]** university-hosted open textbook (LibreTexts, CC BY-NC-SA 4.0).
- **[EDU-QA]** university physics Q&A or professor's explainer.
- **[SOC]** learned society education resource (Royal Society of Chemistry, with the Nuffield Foundation).
- **[PRESS]** popular science press (Live Science); NGO (Red Cross).

## Short codes

- **[USGS]** USGS Water Science School, "Water Density" (page dated August 24, 2026). https://www.usgs.gov/special-topics/water-science-school/science/water-density [GOV]
- **[LT-HC]** LibreTexts, "7.2: Properties of Water" (Map: Inorganic Chemistry, Housecroft). https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Map%3A_Inorganic_Chemistry_(Housecroft)/07%3A_Acids_bases_and_ions_in_aqueous_solution/7.02%3A_Properties_of_Water [EDU-TEXT]
- **[LT-CK]** LibreTexts, "15.2: Structure of Ice" (Introductory Chemistry, CK-12). https://chem.libretexts.org/Bookshelves/Introductory_Chemistry/Introductory_Chemistry_(CK-12)/15:_Water/15.02:_Structure_of_Ice [EDU-TEXT]
- **[RSC]** RSC Education / Nuffield Foundation, "The density of ice" (Practical Chemistry). https://edu.rsc.org/experiments/the-density-of-ice/1776.article [SOC]
- **[RSC-EXP]** RSC Education / Nuffield Foundation, "Water expands when it freezes". https://edu.rsc.org/experiments/water-expands-when-it-freezes/407.article [SOC]
- **[ILL-EL]** University of Illinois Physics Van, "Densities of Solids and Liquids" (answer published 10/22/2007). https://van.physics.illinois.edu/ask/listing/1588 [EDU-QA]
- **[ILL-4C]** University of Illinois Physics Van, "Water at 4 deg C" (answer published 10/22/2007). https://van.physics.illinois.edu/ask/listing/1736 [EDU-QA]
- **[WTAMU]** Christopher S. Baird (Associate Professor of Physics, West Texas A&M University), "Why does ice form on the top of a lake?", 5 Dec 2013. https://wtamu.edu/~cbaird/sq/2013/12/05/why-does-ice-form-on-the-top-of-a-lake/ [EDU-QA]
- **[NOAA]** NOAA National Ocean Service, "Where do fish go when it freezes outside?". https://oceanservice.noaa.gov/facts/fish-freeze.html [GOV]
- **[IOWA]** Iowa Department of Natural Resources, "Why don't fish freeze in winter?", 5 Dec 2014. https://www.iowadnr.gov/news-release/2014-12-05/why-dont-fish-freeze-winter [GOV]
- **[LS]** Elizabeth Howell, "Why do freezing pipes burst?", Live Science, last updated 22 July 2022. https://www.livescience.com/43408-why-do-freezing-pipes-burst.html [PRESS]
- **[REDCROSS]** American Red Cross, "Frozen Pipes". https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/winter-storm/frozen-pipes.html [PRESS]
- Not read (search summary only): LSBU "Water density anomalies" https://water.lsbu.ac.uk/water/density_anomalies.html ; Britannica "ice" https://www.britannica.com/science/ice .

---

## 1. Almost every solid sinks in its own liquid; ice does not

- [USGS], verbatim: "This is because ice is less dense than liquid water, which causes it to float. In most substances solids are more dense. If this were the case for water, ice would sink and we would not be able to ice skate or ice fish, without SCUBA equipment!"
- [RSC], verbatim: "Most solids are denser than their liquids."
- [LT-HC], verbatim: "Water however water has the anomalous property of becoming less dense when it is cooled to its solid form, ice."
- [LT-CK], verbatim: "Ice is one of few solids that is less dense than its liquid form."

Verbatim: yes. Confidence: **high**. Note that [LT-CK] itself says "one of few", which supports «casi».

## 2. The exceptions (why «único» is false)

- [ILL-EL], verbatim: "While a number of compound materials (like salts and alloys) have this property, only 5 elements on the periodic table are known to have a density that is greater in their liquid phase." Its table (solid / liquid density, g/cc, melting °C): "Arsenic 4.70 / 5.22 / 817", "Bismuth 9.80 / 10.07 / 271", "Gallium 5.90 / 6.09 / 30", "Germanium 5.32 / 5.60 / 940", "Silicon 2.33 / 2.51 / 1410".
- Search summaries (not read) of ScienceABC and similar pages add **antimony** and give expansions of about 2.6 % (Si), 3.1 % (Ga), 3.3 % (Bi), smaller than water's ~9 %. **Not verified.**
- A search summary also mentioned **acetic acid** and **plutonium**. **Not verified**; do not use.
- Note on arsenic: at normal pressure arsenic sublimes rather than melts (817 °C is its melting point under pressure). This is from my general knowledge, **not from a read source**; it is another reason to leave arsenic out of the video.

Verbatim: yes for [ILL-EL]. It is a Q&A answer written for a student, not a reference table, so confidence is **medium-high** for the list and **medium** for the exact numbers. Bismuth, gallium, silicon and germanium are the four named in the backlog too. Gallium is the friendliest example (it melts at about 30 °C, in your hand).

## 3. Why: hydrogen bonds lock the molecules into an open hexagonal lattice

- [LT-CK], verbatim: "Between 4 °C and 0 °C, the density gradually decreases as the hydrogen bonds begin to form a network characterized by a generally hexagonal structure with open spaces in the middle of the hexagons". And: "In ice (right), the hydrogen bonds become permanent, resulting in an interconnected hexagonally-shaped framework of molecules."
- [RSC], verbatim: "The lower density of ice is caused by its open lattice structure, a hydrogen-bonded, tetrahedral network similar to that of diamond". And: "The structure of liquid water has water molecules more closely packed than this below 4 °C, leading to a higher density."
- [USGS], verbatim: "Ice has a very different structure than liquid water in that the molecules align themselves in a regular lattice rather than more randomly as in the liquid form. The lattice arrangement allows water molecules to be more spread out than in a liquid, and, thus, ice is less dense than water."
- [WTAMU], verbatim: "Ice is less dense than water because of the way it forms a hexagonal crystalline structure."
- [LS], verbatim: "When water freezes, its molecules crystalize into an open hexagonal arrangement, which takes up more space than when the molecules are in their liquid form".

Verbatim: yes. Confidence: **high** for «puentes de hidrógeno», «red hexagonal con huecos». A CORDIS (EU research) news item, seen only in a search summary, argues the textbook explanation "oversimplifies"; the RSC/Chemistry World summary says hydrogen bonding "remains the key explanation". Keep the cartoon explanation simple and do not claim it is the whole story at research level.

## 4. The numbers

- **Ice density 0.917 g/cm³.** [LT-HC], verbatim: "Solid ice has a density of 917 kg m -3 ." [LT-CK] table: "0 (solid) 0.9168" and "0 (liquid) 0.9998" g/cm³. [RSC]: "The density of ice is about 0.92 g cm –3 and that of water is about 1.00 g cm –3 at 0 °C."
- **Water densest at 3.98 °C.** [LT-HC], verbatim: "The maximum density of liquid water occurs at 3.98 °C where it is 1000 kg m -3 ." [USGS]: "0.9998395 g/ml at 4.0° Celsius (39.2° Fahrenheit)". [ILL-4C]: "4 degrees C turns out to be the temperature at which liquid water has the highest density. If you heat it or cool it, it will expand."
- **~9 % expansion.** [LT-HC], verbatim: "When liquid water is cooled, it initially contracts as expected, until a temperature of 3.98 °C is reached (~4 °C). After that, it expands slightly until it reaches the freezing point, and then when it freezes, it expands by approximately 9%." And: "Since water expands to occupy a 9% greater volume in the form of ice and is less dense, it floats on liquid water, as in icebergs." [USGS]: "Upon freezing, the density of ice decreases by about 9 percent." (Loose: see headline finding 2.)
- **How much sticks out.** [USGS], verbatim: "The density of ice is about 90 percent that of water, but that can vary because ice can contain air. That means that about 10 percent of an ice cube (or iceberg) will be above the water line."

Verbatim: yes. Confidence: **high**. Use «0,92», «4 °C» and «un 9 % más de volumen». «Una décima parte asoma» is fine as «más o menos».

## 5. Lakes freeze from the top; the bottom stays near 4 °C; fish survive

- [WTAMU], verbatim: "Colder than 4° Celsius (39° Fahrenheit), water begins expanding and becomes less dense as it gets colder. As a result, close to freezing, colder water floats to the top and the warmer water sinks to the bottom." And: "Eventually, the coldest water, which has floated to the top of the lake in wintry conditions, freezes to form a layer of ice."
- [ILL-4C], verbatim: "the temperature of water at the bottom of a lake in the winter is almost always 4 degrees C, since the densest water will settle to the bottom -- if it gets any colder or warmer, it will rise. Ice floats on top of lakes, preventing evaporation (and convection in the frozen layer), and lakes stay liquid underneath, allowing fish and other life to survive."
- [LT-CK], verbatim: "Ponds or lakes begin to freeze at the surface, closer to the cold air." And: "If the ice were to sink as it froze, entire lakes would freeze solid. Since the ice does not sink, liquid water remains under the ice all winter long. This is important, as fish and other organisms are capable of surviving through winter."
- [LT-HC], verbatim: "if it all turned solid during the winter, it would kill all the life within it."
- [NOAA], verbatim: "The layer of ice that forms on top of a lake, pond, river, or stream provides some insulation that helps the waterbody retain its heat. Because warm water sinks in very cold freshwater, fish in these water bodies often gather in groups near the bottom." And: "most fish simply school in the deepest pools and take a \"winter rest.\""
- [IOWA], verbatim: "First, ice forms at the surface first, not from the bottom up. While some small creeks can freeze all the way through, that's not the case for most lakes and rivers. Once the water is at about 39 degrees Fahrenheit throughout the lake, it's ready to start freezing."

Verbatim: yes. Confidence: **high** for top-down freezing, the insulating lid and fish surviving below. **Medium** for "the bottom is always 4 °C": [ILL-4C] says "almost always", and real lakes vary (shallow ponds can freeze solid, per [IOWA]). Say **«el fondo se queda cerca de 4 °C»**. This applies to **fresh water** (NOAA says "very cold freshwater"); sea water behaves differently. Do not apply it to the sea.

## 6. Why pipes (and bottles) burst

- [RSC-EXP], verbatim: "In this practical, students observe what happens when a bottle is filled with water and allowed to freeze. The water expands as it freezes, which breaks the bottle."
- [REDCROSS], verbatim: "Water has a unique property in that it expands as it freezes. This expansion puts tremendous pressure on whatever is containing it, including metal or plastic pipes." (Note: it calls the property "unique", which section 2 shows is wrong. Use it only for the pressure point.)
- [LS], verbatim: "As the ice expands, it pushes liquid water toward the closed faucet. This causes an immense amount of water pressure to build between the ice blockage and the faucet — eventually, the pipe ruptures under the pressure, usually at a spot where there's little or no ice." It also quotes John Galeotafiore (Consumer Reports): "If there's no relief, ice is just going to burst a pipe".
- Search summaries (not read) attribute the "pressure between blockage and tap" mechanism to University of Illinois research on frozen pipes. **I did not find or read the original study.**

Verbatim: yes for the three sources above. Confidence: **high** that freezing water can break a closed bottle or pipe. **Medium** for the "it bursts where there is no ice" detail (press source; mechanism plausible; original research not read).

---

## Safe to use
1. Almost every substance's solid is **denser** than its liquid and **sinks** in it; ice **floats**. [USGS, RSC, LT-CK]
2. Ice is **about 0.92 g/cm³**; liquid water about **1.00**. [LT-HC, LT-CK, RSC]
3. Freezing water **takes up about 9 % more volume**. [LT-HC]
4. In ice, **hydrogen bonds** lock the molecules into an **open hexagonal lattice with holes**, which takes up more room. [LT-CK, RSC, USGS, WTAMU]
5. Liquid water is **densest at about 4 °C** (3.98 °C). [LT-HC, USGS, ILL-4C]
6. So in winter a **fresh-water** lake's coldest water rises, it **freezes from the top**, the ice **insulates** the rest, and **fish survive below**, resting near the bottom. [WTAMU, ILL-4C, LT-CK, NOAA, IOWA]
7. If ice sank, **lakes would freeze solid** and life in them would die. [LT-CK, LT-HC]
8. Freezing water **can break a closed bottle**. [RSC-EXP]

## Use with care (and how to phrase it)
- **Exceptions:** «Casi todo… salvo unas pocas sustancias, como el galio, el bismuto o el silicio». Avoid arsenic and antimony (see section 2). Do not give their percentages.
- **The 9 %:** «El hielo ocupa un 9 % más». Not «es un 9 % más ligero» (it is ~8 %).
- **Bottom temperature:** «el fondo se queda cerca de 4 °C», not «siempre a 4 °C». Fresh water only.
- **Pipes:** «Por eso revientan botellas y tuberías» is safe. The twist «y suelen romperse donde no hay hielo» is press-sourced: optional, with «según los fontaneros/ingenieros» or leave out.
- **Floating fraction:** «solo asoma más o menos una décima parte». USGS says it varies with air in the ice.
- **Fish:** «descansan cerca del fondo», not «hibernan» (NOAA says "winter rest"; only some species bury into mud).

## Do not use
- «El agua es la única sustancia que…» / «Es la única que flota». False (section 2). Also do not copy the Red Cross's "unique".
- «El hielo es un 9 % menos denso» (it is ~8 %).
- «El fondo del mar está a 4 °C» / the 4 °C rule for oceans (sea water is different).
- «Sin esto no habría vida en la Tierra». Plausible but not in any source read; too big a claim.
- Acetic acid, plutonium, antimony as examples (not verified).
- Britannica or LSBU quotes (not read).

## To check by hand (optional)
1. Britannica "ice" and LSBU "density anomalies" pages in a browser, to add a reference quote on 0.9167 g/cm³ and on other expanding substances.
2. The original University of Illinois frozen-pipe research (author not identified), if the pipe twist goes in.

---

## Hook lines (Spanish, 1–2 s; state the oddity, hold back the why)
1. «Si el hielo se hundiera, los lagos se congelarían enteros… con los peces dentro.» (Matches title A.)
2. «Casi cualquier sólido se hunde en su propio líquido. El hielo, no.» (Matches title B.)
3. «Bajo un lago helado, el fondo se queda a unos 4 grados. Y no es casualidad.» (Matches title C.)

## Closing payoff (Spanish)
«Las moléculas de agua, al congelarse, se dan la mano en hexágonos y dejan huecos. Por eso el hielo ocupa un 9 % más, flota y tapa el lago como una manta. Debajo, a unos 4 grados, los peces esperan a la primavera. Y por eso, en invierno, una botella llena en el congelador acaba rota.»

## Suggested beat order for about 45 s
A suggestion only; the script owner decides.

| Time | Beat |
|---|---|
| 0–3 s | Hook 1. A lake cross-section; an ice slab **sinks** (counterfactual, tinted grey/red «¿Y si…?»), the lake fills with ice from the bottom, a cartoon fish freezes in a block. Rewind |
| 3–9 s | A beaker lineup: a cube of «cera», «metal», «aceite sólido» each sinks into its own melt. Then an ice cube **floats**. Label «casi todos se hunden» |
| 9–13 s | Small aside: three badge characters «galio», «bismuto», «silicio» wave from the corner: «nosotros también flotamos». Label «casi» |
| 13–24 s | Zoom into molecules: liquid water = cartoon molecules (big O head, two little H hands) jostling close together. Cooling: they **hold hands** (hydrogen bonds as glowing arms) into a hexagon, leaving a hole in the middle. Counter «+9 % de volumen» |
| 24–29 s | Density scale: «agua 1,00» vs «hielo 0,92». Ice cube bobbing, about a tenth above the line |
| 29–40 s | Lake cross-section through autumn to winter: a thermometer on the side; the coldest layer rises, a lid of ice forms on top, the bottom is labelled «≈ 4 °C»; fish gather near the bottom, slow, «descansando» |
| 40–45 s | Payoff; final gag: a glass bottle in a freezer cracks (no brand), label «por eso revientan las tuberías» |

## Title proposals
Rules from `docs/TITLES_RESEARCH.md` §7: true word for word, key noun early, a statement not a question, ≤ 60 characters, at most one real danger word, no caps. Character counts measured with Python `len`.

| # | Title | Chars | Rules applied / support |
|---|---|---|---|
| A | Si el hielo se hundiera, los lagos se helarían enteros | 54 | Key noun «hielo» in the first words (rules 2, 5). Statement of a consequence, the *why* withheld (rules 3, 4). Supported by [LT-CK] "entire lakes would freeze solid". Matches hook 1. |
| B | El hielo flota, y casi ningún sólido flota en su líquido | 56 | The oddity as a plain fact, with «casi» to stay true (rule 1, section 2). Short words (rule 7). Supported by [USGS, RSC, LT-CK, ILL-EL]. Matches hook 2. |
| C | Bajo un lago helado, el fondo se queda a unos 4 grados | 54 | The number *is* the surprise (rule 7). «unos» keeps it true (section 5). Supported by [ILL-4C, IOWA, WTAMU]. Matches hook 3. |

Recommendation: **A** for the feed: the most vivid picture and it hides the mechanism. **B** is the safest on rule 1 and the most searchable («hielo flota»). Description keywords: «por qué flota el hielo», «densidad del agua», «4 °C», «puentes de hidrógeno», «lagos congelados», «peces en invierno», «tuberías congeladas», «ciencia de invierno». These titles are untested; they follow the evidence and are not proven winners.

## Cover (2 short uppercase lines)
- **EL HIELO**
- **NO DEBERÍA FLOTAR**

Caveat: «no debería» suggests a law is broken. It holds up only read as «casi todo sólido se hunde». The stricter alternative is **«CASI TODO SE HUNDE» / «EL HIELO, NO»**. Picture: a split lake cross-section, ice lid on top, a smiling cartoon fish below, a hexagon of hand-holding molecules floating in the ice.

## What to animate
- **Molecules as cartoon characters:** each H₂O is a round red-ish oxygen "head" with two small white hydrogen "hands" at about 104° (visually V-shaped). In liquid they wander and briefly grab hands; in ice each holds hands with four neighbours, forming hexagonal rings with a visible empty hole in the middle. Hand-holds glow as dashed lines (hydrogen bonds). Do not draw the hexagon as flat "six molecules in a circle" only; a 2D honeycomb is fine as a simplification, with a small «(simplificado)» tag.
- **Lake cross-section:** fresh-water lake, sky above, a side thermometer bar with layers coloured by temperature; ice lid at the top, bottom labelled «≈ 4 °C»; a few simple fish (no species likeness required) resting near the bottom with slow fin motion; mud bottom.
- **Exceptions corner:** gallium, bismuth, silicon as small element badges (symbol text Ga, Bi, Si), not real product photos.
- **Optional RSC demo idea:** ice cube on a layer of oil over water ([RSC] "The density of ice"): it floats on the oil, the melt drips down and sinks. A clean visual of «agua más densa que hielo». Draw it ourselves.
- **Determinism:** everything a pure function of `t`. Liquid molecules: position `p_i(t) = p0_i + A·(sin(2π f_i t + φ_i), cos(2π g_i t + ψ_i))` with `p0_i, f_i, φ_i…` from `hash(i)`. Freezing: `s(t) = smoothstep(t_a, t_b, t)` blends each molecule from its wandering position to its fixed lattice site `L_i` (`p = mix(p_liquid(t), L_i, s)`), and hand-hold opacity = `s`. Volume counter `= round(9·s)` %. Ice bob: `y(t) = y_eq + a·e^(−k(t−t0))·cos(ω(t−t0))`. Lake cooling: layer temperature `T(z,t)` is a closed-form blend; ice thickness `h(t) = H·clamp((t−t_f)/d)`. Fish fin `θ = θ0·sin(2π·0.4·t + φ_k)`. Bottle crack at fixed `t_c`, crack lines precomputed from `hash`. No `Math.random`, no state between frames.
- **Audio:** music and SFX synthesised by us: soft glassy chimes when hands join, a low creak for ice forming, a muffled underwater hum under the lake, a sharp crack for the bottle.

## Rights notes
- Facts and numbers are not protected. Quotes above are short research quotes; the script paraphrases them in Spanish.
- LibreTexts is CC BY-NC-SA 4.0 and RSC/Nuffield figures are RSC copyright: **do not copy their diagrams** (e.g. the RSC ice-lattice image, the WTAMU density plot, even though Baird marks his plot public domain). Draw our own.
- No brands on the bottle, freezer or pipes.
