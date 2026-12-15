# Pulpo coco · prova d'obertura en Blender

[Vídeo 3D](../../output/blender/hook3d.mp4) · [Planxa de revisió](../../output/blender/hook3d-sheet.jpg) · [Referència 2D](../../output/review/mp4/sheet01.jpg)

L'encàrrec era recrear l'obertura amb Blender, reutilitzar els primers 3,667 s de la narració original i comparar els dos estils al mateix equip. L'MP4 està pensat per comparar-se amb les 11 primeres cel·les de la referència 2D. Els subtítols segueixen les mateixes tres cues, fan servir la mateixa font i ressalten les paraules a partir dels mateixos temps. L'àudio del 3D és el WAV de narració que es va demanar. La producció 2D completa té la seva pròpia mescla.

## Decisions visuals

1. **Primera prova.** El relleu del coco ja funcionava amb les dues meitats buides, però la llum cremava el coral i les potes davanteres amagaven la junta. Vaig reduir el bany de llum, abaixar la càmera i obrir la posició dels braços.
2. **Segona prova.** El coco ja es llegia en els dos estats i els ulls miraven avall durant el gag. El gra de la pell era massa gruixut i la vora de la sorra tallava el pla. Vaig afinar el relleu, allargar el fons i afegir unes mates de vegetació discretes. També vaig provar 1080p a 12 mostres.
3. **Tercera prova.** Amb 24 mostres la pell quedava suau, però la projecció superava el límit de 25 min i encara es notava la junta entre la sorra i l'aigua. Vaig fer que la sorra llunyana es fongués amb el color del fons, vaig pujar la càmera i vaig reservar les ombres per a la llum principal i la de contorn.
4. **Quarta prova.** Vaig comprovar la composició a 1080p amb els subtítols i el coco obert a 3,13 s. Per al render final vaig aixecar el personatge lleugerament dins de l'enquadrament i vaig igualar el contorn dels subtítols amb el 2D.

El complicat era dissenyar el pas perquè un peu pogués suportar pes sense lliscar mentre el cos avançava. Cada punta manté una coordenada fixa del món durant la fase de suport i fa un arc només durant la fase de balanceig. Les comprovacions numèriques dels vuit ancoratges al llarg de set cicles van trobar un mínim de quatre peus en suport. La separació del coco arrenca a 2,72 s, a l'inici de «desmontada», i la mirada baixa cap a la closca. L'altra feina delicada va ser veure la polpa blanca i els dos perfils del coco entre vuit braços, amb prou espai per al subtítol.

## Mesures

| Mesura | Resultat |
| --- | --- |
| Motor i resoluci? | EEVEE en segon pla, Blender 5.3, 1080 ? 1920 natius, 12 mostres |
| Primer fotograma | 79,97 s |
| Fotogrames seg?ents | Mediana de 5,41 s i mitjana de 5,57 s, amb un rang de 4,32 a 8,90 s |
| Mitjana dels 110 fotogrames | 6,25 s/fotograma, inclosa la compilaci? inicial |
| Render de principi a fi | 11 min 37 s |
| Subt?tols i codificaci? amb veu | 23,40 s + 15,38 s |
| Producci? final de l'MP4 | 12 min 16 s des de l'inici del render, sumant els tres passos |
| Pic de mem?ria del render | 3,26 GiB de conjunt resident del proc?s de Blender |
| Temps de l'experiment | Uns 28 min amb les proves, les revisions i el render final |
| Fitxer verificat | H.264, 110 fotogrames a 30 fps, 3,666667 s de v?deo, AAC a 48 kHz |

A 24 mostres i resoluci? nativa, els dos fotogrames de prova despr?s de la compilaci? van trigar 23,76 i 19,14 s. Vaig mantenir la resoluci? i reduir les mostres a 12 despr?s de revisar la quarta prova visual. Les mesures detallades s?n al [CSV del render](../../output/blender/frames/render_times.csv).

El pic és el màxim conjunt resident del procés de Blender reportat per Windows. Inclou el cost visible al procés, amb memòria de la GPU compartida fora de la mesura. Els temps per fotograma inclouen el desament del PNG i el primer fotograma inclou la compilació de shaders. El cost incremental va ser de 0 €.

## Quin estil faria servir al canal?

**Faria servir el motor 2D com a estil principal.** En aquest pla, el 3D aporta pes, volum i un gag físic més clar quan es veu l'interior del coco. La silueta i la lectura immediata del 2D són més fortes, sobretot on els braços es creuen. Per crear escenes noves, al motor 2D els agents poden compondre de seguida amb capes i primitives i fer servir programes breus per als gestos. En 3D, un personatge i un decorat nous demanen modelatge, materials, llums, enquadrament i comprovacions d'oclusió i contacte a cada gag. Reutilitzaria aquest 3D per a plans puntuals en què el volum expliqui l'acció i es pugui aprofitar el mateix personatge i decorat.

El [report de producció 2D](../../output/pulpo-coco/quality-report.json) registra 168,2 s de render per a 1.471 fotogrames, amb la codificació de vídeo integrada al pas. És una comparació de producció amb l'episodi complet, amb un conjunt de plans diferent del d'aquesta prova de Blender.

## Reproducció

Des de l'arrel del repositori, amb Blender 5.3, Python amb Pillow i psutil, i la narració i els timings generats a output/voice/pulpo-coco/.

```powershell
$blender = 'C:/Program Files/Blender Foundation/Blender 5.3/blender.exe'
python experiments/blender/measure.py output/blender/final-render.log $blender --background --factory-startup --python-exit-code 1 --python experiments/blender/octopus.py -- --engine eevee --width 1080 --samples 12 --label frames
python experiments/blender/captions.py
python experiments/blender/measure.py output/blender/final-encode.log $blender --background --factory-startup --python-exit-code 1 --python experiments/blender/encode.py
& $blender --background --factory-startup --python-exit-code 1 --python experiments/blender/verify.py
```

Per fer un still, passa `--frames 94 --label preview` a `octopus.py`. El resolutor de posicions depèn del temps absolut i es pot executar en qualsevol ordre. Les quatre proves visuals són a `output/blender/test1/` fins a `test4/`.

## Procedència i verificació

- **Codi.** Scripts originals de l'experiment, amb llicència de redistribució pendent de definir al repositori. Blender declara GPL-3.0-or-later i documenta per separat les dependències del seu empaquetat, inclòs el codificador que fa servir el seqüenciador. Pillow declara MIT-CMU i psutil declara BSD-3-Clause.
- **Pesos.** El render i el muntatge no carreguen pesos. La veu reutilitzada ve del pipeline de Kokoro v1.0, identificat amb Apache-2.0 al registre de recerca. La llicència del model i els drets de les dades d'entrenament són qüestions separades i el registre indica que la taula de dades queda parcialment revisada. [Registre de recerca](../../docs/RESEARCH.md)
- **Dades i recursos.** Geometria, materials i entorn generats al mateix script. La font existent Lilita One és SIL OFL 1.1. La narració i les marques de temps són els fitxers del projecte. Es mantenen les afirmacions del guió i la seva atribució. La prova visual no revalida les fonts científiques. [sources.json](../../videos/pulpo-coco/sources.json)
- **Revisió.** He revisat els stills de les quatre tandes i els 11 fotogrames de la planxa final. La verificaci? ha confirmat la mida, la cad?ncia, el nombre de fotogrames i els c?decs. La veu descodificada t? una correlaci? de 0,99794 amb el WAV i un desfasament mesurat de 0,00 ms. La reproducci? audiovisual cont?nua queda pendent. [Registre de verificaci?](../../output/blender/final-verify.log)
