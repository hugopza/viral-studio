# Research: the Gospel does not say they were three, or kings, or give names (working slug `reyes-sin-numero`)

Consulted 2026-12-15. Research is in English; proposed lines are in Spanish. Chosen from `docs/TOPIC_BACKLOG_INVIERNO.md` (row 17, score 34). **Publish by 2–3 Jan 2027.** Interest peaks on 5–6 Jan.

**Tone:** this is a religious topic. Present it as a curiosity about **texts and traditions**: what the Gospel says, and what centuries of Christian tradition added. Nothing in the video should suggest the tradition is "fake" or that believers are wrong. Several of the best sources here are Catholic ones (Cologne Cathedral, the *Catholic Encyclopedia*), and they say the same thing themselves.

## Method

How the quotes were checked:
- **"Verbatim: yes"**: the page or PDF was fetched with curl, tags were stripped (or `pdftotext` was run), and the sentence was found in the text.
- **"Via fetch tool"**: read through a summarising fetch tool, not raw text.
- **"Snippet only"**: seen only in a search-engine summary. Not read.

No quote comes from memory. **Encyclopaedia Britannica could not be read**: HTTP 403 to curl, and the fetch and search tools refuse the domain. Britannica is not used. Wikipedia returned HTTP 429 and is not used either.

## Source types

- **[BIBLE]** Bible text in Spanish.
- **[CATHEDRAL]** official page of Cologne Cathedral (Hohe Domkirche Köln).
- **[MUSEUM]** official museum publication.
- **[HERITAGE]** official heritage catalogue of a public body.
- **[ACAD]** academic book or chapter.
- **[PRIMARY]** ancient text, in Latin, with a scholarly translation.
- **[REF]** older reference work, public domain.

## Short codes

- **[RVA-MT2]** *Reina-Valera Antigua* (the 1909 revision), Mateo 2:1-12, on Bible Gateway, marked "Public Domain". https://www.biblegateway.com/passage/?search=Mateo%202%3A1-12&version=RVA [BIBLE]
- **[RVA-PS-IS]** Same edition, Salmos 72:10-11 and Isaías 60:3-6. https://www.biblegateway.com/passage/?search=Salmos%2072%3A10-11%3BIsa%C3%ADas%2060%3A3-6&version=RVA [BIBLE]
- **[VAT-MT2]** *El Libro del Pueblo de Dios* (Catholic, Argentina), Mateo 2, on the Vatican website. https://www.vatican.va/archive/ESL0506/__PUC.HTM [BIBLE] **Copyrighted modern translation.** Quote at most a phrase; for on-screen text use RVA 1909.
- **[DOM]** Kölner Dom, "Der Weg der Heiligen Drei Könige". https://www.koelner-dom.de/die-heiligen-drei-konige [CATHEDRAL]
- **[GETTY]** J. Paul Getty Museum, *Balthazar: A Black African King in Medieval and Renaissance Art* (2019), gallery text and object labels, PDF. https://www.getty.edu/art/exhibitions/balthazar/downloads/balthazar_gallery_text.pdf ; exhibition page https://www.getty.edu/art/exhibitions/balthazar/ [MUSEUM]
- **[MER-RAV]** Regione Emilia-Romagna, Catalogo del patrimonio, card 176650, "decorazione musiva parietale di S. Apollinare Nuovo, Re Magi" (PDF). https://bbcc.regione.emilia-romagna.it/samira/api/print/card/176650 [HERITAGE]
- **[METZGER]** Bruce M. Metzger, "Names for the Nameless in the New Testament: A Study in the Growth of Christian Tradition" (chapter; the copy read is a scan titled 1980). https://www.gwern.net/doc/history/1980-metzger.pdf [ACAD]
- **[TERT-LAT]** Tertullian, *Adversus Marcionem* III.13.8, Latin text, The Latin Library. https://www.thelatinlibrary.com/tertullian/tertullian.marcionem3.shtml [PRIMARY]
- **[TERT-EVANS]** Same passage in Ernest Evans's translation (Oxford, 1972), with his footnote, on tertullian.org. https://www.tertullian.org/articles/evans_marc/evans_marc_08book3_eng.htm [PRIMARY + ACAD]
- **[CE-1910]** W. Drum, "Magi", *Catholic Encyclopedia* (1910), New Advent. https://www.newadvent.org/cathen/09527a.htm [REF] It is old, but it is a Catholic reference that states the limits of the text plainly.

