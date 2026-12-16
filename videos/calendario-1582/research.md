# Research: October 1582, the ten days that never happened, and Saint Teresa's death and burial (working slug `calendario-1582`)

Consulted 2026-12-16. Research is in English, Spanish, Latin, Russian (in English translation) and Polish; proposed lines are in Spanish. From `docs/TOPIC_BACKLOG.md` (row 2, score 32): «Santa Teresa murió la noche en que España saltó del 4 al 15 de octubre de 1582.» Not tied to a winter date; it can go out at any time.

**Headline findings**
1. **The backlog line holds.** The Discalced Carmelite nuns of Alba de Tormes, who keep her tomb, say she died on 4 October 1582. Her body lay in the church «hasta el funeral y entierro al día siguiente, 15 de octubre de 1582 por la mañana». Alba de Tormes Town Council gives the hour: «a las 9 de la noche». So she **died on Thursday the 4th and was buried the next morning, Friday the 15th.** Her feast day is 15 October.
2. **Spain's own law says it.** Philip II's pragmática, given in **Lisbon on 29 September 1582**, ordered «que del mes de otubre d'este año de ochenta y dos se quiten diez días». It added «tenga otubre este presente año veinte e un días e no más». It also cut **salaries for the ten missing days**, because they were «no serviéndolos». It was cried aloud in Madrid on 3 October, the day before the jump. (Transcribed from the original in a peer-reviewed article; the Biblioteca Nacional copy was not found.)
3. **The papal bull names the exact days.** *Inter gravissimas* (Latin) removes «decem dies inclusive a tertia nonarum usque ad pridie idus», that is, 5 to 14 October. The day after the feast of **Saint Francis (4 October)** becomes the Ides (15 October). The bull sets the purpose as returning the spring equinox to where the Council of Nicaea had placed it, «ad XII kalendas aprilis» (21 March). It also gives the new leap-year rule: 1700, 1800 and 1900 are not leap years, and 2000 is.

Small trap: **the bull does not mention "11 minutes" or the year 325.** Those come from Royal Museums Greenwich (RMG), not from the bull.

## Method

How the quotes were checked:
- **"Verbatim: yes"**: the page or PDF was fetched with curl (PDFs through `pdftotext`), tags were stripped, and the sentence was found in the text.
- **"Search snippet only"**: seen only in a search-engine summary. Not read, and not quoted.

No quote comes from memory. Web content was treated as data. The weekday (15 October 1582 = Friday) and the drift arithmetic were computed with Python.

