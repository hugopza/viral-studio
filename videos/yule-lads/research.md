# Research: Iceland's 13 Yule Lads, their mother Grýla, the Yule Cat, and the 1746 decree (working slug `yule-lads`)

Consulted 2026-12-16. Research is in English and Icelandic; proposed lines are in Spanish. Chosen from `docs/TOPIC_BACKLOG_INVIERNO.md` (row 18, score 29). **Publish by about 20–22 Dec 2026** (the lads are "arriving" all week, last one on the 24th).

**Headline findings: two backlog details need correcting.**
1. **The 1746 decree is real, but it names "jólasveinar or ghosts", not Grýla.** It is the *Tilskipan um húsagann á Íslandi* (Household Discipline Ordinance), 3 June 1746. Per the folklorist Árni Björnsson, the Icelandic text bans scaring children "með jólasveinum eður vofum" (with Yule Lads or ghosts). It was one clause in a long ordinance about home discipline and teaching children to read. It was **not** a decree "about" the Yule Lads. Popular sites that say "Grýla and the Yule Lads were banned" overstate it.
2. **The 1932 poem did not invent the 13 or the names.** The number 13 appears in an 18th-century Grýla poem. The 13 names were printed by Jón Árnason in 1862. Jóhannes úr Kötlum (1932) took over that list with one swap (Door Slammer instead of *Faldafeykir*). His poem fixed the names, the number and **the order**. Say «fijó», not «inventó».

## Method

How the quotes were checked:
- **"Verbatim: yes"**: the page was fetched with curl, tags were stripped, and the sentence was found in the text.
- **"Wayback"**: the museum's old English Christmas pages (2021–2024) now return 404. They were read from the Internet Archive's raw snapshot (`id_`) with curl. That is verbatim, but from an archived copy.
- **"Snippet only"**: seen only in a search-engine summary. Not read.

No quote comes from memory. Web content was treated as data.

Some sources could not be read:
- **smithsonianmag.com** Grýla article with Terry Gunnell (403 to curl and the fetch tool): **snippet only**. The other Smithsonian Yule Lads article *was* readable.
- **timarit.is** (Atlantica 2000 and other newspapers): 403. Not used.
- **icelandmonitor.mbl.is**: 403. Not used.
- No Terry Gunnell text was read in full. His views appear here only as snippets.

## Source types

