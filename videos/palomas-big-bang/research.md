# Research: "Las palomas que oyeron el Big Bang"

Method: every quote marked "verbatim: yes" was fetched with curl (raw HTML or PDF via pdftotext), tags stripped, and the sentence confirmed in the text. Anything else is marked "no". Quotes are not from memory. Whitespace/hyphenation from PDFs was normalised only.

Short codes for sources:
- [NOBEL-PR] https://www.nobelprize.org/prizes/physics/1978/press-release/
- [WILSON-LEC] https://www.nobelprize.org/uploads/2018/06/wilson-lecture-1.pdf (Robert W. Wilson, Nobel Lecture, 8 Dec 1978, "The Cosmic Microwave Background Radiation"; linked from https://www.nobelprize.org/prizes/physics/1978/wilson/lecture/)
- [PW1965] https://articles.adsabs.harvard.edu/pdf/1965ApJ...142..419P (Penzias & Wilson 1965, ApJ 142, 419; scan of the page also holds the end of the Dicke et al. letter)
- [APS-2002] https://www.aps.org/publications/apsnews/200207/history.cfm (APS News, "This Month in Physics History", July 2002. Its headline says "June 1963", which is wrong; the body text is fine)
- [APS-SITE] https://www.aps.org/funding-recognition/historic-sites/holmdel-horn-antenna
- [WILSON-2009] https://www.cfa.harvard.edu/~rwilson/PeeblesBook_mypart.pdf (R. W. Wilson, recollection in a Cambridge UP book, 2009)
- [NASA-COBE] https://science.nasa.gov/mission/cobe/science/
- [NASA-PCOS] https://pcos.gsfc.nasa.gov/science/big-bang.php
- [WIKI-PENZIAS] https://en.wikipedia.org/wiki/Arno_Penzias ; [WIKI-DISC] https://en.wikipedia.org/wiki/Discovery_of_cosmic_microwave_background_radiation (secondary, only used where noted)

---

## 1. Year, place, the antenna

Claim: In 1964-65 Bell Labs radio astronomers Penzias and Wilson used a 20-foot horn-reflector antenna at Crawford Hill, Holmdel, New Jersey. It was built in 1960 for the Echo satellite system, which became obsolete, freeing the antenna for research.
ES: En 1964-65, en Holmdel (Nueva Jersey), una antena de bocina de seis metros, construida en 1960 para el satélite Echo, quedó libre para la astronomía.