---

## 1. What Matthew 2:1–12 actually says

[RVA-MT2], verbatim (1909 spelling, with accents on «á», «é», «fué»):
- v. 1: "Y COMO fué nacido Jesús en Bethlehem de Judea en días del rey Herodes, he aquí unos magos vinieron del oriente á Jerusalem,"
- v. 7: "Entonces Herodes, llamando en secreto á los magos, entendió de ellos diligentemente el tiempo del aparecimiento de la estrella;"
- v. 11: "Y entrando en la casa, vieron al niño con su madre María, y postrándose, le adoraron; y abriendo sus tesoros, le ofrecieron dones, oro, é incienso y mirra."
- v. 12: "Y siendo avisados por revelación en sueños que no volviesen á Herodes, se volvieron á su tierra por otro camino."

[VAT-MT2], v. 1: "unos magos de Oriente se presentaron en Jerusalén"; v. 11: "le ofrecieron dones, oro, incienso y mirra."

Verbatim: yes (both). **What I checked in the whole passage (vv. 1–12, both translations):**
- They are «**unos magos**». **No number** is given.
- The word «rey» appears only for **Herodes** and for the child («el Rey de los Judíos»). The magi are **never called kings**.
- **No names.**
- **Three gifts** are listed: gold, incense, myrrh.
- They enter «**la casa**» (v. 11).
- **No camels** are mentioned in Matthew 2:1–12.

[DOM] (the cathedral that holds the relics) says the same, verbatim: "Die Erwähnung der Μάγοι (Magoi), der Sterndeuter, im biblischen Bericht ist kurz. Weder wird ihre Zahl erwähnt noch werden sie als Könige bezeichnet." [CE-1910]: "The Gospel narrative omits to mention the number of the Magi, and there is no certain tradition in this matter." [GETTY]: "The Bible does not specify the number or names of the magi". Confidence: **high**.

## 2. Why "three": the three gifts

- [DOM]: "Erst an der Wende vom zweiten zum dritten Jahrhundert nach Christus schließt man aufgrund der kostbaren, geradezu königlichen Gaben auf ihre Dreizahl." (Only at the turn of the 2nd–3rd century is their number inferred as three, from the precious, almost royal gifts.)
- [CE-1910]: "Some Fathers speak of three Magi; they are very likely influenced by the number of gifts. In the Orient, tradition favours twelve."
- [METZGER]: "Although it is usually assumed that the Magi were three in number (probably because Matthew mentions that they presented three gifts), three is by no means the only tradition -- that they were twelve in number was also rather widely held in the East, particularly in Syria."
- [GETTY]: "they came to be known as three kings because of the number and richness of their gifts."

Verbatim: yes. Confidence: **high** that "three" is inferred from the gifts and was not the only tradition. **Origen** is often named as the first to say "three". I did **not** read the Origen text (only a search snippet), so **do not name Origen**.

## 3. Early art shows two, three, four, even eight

[CE-1910], verbatim: "Early Christian art is no consistent witness: a painting in the cemetery of Sts. Peter and Marcellinus shows two; one in the Lateran Museum, three; one in the cemetery of Domitilla, four; a vase in the Kircher Museum, eight (Marucchi, "Eléments d'archéologie chrétienne", Paris, 1899, I 197)."

Verbatim: yes. This is a 1910 reference citing an 1899 archaeology handbook. I did not open a catacomb or museum page to confirm each image. Confidence: **medium-high** for "two" (Sts Peter and Marcellinus) and "four" (Domitilla). These are standard examples, but I read them in one source only. The "eight" vase is the weakest of them. Safe phrasing: «en algunas pinturas antiguas salen dos, y en otras, cuatro».

## 4. Why "kings": Psalm 72 and Isaiah 60, and Tertullian

The verses ([RVA-PS-IS], verbatim):
- Salmos 72:10-11: "Los reyes de Tharsis y de las islas traerán presentes: Los reyes de Sheba y de Seba ofrecerán dones. Y arrodillarse han á él todos los reyes; Le servirán todas las gentes."
- Isaías 60:3: "Y andarán las gentes á tu luz, y los reyes al resplandor de tu nacimiento." Isaías 60:6: "Multitud de camellos te cubrirá, dromedarios de Madián y de Epha; vendrán todos los de Seba; traerán oro é incienso, y publicarán alabanzas de Jehová."

