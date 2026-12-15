# Research: "Las gafas del Hubble"

Consulted 2026-12-15. Method: every quote marked "verbatim: yes" was fetched with curl (raw HTML with tags stripped, or the PDF through pdftotext) and the sentence was found in that text. Nothing here is from memory. Web pages were treated as data only.

Short codes for sources:
- [NASA-FLAW] https://science.nasa.gov/mission/hubble/observatory/design/optics/hubbles-mirror-flaw/ (NASA, "Hubble's Mirror Flaw")
- [NASA-SM1] https://science.nasa.gov/mission/hubble/observatory/missions-to-hubble/servicing-mission-1/ (NASA, "Servicing Mission 1 (SM1)")
- [NASA-OPTICS] https://science.nasa.gov/mission/hubble/observatory/design/optics/ (NASA, "Hubble's Optics")
- [ALLEN] https://ntrs.nasa.gov/api/citations/19910003124/downloads/19910003124.pdf (NASA, "The Hubble Space Telescope Optical Systems Failure Report", Board of Investigation chaired by Dr. Lew Allen, November 1990; NTRS 19910003124). The PDF is a scan; its text layer has OCR slips ("f i s h e d" for "finished", "tpalign"). Those are left out of the quotes below.
- [NASM] https://airandspace.si.edu/stories/editorial/repairing-hubble (Smithsonian National Air and Space Museum, "Repairing Hubble", 23 Apr 2014)
- Secondary, read only as search snippets: CBS News and Spaceflight Now ("Fixing Hubble's blurry vision", 2015). Not used.

---

## 1. Launch, and the blurry images

Claim: Hubble was launched on 24 April 1990. Two months later NASA announced the flaw: the images were blurry.
ES: Lo lanzaron en el noventa, y sus primeras fotos... salieron borrosas.

- [NASA-FLAW]: "Launched on April 24, 1990, NASA's flagship Great Observatory has far surpassed its original mission goals."
- [NASA-FLAW]: "Two months after its launch, on June 27, 1990, NASA announced that the telescope was flawed. Both of Hubble's imaging cameras (the Wide Field and Planetary Camera and the Faint Object Camera) showed the same characteristic distortion, called spherical aberration, which must have originated in the primary mirror, the secondary mirror, or both."
- [NASA-SM1]: "Instead of focusing incoming light to a single point, Hubble had multiple foci that made the telescope's first images look fuzzy."

Verified verbatim: yes. Confidence: high.
Nuance: "blurry" is NASA's word, and [NASA-OPTICS] says "slightly blurry compared to what they should have been". Hubble still did science before 1993. The script says "borrosas", not "inútiles".

## 2. The mirror: too flat at the edge, by 1/50 of a hair

Claim: The 2.4 m primary mirror was polished to the wrong shape, too flat towards its edge. The error is about one fiftieth of the thickness of a human hair, and ten times the tolerance.
ES: ¿El culpable? Su espejo, de casi dos metros y medio. Lo pulieron demasiado plano por el borde. (Hook: un error cincuenta veces más fino que un pelo.)

- [NASA-FLAW]: "Their investigation uncovered that Hubble's primary mirror had the wrong curve. It was too flat near its outer edge. The error was 10 times larger than the specified tolerance needed for its design to work properly."
- [NASA-FLAW]: "Its primary mirror is one large 7.9-foot (2.4-meter) diameter disk of Ultra-Low Expansion Glass"
- [NASA-SM1]: "Flattened by a depth of 2.2 microns (roughly equal to one-fiftieth the thickness of a human hair), the outer edge of Hubble's main mirror was ground to the wrong specification by the contractors who built it, an error called spherical aberration."
- [NASA-OPTICS]: "The curvature of the mirror was off by less than one millionth of a meter — or a mere 1/50th the width of a human hair."
- [NASM]: "The mirror's shape was off by less than 1/50th the thickness of a human hair, but this tiny flaw proved devastating to the quality of the Hubble's images and to the efficiency of all of its instruments."
- [ALLEN]: "the mirror was made in the wrong shape, being too much flattened away from the mirror's center (a 0.4-wave rms wavefront error at 632.8 nm). The error is ten times larger than the specified tolerance."

Verified verbatim: yes. Confidence: high for "1/50 of a hair" (three official pages agree).
**Disagreement:** the size in microns. [NASA-SM1] says 2.2 microns; [NASA-OPTICS] says "less than one millionth of a meter" (under 1 micron). They cannot both be right as stated (the 2.2 µm figure is usually the depth at the very edge; the other is probably an rms or wavefront figure; my inference, not in a source). A human hair is commonly 50 to 100 µm, so 1/50 fits 2 µm better (my arithmetic, not in a source). **The script uses only "cincuenta veces más fino que un pelo" and gives no micron figure.**

