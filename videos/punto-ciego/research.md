# Research: the blind spot (working slug `punto-ciego`)

Consulted 2026-12-15. Research in English; proposed lines in Spanish.

Method: quotes marked "verbatim: yes" were fetched with curl (raw HTML or PDF, tags stripped, `pdftotext` for PDFs), and the sentence was found in the page text. "Verbatim: WebFetch" means the page blocked curl and was read through a summarising fetch tool asked for exact sentences; treat those as near-verbatim and re-check before quoting on screen. "Search only" means the claim was seen in a search-engine summary and the page was not read. No quote comes from memory. In PDF extractions the degree sign was sometimes lost; where I restored it, I say so.

Source types: **[TEXTBOOK]** university textbook · **[PR]** peer-reviewed paper or peer-reviewed encyclopedia · **[PRIMARY]** 17th-century original · **[REF]** scholarly reference work · **[ORG]** university or library page · **[NASA]** · **[WIKI]** Wikipedia only.

Short codes:
- [PURVES3] Purves et al., *Neuroscience*, 3rd ed. (Sinauer, 2004), ch. 10–11, incl. Box 11A "The Blind Spot", p. 262. PDF copy hosted by Radboud University: https://www.mbfys.ru.nl/~johnvo/InfoInternships/StartupPapers/Purves-Ch10-Ch13.pdf [TEXTBOOK]. Same main-text passage in the 2nd ed. (2001) on NCBI Bookshelf: https://www.ncbi.nlm.nih.gov/books/NBK11145/ . NCBI returned a reCAPTCHA page to curl and to WebFetch, so I read the NBK11145 text through a public mirror (git.lsit.ucsb.edu copy of that page). The mirror has the main text, but not Box A. **For `sources.json`, cite NBK11145 for the main-text quote. Box A is quoted from the 3rd ed. PDF; check it against the Bookshelf box before using it as a URL.**
- [WEBVISION] Kolb, "Simple Anatomy of the Retina", Webvision (University of Utah): https://webvision.med.utah.edu/book/part-i-foundations/simple-anatomy-of-the-retina/ [ORG/TEXTBOOK]
- [SCHOLARPEDIA] Gregory & Cavanagh (2011), "The Blind Spot", *Scholarpedia* 6(10):9618, doi:10.4249/scholarpedia.9618: http://www.scholarpedia.org/article/The_Blind_Spot [PR] (peer-reviewed encyclopedia; "Reviewed by: Anonymous, Accepted on: 2011-09-21")
- [MEERMEIER] Meermeier, Lappe, Li, Rifai, Wahl, Rucci (2023), "Fine-scale measurement of the blind spot borders", *Vision Research* 211:108208. Author PDF: https://www.uni-muenster.de/imperia/md/content/psyifp/ae_lappe/meermeier_2023.pdf [PR]
- [WANG] Wang et al. (2017), "Impact of Natural Blind Spot Location on Perimetry", *Scientific Reports* 7:6143, doi:10.1038/s41598-017-06580-7: https://pmc.ncbi.nlm.nih.gov/articles/PMC5522496 [PR], read via WebFetch
- [PHILTRANS] "A New Discovery touching Vision", *Philosophical Transactions* vol. 3, no. 35 (Monday, May 18, 1668), pp. 668–671. OCR text: https://jimclifford.ca/philosophical-transactions-ocr-1665-1869/articles/jstor-101271/ ; issue date and contents page: https://en.wikisource.org/wiki/Philosophical_Transactions/Volume_3/Number_35 [PRIMARY]. royalsocietypublishing.org returned 403.
- [DSB] "Mariotte, Edme", *Dictionary of Scientific Biography* entry, reproduced on Encyclopedia.com: https://www.encyclopedia.com/people/science-and-technology/physics-biographies/edme-mariotte [REF]
- [LINDAHALL] W. B. Ashworth Jr., "Scientist of the Day – Edmé Mariotte", Linda Hall Library (May 12, 2022): https://www.lindahall.org/about/news/scientist-of-the-day/edme-mariotte [ORG]
- [YOSHIDA] Yoshida et al. (2015), cephalopod eye/visual system evolution, *Integrative and Comparative Biology* 55(6):1070: https://pmc.ncbi.nlm.nih.gov/articles/PMC4652037/ [PR]
- [CAM-GUCK] University of Cambridge, "Guiding the light" (press article on Franze et al. 2007, *PNAS* 104:8287, doi:10.1073/pnas.0611180104): https://www.cam.ac.uk/research/news/guiding-the-light [ORG]. The PNAS paper itself returned 403 (pnas.org and the MPG PDF).
- [GREGORY91] Ramachandran & Gregory, "Perceptual filling in of artificially induced scotomas in human vision" (*Nature* 350:699, 1991), web copy: https://richardgregory.org/papers/percep_filling/perceptual-filling-scotomas.htm [PR, web copy]
- [NASA-MOON] NASA Moon Fact Sheet: https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html [NASA]
- [WIKI-BS] https://en.wikipedia.org/wiki/Blind_spot_(vision) [WIKI]