**Who linked them to the magi.** The earliest writer I could verify is **Tertullian** (Carthage, c. 200). In *Adversus Marcionem* III.13.8 he quotes Psalm 72 about the gifts and then says:
- [TERT-LAT], verbatim: "Reges Arabum et Saba munera offerent illi. Nam et Magos reges habuit fere oriens"
- [TERT-EVANS], verbatim: "The kings of the Arabs and of Saba shall offer him gifts. For the Orient for the most part held the Magi for kings". Evans's footnote 2, verbatim: "**Tertullian is the earliest writer to say that the Magi were kings**; Justin dial. 78, had already said they came from Arabia."
- [CE-1910] reads the same Latin more cautiously: "No Father of the Church holds the Magi to have been kings. Tertullian ("Adv. Marcion.", III, xiii) says that they were wellnigh kings (*fere reges*)". It adds that the liturgy "applies to the Magi the words" of Psalm 72:10, and calls this "a liturgical accommodation of a text".
- [DOM]: "Etwa zeitgleich werden sie erstmals als Könige bezeichnet. Prophezeiungen des Propheten Jesaja und des Sehers Bileam werden auf den Stern von Bethlehem und die Könige bezogen." (At about the same time, c. 200, they are first called kings, and the prophecies of Isaiah and Balaam are applied to the star and the kings.) The page then quotes Isaiah 60:1–6.

Verbatim: yes. **Finding:** the link to Psalm 72 is attested in Tertullian himself. The cathedral page ties Isaiah 60 to the kings in the same period, but names no author. The Latin *fere* ("almost" or "for the most part") is translated two ways, so say «Tertuliano los relacionó con los reyes del salmo», not «Tertuliano dijo que eran reyes». **Caesarius of Arles:** I found no text of his calling the magi kings (search results only, nothing read). **Do not name Caesarius.**

Bonus, verified: the **camels** of the nativity scene come from Isaiah 60:6 («Multitud de camellos»), not from Matthew. This is my own comparison of the two texts. I have no source that says artists took the camels *from* Isaiah, so phrase it as «los camellos salen en Isaías, no en Mateo».

## 5. The names: about 500–600, from a Greek chronicle and a Ravenna mosaic

- [METZGER], verbatim: "The earliest literary reference to the names of the Magi occurs in what is generally called the Excerpta Latina Barbari. […] The original text of the chronicle was Greek; it was drawn up by an Alexandrian Christian who lived, it seems, in the sixth century, either during or just after the reign of the Emperor Anastasius (A. D. 491-518), or just after A. D. 556-574." The names as written there: "magi autem vocabantur Bithisarea Melchior Gathaspa". Metzger: "Despite the atrocious spelling the familiar triad of Balthasar, Melchior, and Gaspar is apparent."
- [DOM], verbatim: "Um 500 werden erstmals die Namen Caspar, Melchior und Balthasar genannt." The page also glosses the names. Caspar "aus dem Persischen … Schatzmeister"; Melchior "hebräischer Name … König des Lichtes"; Balthasar "aramäischen Ursprungs … Gott schütze das Leben des Königs". The page itself says «wohl» and «wahrscheinlich» (probably), so these meanings are uncertain.
- **Ravenna, Sant'Apollinare Nuovo.** [MER-RAV] (regional heritage catalogue) dates the Magi panel to "561" to "568" ("ca."), under bishop Agnello. It describes the magi as wearing "abiti tipicamente persiani" with a "pileo" on their heads. It transcribes the inscriptions as "s(an)c(tu)s Balthassar", "s(an)c(tu)s Melchior", "s(an)c(tu)s Gaspar". [METZGER] gives the same names. **Caution:** Metzger's footnote, verbatim: "Kehrer (op. cit., vol. II, p. 225) observes that the caption was added at a date much later than that of the mosaics themselves." A search snippet also says the Magi figures were reworked in a 19th-century restoration (not read).
- Other traditions use other names. [CE-1910]: "The Syrians have Larvandad, Hormisdas, Gushnasaph, etc.; the Armenians, Kagba, Badadilma, etc." [METZGER] gives the Syrian "twelve" tradition.

Verbatim: yes. Confidence: **high** that the names are not in the Bible and first appear around the 6th century (≈ 500–570). **Medium** for Ravenna as a 6th-century *witness to the names*: the mosaic is 6th century, but the name captions may be later. Safe phrasing: «Los nombres aparecen por primera vez unos 500 años después, en una crónica escrita en griego». Show Ravenna only as «un mosaico famoso de Rávena los pone por escrito», without dating the letters to the 6th century.

