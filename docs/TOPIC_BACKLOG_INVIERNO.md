# Winter topic backlog (Christmas, New Year, Three Kings, cold)

Brainstormed 2026-12-15 for the temporary seasonal focus in `docs/STATUS.md` (until about 6 Jan 2027). Scores are Claude's judgement before full research, not measurements. Only row 1 (`norad-santa`) has been researched in full: see `videos/norad-santa/research.md`. For the other rows, "Key source" names where verification should start, and the quick checks done today are marked **(checked: search snippets only)**. Nothing else was read in full.

## 1. Evidence on what has viral potential now

### 1.1 What I could and could not read
- **Google Trends: not readable.** The Trends explore API returned HTTP 429 (Too Many Requests) to curl; the web UI needs JavaScript. **No Google Trends data was used.**
- **Google's own reports.** Google Spain's "El Año 2026 en la Búsqueda" (https://blog.google/intl/es-es/productos/elanoenlabusqueda2026/) was found in search but not opened; per the search summary it covers January to November and mentions no Christmas topics. A 2015 Google infographic says Christmas searches "empiezan a fin de septiembre y explotan a partir de noviembre con su máximo en los días previos al 25" (search snippet only, not opened; old).
- **What performs on Shorts/TikTok:** **no reliable data found for "Christmas curiosity" Shorts.** YouTube's "Holidays with Shorts" post (https://blog.youtube/culture-and-trends/holidays-with-shorts/, 14 Dec 2023, read via fetch tool) gives no performance numbers. Google's 2026 holiday shopping report (search snippet only) is about "wishlist" shopping videos, not curiosities. A vendor guide claiming a "400% engagement spike" gives no method: **not used**. I found no readable source with view counts for Spanish-language Christmas curiosity Shorts, so **none are quoted**.

### 1.2 Proxy actually measured: Wikipedia pageviews
Because Trends was blocked, I measured **seasonal interest** with the Wikimedia pageviews API (human users, all access), for Spanish Wikipedia (es) and, where noted, English (en). Baseline = mean daily views 1 Sep–31 Oct 2025; peak = highest day between 1 Dec 2025 and 7 Jan 2026. Fetched 2026-12-15 by script.

| Article | Wiki | Baseline/day | Dec 2025 mean/day | Peak (date) | Peak ÷ baseline |
|---|---|---|---|---|---|
| Nochevieja | es | 56 | 1,328 | 30,692 (31 Dec) | 547× |
| Doce uvas | es | 27 | 696 | 13,366 (31 Dec) | 504× |
| NORAD Tracks Santa | en | 80 | 3,511 | 43,727 (24 Dec) | 545× |
| NORAD Tracks Santa | es | 2 | 42 | 459 (24 Dec) | ~190× (tiny base) |
| Día de los Santos Inocentes | es | 156 | 3,060 | 50,201 (28 Dec) | 323× |
| Roscón de Reyes | es | 68 | 366 | 18,083 (6 Jan) | 268× |
| Reyes Magos | es | 197 | 1,679 | 42,269 (6 Jan) | 214× |
| Cabalgata de Reyes Magos | es | 14 | 79 | 2,729 (5 Jan) | 191× |
| Sorteo Extraordinario de Navidad | es | 148 | 2,323 | 22,729 (22 Dec) | 154× |
| Gävle goat | en | 237 | 6,179 | 30,538 (27 Dec) | 129× |
| Noche de paz | es | 36 | 761 | 3,187 (25 Dec) | 89× |
| Yule Lads | en | 28 | 536 | 2,013 (25 Dec) | 72× |
| Tió de Nadal | es | 73 | 1,188 | 4,414 (25 Dec) | 60× |
| Tregua de Navidad | es | 62 | 456 | 3,152 (25 Dec) | 51× |
| Papá Noel | es | 219 | 2,638 | 10,731 (25 Dec) | 49× |
| Christmas truce | en | 755 | 4,242 | 24,257 (25 Dec) | 32× |
| Krampus | es | 212 | 2,293 | 6,848 (25 Dec) | 32× |
| Cabra de Gävle | es | 6 | 44 | 133 (27 Dec) | 23× |
| Qué bello es vivir | es | 140 | 558 | 2,930 (25 Dec) | 21× |
| Árbol de Navidad | es | 82 | 781 | 1,557 (8 Dec) | 19× |
| Jingle Bells | es | 12 | 92 | 213 (25 Dec) | 19× |
| Copo de nieve | es | 23 | 144 | 387 (13 Dec) | 17× |
| Efecto Mpemba | es | 4 | 7 | 15 (1 Dec) | ~4× (tiny) |
| Kentucky Fried Chicken | es | 330 | 290 | 342 (7 Dec) | 1.0× (no seasonal lift) |

Not measured (title not found or API refused): Solo en casa, El Grinch (the matched page was a stub), Rudolph, Navidad, Belén, Mpemba (en, HTTP 429).

**Strength of this evidence: weak-to-moderate.** Wikipedia views show *when* curiosity about a topic peaks and roughly *how big* it is among Spanish readers. They are not Shorts views, they are not causal, and Wikipedia readers are not TikTok viewers. Useful conclusions:
1. **Timing is sharp.** Each topic peaks on its own day (Lotería 22 Dec, NORAD 24 Dec, Navidad items 25 Dec, Inocentes 28 Dec, uvas/Nochevieja 31 Dec, Reyes/roscón 5–6 Jan). Publishing 2–4 days before the peak is the plan.
2. **Strongest Spanish-language interest:** Reyes Magos, Inocentes, Nochevieja, Lotería, roscón, uvas, Papá Noel. **Weaker but clearly seasonal:** Tió de Nadal, Krampus, Noche de paz, Tregua de Navidad.
3. **NORAD is huge in English but small in Spanish Wikipedia** (459 vs 43,727 on 24 Dec). The story is little known in Spanish, which is either a gap to fill or a sign of low demand. I could not tell which.
4. Winter science (copos, Mpemba) has little seasonal lift: evergreen, not urgent.

## 2. Criteria (1 = poor, 5 = excellent)
- **Twist**: surprise or twist.
- **Time**: seasonal timing fit; how strongly the date pulls (5 = a hard peak day we can still reach).
- **Viral**: viral potential, from the evidence in §1 (pageviews) plus judgement. "PV" = pageviews.
- **Verif**: can it be verified from primary, official or peer-reviewed sources?
- **Anim**: can it be animated with simple cartoons (no footage)?
- **Rights**: rights and likeness risk, inverted (5 = no risk).
- **ES**: appeal to a Spanish-speaking audience.

## 3. Candidates

| # | Topic (slug) | Area | One-line pitch (ES) | Twist | Time | Viral | Verif | Anim | Rights | ES | Total /35 | Publish by | Key source |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | **La llamada equivocada a la defensa aérea** (`norad-santa`) | Christmas story | Un niño llamó al "teléfono de Papá Noel" de un anuncio y contestó un coronel de la defensa aérea; 70 años después, el ejército "vigila" a Papá Noel cada Nochebuena. | 5 | 5 | 4 | 4 | 5 | 4 | 3 | **30** | **21 Dec** | **Researched**: NASM 2020, AP 2024/2025, Military Times 2020/2025 (read verbatim) |
| 2 | El primer Gordo, en una ciudad sitiada (`loteria-cadiz`) | Spain tradition | La Lotería de Navidad nació en 1812 en Cádiz, con media España ocupada por Napoleón, para pagar la guerra. | 3 | 5 | 5 | 3 | 4 | 5 | 5 | 30 | 20 Dec (draw 22 Dec) | SELAE history page; BOE/Gaceta 1811–1812. **(checked: snippets)** 1812 vs 1818 conflict: Público quotes SELAE saying the first Christmas draw was six years after 1812. Resolve first. |
| 3 | Las uvas empezaron como una burla (`uvas-burla`) | Nochevieja | Antes del famoso "excedente de 1909", la prensa de Madrid ya se reía de los burgueses que tomaban uvas en Nochevieja. | 4 | 5 | 5 | 3 | 5 | 5 | 5 | **32** | 29 Dec | BNE Hemeroteca Digital (1880s–1909 press); historian Ana Vega. **(checked: snippets)** Sources disagree: 1882 vs 1892 first mention; the 1909 Alicante surplus has no primary source in what I saw. |
| 4 | Jingle Bells, desde el espacio (`jingle-bells-espacio`) | Christmas + space | 16 dic. 1965: dos astronautas avisan por radio de un "objeto" sospechoso en órbita… y tocan Jingle Bells con una armónica colada a bordo. | 5 | 4 | 3 | 5 | 5 | 4 | 3 | 29 | 22 Dec | NASM objects A19670148000 (harmonica) and A19670148001 (bells); NASA mission transcript. **(checked: snippets)** Date 16 Dec per NASM/Guinness. "First song in space" is disputed. |
| 5 | El tronco que "caga" regalos (`tio-de-nadal`) | Spain tradition | En Cataluña, los niños dan palos a un tronco con cara y manta… para que "cague" turrones. | 4 | 5 | 4 | 4 | 5 | 5 | 4 | 31 | 22 Dec | Generalitat / Institut Ramon Muntaner ethnography; Joan Amades. PV es 60× (4,414 on 25 Dec). Keep it light: sticks hit a log, not a character with pain. |
| 6 | La cabra de paja que arde casi cada año (`cabra-gavle`) | Customs abroad | Desde 1966 una ciudad sueca levanta una cabra gigante de paja… y casi cada año alguien la quema. | 4 | 4 | 4 | 4 | 5 | 4 | 3 | 28 | 23 Dec | visitgavle.se official timeline. **(checked: snippets)** Count varies (e.g. 38 of 57). Do not glamorise arson. |
| 7 | La nieve falsa que ganó un premio (`nieve-falsa`) | Christmas film production | Para un clásico de 1946, Hollywood inventó una nieve nueva con jabón, azúcar y espuma de extintor; fue el único premio de la Academia que se llevó la película. | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 26 | 24 Dec | AMPAS awards database (Sci-Tech, Russell Shearman / RKO); arts.gov blog. **(checked: snippets)** Award year differs by source. No actors or stills; show only snow machines and a generic town set. |
| 8 | Noche de paz y los ratones del órgano (`noche-de-paz`) | Christmas tradition | Te contaron que unos ratones rompieron el órgano y por eso Noche de paz se tocó con guitarra. Eso no está documentado. | 4 | 5 | 4 | 3 | 5 | 5 | 4 | 30 | 23 Dec | Stille Nacht Gesellschaft; Gruber's 1854 "Authentic Origin" account. **(checked: snippets)** Mice = legend; organ "in need of repair" is reported; first performance with Mohr's guitar is documented. |
| 9 | La tregua de Navidad y la foto que no era (`tregua-1914`) | Christmas story | La tregua de 1914 fue real; la famosa foto del partido de fútbol es de Grecia, 1915. | 4 | 5 | 4 | 4 | 3 | 4 | 3 | 27 | 24 Dec | IWM "The real story of the Christmas truce"; The Conversation (Doyle) on the Greek photo. **(checked: snippets)** War setting: family-friendly only if no weapons or dead are shown. |
| 10 | Pollo frito por Navidad en Japón (`kfc-japon`) | Customs abroad | En Japón millones cenan pollo frito de una cadena americana en Navidad, y su origen es una historia que el propio protagonista llamó "mentira". | 5 | 4 | 3 | 2 | 4 | 2 | 4 | 24 | 24 Dec | Business Insider podcast (Okawara), Atlas Obscura. **(checked: snippets)** KFC denies the "lie" version; no NHK tape found. Heavy trademark risk; KFC es PV shows no seasonal lift. |
| 11 | ¿Dos copos de nieve iguales? (`copos-gemelos`) | Snow science | En la naturaleza no hay dos iguales a nivel molecular, pero en un laboratorio sí han crecido copos "gemelos". | 4 | 3 | 3 | 5 | 5 | 5 | 3 | 28 | evergreen (from 7 Jan) | Libbrecht, Caltech snowcrystals.com "alike" page; Bentley archive. **(checked: snippets)** The "Nancy Knight 1988" identical-crystals claim was not found. |
| 12 | ¿El agua caliente se congela antes? (`mpemba`) | Ice science | Un estudiante de Tanzania lo afirmó en 1963; en 2016 un estudio controlado no encontró el efecto, y la pelea sigue. | 4 | 3 | 2 | 3 | 4 | 5 | 3 | 24 | evergreen (Jan) | Burridge & Linden 2016, *Sci. Rep.* 6:37665 (PMC5121640); Chemistry World on the dispute. **(checked: snippets)** Contested science: tell it as a dispute. |
| 13 | El hielo flota, y eso es rarísimo (`hielo-flota`) | Ice science | Casi todo sólido se hunde en su propio líquido; el agua no, y por eso los lagos se congelan por arriba y los peces sobreviven. | 3 | 3 | 2 | 5 | 5 | 5 | 3 | 26 | evergreen (Jan) | USGS Water Science School; LSBU water structure site (Chaplin). Need to check "almost every" carefully (exceptions: silicon, gallium, bismuth, germanium). |
| 14 | El patinaje fue olímpico… en verano (`patinaje-1908`) | Winter sports | El patinaje artístico debutó en los Juegos de Londres 1908, en pleno verano olímpico, 16 años antes de los primeros de invierno. | 4 | 3 | 2 | 4 | 4 | 5 | 3 | 25 | evergreen (Jan) | olympics.com (London 1908; Chamonix 1924). Not checked today. Skaters drawn as generic figures. |
| 15 | La cabalgata más antigua (`cabalgata-alcoy`) | Reyes | La cabalgata de Alcoy sale desde 1885, y hay papeles de 1866: con escaleras hasta los balcones para dejar los regalos. | 3 | 5 | 4 | 4 | 5 | 5 | 5 | 31 | 4 Jan | BOE 2011 (BIC incoación, BOE-A-2011-3415); Ajuntament d'Alcoi. **(checked: snippets)** "Oldest in the world" is unverified: say "de España". |
| 16 | El que encuentra el haba paga (`roscon-haba`) | Reyes | La sorpresa y el haba del roscón vienen de un "rey de la haba" mucho más antiguo; hoy, quien encuentra el haba paga el roscón. | 3 | 5 | 5 | 3 | 5 | 5 | 5 | 31 | 5 Jan | RAE (haba, roscón); historical gastronomy sources. Not checked today. The Saturnalia link is often repeated and needs a real source. |
| 17 | La Biblia no dice que fueran tres (`reyes-sin-numero`) | Reyes | El Evangelio no dice que fueran tres, ni reyes, ni da sus nombres: Melchor, Gaspar y Baltasar llegaron siglos después. | 5 | 5 | 5 | 5 | 5 | 4 | 5 | **34** | 3 Jan | Matthew 2:1–12 (any public-domain translation); Sant'Apollinare Nuovo mosaic, Ravenna (6th c.) with the names. Not checked today. Religious topic: respectful tone, no mockery. |
| 18 | Los 13 duendes y el gato de Navidad (`yule-lads`) | Customs abroad | En Islandia no viene un Papá Noel: vienen 13 duendes traviesos, uno por noche, y un gato gigante. | 5 | 4 | 3 | 4 | 5 | 5 | 3 | 29 | 22 Dec (Lads arrive 12–24 Dec) | Icelandic National Museum (Þjóðminjasafn); Jóhannes úr Kötlum's 1932 poem (check copyright: poem is likely still protected). Tone down the "cat eats children" part for kids. |
| 19 | Papá Noel ya vestía de rojo antes del refresco (`papa-noel-rojo`) | Christmas myth | Se dice que una marca de refrescos lo vistió de rojo, pero ya salía de rojo en portadas de revistas décadas antes. | 5 | 5 | 4 | 4 | 5 | 3 | 5 | 31 | 23 Dec | Library of Congress *Puck* covers (1900s, public domain); Thomas Nast (Harper's Weekly). Not checked today. No brand names or bottles on screen. |
| 20 | La película de gánsteres que no existía (`solo-en-casa`) | Christmas film production | La peli en blanco y negro que el niño de "Solo en casa" pone para asustar a los ladrones se rodó solo para esa escena. | 4 | 4 | 3 | 3 | 3 | 2 | 5 | 24 | 24 Dec | Studio production notes / reliable interviews. Not checked today. High risk: no actors, characters, stills or quotes; the title must be the only reference. ES title in LatAm: "Mi pobre angelito". |

Considered and dropped: **Krampus** (its date, 5 Dec, has passed; PV peak still on 25 Dec, so it could merge into a "monsters of Christmas" item later). **Día de los Santos Inocentes** (huge PV, 50k on 28 Dec, but its origin is the biblical massacre of infants: not family-friendly; an item about famous *inocentadas* would need verified cases). Árbol de Navidad (no clear twist found).

## 4. Ranking notes
- **Chosen #1: `norad-santa`.** The top total, `reyes-sin-numero` (34), cannot publish before Christmas. Among the items that can, `uvas-burla` (32), `tio-de-nadal`, `papa-noel-rojo` (31), `noche-de-paz` and `loteria-cadiz` (30) are close. NORAD was picked as #1 because it is the only one that is a **true story with a twist and a payoff** in the channel's format (wrong number → Cold War colonel → 70-year tradition). Its sources could be read verbatim today, and it has a hard date (24 Dec) we can still meet. The risk is stated honestly: Spanish-language interest is small (es PV 459 vs en 43,727 on 24 Dec).
- **`reyes-sin-numero` (34) is the strongest item overall.** Research it next, after the pre-Christmas pair.
- **`uvas-burla` and `loteria-cadiz`** have the highest Spanish demand but the weakest verification so far: both depend on 19th-century press (BNE Hemeroteca, Gaceta) that must be read before scripting.
- **Low:** `kfc-japon` (trademark, contested origin, no measured lift) and `solo-en-casa` (likeness and copyright risk) are long shots.

## 5. Recommended production order (calendar-aware)
Assumes about one video every 1–2 days. "Publish by" is the latest useful day, about 2 days before each peak.

| Order | Slug | Publish by | Peak day | Why here |
|---|---|---|---|---|
| 1 | `norad-santa` | 21 Dec | 24 Dec | Research done; story peak on Christmas Eve |
| 2 | `loteria-cadiz` | 20–21 Dec | 22 Dec (draw) | Hardest deadline; needs the 1812/1818 question settled first (half a day of research) |
| 3 | `tio-de-nadal` | 22 Dec | 24–25 Dec | Strong ES interest, easy to animate |
| 4 | `papa-noel-rojo` | 23 Dec | 25 Dec | Myth-busting fits "Parece Mentira"; brand-free drawing needed |
| 5 | `uvas-burla` | 29 Dec | 31 Dec | Biggest Nochevieja interest; read hemeroteca first |
| 6 | `reyes-sin-numero` | 3 Jan | 5–6 Jan | Top total score |
| 7 | `roscon-haba` or `cabalgata-alcoy` | 4–5 Jan | 6 Jan | If there is capacity |
| — | `noche-de-paz`, `jingle-bells-espacio`, `yule-lads`, `cabra-gavle` | by 22–23 Dec | 25–27 Dec | Extras if production is faster than planned |
| — | `copos-gemelos`, `hielo-flota`, `mpemba`, `patinaje-1908` | from 7 Jan | none | Winter evergreen once the holiday window closes |

## 6. Not verified / limits
- **Google Trends could not be read** (HTTP 429), so there is no Trends data for Spain, Mexico or LatAm. Wikipedia pageviews were used as a proxy; Spanish Wikipedia mixes all Spanish-speaking countries and cannot separate Spain from Mexico.
- **No readable source gives view counts for Christmas curiosity Shorts or TikToks.** Nothing here says which *format* goes viral; it only says which topics people look up and when.
- Pageview figures are from Dec 2025–Jan 2026; 2026 may differ.
- Rows 2–20 were not researched. "(checked: snippets)" means search-result summaries only, not the pages. Numbers in their pitches (1812, 1885, 1866, 1966, 16 Dec 1965, 1908) must be re-checked against the named sources before scripting.
- Total scores are unweighted sums of judgement scores; they rank, they do not predict.

## 7. Sources used for this file
- Wikimedia pageviews REST API: https://wikimedia.org/api/rest_v1/metrics/pageviews/ (queried 2026-12-15)
- YouTube Blog, "Holidays with Shorts" (2023): https://blog.youtube/culture-and-trends/holidays-with-shorts/
- Row 1: see `videos/norad-santa/research.md`.
- Snippet-level checks (not opened): Público on Lotería origin (https://www.publico.es/sociedad/verdadero-origen-loteria-navidad.html); que.es and Directo al Paladar on uvas (https://www.que.es/2026/12/03/nochevieja-uvas-origen-burla/ , https://www.directoalpaladar.com/cultura-gastronomica/las-uvas-de-nochevieja-el-origen-de-la-tradicion); visitgavle.se; Atlas Obscura / Business Insider on KFC Japan; PMC5121640 and Chemistry World on Mpemba; airandspace.si.edu (Stafford & Schirra, 2014) and si.edu objects on Gemini 6; arts.gov and Wikipedia on Russell Shearman; Caltech snowcrystals "alike" page; IWM and The Conversation on the Christmas truce; History Today and WPR on Silent Night; diariodeavisos / BOE-A-2011-3415 on Alcoy.