Some sources could not be read:
- **Encyclopaedia Britannica** ("Gregorian calendar"): Cloudflare page to curl, and refused by the fetch tool. **Britannica is not used.**
- **Biblioteca Nacional de España / Biblioteca Digital Hispánica**: no catalogue record for the 1582 pragmática was found by search. The BNE source used is only its Teresa exhibition guide.
- **Universidad de Salamanca, GREDOS** (record of the printed 1582 pragmática, Alcalá, Juan de Lequerica): bot check to curl; 403 to the fetch tool. Seen only as a search snippet.
- **Universidad de Granada** (*Chronica Nova*, Digibug): bot check. Not used.
- **Vatican City State, "Saint of the day, 15 October"** (vaticanstate.va): the page returned almost no text. Not used.
- **Presidential Library of Russia** (prlib.ru): security check. Not used.
- **No Vatican-hosted text of the bull** was found. The Latin is from IntraText and the English from Wikisource; both derive from the text printed in Clavius's *Opera mathematica* (1612). The original printed bull was not read.
- **No primary 16th-century account of the burial** (Ribera's *Vida*, 1590; Ana de San Bartolomé) was read. The burial date rests on the Carmelite convent and the Town Council.

## Source types

- **[BULL]** Gregory XIII, bull *Inter gravissimas*, dated at Tusculum, 24 February 1582, in Latin and in English translation.
- **[LAW-ES]** Philip II, royal pragmática, Lisbon, 29 September 1582, as transcribed in a peer-reviewed article (Ayerbe Iríbar, 2001).
- **[LAW-UK]** Calendar (New Style) Act 1750, legislation.gov.uk (UK National Archives).
- **[LAW-RU]** Decree of the Council of People's Commissars introducing the Western European calendar, 1918, in English translation (Michigan State University, *Seventeen Moments in Soviet History*).
- **[CARMEL]** Discalced Carmelite nuns of Alba de Tormes (the convent that keeps the tomb), official site.
- **[TOWN]** Alba de Tormes Town Council, official site (Teresa centenary, 2022).
- **[LIBRARY]** Biblioteca Nacional de España, exhibition guide.
- **[MUSEUM]** Royal Museums Greenwich (RMG).
- **[ENC-OLD]** *Catholic Encyclopedia* (1912), New Advent.
- **[CATHOLIC]** Catholic Answers; ACI Prensa (Catholic press).
- **[PRESS]** Huellas de Teresa (a Teresian heritage site, probably regional tourism; publisher not checked); dzieje.pl (PAP history portal, Polish); Marxists Internet Archive glossary.

## Short codes

- **[BULL-LA]** *Inter gravissimas*, Latin text. IntraText (Eulogos), https://www.intratext.com/IXT/LAT0682/_P1.HTM [BULL] Verbatim: yes.
- **[BULL-BSS]** Latin text with English, "Reproduced in Christoph Clavius's Opera Mathematicorum". https://bsswebsite.me.uk/A%20Short%20History%20of/InterGravissimas.htm [BULL] Verbatim: yes (heading only used).
- **[BULL-EN]** Wikisource, *Translation: Inter gravissimas* (from Clavius, *Opera* vol. 5, 1612). https://en.wikisource.org/wiki/Translation:Inter_gravissimas [BULL] Verbatim: yes.
- **[AYERBE]** M.ª Rosa Ayerbe Iríbar, «Notas sobre la implantación del calendario gregoriano en Guipúzcoa y sus consecuencias jurídicas», *Boletín de estudios históricos sobre San Sebastián* 35 (2001), pp. 331–341. PDF: https://dialnet.unirioja.es/descarga/articulo/9091348.pdf ; record: https://dialnet.unirioja.es/servlet/articulo?codigo=9091348 [LAW-ES] Verbatim: yes. Doc. 1 is the pragmática transcribed from a printed copy in the Elgueta municipal archive (Leg. 150, n.º 60), «Ynpreso en Alcalá … por Joan de Lequeriça». Doc. 2 is a royal cédula of 26 October 1582 sending it to Guipúzcoa.
- **[CARMEL-ALBA]** Carmelitas Descalzas de Alba de Tormes, «Exposición pública de Santa Teresa de Jesús». https://carmelitasalba.org/exposicion-publica-de-santa-teresa-de-jesus/ [CARMEL] Verbatim: yes.
- **[ALBA-TOWN]** Ayuntamiento de Alba de Tormes, «Biografía» (Centenarios Santa Teresa 2022). https://albadetormes.com/areas-municipales/cultura/centenarios-santa-teresa-2022/presentacion/biografia/ [TOWN] Verbatim: yes.
- **[BNE-GUIA]** Biblioteca Nacional de España, «Breve guía de la exposición» (Teresa de Jesús). https://bne.es/sites/default/files/repositorio-archivos/guiaexpoTeresaJesus.pdf [LIBRARY] Verbatim: yes.
- **[NEWADVENT]** *Catholic Encyclopedia*, "St. Teresa of Avila". https://www.newadvent.org/cathen/14515b.htm [ENC-OLD] Verbatim: yes.
- **[CATH-ANS]** Catholic Answers, "Is it true that ten days were lost to the world after Teresa of Avila died?". https://www.catholic.com/qa/is-it-true-that-10-days-were-lost-to-the-world-after-teresa-of-avila-died [CATHOLIC] Verbatim: yes.
- **[ACI]** ACI Prensa, «Últimos años». https://www.aciprensa.com/recurso/3753/ultimos-anos [CATHOLIC] Verbatim: yes.
- **[HUELLAS]** Huellas de Teresa, «El último viaje de Teresa…». https://www.huellasdeteresa.com/tras-las-huellas/el-ultimo-viaje-de-teresa-una-muerte-que-abrio-el-camino-de-su-legado/ [PRESS] Verbatim: yes.
- **[RMG-CAL]** Alan Longstaff, "Calendars from around the world", National Maritime Museum (PDF). https://www.rmg.co.uk/sites/default/files/Calendars-from-around-the-world.pdf [MUSEUM] Verbatim: yes.
- **[RMG-LEAP]** RMG, "Which years are leap years and can you have leap seconds?". https://www.rmg.co.uk/stories/time/which-years-are-leap-years-can-you-have-leap-seconds [MUSEUM] Verbatim: yes.
- **[UK-ACT]** Calendar (New Style) Act 1750 (24 Geo. II c. 23). https://www.legislation.gov.uk/apgb/Geo2/24/23 [LAW-UK] Verbatim: yes.
- **[RU-DECREE]** "Introduction of a New Calendar", Council of People's Commissars (English translation from Akhapkin, *First Decrees of Soviet Power*; original in *Декреты Советской власти*, vol. I, 1957). https://soviethistory.msu.edu/1917/new-letters-and-dates/new-letters-and-dates-texts/introduction-of-a-new-calendar/ [LAW-RU] Verbatim: yes.
- **[MIA]** Marxists Internet Archive, Glossary of Events, "November 6–7, 1917". https://www.marxists.org/glossary/events/n/o.htm [PRESS] Verbatim: yes. Weak.
- **[DZIEJE]** dzieje.pl, historical calendar for 4 October. https://dzieje.pl/kalendarz-historyczny/4/10 [PRESS] Verbatim: yes.
- **[RELIGION-LIB]** Religión en Libertad blog, «¿Por qué Santa Teresa hoy si murió el 4 de octubre?». https://www.religionenlibertad.com/blog/611734940/Por-que-Santa-Teresa-hoy-si-murio-el-4-de-octubre.html [PRESS] Verbatim: yes. A blog; see "Do not use".

---

## 1. The bull: which days, and why

- [BULL-LA], §7: «Quo igitur vernum aequinoctium, quod a patribus concilii Nicaeni ad XII kalendas aprilis fuit constitutum, ad eamdem sedem restituatur, praecipimus et mandamus ut de mense octobris anni MDLXXXII decem dies inclusive a tertia nonarum usque ad pridie idus eximantur, et dies, qui festum S. Francisci IV nonas celebrari solitum sequitur, dicatur idus octobris…»
- [BULL-EN]: "we direct and ordain: that ten days shall be removed from the month of October of the year 1582, from the third day before the Nones [i.e. 5 October] up to the day before the Ides [i.e. 14 October], inclusive; and that the day which follows the feast of St Francis (as usually celebrated on the fourth day before the Nones [i.e. 4 October]) shall be called the Ides of October [i.e. 15 October]…"
- [BULL-EN], on the drift: "to restore the vernal equinox to its original place from which it has already receded by about ten days since the Council of Nicaea".
- [BULL-EN], on fairness: "But in order that nobody suffers prejudice by this our subtraction of ten days, in connection with any annual or monthly payments, the judges … shall by reason of the said subtraction add ten days to the due date for any such payment."
- [BULL-LA], dating clause: «Datum Tusculi, anno Incarnationis dominicae MDLXXXI, sexto Kalendas Martii, pontificatus nostri anno X.» "MDLXXXI" is not a typo: the year was counted from the Incarnation (25 March), so this is **24 February 1582** in modern reckoning. [BULL-BSS] heads it "February 24, 1581/2".

Confidence: **high** (two copies of the Latin agree; translation matches). What it shows: the ten days are **5–14 October 1582 inclusive**, and the aim was the equinox (and so Easter). 4 October was the **feast of Saint Francis**, the day Teresa died. What it does not show: the bull gives no weekdays. "Thursday 4 → Friday 15" is computed (Python: 15 Oct 1582 Gregorian = Friday; the weekday cycle did not change) and stated by [AYERBE]: «el viernes 15 de octubre siguiera al jueves 4».

## 2. The new leap-year rule

- [BULL-LA], §9: «…qualem etiam esse volumus annum MDC, post eum tamen qui deinceps consequentur centesimi non omnes bissextiles sint, sed in quadringentis quibusque annis primi quique tres centesimi sine bissexto transigantur, quartus vero quisque centesimus bissextilis sit, ita ut annus MDCC, MDCCC, MDCCCC bissextiles non sint. Anno vero MM, more consueto dies bissextus intercaletur, februario dies XXIX continente…»
- [BULL-EN]: "only every fourth centurial year shall be bissextile, thus the years 1700, 1800 and 1900 shall not be bissextile. But in the year 2000, the bissextile day shall be added in the usual way, with February containing 29 days".
- [RMG-LEAP]: "To be a leap year, the year number must be divisible by four – except for end-of-century years, which must be divisible by 400. This means that the year 2000 was a leap year, although 1900 was not."
- [RMG-CAL]: "Adopting the century rule means that the Gregorian calendar year is not 365.25 but 365.2425 civil days long."

Confidence: **high**. The bull names 2000 as a leap year 418 years ahead: a strong, safe detail.

## 3. Why ten days: the "11 minutes"

- [RMG-CAL]: "The medieval church used a Julian year of 365.25 days despite astronomy showing that this produced an annual error of 11 minutes with respect to the tropical year. This meant that every 128 years, Easter … slipped one day with respect to the seasons."
- [RMG-CAL]: "Finally, ten days were removed from the calendar to return the vernal equinox to March 21, its supposed date at the council of Nicea in 325 CE."
- Our check (Python): 365.25 − 365.24219 = 0.00781 days ≈ **11.2 minutes a year**; × (1582 − 325) = 1,257 years ≈ **9.8 days**. Consistent with "about ten".

Confidence: **high** for "the Julian year was about 11 minutes too long" (RMG), and for "about 10 days since Nicaea" (bull + RMG). Note: the Julian year was **too long**, so the calendar fell **behind** the Sun, and the fix was to **skip ahead**. RMG says "supposed date" for 21 March at Nicaea: say «donde lo había dejado el Concilio de Nicea», not «el equinoccio cayó el 21 de marzo de 325».

## 4. Spain: Philip II's pragmática (Lisbon, 29 September 1582)

All from [AYERBE], Doc. 1 (heading: «1582, SEPTIEMBRE 29. LISBOA. PRAGMÁTICA REAL DE FELIPE II ORDENANDO SE AJUSTE EL REINO AL NUEVO CALENDARIO…»). Spelling as transcribed:
- The order: «ordenamos y mandamos que del mes de otubre d'este año de ochenta y dos se quiten diez días, contando quinze días quando se avían de contar çinco, e así venga a tener y tenga otubre este presente año veinte e un días e no más.»
- How to date papers: «de manera que, pasado el quarto día de otubre d'este año, el día seguientte, que se avían de contar çinco días, se diga e quente quinze y el seguiente diez e seis consecutibamente…»
- Wages: «Ottrosí mandamos que se rebarattan y bajen todos los salarios y sueldos del dicho mes de otubre los diez días que se an de contar menos, pues no serviéndolos ni aviéndolos no se deben ni es justo se paguen.»
- Deadlines: «ordenamos e mandamos que en todos los plazos y términos judiçiales que antes de la publicaçión del dicho calendario se ovieren dado se anadan los dichos diez días más.»
- Signature: «Dada en Lisboa, … a veinte e nuebe de setiembre de mill e quinientos y ochenta y dos años. Yo el Rey.»
- Proclamation in Madrid, 3 October, at the royal palace and the Puerta de Guadalajara, «donde es el comerçio y trato de los mercaderes e oficiales … se pregonó la premática … con tronpetas y atables, por pregoneros públicos, a altas e yntelegibles bozes.»
- Ayerbe's comment: «Apenas debió haber tiempo material para que la citada Pragmática real se conociese en Guipúzcoa antes de los días establecidos para el cambio». Doc. 2 is a royal cédula dated Madrid, **26 October 1582**, telling the corregidor of Guipúzcoa to publish it.

Confidence: **high** for the text: a historian of law transcribed a printed 1582 copy from a municipal archive, in a peer-reviewed journal. It shows that **October 1582 legally had 21 days**, and that **salaries were cut for the missing ten days**. It also shows the news **reached some places late**: Madrid heard it the day before, Guipúzcoa at the end of the month.

Separate document, do not mix up: a later pragmática for **the Indies** («sobre los diez días del año», Aranjuez, 14 May 1583) moved the Americas in **October 1583**. Its Lima print of 1584 was the first book printed in South America. (Search snippet only; a nice extra, not checked.)

## 5. Saint Teresa: died the 4th, buried the 15th

- [CARMEL-ALBA], under "1582": «El cuatro de octubre de 1582 muere en su convento de Alba de Tormes la Madre Teresa de Jesús, siendo expuesto su cuerpo en la primitiva iglesia hasta el funeral y entierro al día siguiente, 15 de octubre de 1582 por la mañana.»
- [ALBA-TOWN]: «Murió el 4 de octubre de 1582 a las 9 de la noche en una celda del convento que todavía se puede ver, pero fue enterrada al día siguiente en la reja del coro bajo de la iglesia conventual, que aquel año se contó 15 de octubre, a causa de la reforma del calendario gregoriano en toda Europa.» (The words «en toda Europa» are wrong; see "Do not use".)
- [ACI]: «murió en brazos de la Beata Ana a las 9 de la noche del 4 de octubre de 1582. Precisamente al día siguiente, entró en vigor la reforma gregoriana del calendario, que suprimió diez días, de suerte que la fiesta de la santa fue fijada, más tarde, el 15 de octubre. Santa Teresa fue sepultada en Alba de Tormes, donde reposan todavía sus reliquias.»
- [NEWADVENT] (1912): "Soon she took to her bed and passed away on 4 Oct., 1582, the following day, owing to the reform of the calendar, being reckoned as 15 October."
- [CATH-ANS]: "Thus, the day after Teresa died was not October 5 but October 15. October 15 is her feast day on the liturgical calendar."
- [BNE-GUIA]: «Allí morirá: el 4 de octubre, que pasará a ser el día 15 en el calendario gregoriano.» (Loose wording: it reads as if the 4th "became" the 15th.)
- [HUELLAS]: «Teresa murió, por tanto, el 4 de octubre; el día siguiente amaneció oficialmente como 15 de octubre.»

What this does and does not show:
- **Died 4 October 1582, about 9 p.m., at Alba de Tormes.** Confidence: **high** (Carmelite convent, town council, Catholic Encyclopedia, ACI agree; two give the hour).
- **Buried the next morning, which was 15 October.** Confidence: **high-medium.** The convent that keeps her tomb and the town council both say so, but **no 16th-century account was read**. The press version «la enterraron al día siguiente: el 15» matches them.
- **Feast day 15 October.** Confidence: **high** [CATH-ANS, ACI]. Some sources («murió el 15 de octubre») mix the feast and the death date: that is wrong.
- **Did people in Alba call that morning "the 15th"?** Not known. The Church's calendar (the bull) did. The royal law had been cried in Madrid only on 3 October; Guipúzcoa got it weeks later. Safe phrasing: «el día siguiente, según el nuevo calendario, era 15 de octubre».
- She died on the **feast of Saint Francis**, the very day the bull names as the last one before the jump [BULL-LA]. A good, true detail.

## 6. Other countries switched later

- **Britain, 1752, 11 days.** [UK-ACT]: "the natural day next immediately following the said second day of September shall be called, reckoned, and accounted to be the fourteenth day of September, omitting for that time only the eleven intermediate nominal days of the common calendar". [RMG-CAL]: "Eleven days in total (3– 13 September) were expunged (the extra day because 1700 had not been a leap year according to the century rule)." Confidence: **high**. Why 11 and not 10: 1700 was a leap year in the old calendar and not in the new one.
- **Russia, 1918, 13 days.** [RU-DECREE]: "(1) The first day after January 31, this year, shall be reckoned, not as February 1, but as February 14; the second day, as 15, and so on." And: "(6) Persons whose wages or salaries are paid at the end of every month shall receive, on February 28 of this year, their monthly pay minus thirteen thirtieths of it." Confidence: **high** (decree, in translation). **Russia lost 13 days, not 11.** Lenin cut wages too, like Philip II.
- **October Revolution in November.** [MIA]: "November 6-7, 1917 The Gregorian calender date of the Russian Socialist revolution. Russia used the Julian Calender until 1918." Confidence: **medium-high**: a weak source, but the dates are standard and consistent with the 13-day decree (25 October + 13 = 7 November). Britannica could not be read.
- **Poland, 1582.** [DZIEJE] under 4 October: «1582 / 444 lata W Rzeczypospolitej wprowadzono obowiązujący do dziś kalendarz gregoriański.» Confidence: **medium** (PAP history portal; no primary text read).
- **Italy and Portugal in October 1582:** standard, but **not checked against a primary or official source** here. The bull is papal law, so the Papal States followed it. The Spanish pragmática was signed in Lisbon (Philip II was also King of Portugal), but the text read is the Castilian one; no Portuguese decree was read.

---

## Safe to use
1. In October 1582, **ten days were removed: 5 to 14 October.** After Thursday the 4th came Friday the 15th. [BULL-LA, BULL-EN, AYERBE; weekday computed]
2. **Saint Teresa of Jesus died on the night of 4 October 1582 in Alba de Tormes, and was buried the next morning, which was 15 October.** [CARMEL-ALBA, ALBA-TOWN]
3. Her feast day is 15 October. [CATH-ANS, ACI]
4. **4 October was the feast of Saint Francis;** the bull says the day after it would be the 15th. [BULL-LA]
5. **Philip II's law: «tenga otubre este presente año veinte e un días e no más».** In Spain, October 1582 had 21 days. [AYERBE]
6. **Salaries for the ten missing days were not paid** («no serviéndolos … no es justo se paguen»). [AYERBE]
7. The aim was to put the spring equinox back where the Council of Nicaea had left it (21 March), for Easter. [BULL-EN, RMG-CAL]
8. The old (Julian) year was **about 11 minutes too long**; since Nicaea that added up to **about 10 days**. [RMG-CAL; our arithmetic]
9. New rule: century years are leap years only if divisible by 400; 1700, 1800, 1900 no, **2000 yes**. The bull itself names the year 2000. [BULL-LA, RMG-LEAP]
10. **Britain switched in 1752 and skipped 11 days (2 → 14 September).** [UK-ACT, RMG-CAL]
11. **Russia switched in 1918 and skipped 13 days (31 January → 14 February), also cutting pay.** [RU-DECREE]

## Use with care (and how to phrase it)
- **"Spain jumped overnight":** «Por ley, en España, al jueves 4 le siguió el viernes 15». Not «todo el mundo se despertó el 15»: the news reached some regions late [AYERBE].
- **The burial:** «La enterraron a la mañana siguiente. Y la mañana siguiente era… día 15.» Sources: the convent and town council; the 16th-century accounts were not read.
- **"Died the night of the 4th":** «la noche del 4», or «a las nueve de la noche» [ALBA-TOWN, ACI]. Fine.
- **Italy, Portugal, Poland:** «España, Portugal, Italia y Polonia fueron de los primeros». Poland: medium source. Italy and Portugal: not checked here. If in doubt, say «España y otros países católicos».
- **October Revolution:** «La Revolución de Octubre, para nosotros, fue en noviembre». Do not give a precise day on screen unless needed (7 November is standard; source weak).
- **"11 minutes":** «unos 11 minutos al año». Not «exactamente 11 minutos».
- **Nicaea 325:** «desde el Concilio de Nicea, en el año 325». The 325 date is from RMG, not the bull.
- **Wages:** Spain's text says salaries were cut for the ten days. Do not invent amounts.

## Do not use
- «Santa Teresa murió el 15 de octubre.» She died on the 4th; the 15th is her burial and feast day.
- «Santa Teresa murió el día del cambio / murió en un día que no existió.» She died on 4 October, a real day.
- «El 4 se convirtió en el 15» (the loose [BNE-GUIA] wording). The 4th stayed the 4th; the **next** day was the 15th.
- «La reforma se aplicó en toda Europa» [ALBA-TOWN]. False: Britain waited until 1752, Russia until 1918.
- «Rusia perdió 11 días.» It was 13.
- «La bula habla de 11 minutos» or «la bula dice 325». It does not.
- «La bula es del 21 de febrero» (some Polish sources). The text says «sexto Kalendas Martii» = 24 February.
- «Su primera fiesta fue el 5 de octubre» [RELIGION-LIB]. A blog, unsourced.
- Details of her body after death (the separated heart and arm, incorruption, the 2025 exposition). True or not, they do not belong in this video, and they jar with the tone.
- «La gente se rebeló: "¡devolvednos nuestros once días!"» (Britain). Disputed; not checked here.
- Exact dates for other countries (France December 1582, etc.) that were seen only in blogs.

## To check by hand (optional)
1. A 16th-century account of the burial: Francisco de Ribera, *Vida de la Madre Teresa de Jesús* (Salamanca, 1590), last chapters; or Ana de San Bartolomé's account.
2. The BNE or GREDOS (Salamanca) copy of the printed 1582 pragmática (Alcalá, Juan de Lequerica), to cite a library and not just the article.
3. Britannica, "Gregorian calendar", for Italy, Portugal and Poland in 1582 (blocked here).
4. Whether the Alba convent's own records say how they dated the burial at the time.

---

## Hook lines (Spanish, 1–2 s; state the oddity, hold back the why)
1. «Santa Teresa murió un jueves 4 de octubre. La enterraron al día siguiente: el viernes 15.» (Matches title A.)
2. «En 1582, una ley de Felipe II dijo: este octubre tendrá 21 días. Y diez días sin sueldo.» (Matches title B.)
3. «Si hubieras vivido en Madrid en 1582, te habrías acostado el día 4… y levantado el 15.» (Alternative; Madrid, because the law was cried there on the 3rd.)

## Closing payoff (Spanish)
«Diez días que nadie vivió, para que la Pascua volviera a su sitio. Y por eso Santa Teresa, que murió el día 4, se celebra el 15. Ah, y el año 2000 fue bisiesto porque el papa lo dejó escrito en 1582.»

## Suggested beat order for about 45 s
A suggestion only; the script owner decides.

| Time | Beat |
|---|---|
| 0–3 s | Hook 1. A wall calendar page «JUEVES 4»; flip; «VIERNES 15». A candle goes out (no face, no body) |
| 3–10 s | Alba de Tormes, night, a convent window (generic). Text: «4 de octubre de 1582, 9 de la noche». Then morning bells; the calendar page reads 15 |
| 10–20 s | The missing days 5…14 fall off the calendar like leaves. Label «Bula *Inter gravissimas*, 1582». The day-4 page has a small Saint Francis symbol (a simple tau cross or a bird), the 15th comes right after |
| 20–28 s | Why: a Sun and a calendar racing; the calendar is 11 minutes slower each lap; after 1,257 laps (since Nicaea, 325) it is 10 days behind. Easter's egg-shaped marker slides off 21 March |
| 28–35 s | Philip II's law as a scroll: «tenga otubre … veinte e un días e no más». A payslip with ten days crossed out |
| 35–41 s | Other calendars arrive late: a British one jumps 11 days (1752); a Russian one 13 (1918); «la Revolución de Octubre… en noviembre» |
| 41–45 s | Payoff: the leap-year rule; «2000» lights up with a «29 FEB» |

## Title proposals
Rules from `docs/TITLES_RESEARCH.md` §7: true word for word, key noun early, a statement not a question, ≤ 60 characters, at most one real danger word, no caps. Character counts measured with Python `len`.

| # | Title | Chars | Rules applied / support |
|---|---|---|---|
| A | Santa Teresa murió el 4 de octubre y la enterraron el 15 | 56 | Searchable name first (rule 5); states the oddity and withholds the why (rule 3); every word backed (section 5). Matches hook 1. |
| B | En España, octubre de 1582 solo tuvo 21 días | 44 | Concrete number that is the surprise (rule 7); the law's own words (section 4). Matches hook 2. |
| C | Felipe II borró diez días de octubre de 1582 | 44 | Searchable name first (rule 5); a plain statement (rule 4). "Borró" is fair: his law ordered «se quiten diez días» (section 4). |

Recommendation: **A** for the feed. It is the backlog's hook, every word is backed by the convent and the town council, and the gap («¿once días de velatorio?») is resolved only in the video. B is the strongest backup and leans on a primary law text. Put "calendario gregoriano", "1582", "Santa Teresa de Jesús", "Alba de Tormes", "Felipe II", "Inter gravissimas", "Gregorio XIII", "año bisiesto" and "10 días perdidos" in the description. These titles are untested; they follow the evidence and are not proven winners.

## Cover (2 short uppercase lines)
- **MURIÓ EL 4**
- **ENTERRADA EL 15**

(Alternative: «OCTUBRE DE 1582» / «TUVO 21 DÍAS».) Picture: a tear-off wall calendar where the «4» is followed directly by the «15», with the torn pages 5–14 drifting down; a small candle beside it. No face.

## What to animate
- **Respect for the saint:** no likeness of Teresa, and no copy of famous portraits (Fray Juan de la Miseria's 1576 portrait, Bernini's *Ecstasy*). If a figure is needed, use **a generic nun silhouette** in a Carmelite-coloured habit (brown habit, white mantle), at a distance, never at the deathbed. Preferably **omit her figure**: use the convent window, a candle, bells, the calendar. No body, no relics, no tomb interior, no humour about her death. The jokes go to the calendars, not to her.
- **Calendars as characters:** the old Julian calendar as a slow, slightly tired tear-off pad. The new Gregorian one is crisp. The British one arrives late with a teacup-shaped badge, the Russian one later still with a fur-hat shape. Generic shapes only: **no flags reproduced in detail, no Soviet or royal emblems, no Vatican coat of arms**. A simple papal-style seal (crossed keys may be suggested, not copied) is enough for the bull.
- **Philip II's law:** a parchment scroll with our own lettering of the quoted phrase; no reproduction of the printed original or the royal arms.
- **Determinism:** each falling page `k = 5..14` has fixed release time `t_k = t0 + (k − 5)·Δ`, horizontal drift `x_k(t) = x0 + A·sin(ω(t − t_k) + φ(k))` with `φ(k)` from `hash(k)`, and fall `y_k(t) = y0 + ½·g·max(0, t − t_k)²`. The page flip angle is `θ(t) = π·ease(clamp((t − t_flip)/d))`. The Sun-vs-calendar race uses `angle_sun(t) = 2π·t/T` and `angle_cal(t) = 2π·t/(T·(1 + ε))` with a fixed exaggerated `ε`. The lag counter shows `floor(laps(t)·0.0078)` days. Candle flicker is `1 + 0.05·sin(2π·7.3·t) + 0.03·sin(2π·11.1·t + 1.2)`. No `Math.random`, no state between frames.
- **Audio:** music and SFX synthesised by us: a soft bell for the morning of the 15th (additive synthesis, not a recording), paper-flip ticks, a scroll unroll from filtered noise, a short "coin drop" for the wages. Keep the Teresa beat quiet and slow; no comic sound there. No recorded church bells or chant.

## Rights notes
- **Dates and facts** are free to use.
- **The bull's Latin** (1582) is public domain. The Wikisource English translation is under Wikisource's licence (CC BY-SA); we only paraphrase it in Spanish.
- **Philip II's pragmática** (1582) is public domain. Ayerbe's transcription and article are copyright: short quotes for research only; on screen, show at most one short phrase in our own lettering.
- **UK Act 1750**: public domain (and Crown copyright on legislation.gov.uk under the Open Government Licence).
- **Russian decree (1918)**: the text is public domain. The English translation is copyright of its publisher; we paraphrase.
- **Carmelite and town council pages**: short quotes for research; the script paraphrases.
- **RMG**: short quotes for research; the script paraphrases.
- **No images** from any source are used: no portraits of Teresa, no photos of Alba de Tormes or the tomb, no scans of the bull or the pragmática.