## 6. One magus as Black: in art, mainly from the 15th century

- [GETTY] gallery text, verbatim: "Beginning in the fifth century, European Christian theologians identified one of the magi--eventually called Balthazar--as African, sometimes describing him as having a dark complexion. But it would take nearly a thousand years for European artists to represent him as a Black African."
- [GETTY]: "by the late fifteenth century Balthazar was often depicted as a young Black African ruler bearing the gift of myrrh. Before that time, all three kings were traditionally shown as White". And: "Such racialized images of the figure became common in Europe only around the end of the fifteenth century."
- [GETTY], an English manuscript of c. 1190–1200 that was refurbished c. 1480–90: "Balthazar's face was tinted with brown wash in several images."
- [DOM]: "Ab dem 13. Jahrhundert gelten sie als Vertreter der Lebensalter, Jüngling, Mann und Greis, sowie ab dem 14. Jahrhundert der bekannten Weltteile Afrika, Asien und Europa."
- [METZGER] quotes Bede's commentary on Matthew: "tres Magi tres partes mundi significant, Asiam, Africam, Europam". He also quotes a description in the *Excerpta et Collectanea* attributed to Bede ("a work altogether unworthy of that author"): Melchior is "senex et canus" and offers gold; Caspar "juvenis imberbis" offers incense; "Tertius, fuscus, integre barbatus, Balthasar nomine" offers myrrh. *Fuscus* means dark or swarthy.

Verbatim: yes. Confidence: **high** that a Black Balthasar became common in European art in the **late 15th century**. Earlier texts linked one magus to Africa, or described him as dark. **Do not say "in the 14th century in Germany"**: I found no source for it. The Getty frames the image against the slave trade («Europeans escalated the brutal institution of enslaving non-Christian Black Africans»). Keep this beat neutral and short. Draw Baltasar with dignity, never as a caricature (see the animation notes).

## 7. The relics in Cologne: from Milan, 1164

[DOM], verbatim: "Der Weg, den Rainald von Dassel 1164 mit den Gebeinen der Heiligen Drei Könige genommen hat, ist relativ gut bekannt. Erst zwei Jahre nach der Eroberung Mailands, hatte er am 11. Juni 1164 die Reliquien von Kaiser Friedrich Barbarossa in Pavia als Dank für unermessliche und unzählige Dienste erhalten und machte sich auf den Weg nach Köln." Also: "Für die gesamte Strecke brauchte er 43 Tage". And: "Seit über 850 Jahren werden im Kölner Dom die Reliquien jener biblischen Magier verehrt".

The earlier part of the journey (St Helena → Constantinople → Milan via bishop Eustorgius) is quoted on [DOM] **from the *Breviarium Coloniense* of 1521**, that is, as legend. The page also says the reliquaries' importance was "ein entscheidender Anstoß" for the Gothic cathedral (foundation stone 1248). [CE-1910] gives "to Cologne in 1163" and adds "it is said". **Use 1164**, the cathedral's own date and the date most sources give.

Verbatim: yes. Confidence: **high** that the relics venerated in Cologne were brought from Milan by Archbishop Rainald von Dassel in 1164, after Barbarossa took Milan (in 1162, from "two years after"). **Do not** say the bones "are" the magi's. Say «los restos que se veneran como los de los Reyes Magos». I did not read the arrival date in Cologne; 23 July appears only in a search snippet.

Note: the [DOM] page contained an unrelated spam link ("Quality Essay Writer For you!") in the middle of the text. It looks like injected content on the cathedral site. I ignored it. This is not a reason to distrust the page's history text.

---

## Safe to use
1. Matthew says «unos magos». It gives **no number**, **no names**, and never calls them **kings**. [RVA-MT2, VAT-MT2, DOM, CE-1910, GETTY]
2. They bring **three gifts**: oro, incienso y mirra. That is where the "three" comes from, from about 200 AD. [RVA-MT2, DOM, CE-1910, METZGER, GETTY]
3. In the East, one tradition counted **twelve**. [CE-1910, METZGER]
4. "Kings" comes from reading them alongside the psalm «los reyes… ofrecerán dones» (Psalm 72) and Isaiah 60 («los reyes al resplandor…»). Tertullian already made that link around 200. [RVA-PS-IS, TERT-LAT, TERT-EVANS, DOM]
5. The names (Melchor, Gaspar, Baltasar) appear about **500 years later**, in a 6th-century chronicle that spells them «Bithisarea, Melchior, Gathaspa». [METZGER, DOM]
6. The camels are in Isaiah 60:6, not in Matthew 2. [RVA-MT2, RVA-PS-IS]
7. Baltasar was usually painted as Black from the **late 15th century**. Before that, all three were usually painted as white. [GETTY]
8. Cologne Cathedral has venerated relics attributed to the magi since **1164**, brought from Milan by its archbishop. [DOM]