---

## 1. What the blind spot is

Claim: where the optic nerve leaves the eye (the optic disc), there are no photoreceptors, so that patch of the retina cannot detect light. Each eye has one.
ES: En cada ojo hay un punto donde no puedes ver nada: justo donde el nervio óptico sale del ojo. Ahí no hay ni conos ni bastones.

- [PURVES3] / NBK11145 main text: "Ganglion cell axons exit the retina through a circular region in its nasal part called the optic disk (or optic papilla), where they bundle together to form the optic nerve. This region of the retina contains no photoreceptors and, because it is insensitive to light, produces the perceptual phenomenon known as the blind spot (Box A)."
- [PURVES3] Box A: "In fact, all of us have a physiological scotoma of which we are quite unaware, the so-called "blind spot." The blind spot is the substantial gap in each monocular visual field that corresponds to the location of the optic disk, the receptor-free region of the retina where the optic nerve leaves the eye".
- [SCHOLARPEDIA]: "The natural blind spot occurs where axons passing over the front of the retina converge to form the head of the optic nerve, and where retinal blood vessels enter and exit the eyeball, resulting in a hole in the photoreceptor mosaic."
- [WEBVISION]: the optic nerve head is "a circular to oval white area measuring about 2 x 1.5 mm across."

Verbatim: yes. Confidence: high.

## 2. Why we never notice it (filling-in)

Claim: with both eyes open, each eye covers the other's blind spot. With one eye shut, the visual system seems to "fill in" the gap from its surroundings. How it does this is **not fully settled**: active filling-in by the cortex, or simply ignoring the gap.
ES: Con los dos ojos abiertos, un ojo tapa el hueco del otro. Y con uno cerrado, tu cerebro rellena el hueco con lo que hay alrededor.

- [PURVES3] Box A: "With both eyes open, information about the corresponding region of visual space is, of course, available from the temporal retina of the other eye. But this fact does not explain why the blind spot remains undetected with one eye closed. When the world is viewed monocularly, the visual system appears to "fill-in" the missing part of the scene based on the information supplied by the regions surrounding the optic disk."
- [PURVES3] Box A: "Remarkably, the pencil looks complete!" … "suggesting that "filling-in" the blind spot is based on cortical mechanisms that integrate information from different points in the visual field, the mechanism of this striking phenomenon is not clear. Herman von Helmholtz pointed out in the nineteenth century that it may just be that this part of the visual world is ignored".
- [SCHOLARPEDIA]: "They are either filled in perceptually (a remarkable phenomenon) or they are ignored and so not seen." And: "filling-in works for any colour and even for complex patterns."

