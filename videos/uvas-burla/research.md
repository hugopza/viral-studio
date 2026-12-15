# Research: where the 12 grapes really come from (working slug `uvas-burla`)

Consulted 2026-12-15. Research is in English; proposed lines are in Spanish. Chosen from `docs/TOPIC_BACKLOG_INVIERNO.md` (row 3). **Publish by 29 Dec 2026.** Search interest peaks on 31 Dec.

## Method

How the quotes were checked:
- **"Verbatim: yes"**: the page or PDF was fetched with curl, tags were stripped (or `pdftotext` was run), and the sentence was found in the text.
- **"Via fetch tool"**: read through a summarising fetch tool, not raw text. Treat the wording as close but not guaranteed.
- **"Snippet only"**: seen only in a search-engine summary. Not read.

No quote comes from memory. **I could not read a single 19th-century newspaper page.** The BNE Hemeroteca Digital (hemerotecadigital.bne.es), the BNE website and blog (bne.es), and the Biblioteca Virtual de Prensa Histórica (prensahistorica.mcu.es) all returned **HTTP 403** to every request. I did not try to get round the block. The Internet Archive was "temporarily offline", and Europeana had no full text of these papers. So **every 1890s press quote below is second-hand**. It is quoted inside a Wikipedia article or a press article, which cites the exact issue and page. Someone with a browser must open the BNE pages listed in "To check by hand" before the script is locked.

The best source I could read in full is an official archive: the Archivos de la Comunidad de Madrid's 2023 booklet on the Puerta del Sol clock [ARCM-RELOJ].

## Source types

- **[ARCHIVE]** publication of a public archive.
- **[BROADCASTER]** official page of the public broadcaster.
- **[DICT]** Real Academia Española dictionary.
- **[PRESS]** general press.
- **[WIKI]** Wikipedia. Used here only because it cites exact newspaper issues and pages that I could not open myself.

## Short codes