## Use with care (and how to phrase it)
- **Early art with two or four magi:** «en algunas pinturas antiguas salen dos… y en otras, cuatro». The source is one 1910 reference; don't name the catacombs on screen.
- **Tertullian:** «Hacia el año 200, un autor cristiano, Tertuliano, los relacionó con los reyes del salmo». Don't claim he said flatly «eran reyes» (*fere* is read two ways).
- **Ravenna:** fine to show a *generic* mosaic with the three names. Don't say «en el siglo VI ya ponía los nombres» (the captions may be later).
- **«En una casa, no en un establo»:** v. 11 says «la casa», and [CE-1910] agrees. But the manger is in Luke, and in the popular nativity scene they are combined. If used, say only «Mateo dice que entraron en la casa». **Better left out:** it can read as correcting believers' nativity scenes.
- **Name meanings** («Gaspar, tesorero»; «Melchor, rey de la luz»): the cathedral itself says «probably». Leave them out or say «se dice que significa».
- **Reliquias:** «los restos que se veneran como suyos», never «sus huesos».

## Do not use
- «La Biblia dice que eran tres reyes» or any line implying Christians are "wrong"; no mockery.
- Origen as the first to say "three" (not read).
- Caesarius of Arles as the source of "kings" (not found).
- «Baltasar negro desde el siglo XIV en Alemania» (no source).
- «Las reliquias son auténticas» / «son falsas»: we take no position.
- «23 de julio de 1164» (snippet only); «1163» (CE-1910 only).
- Britannica and Wikipedia (unread).

## To check by hand (optional)
1. Origen, *Homilies on Genesis* 14.3 (Baehrens ed., archive.org), if we want to name who first said "three".
2. Caesarius of Arles, Sermon 194 (CCSL 104), only if the brief insists on naming him.
3. An official page from the Archdiocese of Ravenna or the Opera di Religione on the 19th-century restoration of the magi.

---

## Hook lines (Spanish, 1–2 s; state the oddity, hold back the why)
1. «La Biblia nunca dice que los Reyes Magos fueran tres.» (Matches cover and title A.)
2. «En el Evangelio, los Reyes Magos… ni siquiera son reyes.» (Matches title C. The pause gives the beat.)
3. «Melchor, Gaspar y Baltasar: ninguno de esos nombres sale en la Biblia.» (Matches title B.)

## Closing payoff (Spanish)
«El Evangelio solo cuenta que llegaron unos magos con tres regalos. El número, las coronas, los nombres y hasta los camellos los fue añadiendo la tradición, siglo a siglo… Y aun así, cada 5 de enero, los seguimos esperando.»

## Suggested beat order for about 50 s
A suggestion only; the script owner decides.

| Time | Beat |
|---|---|
| 0–3 s | Hook 1. Three cartoon magi in a row; a big «3» above them flickers into «?» |
| 3–12 s | An open book (generic, no edition shown) with a typed card: «unos magos vinieron del oriente» (Mateo 2:1). Callouts: «¿cuántos? —» «¿nombres? —» «¿reyes? —» |
| 12–20 s | Three gifts land one by one (oro, incienso, mirra); the count «1, 2, 3» jumps onto the magi: «tres regalos… tres magos» |
| 20–26 s | Old wall paintings drawn by us: a row of two, then four magi; then a crowd of twelve «en Oriente, doce» |
| 26–34 s | A scroll «Salmo 72: “los reyes… ofrecerán dones”»; crowns drop onto the magi; label «hacia el año 200» |
| 34–38 s | Camels walk in from a scroll labelled «Isaías 60», not from the Gospel book |
| 38–44 s | Name tags fly onto the three, misspelled first («Bithisarea, Melchior, Gathaspa») and then corrected; label «siglo VI» |
| 44–48 s | Quick beats: Baltasar's portrait changes «siglo XV»; a gold reliquary chest travels on a map Milán → Colonia «1164» |
| 48–52 s | Payoff line |