Verbatim: yes. Confidence: high that we do not notice it and that the gap takes on its surroundings. **Medium** for "the brain paints it in" as a mechanism.
Precision: say "tu cerebro lo rellena con lo que hay alrededor" (this is the textbook's framing). Do not say "tu cerebro se lo inventa" or "tu cerebro te miente" as settled science. Do not describe a specific neural mechanism.

## 3. Size and position (and the full-moon comparison)

Claim: the blind spot is about 15° to the outer (temporal) side of where you look, slightly below the horizontal, and roughly 5–7° wide by 7.5–10° tall (an upright oval). The full Moon is about 0.53° across, so about 10 full moons fit side by side across it, and roughly 15 stacked top to bottom.
ES: Es más grande de lo que crees: en ese hueco cabrían unas diez lunas llenas, una al lado de otra.

- [PURVES3] Box A: "How can we be unaware of such a large defect in the visual field (typically about 5°×8°)?" (degree signs restored; the PDF extraction shows them as a broken character).
- [MEERMEIER] (peer-reviewed): "Located approximately 15 to 20 degrees in the temporal periphery, it corresponds to the region on the retina at which the optic nerve leaves the eye and no photoreceptors exist. It has a roughly oval shape given by the optic disc, the optic nerve head, and ranges in length from 5° to 7° on the horizontal meridian and from 7.5° to 10° on the vertical meridian (Armaly, 1969; Chamlin, 1960; Dolderer, …; Safran, …, 1993)." (degree signs restored). Also: "Thus, the blind spot spans a considerable fraction of the visual field, more than 50 times the area covered by the foveola".
- [WANG] (WebFetch), on location: "Mean and standard deviation of horizontal and vertical NBSL were 14.33° ± 1.37° and −2.06° ± 1.27°, respectively." Normal-subject comparison (Safran et al.): "15.48° ± 0.95°" horizontal, "−2.03° ± 0.91°" vertical.
- [NASA-MOON]: "Apparent diameter (seconds of arc) 1896" (mean, at opposition). 1896″ = 0.527°.
- [WIKI-BS]: "about 12–15° temporally and 1.5° below the horizontal and is roughly 7.5° high and 5.5° wide." [WIKI], consistent with the above.

My arithmetic (not from a source): with a width of 5–5.5°, 5 / 0.527 ≈ 9.5 and 5.5 / 0.527 ≈ 10.4 moons across. With a height of 8°, 8 / 0.527 ≈ 15 moons stacked. Area: a 5°×8° oval is about 31 deg² and the Moon's disc about 0.22 deg², a ratio of about 140. Packed circles fit fewer than that, so "más de cien lunas" for area is an estimate, not a sourced figure.

Verbatim: yes (Purves, Meermeier, NASA); WebFetch (Wang). Confidence: high for "about 5–8°" and "about 15° to the side".
Disagreements:
- [SCHOLARPEDIA] gives a smaller and closer spot ("about 4° of visual angle" … "about 10° … to the left of central vision"). This contradicts the textbook and the measurement papers. **Do not use Scholarpedia's numbers.**
- Size varies between people (Mariotte noticed this himself, see item 4) and between measurement methods. Say "unas diez lunas", not "exactamente 11".

Safe line: «En ese hueco cabrían unas diez lunas llenas, una al lado de otra.» Use with care: «más de cien lunas» (area, my estimate). Do not use: a precise count ("11 lunas") as fact.

## 4. Edme Mariotte's discovery (1668)

Claim: the French physicist Edme Mariotte (died 1684, birth date unknown) predicted the blind spot from anatomy and proved it with two paper marks on a wall. He reported it in 1668. An English summary appeared in the Royal Society's *Philosophical Transactions* on May 18, 1668. He showed it to members of the Paris Academy "in his Majesties Library" (the French king's library). He then drew the **wrong** conclusion from it: that vision happens in the choroid, not in the retina.
ES: En 1668, un francés, Edme Mariotte, pegó dos papelitos en una pared, cerró un ojo… y uno desapareció.