- [APS-2002]: "Bell Labs had built a giant, 20-foot horn-shaped antenna in Holmdel, NJ in 1960 as part of a very early satellite transmission system called Echo, but the launch of the Teslar satellite a few years later made the Echo system obsolete for its intended commercial application." (The word "Teslar" is a typo for Telstar, in the source. Do not repeat it.)
- [APS-SITE]: "Bell Labs radio astronomers Arno Penzias and Robert Wilson were using a large horn antenna in 1964 and 1965 to map signals from the Milky Way, when they serendipitously discovered the CMB." and "In 1960, Bell Labs built a 20-foot horn-shaped antenna in Holmdel, NJ to be used with an early satellite system called Echo."
- [WILSON-LEC]: "The 20-foot horn-reflector shown in Fig. 1 was built by A. B. Crawford and his associate? in 1960 to be used with an ultra low-noise communica- tions receiver for signals bounced from the Echo satellite." (the "?" is an OCR glitch in the PDF text layer.)
- [PW1965]: "Measurements of the effective zenith noise temperature of the 20-foot horn-reflector antenna (Crawford, Hogg, and Hunt 1961) at the Crawford Hill Laboratory, Holmdel, New Jersey, at 4080 Mc/s ..."
- Size: 20 foot is about 6 m (the horn's aperture; my conversion, not stated in the sources).

Verified verbatim: yes. Confidence: high.
Disagreements: National Historic Landmark year. [APS-2002] and [APS-SITE] say 1990 ("designated a National Historic Landmark in 1990"). A search snippet of IEEE Spectrum said 1989 (not verified in raw HTML). Avoid the year, or say 1990 citing APS. Wavelength: 7.35 cm (4080 MHz).

## 2. The noise

Claim: Excess antenna temperature of about 3.5 K at 7.35 cm, "isotropic, unpolarized, and free from seasonal variations" (July 1964 - April 1965).
ES: Un ruido sobrante de unos 3,5 grados, igual en todas las direcciones y en todas las estaciones.

- [PW1965]: "...at 4080 Mc/s have yielded a value about 3.5 K higher than expected. This excess temperature is, within the limits of our observations, isotropic, unpolarized, and free from seasonal variations (July, 1964-April, 1965)." And: "we compute the remaining unaccounted-for antenna temperature to be 3.5 ± 1.0 K at 4080 Mc/s." (the ± sign is lost in the text layer, so I wrote it from the surrounding context.)
- [WILSON-LEC]: "We stated in the original paper that 'This excess temperature is, within the limits of our observations, isotropic, unpolarized, and free of seasonal variations'." Note: the lecture misquotes "free from" as "free of". Also: "we subtracted the known sources with a result of 3.4 K" (the text layer shows "3.4 1 K"; the lecture's refined value is 3.4 K).
- Day and night: [WIKI-DISC] (secondary): "This residual noise was 100 times more intense than they had expected, was evenly spread over the sky, and was present day and night." The primary paper says "isotropic" and "free from seasonal variations" but I did not find "day and night" in the primary text.
- [APS-2002]: "The noise was a uniform signal in the microwave range (with a wavelength of 7.35 centimeters), and seemed to come from all directions."
- [NASA-COBE]: "In 1964, Arno Penzias and Robert Wilson of the Bell Telephone Laboratories, using a sensitive microwave antenna in Holmdel, New Jersey, found an unexplained noise in their data. It came from all parts of the sky with equal intensity: the CMB (cosmic microwave background)."

Verified verbatim: yes (PW1965, WILSON-LEC, APS-2002, NASA-COBE); "day and night" only via Wikipedia. Confidence: high for 3.5 K / all directions / no seasonal change; medium for "day and night".
Disagreements: popular "about 3 degrees" vs paper's 3.5 K (3.4 K in the lecture). 3.5 K in the paper; the true CMB is 2.7 K because the 3.5 figure still carried measurement uncertainty (+-1 K). Safe line: "unos 3 grados".

## 3. What they ruled out

Claim: They ruled out New York City and man-made noise, the Milky Way, discrete radio sources, the atmosphere, the antenna's own losses, ground pickup and the 1962 high-altitude nuclear explosion's trapped particles.
ES: Descartaron Nueva York, la Vía Láctea, las radiofuentes, la atmósfera, la propia antena y hasta los restos de una explosión nuclear de 1962.

- [WILSON-LEC]: "We considered the possibility of man-made noise being picked up by our antenna. However, when we pointed our antenna to New York City, or to any other direction on the horizon, the antenna temperature never went significantly above the thermal temperature of the earth."
- [WILSON-LEC]: "In 1962, a high-altitude nuclear explosion had filled up the Van Allen belts with ionized particles. ... But after a year, any radiation from this source should have reduced considerably." (the nuclear item was a worry about a source, not a hunch about bombs in New York.)
- [WILSON-LEC]: "We calculated a contribution of 0.9 K from its resistive loss..." and "Taping ... with aluminum tape" (also [PW1965]: "Taping all the seams in the section near the throat and most of the others with aluminum tape caused no observable change in antenna temperature.")
- [APS-2002]: "They pointed the antenna at New York City and found it wasn't due to urban interference. Nor was it radiation from our galaxy or extraterrestrial radio sources."
- [APS-SITE]: "They pointed the antenna towards New York City to rule out 'urban interference', and did analysis to dismiss possible military testing from their list."

Verified verbatim: yes. Confidence: high.
Disagreements: none.

## 4. The pigeons

Claim: A pair of pigeons roosted in the narrow end of the horn near the warm cab and covered the inside with white droppings. The scientists evicted them and cleaned up. What happened to the birds depends on the source.
ES: Una pareja de palomas anidaba en la antena y la cubrió de una capa blanca; las echaron y limpiaron.

- [WILSON-LEC] (Wilson, primary, 1978): "A pair of pigeons was roosting up in the small part of the horn where it enters the warm cab. They had covered the inside with a white material familiar to all city dwellers. We evicted the pigeons and cleaned up their mess, but obtained only a small reduction in antenna temperature." Then, spring 1965: "we thoroughly cleaned out the 20-foot horn-reflector and put aluminum tape over the riveted joints. This resulted in only a minor reduction in antenna temperature."
- [WILSON-2009] (Wilson, primary, 2009): "There was a pair of pigeons living in the antenna at the time, and they had deposited their white droppings in the part of the horn where they roosted. So we cleaned up the antenna, caught the pigeons in a havahart trap, and put some aluminum tape over the joints between the separate pieces of aluminum that made it up. All of this made only a minor improvement." (A Havahart trap is a live-catch cage trap.)
- "White dielectric material": [WIKI-PENZIAS] (secondary): "An examination of the microwave horn antenna showed it was full of bat and pigeon droppings, which Penzias described as 'white dielectric material'." Verbatim confirmed in the Wikipedia page, but I did not find the phrase in a primary text. NOT verified against a primary source. Use as "Penzias lo llamó 'material dieléctrico blanco'" only with that caveat, or use Wilson's "white material familiar to all city dwellers".
- [APS-2002]: "...they decided the problem might be due to the droppings from pigeons roosting in the horn-shaped antenna, contrived a pigeon trap to oust the birds, and spent hours removing pigeon dung from the contraption." Also "Ivan Kaminow, a colleague of Penzias ..., once joked that Penzias and Wilson 'looked for dung but found gold, which is just opposite of the experience of most of us.'" Funny and citable.
- [APS-SITE]: "They cleaned out the mess and tried removing the birds and discouraging them from roosting, but they kept flying back. 'To get rid of them, we finally found the most humane thing was to get a shot gun—and at very close range [we] just killed them instantly. It's not something I'm happy about, but that seemed like the only way out of our dilemma,' said Penzias. 'And so the pigeons left with a smaller bang, but the noise remained, coming from every direction.'" (the dash after "shot gun" is a garbled character in my fetch; the sentence is otherwise exact.)
- Shipped away and returned: NOT verified verbatim. A search summary of an NPR 2005 piece ("The Big Bang's Echo", https://www.npr.org/2005/05/17/4655517/the-big-bangs-echo) said Penzias recalled they sent the captured pigeons to Whippany, about 30 miles away, and they came right back. A summary of a Nokia Bell Labs page (https://www.nokia.com/node/159528/) said a technician brought in a shotgun, and quoted Wilson "In the interest of science, the pigeons were dispatched." Both pages returned 403 / timed out for me, so none of this is checked in the page text. [APS-SITE] confirms "they kept flying back", which supports the return story.

Verified verbatim: yes for the pair of pigeons, white material, eviction, trap, cleaning, the shotgun quote (APS-SITE) and the Kaminow joke; no for the "white dielectric material" in a primary source, no for Whippany and "dispatched".
Confidence: high on pigeons/droppings/cleaning; medium on the fate of the birds.
Disagreements: Wilson 1978 says "evicted"; Wilson 2009 says caught in a Havahart trap; APS-2002 says "pigeon trap to oust the birds"; APS-SITE quotes Penzias saying they were shot dead after they kept returning. The sources do not contradict each other (trap, then return, then shot), but the story is told differently by the two men. For the video, per instructions, do not show the shooting. Safe lines: "las echaron" / "las atraparon con una trampa" and "limpiaron la antena".
Note for the script: the droppings were not the cause. Wilson says the first cleaning obtained "only a small reduction in antenna temperature" (the loss in temperature was small but nonzero; do not say "no change at all").

## 5. The noise remained after cleaning

- [WILSON-LEC]: the two quotes in item 4 ("only a small reduction", "only a minor reduction") and "By this time almost a year had passed. Since the excess antenna temperature had not changed during this time..."
- [APS-2002]: "Yet still the background radiation remained."
- [APS-SITE]: "'And so the pigeons left with a smaller bang, but the noise remained, coming from every direction.'"

Verified verbatim: yes. Confidence: high.
Disagreements: none. Precision: after cleaning there was a small drop, not zero.

## 6. Princeton, the phone calls, the two letters

Claim: Princeton's Dicke group (Dicke, Peebles, Roll, Wilkinson) was setting up an experiment to measure exactly this radiation. Penzias heard about Peebles' work via Bernard Burke of MIT, phoned Dicke, got the preprint, and the Princeton group visited Holmdel. Two letters were published side by side in the Astrophysical Journal (Vol. 142, 1965).
ES: Cerca, en Princeton, el grupo de Dicke preparaba un experimento para buscar justo esa radiación. Dos artículos se publicaron juntos en 1965.

- [WILSON-LEC]: "The sequence of events which led to the unravelling of our mystery began one day when Arno was talking to Bernard Burke of M.I.T. about other matters and mentioned our unexplained noise. Bernie recalled hearing about theoretical work of P. J. E. Peebles in R. H. Dicke's group in Princeton on radiation in the universe. Arno called Dicke who sent a copy of Peebles' preprint."
- [WILSON-LEC]: "He also said that Dicke, Roll, and Wilkinson were setting up an experiment to measure it. Shortly after sending the preprint, Dicke and his coworkers visited us in order to discuss our measurements and see our equipment. They were quickly convinced of the accuracy of our measurements. We agreed to a side-by-side publication of two letters in the Astrophysical Journal - a letter on the theory from Princeton and one on our measurement of excess antenna temperature from Bell Laboratories."
- [WILSON-LEC] on the same page: "Arno and I were careful to exclude any discussion of the cosmological theory of the origin of background radiation from our letter because we had not been involved in any of that work."
- [PW1965]: "A possible explanation for the observed excess noise temperature is the one given by Dicke, Peebles, Roll, and Wilkinson (1965) in a companion letter in this issue." The Dicke letter ends: "We deeply appreciate the helpfulness of Drs. Penzias and Wilson of the Bell Telephone Laboratories, Crawford Hill, Holmdel, New Jersey, in discussing with us the result of their measurements and in showing us their receiving system." (Dicke letter dated May 7, 1965; Penzias and Wilson dated May 13, 1965.)
- Hot-universe prediction: [APS-2002] "Dicke had begun looking for evidence to support his theory when Penzias and Wilson got in touch with his laboratory."
- The "scooped" line: [APS-2002]: "Dicke shared his theoretical work with the Bell Labs researchers, even as he resignedly admitted to his Princeton colleagues, 'We've been scooped.'" [APS-SITE]: "Upon hearing of Penzias' and Wilson's discovery, Dicke turned to his laboratory colleagues and said 'well boys, we've been scooped.'" So the wording differs between the two APS pages. The popular "Boys, we've been scooped" is attributed here as "well boys, we've been scooped" (APS-SITE). Neither is a primary source for the exact words. The phrase is usually said to have been spoken in the room at Princeton after taking the phone call from Penzias; I did not verify that framing. Say "Dicke colgó el teléfono y dijo a su equipo: 'Chicos, nos han adelantado'" only as "según APS".

Verified verbatim: yes for the sentences quoted; the exact historical wording of "scooped" is NOT established (two versions, secondary).
Confidence: high on events; medium on the exact quote.
Disagreements: [WILSON-2009] says Burke heard from Ken Turner about a Peebles colloquium at Johns Hopkins, so the route to Dicke differs in detail (Johns Hopkins colloquium vs preprint; the route Burke -> Penzias -> Dicke is the same). The APS-2002 page's date in its headline (June 1963) is wrong.

## 7. What the CMB is, simple terms

Claim: Light left over from about 380,000 years after the Big Bang, stretched by the expansion of the universe into microwaves; today it is a cold glow of about 2.7 K.
ES: Es la luz más antigua del universo, estirada hasta convertirse en microondas; hoy tiene unos 2,7 grados sobre el cero absoluto.

- [NASA-PCOS]: "The cosmic microwave background (CMB) originated just 380,000 years after the Big Bang, when the Universe was dense, hot, and opaque. As the Universe cooled, the light was decoupled and escape from the matter. We observe that same light today, stretched by the expansion of the universe to a cold 2.7K glow." (the page text is exactly as written, including "escape".)
- [NASA-COBE]: "...a temperature of 2.725 K (about 454.8 degrees below zero Fahrenheit or minus 270.4 Celsius). This observation agrees well with predictions of the remnant glow from a cosmos originating in a hot big bang." and "the oldest light in th[e universe]" (the sentence is cut off in my extraction; the visible text reads "the oldest light in th").
- [NASA-COBE]: "Alpher and Herman showed that another consequence of a hot origin for the universe is that a faint echo of radiation emitted by the original fireball should still fill the cosmos."
- [APS-SITE]: "The microwave radiation is only 3 degrees above Absolute Zero or -270 degrees C, and is uniformly perceptible from all directions." (age given there is 13.7 billion years; NASA-COBE/other pages vary.)

Verified verbatim: yes. Confidence: high.
Disagreements: the age of the universe (13.7 vs 13.77 vs 13.8 billion years) and release time (370,000 / 375,000 / 379,000 / 380,000 years) vary between NASA pages. Safe: "unos 380 000 años después del Big Bang", "unos 2,7 K".

## 8. Nobel Prize 1978

Claim: The 1978 Nobel Prize in Physics was split into two equal parts: one to Pyotr Kapitsa (low-temperature physics), the other shared equally by Penzias and Wilson, "for their discovery of cosmic microwave background radiation".
ES: Nobel de Física 1978: la mitad para Kapitsa; la otra mitad, a partes iguales, para Penzias y Wilson "por su descubrimiento de la radiación cósmica de fondo de microondas".

- [NOBEL-PR] (17 October 1978): "The Royal Swedish Academy of Sciences has decided to award the 1978 Nobel Prize for Physics in two equal parts: one to Professor Piotr Leontevitch Kapitsa, Institute of Physical Problems, USSR Academy of Sciences, Moscow, for his basic inventions and discoveries in the area of low-temperature physics; and the other, to be shared equally between Dr Arno A. Penzias and Dr Robert W. Wilson, Bell Telephone Laboratories, Holmdel, New Jersey, USA, for their discovery of cosmic microwave background radiation."
- Also in the press release: "Thus, the discovery of cosmic microwave background radiation by Penzias and Wilson has marked an important stage in the science of cosmogony."

Verified verbatim: yes. Confidence: high.
Disagreements: spelling "Piotr Leontevitch Kapitsa" (press release) vs "Pyotr Kapitsa" (modern). Prize is shared 1/4 and 1/4 for Penzias and Wilson, 1/2 for Kapitsa (follows from "two equal parts" and "shared equally"). Princeton's group did not share it ([APS-SITE]: "only Penzias and Wilson received the Nobel Prize for the discovery of the CMB").

## 9. Other verified details useful for visuals

- The pigeon trap became a museum object: [APS-2002]: "Even the lowly pigeon trap has found its way into posterity. It is now one of the key artifacts on permanent display in Washington, DC, part of a new exhibit at the Smithsonian Institute's National Air & Space Museum that debuted in September 2001, entitled, 'Exploring the Universe.'" (as of 2002; not re-checked against the museum's own site, whose URL I tried returned 404).
- Kaminow joke (see item 4): "looked for dung but found gold, which is just opposite of the experience of most of us." Verbatim yes ([APS-2002]).
- Cooling: [APS-2002]: "suppressing interference from the heart of the receiver itself by cooling it with liquid helium." Good visual (receiver in a cold bath).
- Wilson on the first reaction: [WILSON-LEC] "We were pleased that the mysterious noise appearing in our antenna had an explanation of any kind, especially one with such significant cosmological implications. Our mood, however, remained one of cautious optimism for some time." Useful to avoid the "they instantly shouted Big Bang" myth.
- Near-miss: [WILSON-LEC] says that "Doroshkevich and Novikov (1964)" even pointed at this very Bell Labs horn as the best instrument to detect relic radiation, but misread a paper (Penzias' lecture, https://www.nobelprize.org/uploads/2018/06/penzias-lecture.pdf: "explicity focuses upon the Bell Laboratories twenty-foot horn reflector at Crawford Hill as the best available instrument for its detection!"). Also Ohm 1961 had already measured an excess of "almost exactly three degrees", which was mis-understood. Both quotes are in Penzias' Nobel lecture (verbatim yes).
- Wilson's measurement count: [WILSON-LEC] Fig. 10 caption: "Results of our 3965 measurements of the microwave background."
- Hugely popular "noise from the Big Bang on your old TV" is NOT verified by me; do not use without a source.

---

## URLs read (raw via curl unless noted)
OK, content used:
- https://www.nobelprize.org/prizes/physics/1978/press-release/
- https://www.nobelprize.org/uploads/2018/06/wilson-lecture-1.pdf
- https://www.nobelprize.org/uploads/2018/06/penzias-lecture.pdf
- https://articles.adsabs.harvard.edu/pdf/1965ApJ...142..419P (page of the Penzias & Wilson letter; one page scan, has the Dicke letter's closing lines)
- https://www.aps.org/publications/apsnews/200207/history.cfm
- https://www.aps.org/funding-recognition/historic-sites/holmdel-horn-antenna
- https://www.cfa.harvard.edu/~rwilson/PeeblesBook_mypart.pdf
- https://science.nasa.gov/mission/cobe/science/
- https://pcos.gsfc.nasa.gov/science/big-bang.php
- https://en.wikipedia.org/wiki/Arno_Penzias ; https://en.wikipedia.org/wiki/Discovery_of_cosmic_microwave_background_radiation (secondary)
- https://spectrum.ieee.org/big-bang-theory-discovery (quote about washing the antenna: "They went so far as to take rags and detergents to carefully wash the antenna from the droppings of a pair of pigeons that had nested there," attributed to Leonardo Colletti; secondary, not used above)
- Fetched but nothing useful: nobelprize.org summary/biographical/facts pages, https://map.gsfc.nasa.gov/universe/bb_tests_cmb.html, https://science.nasa.gov/ems/06_microwaves/, https://history.aip.org/exhibits/cosmology/ideas/bigbang.htm, https://www.nps.gov/parkhistory/online_books/butowsky5/astro4k.htm (short), the Nokia history landing page (no pigeon text).

## Failures
- https://www.aip.org/history-programs/niels-bohr-library/oral-histories/4560: 403 (not read; AIP oral histories not checked).
- https://www.npr.org/... (2005 "The Big Bang's Echo", and 2024 Penzias obituary): 403 via curl; WebFetch timed out. The Whippany story is therefore unverified.
- https://www.nokia.com/node/159528/ (Bell Labs "A breakthrough with a bang"): 403 via curl and WebFetch. Shotgun-technician and "dispatched" quote unverified.
- https://www.britannica.com/biography/Arno-Penzias: 403. https://www.nytimes.com/... 1978 article: 403.
- https://airandspace.si.edu/... pigeon trap object page (URL guessed): 404; the Smithsonian exhibit claim rests on APS-2002 only.
- https://iopscience.iop.org/article/10.1086/148307/pdf, https://imagine.gsfc.nasa.gov/..., https://science.nasa.gov/universe/overview/origins/, https://www.nrao.edu/archives/..., https://www.nps.gov/articles/000/horn-antenna.htm, https://www.nokia.com/bell-labs/about/history/nobel-prizes/: 404 (guessed URLs).
- Exact "Boys, we've been scooped" origin (a first-hand account, e.g. Weinberg, Peebles, or Wilkinson recollection): not found. Two APS wordings only.
- "White dielectric material" in a primary text (Penzias): not found; only via Wikipedia.