## 3. The cause: a misassembled null corrector, 1.3 mm

Claim: The mirror was polished against a test instrument, the reflective null corrector. One of its lenses was 1.3 mm out of place, so the mirror was polished into the wrong shape.
ES: Lo medían con un aparato, y una lente del aparato estaba descolocada algo más de un milímetro.

- [ALLEN]: "The error in the HST's mirror occurred because the optical test used in this process was not set up correctly; thus the surface was polished into the wrong shape."
- [ALLEN]: "When the Board measured the RNC, the lens was incorrectly spaced from the mirrors. Calculations of the effect of such displacement on the primary mirror show that the measured amount, 1.3 mm, accounts in detail for the amount and character of the observed image blurring."
- [NASA-FLAW]: "By studying the null corrector, they were able to determine that Hubble's main mirror had the wrong shape because of a lens spacing error. The spacing was off by 1.3 millimeters, which resulted in a mirror that was too flat away from its center."
- [NASA-FLAW]: "Investigators found the device used to test Hubble's mirror, called a null corrector, undisturbed and in the same configuration as it was when fabricators tested the mirror nine years earlier."

Verified verbatim: yes. Confidence: high.

## 4. Why the lens was out of place: light bounced off a worn cap

Claim: The lens was set with a metal metering rod and an interferometer. A field cap on the rod had a non-reflective coating, part of which had broken away near the hole. It appears the operator got the reflection from that bare spot instead of from the rod end. Spacers were then added to move the lens there.
ES: ¿Por qué? Al parecer, la luz rebotó en un trocito pelado de una tapa... y no donde debía.

- [ALLEN]: "The top surface of the field cap was covered with nonreflecting material; however, some of this material had, apparently inadvertently, broken away from a small area around the field cap aperture. It appears that the operator obtained reflection from the field cap where the nonreflecting material was absent, rather than the rod end, causing the 1.3-mm misspacing."
- [ALLEN]: "A test performed in 1990 with the equipment showed that it was quite easy, even probable, to make this error with the configuration used."
- [ALLEN]: "More adjustment room was made by inserting spacers between the field lens and the lower mirror mounting plate." ... "As a result, the field lens was about 1.3 mm too far from its correct position relative to the lower mirror." (text layer reads "1.3 rnm")

Verified verbatim: yes. Confidence: medium-high. The Board itself says "It appears", so the script says "Al parecer". The source says "nonreflecting material" / "antireflective coating", not paint: the script says "un trocito pelado", not "pintura".
Not used: Spaceflight Now (snippet only) speaks of "a small, undocumented washer a technician had inserted". The Allen report says "spacers"; I did not read that article.

## 5. Two other tests showed the error, and were dismissed

Claim: Two auxiliary tests at the time showed the error, but both were discounted as being faulty themselves.
ES: Dos pruebas avisaron del error... ¡y las descartaron! Creían que las que fallaban eran ellas.

- [ALLEN]: "There were, however, clear indications of the problem from auxiliary optical tests made at the time, the results of which have been studied by the Board. A special optical unit called an inverse null corrector, designed to mimic the reflection from a perfect primary mirror, was built and used to align the apparatus; when so used, it clearly showed the error in the reflective null corrector. A second null corrector, made only with lenses, was used to measure the vertex radius of the finished primary mirror. It, too, clearly showed the error in the primary mirror. Both indicators of error were discounted at the time as being themselves flawed."

Verified verbatim: yes (OCR slips corrected as noted above). Confidence: high.

## 6. The 1993 servicing mission

Claim: Servicing Mission 1, STS-61, shuttle Endeavour, launched 2 Dec 1993; seven astronauts; five back-to-back spacewalks.
ES: Tres años después, subieron astronautas en un transbordador: ¡cinco paseos espaciales! (The name Endeavour was dropped: the TTS mispronounced it and Whisper heard "en Dabur". The year 1993 is shown on screen.)

- [NASA-SM1]: "shuttle mission STS-61 Launch Dec 2, 1993 duration 10 days"
- [NASA-SM1]: "Space Shuttle: Endeavour It took five back-to-back space walks totaling 35 hours and 28 minutes to complete Hubble's first servicing mission"
- [NASA-SM1] crew caption: commander Covey, pilot Bowersox and "The five mission specialists" (seven in all).
- [NASA-FLAW]: "Astronauts installed both WFPC2 and COSTAR during Hubble's first servicing mission in December 1993."

Verified verbatim: yes. Confidence: high.

## 7. The "glasses": COSTAR and WFPC2