- [PHILTRANS] (Mariotte's letter to Pecquet, English summary): "Having often observed in Anatomical Dissections of Men as well as Brutes, that the Optick Nerve does never answer just to the Middle of the bottom of the Eye … I made this Experiment; I fastn'd on an obscure Wall about the hight of my Eye, a small round paper, to serve me for a fixt point of Vision; and I fastned such an other on the side thereof towards my right hand, at the distance of about 2. foot; but somewhat lower than the first".
- [PHILTRANS]: "being about 10. foot distant, the second paper totally disappear'd." And: "one would believe, the second paper were by a flight taken away, if one did not soon finde it again by the least stirring of one's Eye."
- [PHILTRANS], who saw it: "You have made it yourself, in his Majesties Library, where I shewed it to those of your Illustrious Assembly; and you as well as I, found the like variety, there being some, who, at the distances mention'd, lost the sight of a Paper, 8 inch, large, and others, who ceased not to see it, but when it was somewhat less".
- [PHILTRANS], his wrong inference: "This Experiment hath given me cause to doubt, Whether Vision was indeed perform'd in the Retina (as is the Common opinion) or rather in that other Membrane, which at the bottom of the Eye is seen through the Retina, and is called the Choroides."
- [PHILTRANS], Pecquet's reply: "Every one wonders, that no person before you hath been aware of this Privation of Sight, which every one now finds, after you have given notice of it."
- [PHILTRANS], the channel: the text was "lately sent from Paris to the Publisher, by the no less Obliging than Ingenious Monsieur Justel; In which are contained both an Epistle of the Discoverer Monsieur L' Abbe Mariotte, of Dyons, to Monsieur Pecquet, and the Answer to it." Issue heading (Wikisource): "Numb. 35. PHILOSOPHICAL TRANSACTIONS. Monday, May, 18. 1668."
- [DSB]: "Also in 1668 Mariotte published his first work, Nouvelle découverte touchant la veüe, which immediately embroiled him in a controversy that lasted until his death, although no one denied the discovery itself." And: "The discovery, confirmed by Mariotte's colleagues in both Paris and London, startled him into abandoning the traditional (and correct) view that images in the eye are formed on the retina". And: "His letter announcing the discovery of the blind spot in the eye was sent from Dijon in 1668".
- [PURVES3] Box A: "…the penny will disappear, a seemingly magical event that amazed the French royal court when it was first reported by the natural philosopher Edmé Mariotte in 1668."
- [LINDAHALL]: "we have no idea when or where he was born" … "He demonstrated this by attaching two 9-inch-diameter paper spots to a wall, one about two feet to the right of the other, and a little below, and showing that when you cover your left eye, back up to about nine feet, and look at the left spot, the right spot suddenly disappears."

Verbatim: yes. Confidence: high for 1668, the two-paper experiment, the Paris demonstration and the Phil. Trans. summary.
Precision and disagreements:
- **Date:** 1668 is the documented year (publication, the letter from Dijon, Phil. Trans.). Mariotte says he first had the idea from dissections, so the first experiment may be slightly earlier, but no date is given. Safe: "en 1668". Wikipedia's lead says "in the 1660s" [WIKI]; that is compatible but vaguer.
- **"Demonstrated to the French court":** the primary source says he showed it to the members of the Academy ("your Illustrious Assembly") "in his Majesties Library". Purves says it "amazed the French royal court". [WIKI-BS] says "He presented this finding in the court of King Louis XIV of France and also to the Royal Society of London". Safe: «Lo enseñó en la biblioteca del rey de Francia». Use with care: «asombró a la corte francesa» (Purves only). **Do not say Louis XIV saw it in person**; no source I read says so.
- **Royal Society:** the Society *published* an English summary (sent by Justel). DSB says colleagues in London *confirmed* it. I found nothing showing Mariotte demonstrated it to the Royal Society in person. Safe: «La Royal Society de Londres lo publicó ese mismo año».
- Distances: the primary says "about 10. foot" and papers "about 2. foot" apart. Linda Hall says "nine feet" and "9-inch" spots; the primary says "8 inch" for the paper size. Use the primary: «a unos tres metros».
- "Abbé": the Phil. Trans. calls him "L' Abbe Mariotte", but [DSB] says his "precise ecclesiastical standing is uncertain". Avoid "el abad Mariotte".
- **King Charles II "beheading" courtiers with his blind spot:** [GREGORY91] reports it only as hearsay ("It is said that King Charles II used to decapitate his courtiers using this benign procedure"). No 17th-century source was found. Use with care only as "se cuenta que…", better leave out.

## 5. The "backwards" retina, and the octopus

Claim: in vertebrate eyes the light-sensing cells are at the back of the retina, facing away from the light. Light passes through the other retinal layers (and blood vessels) first, and the nerve fibres run over the front of the retina and have to exit through it, which leaves a hole: the blind spot. In octopus and other cephalopod eyes, the nerve fibres leave from behind the photoreceptor layer, so there is no break and no blind spot.
ES: Nuestra retina está montada "al revés": los cables van por delante y tienen que atravesarla para salir. El pulpo los tiene por detrás… y no tiene punto ciego.

- [PURVES3] ch. 10: "At first glance, the spatial arrangement of retinal layers seems counterintuitive, since light rays must pass through various non-light-sensitive elements of the retina as well as the retinal vasculature … before reaching the outer segments of the photoreceptors". It goes on: "The reason for this curious feature of retinal organization lies in the special relationship that exists among the outer segments of the photoreceptors, the pigment epithelium, and the underlying choroid." The pigment epithelium recycles the shed disks ("all the disks in the outer segments are replaced every 12 days") and regenerates photopigment, and "the capillaries in the choroid underlying the pigment epithelium are the primary source of nourishment for retinal photoreceptors. These functional considerations presumably explain why rods and cones are found in the outermost rather than the innermost layer of the retina."
- [WEBVISION]: "Light must, therefore, travel through the thickness of the retina before striking and activating the rods and cones".
- [SCHOLARPEDIA]: "Natural blind spots are present only in the eyes of vertebrates; cephalopods, such as octopus, more rationally have retinal axons that pass over the back of the retina, so the optic nerve does not have to pass through the photoreceptor layer to exit the eye. These differences reflect the different origins of vertebrate and cephalopod eyes: invertebrate eyes develop from the skin whereas vertebrate eyes, including human eyes, are outgrowths from the brain and apparently reversal was embryologically impossible."
- [YOSHIDA]: "The cephalopod retina has a single layer containing rhabdomeric photoreceptors, supporting glia, and small-caliber blood vessels in contrast to the vertebrates' layered retina with numerous types of neurons. The visual neurons of cephalopods are located outside of the retina."
- [PURVES3] ch. 10: "During development, the retina forms as an outpocketing of the diencephalon, called the optic vesicle". This supports "our retina grows out of the brain".
- [CAM-GUCK] on Franze et al. 2007: "the retina is built the 'wrong' way around." And: "the Müller cells essentially act as a field of miniature optic fibres – lined up in parallel in the direction of the light and traversing the whole retina. They trap the light, guide it down their length, and deliver it to the photoreceptors".
- [WIKI-BS]: "In octopus eyes, the nerve fibers route behind the retina, and do not block light or disrupt the retina." and "cephalopod eyes, which are only superficially similar because they evolved independently, do not." [WIKI]

Verbatim: yes (Purves, Webvision, Scholarpedia, Yoshida, Cambridge, Wikipedia). Franze's PNAS paper was **not** read (403); only the Cambridge press article.
Confidence: high that the human retina is inverted and the blind spot is where the fibres exit. **Medium-high** that octopuses have no blind spot: one peer-reviewed encyclopedia ([SCHOLARPEDIA]) and Wikipedia say so explicitly, and [YOSHIDA] supports the anatomy (neurons outside the retina) without mentioning a blind spot. No primary anatomy paper was opened.
**Where this is commonly overstated (avoid):**
- "Our eye is badly designed / an evolutionary mistake." Purves gives a functional reason (the photoreceptors need the pigment epithelium and choroid behind them), and Müller cells guide light through the retina (Franze, press article only). Scholarpedia calls the octopus layout "more rationally" built, which is the authors' opinion. Safe: «montada al revés» or «parece montada al revés», with quotes. Do not say «mal diseñado» or «un error de la evolución».
- "The octopus sees better than us." Not supported; not claimed by any source read. Do not use.
- "The octopus eye is a copy of ours." They evolved independently ([WIKI-BS]; Scholarpedia: different embryological origins). Safe: «el pulpo llegó a un ojo parecido por otro camino».
- "Light has to cross the nerves": also the blood vessels ([PURVES3], [SCHOLARPEDIA]). Fine to simplify to "cables" in animation, but do not claim the cables *block* our vision except at the blind spot.

## 6. At-home test on a 9:16 phone

Classic test (verified): [PURVES3] Box A: "To find the "blind spot" of the right eye, close the left eye and fixate on the X shown in the figure here, holding the book about 30–40 centimeters away." [SCHOLARPEDIA]: "Fixate the O with only the right eye open, and move your head slowly nearer and further until at a certain distance (about 25 cm) the X will disappear, when it falls on the blind spot of the open right eye." [WIKI-BS]: place the eye "a distance from the screen approximately equal to three times the distance between the R and the L."

The geometry below is **my own calculation**, using a blind-spot centre at about 15° temporal (item 3) and a width of about 5–5.5°. It has not been tested on people.

Mark separation needed = viewing distance × tan 15° ≈ 0.27 × distance. At arm's length (about 55 cm) that is about 15 cm. **A portrait phone is only about 6.5–7 cm wide, so the classic left/right test cannot work at arm's length in portrait.** Two options:

**Option A (recommended): portrait, phone closer (~20 cm).**
- Layout: a cross "+" near the left edge and a solid dot near the right edge, on the same horizontal line (dot level, or 1–2° lower; at 20 cm that is only ~0.5 cm, so keep them level for simplicity). Spacing about 85% of frame width (≈ 920 px of 1080; ≈ 5.5 cm on a typical phone).
- Distance: 5.5 cm / 0.27 ≈ 20 cm. The blind spot there is about 2 cm wide, so a dot up to ~1 cm (≈ 150 px) fits.
- Instruction (ES): «Tapa tu ojo izquierdo. Mira fijamente la cruz con el derecho. Acerca el móvil despacio… hasta que el punto desaparezca.» The mirror version also works: close the right eye, stare at the dot, and the cross disappears.
- Filling-in demo: put the dot on a coloured background or across a straight line. When it vanishes, the background or line looks continuous (Purves' pencil, Scholarpedia's colours and patterns).

**Option B: rotate the phone sideways, near arm's length.** If the app stays in portrait (Shorts/TikTok usually do; **not verified**), the 16 side (≈ 14–15 cm) becomes horizontal. With the marks ~12 cm apart, the distance is ~45 cm. The video would draw the marks along the long axis with an on-screen arrow saying which end goes to the right. This is riskier: rotation behaviour varies, and the viewer must turn the phone mid-video.

Limitations to state or design around:
- Screen sizes differ, so the vanishing distance differs. Always say "acerca o aleja despacio" rather than a fixed distance.
- **Platform UI:** Shorts and TikTok put buttons on the right side and captions at the bottom. Keep both marks in the upper-middle band, and keep the dot clear of the right-hand button column (an estimate; check against our safe-area template).
- 20 cm is close. People with presbyopia (usually from the mid-40s) may see the marks blurred; it still works if the dot is large and high-contrast.
- It works only with one eye closed and the gaze held still. Any eye movement brings the dot back (Mariotte noted this himself: "by the least stirring of one's Eye").
- Hold the test frame static for at least 5–6 s, and keep the motion rule (a pure function of `t`): the marks must not move.
- Health caveat: if someone cannot make it disappear, that is usually distance or fixation. Do **not** imply anything medical either way.

Confidence: high that the test works in principle (textbook). The phone layout is **untested**: do the test ourselves on two or three phones before publishing, and do not claim that "it works on every phone".

---

## Safe to use
1. Each eye has a blind spot where the optic nerve leaves; there are no photoreceptors there. [PURVES3/NBK11145, SCHOLARPEDIA]
2. We do not notice it: the other eye covers it, and with one eye the gap takes on its surroundings ("se rellena"). [PURVES3, SCHOLARPEDIA]
3. About 15° to the side of where you look; roughly 5–8° in size; about ten full moons fit across it. [PURVES3, MEERMEIER, WANG, NASA-MOON; the moon count is my arithmetic]
4. Mariotte, 1668: two paper marks on a wall, one vanished at about 3 m; shown to the Paris Academy in the king's library; the Royal Society published it in May 1668. [PHILTRANS, DSB]
5. He predicted it from dissections (the optic nerve is off-centre) and then tested it. [PHILTRANS]
6. Twist: he wrongly concluded that vision happens in the choroid, not the retina. [PHILTRANS, DSB]
7. Our retina is "back to front": light crosses the other layers first, and the nerve fibres exit through it. [PURVES3, WEBVISION, SCHOLARPEDIA]
8. The octopus retina has its nerve fibres behind it and no blind spot. [SCHOLARPEDIA, YOSHIDA anatomy]

## Use with care (and how to phrase it)
- "El cerebro lo rellena": textbook framing, but the mechanism is unsettled (fill-in vs ignore). Do not describe neurons.
- "Asombró a la corte francesa": Purves only; the primary says the Academy, in the king's library.
- "Más de cien lunas" (area): my estimate.
- Octopus "no blind spot": one peer-reviewed encyclopedia plus Wikipedia; phrase it plainly, no "therefore it sees better".
- Müller cells as "fibra óptica": press article on a PNAS paper not read by me.
- "Se cuenta que el rey Carlos II…": hearsay; better omitted.
- Option B (rotating the phone): rotation behaviour not verified.

## Do not use
- "El ojo humano está mal diseñado" / "error de la evolución".
- "El pulpo ve mejor que nosotros".
- Luis XIV watching the demonstration in person; Mariotte presenting at the Royal Society in person.
- "El abad Mariotte" (his clerical status is uncertain); any birth year for Mariotte.
- Scholarpedia's "4°" size and "10°" position.
- An exact moon count ("11 lunas") or "funciona en todos los móviles".
- "Tu cerebro te miente" as a scientific statement.

---

## Hook lines (Spanish, 1–2 s, say the oddity, hold back the why)
1. «Ahora mismo hay un agujero en lo que ves. Y tu cerebro lo está tapando.»
2. «En cada ojo tienes un hueco donde cabrían diez lunas llenas. Y nunca lo has visto.»
3. «Voy a hacer desaparecer este punto. Solo necesito uno de tus ojos.» (Only if the test is the backbone of the video.)

## Closing payoff (Spanish)
«Mariotte lo descubrió en 1668… y sacó la conclusión equivocada. El pulpo no tiene este problema. Tú sí, en cada ojo. Y tu cerebro lleva toda la vida tapándolo.»
Alternative ending, if the test is last: «Ese punto no se ha ido de la pantalla. Se ha ido de tu cabeza.» (This is figurative. The dot is still on screen; what is missing is the signal.)

Suggested beat order for 45–50 s (a suggestion; the script owner decides): hook (0–3 s) → what it is, the optic nerve "cables" (3–12 s) → the test, held static for 6–8 s (12–24 s) → filling-in reveal (24–30 s) → Mariotte, 1668 (30–38 s) → octopus (38–45 s) → payoff.

## Title proposals (docs/TITLES_RESEARCH.md rules: true word for word, key noun early, statement not question, ≤ 60 chars, one real danger word at most)

| # | Title | Chars | Rules applied / support |
|---|---|---|---|
| A | Tienes un punto ciego en cada ojo y nunca lo has notado | 55 | Searchable "punto ciego" in the first 20 characters (rules 2, 5); a statement (rule 4); matches hook 1/2 (rule 8). Supported by items 1–2. |
| B | En cada ojo caben diez lunas llenas que no ves | 46 | The number is the surprise (rule 7); it withholds the why (rule 3). It lacks the search noun, so put "punto ciego" in the description. "Diez" rests on my arithmetic from item 3; say "unas diez" in the narration. |
| C | Punto ciego: haz desaparecer un punto de tu pantalla | 52 | Search noun first (rule 5), concrete action (rule 3). Only if the video's core is the test (hook 3), and only after we have tested the layout on real phones (rule 1). |

Recommendation: A, as the most literal and searchable; B if hook 2 is used. Untested; these follow the evidence, they are not proven winners.

---

## Not verified / limits
- NCBI Bookshelf (NBK11145, NBK10848) blocked curl and WebFetch with a reCAPTCHA. The main text was read via a public mirror; Box A was read from the 3rd-edition PDF hosted by Radboud University, not on NCBI.
- Franze et al. 2007 (PNAS) was not read (403 at pnas.org and at the MPG repository); only the Cambridge press article.
- Primary sources for blind-spot size (Armaly 1969, Safran 1993, Rohrschneider 2004) were not opened; their values are quoted via [MEERMEIER] and [WANG].
- No primary cephalopod anatomy paper explicitly stating "no blind spot" was opened; Wikipedia's Cephalopod eye page returned 429.
- Mariotte's French original (*Nouvelle découverte touchant la veüe*, 1668) was not read, only the English Phil. Trans. summary (OCR text, with the issue date checked on Wikisource). The royalsocietypublishing.org page returned 403.
- Wikipedia's Edme Mariotte page returned 429. Its "court of Louis XIV and Royal Society" claim is from the Blind spot article (unsourced there in practice).
- The Charles II anecdote: only hearsay in [GREGORY91]; no period source.
- The phone layout and the Shorts/TikTok rotation behaviour are my calculation and assumption, not tested.
- Moon count and area ratio: my arithmetic from the sourced numbers.

## URLs read
OK: [PURVES3] PDF (curl + pdftotext), NBK11145 via mirror (curl), [WEBVISION], [SCHOLARPEDIA], [MEERMEIER] PDF, [PHILTRANS] (jimclifford OCR + Wikisource), [DSB], [LINDAHALL], [YOSHIDA], [CAM-GUCK], [GREGORY91], [NASA-MOON], [WIKI-BS] (all curl); [WANG] (WebFetch).
Failed: ncbi.nlm.nih.gov/books (reCAPTCHA); pnas.org and pure.mpg.de Franze PDF (403); royalsocietypublishing.org (403); en.wikipedia.org Cephalopod_eye and Edme_Mariotte (429).