## Title proposals
Rules from `docs/TITLES_RESEARCH.md` §7: true word for word, key noun early, a statement not a question, ≤ 60 characters, at most one real danger word, no caps. Character counts measured with Python `len`.

| # | Title | Chars | Rules applied / support |
|---|---|---|---|
| A | Los Reyes Magos: el Evangelio no dice que fueran tres | 53 | Search noun first (rules 2, 5). States the oddity and holds back *why three* (rule 3). Statement (rule 4). Section 1. Matches hook 1. "El Evangelio", not "la Biblia", is the precise claim. |
| B | Melchor, Gaspar y Baltasar no aparecen en la Biblia | 51 | Three searchable names first. True for the whole Bible (names are 6th century, section 5). Matches hook 3. |
| C | El Evangelio nunca llama reyes a los Reyes Magos | 48 | The paradox is concrete (rule 3). True: in Mt 2:1–12 «rey» is used only for Herodes and the child. Matches hook 2. |

Recommendation: **A** for the feed (clearest, and it is the backlog's own angle). Put "Reyes Magos", "Melchor Gaspar Baltasar", "Mateo 2", "Evangelio", "por qué tres", "camellos", "Colonia" and "Día de Reyes" in the description. These titles are untested; they follow the evidence and are not proven winners.

## Cover (2 short uppercase lines)
- **LA BIBLIA NO DICE**
- **QUE FUERAN TRES**

(Alternative: «NI TRES, NI REYES» / «NI NOMBRES».) Picture: three friendly cartoon magi, silhouetted, with a big hand-drawn «?» where the crowns would be.

## What to animate
- **Style:** cartoon, flat colours, warm night palette, a big star. **Generic magi of our own design.** Do not trace or copy any real artwork: no Ravenna mosaic, catacomb fresco, Mantegna, Rubens, Getty manuscript, or the Cologne shrine. "Mosaic" and "wall painting" shots are our own pastiche (tiles or plaster texture drawn by us), with **no recognisable composition**.
- **Magi design:** three different but equally dignified figures: robes, travel cloaks, Phrygian-style caps at first. Crowns only appear in the "kings" beat. For Baltasar's 15th-century beat, draw a respectful, non-stereotyped young king (no exaggerated features, no servant framing). Keep him the same character and change only the period style of the frame around him.
- **Holy figures:** no depiction of Jesus, Mary or a manger. Use a soft light glowing from a house doorway (Mt 2:11 «la casa») as a respectful stand-in.
- **Text cards:** retype Bible verses in our own typography from RVA 1909. No photo of any printed Bible or of the Vatican or Conferencia Episcopal pages. Cite «Mateo 2:1-12 (Reina-Valera 1909)» on screen.
- **Cologne:** a **generic** gold reliquary chest of our own design and a simple map; no drawing of the actual Dreikönigenschrein or the cathedral façade, and no logos.
- **Determinism:** gifts land at fixed `t_k = t0 + k·Δ` (k = 0, 1, 2) on Bezier paths sampled at `ease(clamp((t − t_k)/d))`. The «3» counter is `min(3, floor((t − t0)/Δ) + 1)`. Crowns fall with a closed-form bounce `y(t) = y0 − A·|cos(ω(t − t_c))|·e^(−λ(t − t_c))`. The star twinkle is `0.5 + 0.5·sin(2π f t + φ_i)` with `φ_i` from `hash(i)`. Camel walk cycle from `frac(t·cadence)`. Name-tag "misspelling → correction" is a letter-by-letter swap at index `floor((t − t_n)/δ)`. No `Math.random`, no state between frames.
- **Audio:** music and SFX synthesised by us (soft bells, a camel-step thump, a whoosh for flying tags). No liturgical recordings, no existing carols («Ya vienen los Reyes» or similar) and no cabalgata audio.

## Rights notes
- **Bible text:** Reina-Valera Antigua (1909) is public domain per Bible Gateway's label. Use it for on-screen verses. *El Libro del Pueblo de Dios* and the Conferencia Episcopal Española Bible are copyrighted modern translations: do not put their text on screen.
- **Artworks:** Ravenna, the catacombs, the Getty works and the Cologne shrine may be **named** in the description. They must not be **shown** or traced. Photos of them carry photographers' or institutions' rights even when the artwork is old, and we have not checked any reuse terms.
- **Sources quoted in German, Latin and Italian** are short quotes for research; the script paraphrases them in Spanish.