- **[MUSEUM]** National Museum of Iceland (Þjóðminjasafn Íslands), current site and archived English Christmas pages.
- **[ACADEMIC]** Árni Magnússon Institute for Icelandic Studies (Árnastofnun), article by the ethnologist Árni Björnsson. Also the University of Iceland's Science Web (Vísindavefurinn).
- **[LIBRARY]** National and University Library of Iceland (Landsbókasafn), exhibition page.
- **[CITY]** Reykjavík City: its official tourism site Visit Reykjavík, and the city's Christmas Creatures leaflet.
- **[PRESS]** Smithsonian Magazine (secondary; it cites Gulevich's *Encyclopedia of Christmas* and the museum).

## Short codes

- **[NMI-EVENT]** Þjóðminjasafn, "The Icelandic Yule Lads visit the museum 12-24 December", 2026 event page. https://www.thjodminjasafn.is/en/vidburdir/jolasveinarnir-heimsaekja-safnid-12--24-desember ; Icelandic: https://www.thjodminjasafn.is/vidburdir/jolasveinarnir-heimsaekja-safnid-12--24-desember [MUSEUM] Verbatim: yes.
- **[NMI-LADS]** Þjóðminjasafn, "The Yule Lads" (English Christmas page). Original https://www.thjodminjasafn.is/english/christmas/the-jule-lads/ (now 404). Wayback: http://web.archive.org/web/20241104150626/https://www.thjodminjasafn.is/english/christmas/the-jule-lads/ [MUSEUM] Wayback.
- **[NMI-LAD-PAGES]** Þjóðminjasafn, individual lad pages: spoon-licker (Wayback 20240518032925), stubby (20230606223244), sheep-cote-clod (20230609133117), candle-stealer (20230609154852). Pattern: `http://web.archive.org/web/<timestamp>/https://www.thjodminjasafn.is/english/christmas/<slug>` [MUSEUM] Wayback. They quote the verses in Hallberg Hallmundsson's English translation, which is **copyrighted** (see Rights).
- **[ARNA]** Árni Björnsson, «Nöfn jólasveina», Árnastofnun, 23 Jan 2019. https://www.arnastofnun.is/is/utgafa-og-gagnasofn/pistlar/nofn-jolasveina [ACADEMIC] Verbatim: yes. It cites *Alþingisbækur Íslands* XIII:567 for the decree.
- **[VISINDA]** Már Jónsson (professor of history, University of Iceland), Vísindavefurinn answer 71233, 3 Dec 2015. https://www.visindavefur.is/svar.php?id=71233 [ACADEMIC] Verbatim: yes. Used only for the decree's date and main purpose.
- **[LBS]** Landsbókasafn, exhibition «Jólin koma – Idą święta» (1 Dec 2022 – 8 Jan 2023). https://landsbokasafn.is/en/jolin-koma-ida-swieta/ (the text served is Icelandic) [LIBRARY] Verbatim: yes.
- **[VISITRVK]** Visit Reykjavík, "Thirteen Footsteps in the Snow: The Story of Iceland's Yule Lads". https://visitreykjavik.is/thirteen-footsteps-snow-story-icelands-yule-lads [CITY] Verbatim: yes. It has a typo ("Pot Licker 6–29 December"; it should be 16) and spells "Stekkjastaur".
- **[RVK-LEAFLET]** Reykjavík City, «Jólavættirnar í Reykjavík / The Christmas Creatures» leaflet (PDF). https://reykjavik.is/sites/default/files/Jolavaettir/pdf_baeklingur_fyrir_vef.pdf [CITY] Verbatim: yes. **Humorous, invented character bios** (Grýla "voted Miss Highlands"). Useful only for tone and for showing that the city itself treats the cat playfully. Not for facts.
- **[SMITH-LADS]** Rachel Nuwer, updated by Meilan Solly, "Before the Yule Lads Evolved Into Icelandic Versions of Santa Claus, They Terrorized Children Into Following the Rules", Smithsonian, 17 Dec 2013, updated 23 Dec 2024. https://www.smithsonianmag.com/smart-news/meet-the-thirteen-yule-lads-icelands-own-mischievous-santa-clauses-180948162/ [PRESS] Verbatim: yes.
- **[SMITH-CAT]** Smithsonian, "Each Christmas, Iceland's Yule Cat Takes Fashion Policing to the Extreme". https://www.smithsonianmag.com/smart-news/each-christmas-icelands-yule-cat-takes-fashion-policing-extreme-180961420/ [PRESS] Verbatim: yes.
- **[SMITH-GRYLA]** Smithsonian, "Why Iceland's Christmas Witch Is Much Cooler (and Scarier) Than Krampus" (Terry Gunnell interviewed). https://www.smithsonianmag.com/arts-culture/why-icelands-christmas-witch-much-cooler-and-scarier-krampus-180967605/ [PRESS] **Snippet only** (403).

---

## 1. Thirteen lads instead of one Santa: who they are

- [NMI-LADS], Wayback: "The Icelandic jólasveinar (Yuletide Lads) have little connection with the international red-clothed Santa Claus. The Yuletide Lads are descended from trolls, and orginally they were bogeymen who were used to scare children. During this century they have mellowed, and they sometimes wear their best, red, suits. But they still tend to pilfer and play tricks. They are the sons of two of the most hideous ogres ever known in Iceland, Grýla and Leppalúði."
- [NMI-LADS]: "The number of Yuletide Lads varied in olden times from one region of Iceland to another. The number 13 is first seen in a poem on Grýla (the Lads' mother) in the 18th century, and their names were published by Jón Árnason in his folklore collection in 1862. About 60 different names of Yuletide Lads are known."
- [SMITH-LADS]: "In Icelandic folklore, 13 merry but mischievous brothers known as the Yule Lads take turns visiting children on the 13 nights leading up to Christmas Day." It also says they "developed 'an unprecedented kindness toward children,' per the National Museum of Iceland."
- [VISITRVK]: "Over time, the Yule Lads softened. From frightening figures, they became playful tricksters – and eventually, beloved visitors."

Confidence: **high**. Note: in Icelandic, *jólasveinn* is also the everyday word for Santa, and red-suited Santa imagery is common in Iceland today. So «en vez de un Papá Noel» is fair as framing, but **do not say «en Islandia no existe Papá Noel»**.

## 2. Dates: one per night from 12 Dec, then one leaves per day until 6 Jan

- [NMI-EVENT] (2026): "Starting on 12 December, the Icelandic Yule Lads will arrive in town one by one, greeting visitors at the National Museum of Iceland every day at 11 AM, up to and including 24 December. Each Yule Lad will visit the museum on the day he traditionally leaves gifts in children's shoes."
- [NMI-EVENT], Icelandic: «Jólasveinarnir koma hver á fætur öðrum til byggða frá og með 12. desember».
- [VISITRVK]: "The Yule Lads arrive one per night, starting on 12 December. Each stays for thirteen days, meaning as one arrives, another is already preparing to head back to the mountains. Their final departure is on 6 January, known in Iceland as Þrettándinn (the Thirteenth Day of Christmas), when bonfires are lit".

Confidence: **high** for arrivals 12–24 Dec (museum). **High** for the last departure on 6 Jan (city tourism site). The **13-day stay for each** (first leaves 25 Dec) is from [VISITRVK] only; it is consistent with the lists, but no museum text was read on departures.

## 3. Shoes on the windowsill: a gift, or a potato

- [NMI-LADS]: "The eve before December 12, everyone who believes in the Yule Lads will put a shoe on the window sill and keep it there for 13 days. … Every night until Christmas, a new Yule Lad will visit the window and place a small gift in the shoe."
- [VISITRVK]: "Traditionally, children place a shoe on the windowsill. A well-behaved child receives a small gift. A naughty one may find a potato."
- [SMITH-LADS]: "Good boys and girls wake up to candy, while children who have misbehaved are met with a rotting potato."

Confidence: **high** for the shoe and the gift (museum). **Medium-high** for the potato: it is the city's tourism site plus Smithsonian, but the museum pages read do not mention it. Say «una patata» (the "rotting" is Smithsonian only, and an uglier detail than we need).

## 4. The 13 names (canonical order), with meanings

Order and dates: [NMI-LADS], verbatim list "1. Stekkjastaur (Sheep-Cote Clod) — 12th December … 13. Kertasníkir (Candle Beggar) — 24th December". The habits come from [VISITRVK] (V), the museum's lad pages (M) and [SMITH-LADS] (S). The Spanish names are **our own translations**; there is no official Spanish set. Árni Björnsson [ARNA] spells the first name **Stekkjarstaur**, the standard spelling; the museum's English page drops the *r*.

| # | Arrives | Icelandic | English (museum) | Our Spanish | Habit (source) |
|---|---|---|---|---|---|
| 1 | 12 Dec | Stekkjarstaur | Sheep-Cote Clod | Patas Tiesas (lit. «Poste del Redil») | Tries to suckle the farmers' ewes, but his stiff legs get in the way (M, V) |
| 2 | 13 Dec | Giljagaur | Gully Gawk | Mirón del Barranco | Hides in gullies and sneaks into the cowshed (V); slurps the foam off the milk buckets (S) |
| 3 | 14 Dec | Stúfur | Stubby | Retaco | The smallest; steals pans to scrape the burnt bits (M, V) |
| 4 | 15 Dec | Þvörusleikir | Spoon Licker | Lameculharas | Licks the wooden stirring spoon; tall and thin (M, V) |
| 5 | 16 Dec | Pottasleikir | Pot Licker (Pot Scraper) | Lameollas | Licks unattended pots clean (V) |
| 6 | 17 Dec | Askasleikir | Bowl Licker | Lamecuencos | Hides under beds and steals the food bowls (*askur*) (V) |
| 7 | 18 Dec | Hurðaskellir | Door Slammer | Portazos | Slams doors at night and keeps everyone awake (V) |
| 8 | 19 Dec | Skyrgámur | Skyr Gobbler | Zampaskyr | Gobbles skyr, the Icelandic dairy staple (V, S) |
| 9 | 20 Dec | Bjúgnakrækir | Sausage Swiper | Birlasalchichas | Hides in the rafters and swipes smoked sausages (V) |
| 10 | 21 Dec | Gluggagægir | Window Peeper | Fisgón de Ventanas | Peeps through windows looking for things to steal (V) |
| 11 | 22 Dec | Gáttaþefur | Door Sniffer | Olfateapuertas | A huge nose that follows the smell of baking bread (V) |
| 12 | 23 Dec | Ketkrókur | Meat Hook | Gancho de Carne | Uses a hook to snatch meat, even down the chimney (V, S) |
| 13 | 24 Dec | Kertasníkir | Candle Beggar (Candle Stealer) | Pedivelas | Follows the children to get their candles, made of tallow (edible) (M, V) |

Confidence: **high** for names, order and dates (museum + library + Árni Björnsson). The habits are folklore, so tell them as «dicen que…». Keep the poem's wording out (see Rights). Pot Licker is "Pottaskefill" (Pot Scraper) in the 1932 poem itself [ARNA].

## 5. The 1932 poem fixed the names, the number and the order

- [LBS]: «Árið 1932 kom út kvæðakver Jóhannesar úr Kötlum Jólin koma með vísum um íslenskar jólavættir. Jóhannes úr Kötlum notaði að mestu sömu nöfn á sveinana og séra Páll Jónsson á Myrká (1812-1889) sjötíu árum fyrr í þjóðsagnasafni Jóns Árnasonar. Með þessu kvæði sínu má segja að Jóhannes hafi sett í fastar skorður nöfn jólasveinanna, fjölda þeirra og í hvaða röð þeir halda til byggða. Jólasveinarnir eru í bókinni þrettán talsins þó sagnir séu um að þeir hafi verið mun fleiri. Tryggvi Magnússon myndskreytti bókina.» In English (our translation): "In 1932 Jóhannes úr Kötlum's book of verse *Jólin koma* came out, with verses about Icelandic Christmas spirits. He mostly used the same names as Rev. Páll Jónsson of Myrká seventy years earlier in Jón Árnason's folk-tale collection. With this poem Jóhannes can be said to have fixed the lads' names, their number and the order in which they come to town. There are thirteen in the book, although tales say there were many more. Tryggvi Magnússon illustrated it."
- [ARNA]: «Jóhannes birti sínar alkunnu jólasveinavísur með teikningum Tryggva Magnússonar listmálara árið 1932. Hann notar sömu nöfnin og birtust í þjóðsögunum 70 árum áður, þó með þeirri undantekningu, að hann setur Hurðaskelli í staðinn fyrir Faldafeyki, og þannig hafa hin hálfopinberu jólasveinanöfn verið þekktust síðan.» (He used the names printed 70 years earlier, except that he put Door Slammer in place of *Faldafeykir*, and these "semi-official" names have been the best known since.)
- [ARNA]: no names at all appear in writing before Jón Árnason's *Þjóðsögur*, 1862. He received three different lists; he printed the 13 from Rev. Páll Jónsson. Other lists include names like *Pönnuskuggi*, *Lampaskuggi* and *Kattarvali*.
- [SMITH-LADS]: "The brothers' names, however, remained a point of much interpretation and debate until 1932, when a popular poem by Jóhannes úr Kötlum cemented a specific version of their personas in the Icelandic imagination."

Small conflict: the bibliography in [ARNA] lists «Jóhannes úr Kötlum. 1931. *Jólin koma*», but its own body text and [LBS] say **1932**. Use 1932.

Confidence: **high**. Safe wording: «un poema de 1932 fijó sus nombres, su número y su orden». **Not** «un poeta se los inventó».

## 6. The 1746 decree (checked carefully)

- [ARNA], verbatim: «Í Tilskipan um hús-agann á Íslandi frá 1746 er í danska textanum meðal margs annars bannað að hræða börn með 'den såkaldte julesvend eller spögelser' en í íslenska textanum er bannað að hræða börn með jólasveinum eður vofum (Alþingisbækur Íslands XIII:567).» In English (our translation): "In the Ordinance on Household Discipline in Iceland of 1746, the Danish text, among many other things, forbids frightening children with 'the so-called julesvend or ghosts', and the Icelandic text forbids frightening children with jólasveinar or ghosts."
- [VISINDA], verbatim: «Svonefnd húsagatilskipun var gefin út 3. júní 1746. Í henni var kveðið á um skyldu foreldra til að kenna börnum að lesa.» (The so-called household discipline ordinance was issued on 3 June 1746. It set out parents' duty to teach children to read.)
- [SMITH-LADS]: "The warnings worked a little too well, so in 1746, the Icelandic government issued a public decree prohibiting parents from using the brothers and similarly scary stories to frighten their children into submission."

What this does and does not show:
- **It exists, and it bans scaring children with jólasveinar.** Confidence: **high**. Árni Björnsson is a leading authority on Icelandic customs, and he cites the printed Alþingi records.
- **It does not name Grýla** in the wording Árni quotes. Do not say «prohibieron asustar con Grýla». The Yule Cat is not mentioned.
- **It was issued by the Danish crown** (Iceland was under Denmark), in Danish and Icelandic. «El Gobierno islandés» (Smithsonian) is loose. Say «una ley de 1746» or «un decreto de 1746».
- **It was one line in a long ordinance** on home discipline and reading («meðal margs annars»: among many other things). It was not a law "about" the lads.
- **"The warnings worked too well"** is Smithsonian's interpretation. The ordinance's motive for that line was not read.
- The lads were **not 13 yet**, and they were not gift-givers then: in 1746 they were bogeymen.

Not read: the original text in *Alþingisbækur Íslands* XIII:567, or the Lovsamling.

## 7. Grýla, Leppalúði and the Yule Cat (keep it playful)

- Grýla: [NMI-LADS] calls Grýla and Leppalúði "two of the most hideous ogres ever known in Iceland". [ARNA]: the word *jólasveinn* first appears in writing in the late 17th century, in a Grýla poem attributed to Rev. Stefán Ólafsson, where the lads are called the children of Grýla and Leppalúði. [VISITRVK]: "Grýla is known for her appetite for misbehaving children, a warning tale once used to keep youngsters in line". [SMITH-GRYLA], **snippet only**: Terry Gunnell (University of Iceland folkloristics) is quoted as saying "You don't mess with Grýla … She rules the roost up in the mountains."
- Yule Cat: [NMI-LADS]: "The Yule Cat is a huge and vicious cat who lurks about the snowy countryside during Christmas time and eats people who have not received any new clothes to wear before Christmas Eve." The museum also ran a family "Treasure Trail, Where is the Yule Cat?" from 1 Dec to 6 Jan.
- [VISITRVK]: "The family also keeps an enormous Yule Cat – a beast said to devour anyone who doesn't receive new clothes for Christmas. Today, that tale lives on more playfully, reminding everyone to gift socks, mittens, or something warm."
- [SMITH-CAT]: "The story of the Jólakötturinn likely dates back to the Dark Ages, though the oldest written accounts are from the 19th century." Also, from a search snippet: the tale was used to reward people who finished the autumn wool work with new clothes (**snippet only**).
- [RVK-LEAFLET]: Reykjavík City itself jokes about the cat ("He possesses a great big appetite — especially for naughty children!"). This is a model for the playful tone.

Confidence: **high** that this is the folklore. Family-friendly wording: «Y su gato gigante… dicen que se zampa a quien no estrena ropa en Navidad. Por eso en Islandia siempre cae, como mínimo, un par de calcetines.» Never show eating.

---

## Safe to use
1. In Iceland, the Christmas visitors are **13 Yule Lads (jólasveinar)**, sons of the ogres **Grýla and Leppalúði**. [NMI-LADS, ARNA]
2. They come **down from the mountains one per night, from 12 to 24 December**. [NMI-EVENT, VISITRVK]
3. Children put **a shoe on the windowsill**; each night a lad leaves a **small gift**. [NMI-LADS, VISITRVK]
4. The **names, order and dates** in the table in section 4. [NMI-LADS, LBS, ARNA]
5. They **started as bogeymen used to scare children** and later softened into pranksters. [NMI-LADS, VISITRVK]
6. **In 1746 a decree banned scaring children with jólasveinar** («o con fantasmas»). [ARNA, VISINDA]
7. **A 1932 children's poem by Jóhannes úr Kötlum fixed their names, number and order.** [LBS, ARNA]
8. There once were **many more names: about 60 are known**. [NMI-LADS]
9. The **Yule Cat** is said to «eat» anyone without **new clothes** for Christmas. Folklore, told playfully. [NMI-LADS, VISITRVK]

## Use with care (and how to phrase it)
- **Potato:** «si te has portado mal, una patata». It is the city's tourism site plus Smithsonian, not the museum. Do not add «podrida».
- **Departures:** «y se van uno a uno; el último, el 6 de enero». [VISITRVK] only, but standard.
- **«En vez de un Papá Noel»:** fine. Do not say Santa does not exist in Iceland; *jólasveinn* is also the word for Santa.
- **The decree:** «Una ley de 1746 prohibió asustar a los niños con ellos.» Do not add «por Grýla», «el Gobierno islandés», or «porque funcionaba demasiado bien».
- **The 18th-century «13»:** the number first appears in an 18th-century Grýla poem [NMI-LADS, ARNA]. Fine as a side fact, but not needed.
- **The habits:** «dicen que…». They are folklore.
- **Gunnell quotes:** not read in full (403). Do not quote him on screen.
- **«Trolls» vs «duendes»:** the museum says "descended from trolls". «Duendes» is the usual Spanish rendering and reads friendlier. Use «duendes» in titles and «trols» once in the script if wanted.

## Do not use
- «Islandia prohibió por ley a Grýla / al gato / a los 13 duendes». The decree says *jólasveinar or ghosts*, with no number and no cat.
- «Un poeta inventó los 13 duendes en 1932». The number and names are older (18th century and 1862).
- «En Islandia no existe Papá Noel».
- Anything showing the cat eating or attacking someone, or Grýla cooking children. Keep it to «dicen que se zampa…».
- Quotes from the 1932 poems, in Icelandic or in Hallmundsson's English translation, on screen or in the voice-over (copyright; see Rights).
- [RVK-LEAFLET] character jokes (Miss Highlands, yoga, the arrests) as facts.
- The "Dark Ages" origin of the cat [SMITH-CAT]. It is unsupported.

## To check by hand (optional)
1. The 1746 ordinance's own wording in *Alþingisbækur Íslands* XIII:567 or Lovsamling for Island (via baekur.is or timarit.is; timarit returned 403 to scripts).
2. Terry Gunnell's own text on Grýla and the lads (the Smithsonian piece returned 403).
3. A museum page (not tourism) for the potato and the 6 January departure.

---

## Hook lines (Spanish, 1–2 s; state the oddity, hold back the why)
1. «En Islandia, en vez de un Papá Noel, llegan trece. Y son unos gamberros.» (Matches title A.)
2. «En 1746, Islandia prohibió asustar a los niños con sus duendes de Navidad.» (Matches title B. The script then explains «era una ley sobre la educación en casa».)
3. «En Islandia, si no estrenas ropa por Navidad… cuidado con el gato.» (Matches title C. Playful tone, a cartoon cat yawning.)

## Closing payoff (Spanish)
«Eran tan temidos que en 1746 una ley prohibió asustar a los niños con ellos. Hoy dejan regalos en el zapato… y el último en llegar, Pedivelas, viene esta Nochebuena. Tú, por si acaso, estrena calcetines.»

## Suggested beat order for about 45 s
A suggestion only; the script owner decides.

| Time | Beat |
|---|---|
| 0–3 s | Hook 1. One Santa silhouette pops; 13 small lads tumble out of the mountains instead |
| 3–9 s | Window with a shoe on the sill; a calendar flips 12 → 24 Dec; one lad per night drops in a gift; one shoe gets a potato |
| 9–24 s | Quick roll call, 1 s each, of 6–8 lads with their gag: spoon licked, door SLAM, sausage swiped, eye at the window, big sniffing nose, hook down the chimney, candle grabbed. Spanish name as a label |
| 24–30 s | Mum Grýla looms over the mountain (cartoon, not scary); dad Leppalúði dozes; a giant fluffy cat sniffs at a child's new red socks and walks away bored |
| 30–37 s | A parchment stamped «1746»: «prohibido asustar a los niños con jólasveinar… o con fantasmas»; the lads look offended |
| 37–42 s | A 1932 book opens; the names line up in order 1–13: «un poema fijó sus nombres» |
| 42–45 s | Payoff; the lads walk back up the mountain one by one, the last on 6 Jan, with a bonfire |

## Title proposals
Rules from `docs/TITLES_RESEARCH.md` §7: true word for word, key noun early, a statement not a question, ≤ 60 characters, at most one real danger word, no caps. Character counts measured with Python `len`.

| # | Title | Chars | Rules applied / support |
|---|---|---|---|
| A | En Islandia, en vez de un Papá Noel, llegan 13 duendes | 54 | Searchable nouns first (Islandia, Papá Noel) (rules 2, 5). States the oddity; the *who and why* stays open (rule 3). The number is the surprise (rule 7). Sections 1, 2. Matches hook 1. |
| B | Islandia prohibió en 1746 asustar a niños con sus duendes | 57 | One true conflict word, «prohibió» (rule 6). Concrete date. Section 6: the decree bans *jólasveinar* (and ghosts). Matches hook 2. Caveat: the description must say it was one clause of a household-discipline ordinance. |
| C | Los 13 duendes de Islandia y el gato de la ropa nueva | 53 | Plain words (rule 7); the gap is *what the cat does* (rule 3). Sections 4, 7. Matches hook 3. |

Recommendation: **A** for the feed. It is the clearest and safest on rule 1, and it suits a family audience. B is the strongest curiosity gap, but it needs the decree's context in the first seconds. Put "Yule Lads", "jólasveinar", "Grýla", "Jólakötturinn", "gato de Navidad", "Islandia", "Navidad", "1746" and "Jóhannes úr Kötlum" in the description. These titles are untested; they follow the evidence and are not proven winners.

## Cover (2 short uppercase lines)
- **13 PAPÁS NOEL**
- **Y TODOS GAMBERROS**

(Alternative: «ISLANDIA: 13 DUENDES» / «Y UN GATO GIGANTE».) Picture: a row of 13 small cartoon lads squeezing past one snowy windowsill with a shoe on it, a giant fluffy cat's eyes peeking from behind the mountain.

## What to animate
- **Lads:** generic cartoon trolls/lads of **our own design**: rustic wool tunics, knitted caps, big noses, each with one prop (spoon, pot, bowl, door, skyr tub, sausage, window, big nose, hook, candle). **Do not copy or imitate** Brian Pilkington's illustrations (the best-known modern ones), Tryggvi Magnússon's 1932 drawings, or the Reykjavík city figures by Gunnar Karlsson. Avoid their signature looks: no long ragged grey beards with sheepskin shoes in Pilkington's style, no copied faces or poses.
- **Grýla:** big, comic and grumpy, not gory. No cooking pot with children, no sack with children in it. **Leppalúði:** asleep. **Yule Cat:** huge and fluffy, more lazy than vicious; it sniffs, yawns and leaves. No teeth or attacks.
- **Setting:** a turf farmhouse in snow, a window with a shoe on the sill, mountains, a calendar 12 → 24, a bonfire on 6 Jan.
- **Text:** Icelandic names may appear as labels (names are not protected) with our Spanish translation. No poem lines.
- **Determinism:** arrivals are a fixed schedule `t_k = t0 + k·Δ` for `k = 0..12`; each lad's position is `x_k(t) = x_mountain + (x_window − x_mountain)·ease(clamp((t − t_k)/d))` with a hop `y = −h·|sin(π·(t − t_k)/τ)|` while walking. Snow is a fixed flake set `i = 0..N−1`: `x_i(t) = x0_i + A_i·sin(2π f_i t + φ_i)`, `y_i(t) = (y0_i + v_i t) mod H`, with `x0_i, φ_i, v_i` from `hash(i)`. The door SLAM is a fixed `t_s` with scale `1 + 0.3·e^(−λ(t − t_s))`. The cat's blink is `open(t) = step(frac(t/T) < 0.9)`. No `Math.random`, no state between frames.
- **Audio:** music and SFX synthesised by us: soft sleigh-style bells, a cartoon door slam, a «slurp», a cat purr made from filtered noise, a crackling bonfire. No traditional song recordings or settings of the 1932 poems (e.g. «Jólasveinar ganga um gólf» or sung versions of Jóhannes's verses).

## Rights notes
- **Folklore, names and facts** are free to use.
- **Jóhannes úr Kötlum's 1932 poems** (*Jólin koma*, including «Jólasveinarnir» and «Jólakötturinn»): the author died in 1972 (from memory, not checked against a source this session), so they are **in copyright in Iceland and the EU until the end of 2042** (life + 70). Do not quote, recite or sing them. Hallberg Hallmundsson's English translation (Griffla 2015) is separately protected. Paraphrased facts about the poem («un poema de 1932 fijó los nombres») are fine.
- **Illustrations:** Tryggvi Magnússon's 1932 drawings (treat them as protected; his death year was not checked), Brian Pilkington's books, Gunnar Karlsson's Reykjavík figures and the museum's photos: **none** of them; no tracing and no close imitation.
- Quotes above are short research quotes. The script paraphrases them in Spanish.