Claim: WFPC2 was redesigned with internal corrective optics. COSTAR put corrective mirrors (five pairs, some as small as a coin, on deployable arms) in front of the other instruments. NASA says COSTAR "acted like a pair of eyeglasses".
ES: Le pusieron una cámara nueva ya corregida, y una caja con diez espejitos... ¡sus gafas!

- [NASA-FLAW]: "They redesigned WFPC2 to include internal optics that brought Hubble's blurry data into focus."
- [NASA-FLAW]: "About the size of a large refrigerator, COSTAR acted like a pair of eyeglasses for Hubble's remaining scientific instruments, which included the Faint Object Camera (FOC), Goddard High Resolution Spectrograph (GHRS), and the Faint Object Spectrograph (FOS)."
- [NASA-SM1]: "COSTAR was a telephone booth-sized instrument that placed five pairs of corrective mirrors, some as small as a U.S. nickel coin, on deployable arms to send corrected light to Hubble's other instruments"
- [NASA-SM1] (WFPC2): "They added optical components that brought light into focus, counteracting the mirror's flaw in a way similar to how eyeglasses correct vision problems."
- [NASM]: "COSTAR contained 10 optical elements, 12 motors, and over 5,000 individual parts."

Verified verbatim: yes. Confidence: high.
Disagreement: size. [NASA-FLAW] "a large refrigerator"; [NASA-SM1] "telephone booth-sized". The script gives no size.
Not verified: that COSTAR was officially **nicknamed** "glasses". NASA compares it to eyeglasses; the script uses "gafas" as that comparison, not as an official name.

## 8. Sharp at last

Claim: After SM1 the images were sharp (M100 before/after; star Melnick 34).
ES: ¡Y por fin, el universo se vio nítido!

- [NASA-FLAW]: "This before (left) WFPC and after (right) WFPC2 image of the core of the galaxy M100 shows the dramatic improvement in Hubble's view of the universe after the first servicing mission in December 1993."
- [NASA-FLAW]: "This pair of images of a single star, called Melnick 34, taken with the Hubble's Faint Object Camera, helped demonstrate that Hubble was fully restored to its planned optical performance."

Verified verbatim: yes. Confidence: high. The cartoon galaxy in the video is drawn by us; it is not the real M100 image.

## 9. Payoff: the glasses came off in 2009 and are in a museum

Claim: Later instruments had built-in correction, so COSTAR became unnecessary. Astronauts removed it in May 2009 (SM4) and it is on display at the Smithsonian National Air and Space Museum, Washington.
ES: En 2009 ya no las necesitaba, y se las quitaron. Hoy, las gafas del Hubble... están en un museo.

- [NASA-FLAW]: "Like WFPC2, all instruments installed after the flaw's discovery had built-in corrective optics. This eventually made COSTAR obsolete. Astronauts removed COSTAR in May 2009 during Servicing Mission 4 to make room to install the Cosmic Origins Spectrograph. They returned COSTAR to Earth where visitors to the Smithsonian National Air and Space Museum in Washington, D.C. can see it on display."
- [NASA-SM1]: "COSTAR was returned to Earth, and like WFPC2, is part of the Smithsonian National Air and Space Museum's collection in Washington, D.C."
- [NASM]: "Therefore COSTAR was no longer needed" ... "They removed COSTAR and WFPC2 and installed the new Wide Field Camera 3 (WFC3)".

Verified verbatim: yes. Confidence: high that it is in the NASM collection. "On display" today: NASA says so; I did not check the museum's current gallery listing.

---

## Not used, and why
- Micron figure (2.2 µm vs "less than one millionth of a meter"): two NASA pages disagree.
- COSTAR size (refrigerator vs phone booth): two NASA pages disagree.
- "Nicknamed glasses" as an official name: not found in a primary source.
- "Undocumented washer" (Spaceflight Now): snippet only; the Allen report says "spacers".
- Cost of the telescope or the repair: not looked up in a primary source.
- Mirror maker Perkin-Elmer by name ([ALLEN] and [NASA-FLAW] confirm it): true but left out to keep the story short and not single out a company.
- Hubble's later Nobel link ([NASA-FLAW] "won a Nobel prize"): vague, not needed.

## Dramatised
- Astronauts and technicians are generic cartoon figures, not likenesses of the real crew.
- The shuttle, the telescope, COSTAR and the test rig are simplified drawings. COSTAR is drawn as a box with small mirrors on arms and a pair of cartoon glasses as a visual metaphor.
- Blurry vs sharp galaxy are our drawings, not the real images.

## URLs read
OK: all five sources above (HTTP 200, curl). Search snippets seen but not opened: CBS News, Spaceflight Now (2015).