- **[ARCM-RELOJ]** Archivos de la Comunidad de Madrid, *El reloj de la Puerta del Sol. ¿Te suena?* (series "Descubre", 2023), PDF. https://www.comunidad.madrid/archivos/images/ACTIVIDADES/DESCUBRE/RELOJ_PUERTASOL_BIS/EL_RELOJ.pdf [ARCHIVE]
- **[RTVE]** RTVE, "De campanadas en campanadas en TVE", 26 Dec 2020. https://www.rtve.es/rtve/20201226/campanadas-campanadas-tve/1992566.shtml [BROADCASTER]
- **[RAE-N]** DLE, "Nochevieja". https://dle.rae.es/nochevieja [DICT]
- **[RAE-U]** DLE, "uva". https://dle.rae.es/uva [DICT]
- **[WIKI-ES]** Wikipedia, "Doce uvas" (raw wikitext, read 2026-12-15). https://es.wikipedia.org/wiki/Doce_uvas [WIKI]
- **[WIKI-EN]** Wikipedia, "Twelve Grapes" (raw wikitext). https://en.wikipedia.org/wiki/Twelve_Grapes [WIKI]
- **[WIKI-ABASCAL]** Wikipedia, "José Abascal y Carredano" (raw wikitext). https://es.wikipedia.org/wiki/Jos%C3%A9_Abascal_y_Carredano [WIKI]
- **[DIPLO]** Eduardo González, "Twelve grapes: history between aristocratic snobbery and popular satire", *The Diplomat in Spain*, 31 Dec 2025 (read through the site's JSON API). https://thediplomatinspain.com/en/2025/12/31/twelve-grapes-history-between-aristocratic-snobbery-and-popular-satire/ [PRESS]
- **[DAP]** Directo al Paladar, "La verdadera historia de las 12 uvas de Nochevieja…". https://www.directoalpaladar.com/cultura-gastronomica/las-uvas-de-nochevieja-el-origen-de-la-tradicion [PRESS]
- **[LV]** La Vanguardia, "Origen de tomar las doce uvas en la Puerta del Sol", 31 Dec 2020. https://www.lavanguardia.com/cultura/20201231/6158843/origen-revolucionario-uvas-puerta-del-sol-madrid.html [PRESS]
- **[QUE]** Qué!, "Las 12 uvas de Nochevieja no nacieron como crees: hay dos versiones y una es una burla", 3 Dec 2026. https://www.que.es/2026/12/03/nochevieja-uvas-origen-burla/ [PRESS]
- **[TOBJ]** The Objective, 26 Dec 2023. https://theobjective.com/sociedad/2023-12-26/razon-12-uvas-nochevieja/ [PRESS]

---

## 1. Story (a): the 1909 grape surplus in Alicante

Claim: in 1909 there was a bumper grape harvest, and growers in Alicante (and Murcia) promoted eating grapes on New Year's Eve to sell the surplus.

- [ARCM-RELOJ] (official archive, but it cites only a newspaper): "Según se detalla en el periódico La Crónica de España, el día de san Silvestre de 1909 fue cuando por primera vez los españoles se tomaron las 12 uvas al son de las campanas del reloj de la Puerta del Sol. Al parecer, la iniciativa vino provocada por los cosecheros de uvas con el fin de dar salida a la excepcional cosecha que se había producido ese año."
- [DAP]: "La historia más extendida cuenta que fue en 1909 cuando los agricultores alicantinos y murcianos, deseosos de colocar un excedente en la producción de uvas debido a una buena cosecha, promovieron el consumo de uvas en Nochevieja, llegando a repartir racimos en la puerta del Sol (donde ya el populacho celebraba la llegada del Año Nuevo)."
- [WIKI-ES]: "Otra teoría es que en 1909 los agricultores de Alicante, encontrándose en ese año con excedente de uva y con objeto de sacar al mercado la producción, lograron popularizar la costumbre". Its only source is National Geographic España, which returned 403 to me.

Verbatim: yes. **Finding:** I found **no primary 1909 document**: no growers' advert, no 1909 press report, no harvest figures. Even the archive says "Al parecer", and its "La Crónica de España" is not dated or linked. Its phrase "por primera vez" is contradicted by the 1890s press in section 2. Confidence: **low** that the surplus *started* the custom. **Medium** that the grapes became much more popular in the 1900s–1910s (by 1916 the crowd in Sol was established, per [ARCM-RELOJ]: "en 1916 ya estaba establecida entre madrileños y visitantes la costumbre de acudir a la Puerta del Sol a escuchar las 12 campanadas y comer las uvas de la suerte").

A related, more concrete claim, the late-ripening Vinalopó bagged grape, is in [DAP]: "La verdadera responsable de que la costumbre de tomar uvas en Nochevieja se extendiera a toda España, y en todos los estratos sociales, fue la uva embolsada del valle de Vinalopó, en Alicante." [DAP] credits "el agricultor Manuel Bonsuoti" with bagging the bunches "a principios del siglo XX". This is press only, with no date or source; I did not check the DO's own pages. **Do not name Bonsuoti.**

## 2. What is documented: the custom was in Madrid's press by 1894 (second-hand)

These are the earliest press items I could trace. Each is quoted with its exact issue in [WIKI-ES], [WIKI-EN], [DIPLO] or [DAP]. **I did not open any of the scans (BNE 403).**

| Date | Paper | Quote (as given by the secondary source) | Via |
|---|---|---|---|
| 1 Jan 1894 (reprinted 2 Jan 1894 in *El Siglo Futuro*, no. 5.663, p. 2) | *El Imparcial*, «Las uvas bienhechoras» | the custom is «importada de Francia, pero ha adquirido entre nosotros carta de naturaleza» | [WIKI-ES], with BNE link https://hemerotecadigital.bne.es/issue.vm?id=0000175619 ; [DIPLO] gives the same line in English |
| 2 Jan 1894 | *El Correo Militar*, no. 5.450, p. 2 | «La imperecedera costumbre de comer las uvas al oír sonar la primera campanada de las doce, tenía reunidas en fraternal coloquio á infinidad de familias, y todos á coro gritaron: ¡Un año más!» | [WIKI-ES], BNE link http://hemerotecadigital.bne.es/issue.vm?id=0003166514 |
| 1 Jan 1896 | *La Correspondencia de España*, no. 13.844, p. 3 | «A las doce en punto de la noche saludaron los ministros la entrada del nuevo año comiendo ricas uvas ...» | [WIKI-EN], BNE link http://hemerotecadigital.bne.es/issue.vm?id=0000410738 ; [DIPLO]: "eating rich grapes and drinking champagne" |
| 31 Dec 1897 | Luis Taboada, «Las uvas milagrosas» | (no quote given) | [WIKI-ES] cites it as *Gedeón* no. 62 p. 3; a hidden note in the same article says *El Imparcial*, 31 Dec 1897, p. 1. The two citations conflict. |
| 29 Dec 1898 | *El Imparcial* | an advert for «Las uvas de la suerte»; the society column mentions «el lunch con las uvas de la suerte» at the home of the Condes de Romanones | [DAP] (paraphrase plus the quoted phrase; no page given) |

Verbatim: yes, as they appear **in the secondary sources**. Not verified against the scans. Confidence: **medium-high** that Madrid's press described eating grapes at the midnight chimes by 1894. Three independent secondary sources point to 1894–1898 papers with exact issue numbers, and the 1898 «uvas de la suerte» advert comes from a fourth. The **French origin** is the 1894 paper's own claim. It tells us what people believed then, not proof of the origin.

Note on [DIPLO]: it says the 1896 dinner was at the residence of "General Martínez Campos" as head of government. In January 1896 the head of government was Cánovas; Martínez Campos was then in Cuba (this comes from my own general knowledge and is not checked here). **Do not name the minister.** Say «los ministros».

Note on spread: [WIKI-ES] cites *La Opinión de Tenerife*, 9 Jan 1903, p. 1, for grapes in Santa Cruz de Tenerife by 1903, and *Nuevo Mundo*, 2 Jan 1908, p. 21, for the point that the lower classes adopted a custom they had at first mocked. Both are unread, with page references only.

## 3. Story (b): 1882, Abascal's fee and the "burla" in the Puerta del Sol

The claim as usually told: in December 1882 the mayor of Madrid, José Abascal, imposed a fee on the Twelfth Night street revel («ir a esperar a los Reyes»). In protest, working-class madrileños went to the Puerta del Sol on New Year's Eve and ate grapes at the chimes, mocking the rich who ate grapes with champagne.

- [WIKI-ES]: "un bando municipal del alcalde de Madrid, José Abascal y Carredano, de diciembre de 1882, por el que se imponía una cuota de 1 duro (cinco pesetas) a todos los que quisieran salir a recibir a los Reyes Magos. […] Esto, junto a la costumbre de las familias acomodadas de tomar uvas y champán en la cena de Nochevieja, provocó que un grupo de madrileños decidieran ironizar la costumbre burguesa, acudiendo a la Puerta del Sol a tomar las uvas al son de las campanadas." **Its sources are a personal website (gavriel.es, Gabriel Medina Vílchez; archived only) and a Málaga hotel's web page.** It cites no 1882 newspaper or bando.
- [DIPLO]: "lived its own popular version in 1882 thanks to a side [bando] of the mayor of Madrid, José Abascal, which imposed the payment of a penny on anyone who participated, on the night of January 5, in the so-called 'reception of the Three Kings' […] some few people from Madrid decided to organize a burlesque act in the Puerta del Sol, where Home Ministry headquarters were." No source given.
- [LV] tells the same story but dates the order to **1892** and makes it a fine of "cinco pesetas" for anyone who "se excediera la víspera de la festividad de los Reyes Magos". **It cannot be 1892**: Abascal was mayor 1881–83 and 1885–89 and died on 19 Feb 1890 ([WIKI-ABASCAL]: "alcalde de Madrid entre 1881-83 y 1885-89"; "Falleció en Madrid el 19 de febrero de 1890").
- [QUE]: "El año 1882 es el de la primera mención escrita de este gesto." No source given. [TOBJ] attributes the 1882 claim to National Geographic (403 for me).

Verbatim: yes, for all quotes above. **Finding:** nobody I could read shows the 1882 bando, an 1882 newspaper, or any document from the 1880s describing a grape *protest* in Sol. The sources do not even agree on the details: the fee is «un duro», «a penny» or a «multa de cinco pesetas»; the year is 1882 or 1892. Abascal *was* mayor in December 1882, so the date is possible. Confidence: **low** for the burla story as a documented event. It is a **popular account (legend-level) until someone reads the 1882–83 press.** The only period support for "mockery" is the 1908 *Nuevo Mundo* page cited by [WIKI-ES], which is unread and dates from 26 years later.

## 4. Settled as far as I could: documented vs legend

| Claim | Status |
|---|---|
| Madrid's press described eating grapes at the midnight chimes by **1894**, calling it a custom imported from France | **Documented** (second-hand, exact issues cited; scans unread) |
| Ministers ate grapes and drank champagne at midnight on 31 Dec **1895** | **Documented** (second-hand, exact issue) |
| «Uvas de la suerte» advertised in **1898** | **Documented** (second-hand) |
| A **1909** surplus in Alicante *invented* the custom | **Legend / unsourced.** Contradicted by the 1890s press |
| The 1900s–1910s saw the custom spread to all classes and to Sol | **Likely** (archive: established in Sol by 1916) |
| **1882**: Abascal's fee on the Reyes revel → a working-class burla with grapes in Sol | **Unverified popular account.** Abascal was mayor then, so the date is possible, but there is no primary source |

The honest story for the video: **both famous origins are shaky. What the papers show is a fashion of well-off Madrid copied from France, already in print in 1894, which everyone else adopted later.**

## 5. The Puerta del Sol clock and TV

- [ARCM-RELOJ]: the old clock "funcionaba defectuosamente, siendo desmontado y sustituido por el reloj de Losada, que se inaugura el 19 de noviembre de 1866." The building is "el llamado edificio de la Gobernación, construido en 1786". Verbatim: yes. Confidence: high. (Search snippets add that Losada gave it as a gift and that Isabel II inaugurated it on her birthday; I did not read those claims in the PDF, so don't use them.)
- Radio: [ARCM-RELOJ]: "en 1933, se instaló un micrófono en la cúpula de la torreta para retransmitir a través de la radio el sonido de las campanas". Verbatim: yes.
- TV: [ARCM-RELOJ]: "las primeras campanadas que se televisaron fueron las de diciembre de 1962." [RTVE]: "Y las primeras campanadas televisadas fueron las de 1962, por supuesto en Televisión Española (¡no había otra!)." Verbatim: yes. Confidence: high.
- The 1920 anecdote, [ARCM-RELOJ]: "en la nochevieja de 1920, era tal el barullo existente en la plaza que no se escuchó el sonido de las campanadas por lo que la muchedumbre, pensando que el ministro las había suprimido, armó un gran escándalo." Verbatim: yes. This is a good extra beat. It is second-hand (the archive cites the magazine *Precisión*).

## 6. RAE

- [RAE-N]: "Nochevieja […] Variante: Noche Vieja […] 1. f. Última noche del año." Verbatim: yes. Write **Nochevieja** (one word, capital N).
- [RAE-U], the idiom: "darle las uvas a alguien: 1. loc. verb. coloquial España Hacérsele muy tarde, pasar más tiempo del esperado. Pedro, date prisa que nos van a dar las uvas". Verbatim: yes. A possible closing wink.
- Fundéu: I found no relevant note (its search page did not render results). Not used.

## 7. Latin America

[WIKI-EN] lists the custom in Argentina, Colombia, Cuba, Mexico, Peru, Venezuela and others, citing BBC Mundo (not opened). Confidence: medium; this is common knowledge, but I read no primary source. Say «y de aquí saltó a Latinoamérica» without dates or a route.

---

## Safe to use
1. By 1894 Madrid newspapers already described families eating grapes at the first stroke of midnight; one called it «importada de Francia». [WIKI-ES citing *El Imparcial* / *El Siglo Futuro* and *El Correo Militar*, 1894; DIPLO]. Second-hand: needs the BNE check below, but three secondary sources agree.
2. New Year's Eve 1895: «los ministros» greeted the new year «comiendo ricas uvas» (and champagne). [WIKI-EN, DIPLO]
3. «Uvas de la suerte» were already being advertised in 1898. [DAP]
4. So the grapes are **older than 1909**. [items 1–3]
5. The Sol clock was inaugurated on 19 Nov 1866. Its chimes went out on radio from 1933 and on TV from 1962. [ARCM-RELOJ, RTVE]
6. 1920: the crowd was so loud nobody heard the chimes, and people thought the minister had cancelled them. [ARCM-RELOJ, citing *Precisión*]

## Use with care (and how to phrase it)
- **The 1909 surplus:** «Te habrán contado que fue un truco de los agricultores de Alicante en 1909…» is fine **as the myth being tested**. Don't state it as fact. Fair line: «Puede que 1909 las hiciera populares, pero no las inventó».
- **«Copiado de Francia»:** say «los periódicos de 1894 decían que venía de Francia», not «venía de Francia».
- **The burla:** only as «Hay quien cuenta que…» / «Dice la leyenda…», followed by an honest beat: «pero ese papel de 1882 nadie lo ha enseñado todavía». **The `uvas-burla` slug and the backlog title promise something we cannot prove**; reframe the video as "the two legends, and what the newspapers say".
- **Ricos vs pueblo:** «primero, cosa de gente bien; luego, de todos» is supported (1894–98 press about well-off homes and ministers; spread by 1916). Don't claim the poor were *excluded*.
- **«Doce» uvas:** the 1894 quote says "las uvas" at the "primera campanada", not "doce". [DIPLO]'s Jan 1897 quote, "costumbre en Madrid comer doce uvas" (in English, issue not named), is the earliest «doce» I saw. Say «uvas con las campanadas» for 1894.

## Do not use
- «En 1882 los obreros se comieron las uvas en Sol para burlarse de los ricos» as fact.
- Any amount for Abascal's fee («un duro», «cinco pesetas», «un céntimo»): the sources disagree and none is primary.
- «1892» for Abascal (he died in 1890).
- «La primera vez que se comieron las uvas fue en 1909» (even the archive's version, «por primera vez», is contradicted by the press).
- Martínez Campos as host of the 1895 dinner.
- Manuel Bonsuoti / the invention of the bagged grape (unsourced).
- «Isabel II inauguró el reloj por su cumpleaños» (snippet only).
- National Geographic as a source (403; unread).

## To check by hand (needs a browser; BNE blocked automated access)
1. *El Siglo Futuro*, 2 Jan 1894, p. 2, «Las uvas bienhechoras»: https://hemerotecadigital.bne.es/issue.vm?id=0000175619
2. *El Correo Militar*, 2 Jan 1894, p. 2: http://hemerotecadigital.bne.es/issue.vm?id=0003166514
3. *La Correspondencia de España*, 1 Jan 1896, p. 3: http://hemerotecadigital.bne.es/issue.vm?id=0000410738
4. *El Imparcial*, 29 Dec 1898 (advert «uvas de la suerte»).
5. Madrid press for 20 Dec 1882 – 7 Jan 1883: search "Abascal" + "Reyes" for the bando, and "uvas" + "Puerta del Sol" for any burla. If something turns up, the video can keep the burla angle.
6. Any December 1909 advert from Alicante growers.

---

## Hook lines (Spanish, 1–2 s; state the oddity, hold back the why)
1. «Te han contado que las uvas las inventaron unos agricultores en 1909. Pero en 1894 los periódicos de Madrid ya hablaban de ellas.» (Matches title A.)
2. «Las doce uvas tienen dos leyendas. Una es un truco de marketing… y la otra, una burla a los ricos.» (Then the video says which one holds up.)
3. «Comer uvas en Nochevieja empezó siendo una moda de pijos copiada de Francia.» (Matches title B. "Pijos" is colloquial; it fits «gente bien» in the 1894–98 sources.)

## Closing payoff (Spanish)
«Ni truco de 1909, ni burla demostrada: una moda de ricos copiada de Francia… que acabó comiéndose todo el país. Así que este año, cuando te den las uvas, ya sabes de dónde vienen.»

Alternative, with the RAE idiom: «Y si llegas tarde a la explicación… es que te han dado las uvas.»

## Suggested beat order for about 50 s
A suggestion only; the script owner decides.

| Time | Beat |
|---|---|
| 0–3 s | Hook 1: a cartoon grape bunch with a big «1909» tag; a hand crosses it out |
| 3–12 s | Myth 1: a farmer pushing a cart overflowing with grapes into Madrid; «excedente»; stamp «¿SEGURO?» |
| 12–22 s | Myth 2: 1880s Madrid at night, people in caps eating grapes at a clock and mocking a top-hatted gent; label «dice la leyenda…» |
| 22–34 s | The papers: newspapers fly in with dates «1894», «1896», «1898»; a quote card «importada de Francia»; a dining room with champagne and grapes |
| 34–42 s | Spread: the plaza fills over the years (1909 → 1916); 1920, the crowd is so loud nobody hears the bells |
| 42–48 s | 1962: an old TV set shows the clock; the map of Spain lights up, then an arrow to Latin America |
| 48–52 s | Payoff line |

## Title proposals
Rules from `docs/TITLES_RESEARCH.md` §7: true word for word, key noun early, a statement not a question, ≤ 60 characters, at most one real danger word, no caps. Character counts measured with Python `len`. **I did not use "burla" in a title**: rule 1 forbids it, because the burla is not documented.

| # | Title | Chars | Rules applied / support |
|---|---|---|---|
| A | Las uvas de Nochevieja ya se comían antes de 1909 | 49 | Keyword first (rules 2, 5). States the oddity and holds back *who* and *why* (rule 3). Statement (rule 4). Supported by section 2 (1894–98 press). Matches hook 1. |
| B | Las uvas de Nochevieja, una moda copiada de Francia | 51 | Keyword first. The surprise is concrete (rule 3). Supported by the 1894 «importada de Francia», which is the paper's claim; the video must say «decían». Matches hook 3. |
| C | Las uvas de Nochevieja no nacieron de una cosecha en 1909 | 57 | Debunks the best-known version; keyword first; ≤ 60. True, because the press predates 1909. |

Recommendation: **A** for the feed (clear, true, and the date is the hook). Put "12 uvas", "doce uvas", "campanadas", "Puerta del Sol", "origen", "1909", "1894" and "uvas de la suerte" in the description. These titles are untested; they follow the evidence and are not proven winners.

## Cover (2 short uppercase lines)
- **LAS UVAS**
- **NO SON DE 1909**

(Alternative: «EN 1894 YA» / «SE COMÍAN».) Picture: a big cartoon grape with a 19th-century top hat in front of a generic clock tower.

## What to animate
- **Style:** cartoon, flat colours, 1890s Madrid: gas lamps, top hats and bowlers, shawls (mantones), flat caps, horse trams. Night palette with warm windows.
- **Clock:** a **generic** clock tower drawn by us (round face, a ball on a mast, a small bell turret). Don't trace the real Casa de Correos façade from photos, and use no Comunidad de Madrid emblem or logo. Do not copy any TVE broadcast graphic or presenter.
- **No brands:** no RTVE/TVE logo on the old TV (draw a blank 1960s set with a generic clock on screen); no DO Uva del Vinalopó label; no real newspaper mastheads copied. Invent mastheads like «EL DIARIO DE MADRID · 1894» and put our own quoted line on the card.
- **Cast (all original, no likenesses):** a bourgeois couple with champagne; a farmer with a cart; townspeople in caps; a generic mayor in a frock coat with a chain of office (**not** a portrait of Abascal). Label the burla scene «LEYENDA» on screen.
- **Determinism:** clock hands `θ_min = 2π·(t/T_min)`, hand positions pure functions of `t`. Each grape is eaten at `t_k = t0 + k·Δ` (k = 0…11), with a fixed `Δ` (≈ 3 s in reality; compress for video). The grape counter is `min(12, floor((t − t0)/Δ) + 1)` for `t ≥ t0`. The crowd fills from a fixed table of positions, revealed by index `i` when `t > t_i`, with jitter from `hash(i)`. No `Math.random`.
- **Newspapers flying in:** fixed Bezier paths sampled at `ease(clamp((t − t_i)/d))`.
- **1920 noise gag:** the bell icon pulses at `t_k`, but its sound is ducked under a crowd swell (synthesised). Show a "?" over heads.
- **Audio:** 12 bell strikes synthesised by us (a decaying sine partial stack); no recording of the real Sol bells and no broadcast audio. Music synthesised.

## Rights notes
- Names: Puerta del Sol, Real Casa de Correos, RTVE and the newspaper titles may be named factually in the description. No logos, mastheads or trade dress.
- Historical newspaper scans (BNE) are not to be shown in the video, even though they are public domain by age: we have not verified the BNE's reuse terms for its images. Retype the quotes in our own design.
- The DO Uva de Mesa Embolsada del Vinalopó: name it only if used, with no logo.
