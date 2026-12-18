/* ======================================================================
   ERALDATU · rutinak.js
   Ariketen katalogoa, planen sortzailea (adina + arloa + maila), erronkak.
   Ariketen datuak eta irudiak: RepDB (repdb.co)
   ====================================================================== */

const MAILAK = [
  { id: 1, izena: "Hasiera", deskribapena: "Erritmo lasaia, aldaera errazak", hilabeteak: [1, 2] },
  { id: 2, izena: "Ertaina", deskribapena: "Indar gehiago, aldaera tartekoak", hilabeteak: [3, 4] },
  { id: 3, izena: "Zaila", deskribapena: "Intentsitate handiagoa, aldaera zorrotzak", hilabeteak: [5, 6] },
];
const EGUNAK_HILABETEKO = 31;
const HILABETEAK_GUZTIRA = 6;
function mailaHilabetea(mes) { return Math.ceil(mes / 2); }
function guztiraSegundoak(plana) { return plana.reduce((a, b) => a + b.segundoak, 0); }

/* ---------- Ariketen katalogoa ---------- */
const EGIKARIAK = {
 "neck-side-stretch": {
  "izena": "Lepoa albora luzatu",
  "arloak": [
   "LE"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "neck-side-stretch-main.webp"
  ],
  "pausoak": [
   "Zutik edo eserita, sorbaldak erlaxatuta.",
   "Burua albo batera makurtu, belarria sorbaldarantz hurbilduz.",
   "Eutsi arnasa lasai hartuz eta aldea aldatu."
  ],
  "aholkua": "Ez tiratu eskuekin eta ez egin inoiz mina."
 },
 "isometric-neck-side": {
  "izena": "Lepoa indartu (isometrikoa)",
  "arloak": [
   "LE"
  ],
  "mota": "indarra",
  "zaila": 1,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": true,
  "irudiak": [
   "isometric-neck-side-main.webp"
  ],
  "pausoak": [
   "Eskua buruaren alboan jarri.",
   "Burua eskuaren kontra bultzatu, baina ez mugitu (indar leuna).",
   "Eutsi 5 segundo, lasaitu eta errepikatu; erdian aldea aldatu."
  ],
  "aholkua": "Indar leuna erabili, ahalmenaren %20 inguru."
 },
 "chin-tuck-hold": {
  "izena": "Kokotsa atzera (lepoaren postura)",
  "arloak": [
   "LE",
   "GB"
  ],
  "mota": "mugi",
  "zaila": 1,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": true,
  "irudiak": [
   "chin-tuck-hold-main.webp"
  ],
  "pausoak": [
   "Zutik edo eserita, begirada aurrera.",
   "Kokotsa atzerantz eraman, burua makurtu gabe.",
   "Eutsi 3-5 segundo, lasaitu eta errepikatu."
  ],
  "aholkua": "Lepoaren atzealdea luzatzen sentituko duzu."
 },
 "cross-body-shoulder-stretch": {
  "izena": "Sorbalda luzatu bularraren aurretik",
  "arloak": [
   "SO"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "cross-body-shoulder-stretch-main.webp"
  ],
  "pausoak": [
   "Beso bat bularraren aurretik zeharka luzatu.",
   "Beste besoarekin leunki bularrerantz hurbildu.",
   "Eutsi eta aldea aldatu."
  ],
  "aholkua": "Sorbaldak behean, belarrietatik urrun."
 },
 "cow-face-pose": {
  "izena": "Sorbalda eta besoak luzatu (bizkarraren atzean)",
  "arloak": [
   "SO",
   "BE"
  ],
  "mota": "luzaketa",
  "zaila": 2,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "cow-face-pose-main.webp"
  ],
  "pausoak": [
   "Eseri bizkarra zuzen; beso bat gora eta bestea bizkarretik behera.",
   "Eskuak elkar ukitu nahian, leunki.",
   "Eutsi eta aldea aldatu."
  ],
  "aholkua": "Eskuak elkartzen ez badira, erabili toalla bat."
 },
 "puppy-pose": {
  "izena": "Bularra eta sorbaldak luzatu",
  "arloak": [
   "SO",
   "BU",
   "GB"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": false,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "puppy-pose-main.webp"
  ],
  "pausoak": [
   "Lau hankatan jarri, eskuak aurrean.",
   "Eskuak aurrera ibili eta bularra lurrerantz jaitsi, ipurdia altu.",
   "Eutsi arnasa sakon hartuz."
  ],
  "aholkua": "Sorbaldetan tentsioa badago, jaitsi gutxiago."
 },
 "doorway-chest-stretch": {
  "izena": "Bularra luzatu ate-markoan",
  "arloak": [
   "BU"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "doorway-chest-stretch-main.webp"
  ],
  "pausoak": [
   "Atearen markoan zutik, besoak tolestuta eta ahurrak markoan.",
   "Oin bat aurrera eman eta gorputza leunki aurrera makurtu.",
   "Eutsi bularra luzatzen sentitu arte."
  ],
  "aholkua": "Sorbaldan mina badu, jaitsi besoak."
 },
 "overhead-triceps-stretch": {
  "izena": "Besoaren atzealdea luzatu",
  "arloak": [
   "BE",
   "SO"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "overhead-triceps-stretch-main.webp"
  ],
  "pausoak": [
   "Beso bat buru gainera eraman eta ukondoa tolestu.",
   "Beste eskuarekin ukondoari eutsi eta leunki sakatu.",
   "Eutsi eta aldea aldatu."
  ],
  "aholkua": "Gerria ez makurtu; bizkarra zuzen."
 },
 "thread-the-needle": {
  "izena": "Goi-bizkarra biratu (orratza)",
  "arloak": [
   "GB",
   "SO"
  ],
  "mota": "mugi",
  "zaila": 1,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "thread-the-needle-main.webp"
  ],
  "pausoak": [
   "Lau hankatan hasi.",
   "Beso bat gorputzaren azpitik pasatu, sorbalda lurrerantz jaitsiz.",
   "Hasierara itzuli eta aldea aldatu."
  ],
  "aholkua": "Mugimendu geldoa; jarraitu arnasa."
 },
 "bodyweight-lateral-raise": {
  "izena": "Besoak alboetara altxatu",
  "arloak": [
   "SO",
   "BE"
  ],
  "mota": "indarra",
  "zaila": 1,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "bodyweight-lateral-raise-start.webp",
   "bodyweight-lateral-raise-peak.webp"
  ],
  "pausoak": [
   "Zutik, besoak gorputzaren alboan.",
   "Besoak alboetara altxatu sorbaldaren altueraraino.",
   "Poliki jaitsi."
  ],
  "aholkua": "Sorbaldak behean; ez altxatu belarrietarantz."
 },
 "bodyweight-overhead-press": {
  "izena": "Besoak gora luzatu",
  "arloak": [
   "SO",
   "BE"
  ],
  "mota": "indarra",
  "zaila": 1,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "bodyweight-overhead-press-start.webp",
   "bodyweight-overhead-press-peak.webp"
  ],
  "pausoak": [
   "Zutik, ukondoak tolestuta sorbalden altueran.",
   "Besoak buru gainera luzatu.",
   "Poliki jaitsi hasierako postura."
  ],
  "aholkua": "Gerria ez zulatu; sabela apur bat estutu."
 },
 "wall-push-ups": {
  "izena": "Horma-flexioak",
  "arloak": [
   "BU",
   "BE"
  ],
  "mota": "indarra",
  "zaila": 1,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "wall-push-ups-start.webp",
   "wall-push-ups-peak.webp"
  ],
  "pausoak": [
   "Horma aurrean zutik, beso-luzera distantziara.",
   "Ukondoak tolestu eta bularra hormara hurbildu.",
   "Besoak luzatu eta hasierara itzuli."
  ],
  "aholkua": "Gorputza lerro zuzenean; ez makurtu gerritik."
 },
 "incline-push-ups": {
  "izena": "Flexio makurtuak (euskarri baten gainean)",
  "arloak": [
   "BU",
   "BE"
  ],
  "mota": "indarra",
  "zaila": 2,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "incline-push-ups-start.webp",
   "incline-push-ups-peak.webp"
  ],
  "pausoak": [
   "Esku biak aulki edo mahai sendo baten ertzean jarri.",
   "Gorputza lerro zuzenean, ukondoak tolestu eta bularra euskarrira hurbildu.",
   "Bultzatu eta besoak luzatu."
  ],
  "aholkua": "Euskarriak ez du irristatu behar."
 },
 "knee-push-ups": {
  "izena": "Flexioak belauniko",
  "arloak": [
   "BU",
   "BE"
  ],
  "mota": "indarra",
  "zaila": 2,
  "aldeak": false,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "knee-push-ups-start.webp",
   "knee-push-ups-peak.webp"
  ],
  "pausoak": [
   "Lau hankatan, belaunak koltxoneta baten gainean.",
   "Gorputza belaunetatik bururaino lerro zuzenean jarri eta bularra lurrera hurbildu.",
   "Besoak luzatu poliki."
  ],
  "aholkua": "Sabela apur bat estutu, gerria erori gabe."
 },
 "push-up": {
  "izena": "Flexioak",
  "arloak": [
   "BU",
   "BE"
  ],
  "mota": "indarra",
  "zaila": 3,
  "aldeak": false,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "push-up-start.webp",
   "push-up-peak.webp"
  ],
  "pausoak": [
   "Plank-postura, eskuak sorbalden azpian.",
   "Gorputza lerro zuzenean, jaitsi bularra lurrera.",
   "Bultzatu eta besoak luzatu."
  ],
  "aholkua": "Gogorregia bada, egin belauniko."
 },
 "standing-side-bend": {
  "izena": "Alboko makurdura zutik",
  "arloak": [
   "GE",
   "SO"
  ],
  "mota": "mugi",
  "zaila": 1,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "standing-side-bend-main.webp"
  ],
  "pausoak": [
   "Zutik, oinak sorbaldaren zabaleran.",
   "Beso bat gora luzatu eta gorputza kontrako aldera makurtu.",
   "Eutsi eta aldea aldatu."
  ],
  "aholkua": "Aurrera edo atzera ez makurtu: alboan soilik."
 },
 "torso-twists": {
  "izena": "Enbor-biraketak",
  "arloak": [
   "GE",
   "GB"
  ],
  "mota": "mugi",
  "zaila": 1,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "torso-twists-main.webp"
  ],
  "pausoak": [
   "Zutik, oinak sorbaldaren zabaleran, besoak tolestuta.",
   "Enborra poliki alde batera biratu, aldakak aurrera begira.",
   "Beste aldera biratu, erritmo lasaian."
  ],
  "aholkua": "Mugimendua enborretik; ez biratu belaunak."
 },
 "seated-spinal-twist": {
  "izena": "Bizkarrezurra biratu eserita",
  "arloak": [
   "GE",
   "GB"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "seated-spinal-twist-main.webp"
  ],
  "pausoak": [
   "Lurrean eseri, hanka bat bestearen gainetik pasatuta.",
   "Eskua kanpoko belaunean jarri eta enborra atzerantz biratu.",
   "Eutsi arnasa hartuz eta aldea aldatu."
  ],
  "aholkua": "Bizkarra luze; ez biribildu."
 },
 "supine-spinal-twist": {
  "izena": "Bizkarrezurra biratu etzanda",
  "arloak": [
   "GE"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "supine-spinal-twist-main.webp"
  ],
  "pausoak": [
   "Bizkarraz etzan, besoak zabalduta.",
   "Belaunak tolestu eta alde batera erori utzi.",
   "Sorbaldak lurrean; eutsi eta aldea aldatu."
  ],
  "aholkua": "Arnasa sakon hartu eta erlaxatu."
 },
 "cat-cow": {
  "izena": "Katua eta behia (bizkar-mugikortasuna)",
  "arloak": [
   "GE",
   "GB"
  ],
  "mota": "mugi",
  "zaila": 1,
  "aldeak": false,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "cat-cow-main.webp"
  ],
  "pausoak": [
   "Lau hankatan, eskuak sorbalden azpian eta belaunak aldaken azpian.",
   "Bizkarra biribildu eta kokotsa bularrerantz ekarri.",
   "Bizkarra zulatu, bularra ireki eta begirada aurrera."
  ],
  "aholkua": "Arnasa mugimenduarekin batera."
 },
 "childs-pose": {
  "izena": "Atseden-postura (bizkarra luzatu)",
  "arloak": [
   "GE",
   "GB"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": false,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "childs-pose-main.webp"
  ],
  "pausoak": [
   "Belauniko, ipurdia orpoetan.",
   "Gorputza aurrera makurtu, besoak luze edo alboan.",
   "Eutsi arnasa sakon hartuz."
  ],
  "aholkua": "Belaunetan mina badago, jarri toalla bat azpian."
 },
 "bird-dog": {
  "izena": "Besoa eta kontrako hanka luzatzea (lau hankatan)",
  "arloak": [
   "GE",
   "SA",
   "IP"
  ],
  "mota": "indarra",
  "zaila": 2,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "bird-dog-start.webp",
   "bird-dog-peak.webp"
  ],
  "pausoak": [
   "Lau hankatan, bizkarra lauki.",
   "Beso bat eta kontrako hanka aldi berean luzatu, lerro batean.",
   "Hasierara itzuli eta aldea aldatu."
  ],
  "aholkua": "Gerria ez biratu eta aldakak maila berean."
 },
 "superman": {
  "izena": "Bizkar-gerria indartu (superman)",
  "arloak": [
   "GE",
   "GB"
  ],
  "mota": "indarra",
  "zaila": 2,
  "aldeak": false,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "superman-start.webp",
   "superman-peak.webp"
  ],
  "pausoak": [
   "Sabelaz etzan, besoak aurrera luzatuta.",
   "Besoak eta hankak apur bat altxatu aldi berean.",
   "Segundo batez eutsi eta jaitsi."
  ],
  "aholkua": "Lepoa luze, begirada lurrera."
 },
 "locust-pose": {
  "izena": "Bizkar-gerria indartu (eutsita)",
  "arloak": [
   "GE",
   "GB"
  ],
  "mota": "indarra",
  "zaila": 2,
  "aldeak": false,
  "lurra": true,
  "inpaktua": false,
  "eutsi": true,
  "irudiak": [
   "locust-pose-main.webp"
  ],
  "pausoak": [
   "Sabelaz etzan, besoak gorputzaren alboan.",
   "Bularra eta hankak apur bat altxatu.",
   "Eutsi arnasa hartuz eta poliki jaitsi."
  ],
  "aholkua": "Oso gutxi altxatu: ez da atzerantz makurtzea."
 },
 "cobra-stretch": {
  "izena": "Kobra luzaketa",
  "arloak": [
   "GE",
   "SA"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": false,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "cobra-stretch-main.webp"
  ],
  "pausoak": [
   "Sabelaz etzan, eskuak sorbalden azpian.",
   "Bularra poliki altxatu, aldakak lurrean.",
   "Eutsi arnasa hartuz."
  ],
  "aholkua": "Gerrian mina badago, jaitsi apur bat."
 },
 "sphinx-pose": {
  "izena": "Esfinge luzaketa",
  "arloak": [
   "GE"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": false,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "sphinx-pose-main.webp"
  ],
  "pausoak": [
   "Sabelaz etzan, ukondoak sorbalden azpian.",
   "Bularra altxatu, sorbaldak beherantz.",
   "Eutsi arnasa sakon hartuz."
  ],
  "aholkua": "Hozka bat nabaritzen baduzu gerrian, jaitsi."
 },
 "bodyweight-good-morning": {
  "izena": "Aldaka-bisagra (egun on)",
  "arloak": [
   "GE",
   "IZ",
   "IP"
  ],
  "mota": "indarra",
  "zaila": 1,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "bodyweight-good-morning-start.webp",
   "bodyweight-good-morning-peak.webp"
  ],
  "pausoak": [
   "Zutik, eskuak bularrean edo lepoaren atzean.",
   "Aldakatik aurrera makurtu, bizkarra zuzen eta belaunak apur bat tolestuta.",
   "Ipurmasailekin bultzatuz zutitu."
  ],
  "aholkua": "Bizkarra ez biribildu."
 },
 "reverse-tabletop-hold": {
  "izena": "Atzeko mahaia",
  "arloak": [
   "SO",
   "IP",
   "BE"
  ],
  "mota": "indarra",
  "zaila": 2,
  "aldeak": false,
  "lurra": true,
  "inpaktua": false,
  "eutsi": true,
  "irudiak": [
   "reverse-tabletop-hold-main.webp"
  ],
  "pausoak": [
   "Eseri, eskuak atzean eta oinak lurrean.",
   "Aldakak altxatu gorputza mahai bat bezala jarriz.",
   "Eutsi arnasa hartuz."
  ],
  "aholkua": "Sorbaldan mina badago, ez egin."
 },
 "dead-bug": {
  "izena": "Intsektu hila (sabel-egonkortasuna)",
  "arloak": [
   "SA"
  ],
  "mota": "indarra",
  "zaila": 2,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "dead-bug-start.webp",
   "dead-bug-peak.webp"
  ],
  "pausoak": [
   "Bizkarraz etzan, besoak gora eta belaunak 90 gradutan.",
   "Beso bat atzera eta kontrako hanka luzatu, lurra ukitu gabe.",
   "Itzuli eta aldatu aldea; gerria lurrean."
  ],
  "aholkua": "Gerria ez altxatu."
 },
 "plank": {
  "izena": "Ohola (ukondoetan)",
  "arloak": [
   "SA"
  ],
  "mota": "indarra",
  "zaila": 3,
  "aldeak": false,
  "lurra": true,
  "inpaktua": false,
  "eutsi": true,
  "irudiak": [
   "plank-main.webp"
  ],
  "pausoak": [
   "Ukondoak sorbalden azpian, hankak luze.",
   "Gorputza lerro zuzenean mantendu.",
   "Eutsi arnasa hartuz."
  ],
  "aholkua": "Gerria ez erori; sabela estutu."
 },
 "side-plank": {
  "izena": "Alboko ohola",
  "arloak": [
   "SA",
   "GE"
  ],
  "mota": "indarra",
  "zaila": 3,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": true,
  "irudiak": [
   "side-plank-main.webp"
  ],
  "pausoak": [
   "Aldean etzan, ukondoa sorbaldaren azpian.",
   "Aldakak altxatu gorputza lerro zuzenean jarriz.",
   "Eutsi eta aldea aldatu."
  ],
  "aholkua": "Gogorra bada, belaunak tolestuta egin."
 },
 "bodyweight-squat": {
  "izena": "Squat-a (eserita jartzeko mugimendua)",
  "arloak": [
   "IZ",
   "IP",
   "BL"
  ],
  "mota": "indarra",
  "zaila": 1,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "bodyweight-squat-start.webp",
   "bodyweight-squat-peak.webp"
  ],
  "pausoak": [
   "Zutik, oinak sorbaldaren zabaleran.",
   "Ipurdia atzera eta behera eraman, belaunak oinen norabidean.",
   "Orpoekin bultzatu eta zutitu."
  ],
  "aholkua": "Bizkarra zuzen; orpoak lurrean."
 },
 "box-squat": {
  "izena": "Aulkira eseri eta jaiki",
  "arloak": [
   "IZ",
   "IP"
  ],
  "mota": "indarra",
  "zaila": 1,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "box-squat-start.webp",
   "box-squat-peak.webp"
  ],
  "pausoak": [
   "Aulki sendo baten aurrean zutik, besoak aurrera.",
   "Poliki eseri, ipurdia atzera eramanez.",
   "Jaiki ipurmasailak eta izterrak erabiliz."
  ],
  "aholkua": "Aulkia ez dadila irristatu."
 },
 "chair-pose": {
  "izena": "Aulki-postura",
  "arloak": [
   "IZ"
  ],
  "mota": "indarra",
  "zaila": 2,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": true,
  "irudiak": [
   "chair-pose-main.webp"
  ],
  "pausoak": [
   "Zutik, besoak gora luzatuta.",
   "Belaunak tolestu, ipurdia atzera, aulki batean eserita bazina bezala.",
   "Eutsi arnasa hartuz."
  ],
  "aholkua": "Belaunak oinen gainetik ez pasatu."
 },
 "wall-sit": {
  "izena": "Horma-eserialdia",
  "arloak": [
   "IZ",
   "BL"
  ],
  "mota": "indarra",
  "zaila": 2,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": true,
  "irudiak": [
   "wall-sit-main.webp"
  ],
  "pausoak": [
   "Bizkarra horman, oinak aurrera.",
   "Jaitsi belaunak 90 gradu ingurura arte.",
   "Eutsi arnasa hartuz."
  ],
  "aholkua": "Belaunak oinen gainean."
 },
 "squat-hold": {
  "izena": "Makurduran eutsi",
  "arloak": [
   "IZ",
   "IP"
  ],
  "mota": "indarra",
  "zaila": 2,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": true,
  "irudiak": [
   "squat-hold-main.webp"
  ],
  "pausoak": [
   "Zutik, oinak sorbaldaren zabaleran.",
   "Makurdura erdi-mailan egin, besoak aurrera.",
   "Eutsi arnasa hartuz."
  ],
  "aholkua": "Orpoak lurrean."
 },
 "bodyweight-reverse-lunge": {
  "izena": "Atzerako zankada",
  "arloak": [
   "IZ",
   "IP",
   "BL"
  ],
  "mota": "indarra",
  "zaila": 2,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "bodyweight-reverse-lunge-start.webp",
   "bodyweight-reverse-lunge-peak.webp"
  ],
  "pausoak": [
   "Zutik, oinak elkarrekin.",
   "Hanka bat atzera eraman eta belaunak tolestu.",
   "Aurreko hankarekin bultzatu eta itzuli; aldea aldatu."
  ],
  "aholkua": "Orekarik ez baduzu, eutsi aulki bati."
 },
 "split-squat": {
  "izena": "Zankada estatikoa",
  "arloak": [
   "IZ",
   "IP"
  ],
  "mota": "indarra",
  "zaila": 2,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "split-squat-start.webp",
   "split-squat-peak.webp"
  ],
  "pausoak": [
   "Zutik, hanka bat aurrean eta bestea atzean.",
   "Belaunak tolestu eta zuzen behera jaitsi.",
   "Igo eta errepikatu; erdian aldea aldatu."
  ],
  "aholkua": "Gorputz-enborra zuzen."
 },
 "lunge": {
  "izena": "Aurrerako zankada",
  "arloak": [
   "IZ",
   "IP",
   "BL"
  ],
  "mota": "indarra",
  "zaila": 3,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "lunge-start.webp",
   "lunge-peak.webp"
  ],
  "pausoak": [
   "Zutik, oinak elkarrekin.",
   "Aurrera urrats luzea eman eta bi belaunak tolestu.",
   "Atzera bultzatu eta beste hankarekin egin."
  ],
  "aholkua": "Aurreko belauna oinaren gainean."
 },
 "step-ups": {
  "izena": "Maila igo",
  "arloak": [
   "IZ",
   "IP",
   "BL"
  ],
  "mota": "indarra",
  "zaila": 2,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "step-ups-start.webp",
   "step-ups-peak.webp"
  ],
  "pausoak": [
   "Maila edo eskailera-maila sendo baten aurrean.",
   "Oin bat mailan jarri eta igo, bestea ondoan ekarriz.",
   "Poliki jaitsi; erdian aldea aldatu."
  ],
  "aholkua": "Mailak irristakorra ez izan."
 },
 "side-lunge": {
  "izena": "Alboko zankada",
  "arloak": [
   "IZ",
   "AL"
  ],
  "mota": "indarra",
  "zaila": 3,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "side-lunge-start.webp",
   "side-lunge-peak.webp"
  ],
  "pausoak": [
   "Zutik, hankak elkarrekin.",
   "Alboetara urrats luzea eman eta hanka hori tolestu.",
   "Bultzatu eta itzuli; aldea aldatu."
  ],
  "aholkua": "Oinak aurrerantz begira."
 },
 "walking-lunge": {
  "izena": "Zankada ibiliak",
  "arloak": [
   "IZ",
   "IP"
  ],
  "mota": "indarra",
  "zaila": 3,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "walking-lunge-start.webp",
   "walking-lunge-peak.webp"
  ],
  "pausoak": [
   "Aurrera urrats luzea eman eta belaunak tolestu.",
   "Atzeko hankarekin aurrera pasa, beste zantzo bat eginez.",
   "Txandakatu poliki."
  ],
  "aholkua": "Urrats txikiekin hasi."
 },
 "bodyweight-calf-raise": {
  "izena": "Orkatilak altxatu",
  "arloak": [
   "TX",
   "OK"
  ],
  "mota": "indarra",
  "zaila": 1,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "bodyweight-calf-raise-start.webp",
   "bodyweight-calf-raise-peak.webp"
  ],
  "pausoak": [
   "Zutik, aulki bati edo horma bati heldu.",
   "Behatzen puntan poliki altxatu.",
   "Poliki jaitsi."
  ],
  "aholkua": "Orekarik ez baduzu, eutsi indarrez euskarriari."
 },
 "single-leg-calf-raise": {
  "izena": "Txahal-altxaketa hanka batean",
  "arloak": [
   "TX",
   "OR"
  ],
  "mota": "indarra",
  "zaila": 2,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "single-leg-calf-raise-start.webp",
   "single-leg-calf-raise-peak.webp"
  ],
  "pausoak": [
   "Zutik hanka batean, euskarri bati heldu.",
   "Behatzen puntan poliki altxatu.",
   "Poliki jaitsi; erdian aldea aldatu."
  ],
  "aholkua": "Orkatila zuzen mantendu."
 },
 "heel-to-toe-walk": {
  "izena": "Orpoa-behatza ibilaldia",
  "arloak": [
   "OR"
  ],
  "mota": "oreka",
  "zaila": 1,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "heel-to-toe-walk-main.webp"
  ],
  "pausoak": [
   "Lurrean lerro zuzen bat irudikatu.",
   "Orpoa aurreko oinaren behatzaren aurrean jarriz ibili.",
   "Besoak zabal, begirada aurrera; euskarri bat hurbil."
  ],
  "aholkua": "Poliki eta kontrolatuta."
 },
 "tandem-stance": {
  "izena": "Oreka tandem-posizioan",
  "arloak": [
   "OR"
  ],
  "mota": "oreka",
  "zaila": 1,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": true,
  "irudiak": [
   "tandem-stance-main.webp"
  ],
  "pausoak": [
   "Oin bat bestearen aurrean jarri, orpoa behatzean.",
   "Besoak zabal edo euskarri bati heldu.",
   "Eutsi oreka eta aldatu oinak."
  ],
  "aholkua": "Begirada puntu finko batean."
 },
 "supported-single-leg-stand": {
  "izena": "Hanka batean oreka (euskarriarekin)",
  "arloak": [
   "OR",
   "AL"
  ],
  "mota": "oreka",
  "zaila": 1,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": true,
  "irudiak": [
   "supported-single-leg-stand-main.webp"
  ],
  "pausoak": [
   "Aulki edo horma bati heldu.",
   "Hanka bat altxatu eta oreka mantendu.",
   "Eutsi arnasa hartuz; gero aldea aldatu."
  ],
  "aholkua": "Oreka hobetu ahala, eutsi gutxiago."
 },
 "tree-pose": {
  "izena": "Zuhaitz-postura (oreka)",
  "arloak": [
   "OR"
  ],
  "mota": "oreka",
  "zaila": 2,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": true,
  "irudiak": [
   "tree-pose-main.webp"
  ],
  "pausoak": [
   "Zutik, oin bat kontrako izterraren barrualdean edo gambaren aldean (ez belaunean).",
   "Eskuak bularrean elkartu edo gora luzatu.",
   "Eutsi eta aldea aldatu."
  ],
  "aholkua": "Begirada puntu finko batean."
 },
 "step-up-to-balance": {
  "izena": "Maila igo eta oreka",
  "arloak": [
   "OR",
   "IZ"
  ],
  "mota": "oreka",
  "zaila": 2,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "step-up-to-balance-start.webp",
   "step-up-to-balance-peak.webp"
  ],
  "pausoak": [
   "Maila baten aurrean zutik.",
   "Igo eta beste belauna altxatu, oreka mantenduz.",
   "Jaitsi poliki eta aldea aldatu."
  ],
  "aholkua": "Euskarri bat hurbil."
 },
 "standing-hip-abduction": {
  "izena": "Hanka alboetara altxatu zutik",
  "arloak": [
   "AL",
   "IP"
  ],
  "mota": "indarra",
  "zaila": 1,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "standing-hip-abduction-start.webp",
   "standing-hip-abduction-peak.webp"
  ],
  "pausoak": [
   "Zutik, euskarri bati heldu.",
   "Hanka bat alboetara altxatu, gorputza zuzen.",
   "Poliki jaitsi; erdian aldea aldatu."
  ],
  "aholkua": "Gorputza ez makurtu."
 },
 "side-lying-hip-abduction": {
  "izena": "Alboko hanka-altxaketa",
  "arloak": [
   "AL",
   "IP"
  ],
  "mota": "indarra",
  "zaila": 1,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "side-lying-hip-abduction-start.webp",
   "side-lying-hip-abduction-peak.webp"
  ],
  "pausoak": [
   "Aldean etzan, behekoa tolestuta.",
   "Goiko hanka luze poliki altxatu, aldakak finko.",
   "Jaitsi kontrolatuta; erdian aldea aldatu."
  ],
  "aholkua": "Aldakak ez atzera erori."
 },
 "clamshells": {
  "izena": "Maskor-ariketa (aldaka-egonkortzea)",
  "arloak": [
   "AL",
   "IP"
  ],
  "mota": "indarra",
  "zaila": 2,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "clamshells-start.webp",
   "clamshells-peak.webp"
  ],
  "pausoak": [
   "Aldean etzan, belaunak tolestuta eta oinak elkarrekin.",
   "Goiko belauna ireki, oinak elkartuta eta pelbisa geldi.",
   "Poliki itxi eta errepikatu."
  ],
  "aholkua": "Pelbisa ez biratu."
 },
 "fire-hydrant": {
  "izena": "Aldaka irekitzea lau hankatan",
  "arloak": [
   "AL",
   "IP"
  ],
  "mota": "indarra",
  "zaila": 2,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "fire-hydrant-start.webp",
   "fire-hydrant-peak.webp"
  ],
  "pausoak": [
   "Lau hankatan.",
   "Belauna alboetara altxatu, 90 graduko tolesturarekin.",
   "Jaitsi poliki; erdian aldea aldatu."
  ],
  "aholkua": "Gerria geldi."
 },
 "glute-kickback": {
  "izena": "Ipurmasail-ostikoa",
  "arloak": [
   "IP"
  ],
  "mota": "indarra",
  "zaila": 1,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "glute-kickback-start.webp",
   "glute-kickback-peak.webp"
  ],
  "pausoak": [
   "Lau hankatan.",
   "Hanka bat atzera eta gora luzatu.",
   "Ipurmasaila estutu eta poliki jaitsi."
  ],
  "aholkua": "Gerria ez zulatu."
 },
 "glute-bridge": {
  "izena": "Ipurmasail-zubia",
  "arloak": [
   "IP",
   "GE"
  ],
  "mota": "indarra",
  "zaila": 1,
  "aldeak": false,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "glute-bridge-start.webp",
   "glute-bridge-peak.webp"
  ],
  "pausoak": [
   "Bizkarraz etzan, belaunak tolestuta eta oinak lurrean.",
   "Ipurdia altxatu gorputza lerro zuzenean jarri arte.",
   "Segundo batez eutsi eta poliki jaitsi."
  ],
  "aholkua": "Oinekin bultzatu eta ipurmasailak estutu."
 },
 "single-leg-glute-bridge": {
  "izena": "Zubia hanka batean",
  "arloak": [
   "IP"
  ],
  "mota": "indarra",
  "zaila": 3,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "single-leg-glute-bridge-start.webp",
   "single-leg-glute-bridge-peak.webp"
  ],
  "pausoak": [
   "Bizkarraz etzan, hanka bat luze altxatuta.",
   "Beste hankarekin bultzatu ipurdia altxatuz.",
   "Poliki jaitsi eta erdian aldea aldatu."
  ],
  "aholkua": "Gogorregia bada, bi hankekin egin."
 },
 "leg-swing-front-to-back": {
  "izena": "Hanka-bulkada aurrera-atzera",
  "arloak": [
   "AL"
  ],
  "mota": "mugi",
  "zaila": 1,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "leg-swing-front-to-back-start.webp",
   "leg-swing-front-to-back-peak.webp"
  ],
  "pausoak": [
   "Zutik, euskarri bati heldu.",
   "Hanka bat aurrera eta atzera bulkatu kontrolatuta.",
   "Erdian aldea aldatu."
  ],
  "aholkua": "Gorputza zuzen; mugimendu leuna."
 },
 "lateral-leg-swing": {
  "izena": "Hanka-bulkada alboetara",
  "arloak": [
   "AL"
  ],
  "mota": "mugi",
  "zaila": 1,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "lateral-leg-swing-start.webp",
   "lateral-leg-swing-peak.webp"
  ],
  "pausoak": [
   "Zutik, euskarri bati heldu.",
   "Hanka bat alboetara bulkatu gorputzaren aurretik zehar.",
   "Erdian aldea aldatu."
  ],
  "aholkua": "Mugimendu leuna, bat-bateko tirarik ez."
 },
 "legs-up-the-wall": {
  "izena": "Hankak horman gora",
  "arloak": [
   "IZ",
   "TX"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": false,
  "lurra": true,
  "inpaktua": false,
  "eutsi": true,
  "irudiak": [
   "legs-up-the-wall-main.webp"
  ],
  "pausoak": [
   "Bizkarraz etzan, ipurdia horma ondoan.",
   "Hankak horman gora luzatu.",
   "Eutsi arnasa lasai hartuz."
  ],
  "aholkua": "Hankak nekatuta daudenean oso ona."
 },
 "knee-to-chest-stretch": {
  "izena": "Belauna bularrera",
  "arloak": [
   "GE",
   "AL"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "knee-to-chest-stretch-main.webp"
  ],
  "pausoak": [
   "Bizkarraz etzan.",
   "Belaun bat bularrerantz ekarri eta eskuekin heldu.",
   "Eutsi eta aldea aldatu."
  ],
  "aholkua": "Burua lurrean utzi; ez tiratu indarrez."
 },
 "kneeling-hip-flexor-stretch": {
  "izena": "Aldaka-aurrealdea luzatu",
  "arloak": [
   "AL"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "kneeling-hip-flexor-stretch-main.webp"
  ],
  "pausoak": [
   "Belauniko, hanka bat aurrean.",
   "Aldakak aurrera eraman, ipurmasaila estuturik.",
   "Eutsi eta aldea aldatu."
  ],
  "aholkua": "Gerria ez zulatu; belaunaren azpian toalla bat jarri."
 },
 "lying-quad-stretch": {
  "izena": "Izterra luzatu etzanda",
  "arloak": [
   "IZ"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "lying-quad-stretch-main.webp"
  ],
  "pausoak": [
   "Aldean etzan, burua besoaren gainean.",
   "Goiko hankaren oinari heldu eta ipurmasailerantz hurbildu.",
   "Belaunak elkarrengandik hurbil; eutsi eta aldatu."
  ],
  "aholkua": "Ez tiratu indarrez."
 },
 "standing-quad-stretch": {
  "izena": "Izterra luzatu zutik",
  "arloak": [
   "IZ"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "standing-quad-stretch-main.webp"
  ],
  "pausoak": [
   "Zutik, euskarri bati heldu.",
   "Orpoa ipurmasailerantz ekarri eskuarekin.",
   "Belaunak elkarrekin; eutsi eta aldatu."
  ],
  "aholkua": "Gerria neutro mantendu."
 },
 "wall-hamstring-stretch": {
  "izena": "Izterrondoa luzatu horman",
  "arloak": [
   "IZ"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "wall-hamstring-stretch-main.webp"
  ],
  "pausoak": [
   "Bizkarraz etzan atearen markoaren edo horma baten ondoan.",
   "Hanka bat horman gora luzatu.",
   "Eutsi eta aldea aldatu."
  ],
  "aholkua": "Belauna apur bat tolestu daiteke."
 },
 "seated-forward-fold": {
  "izena": "Aurrera makurtu eserita",
  "arloak": [
   "GE",
   "IZ"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": false,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "seated-forward-fold-main.webp"
  ],
  "pausoak": [
   "Lurrean eseri, hankak aurrera luze.",
   "Besoak aurrera luzatu eta poliki makurtu.",
   "Eutsi arnasa hartuz; behartu gabe."
  ],
  "aholkua": "Belaunak apur bat tolestu daitezke."
 },
 "standing-forward-fold": {
  "izena": "Aurrera makurtu zutik",
  "arloak": [
   "IZ",
   "GE"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "standing-forward-fold-main.webp"
  ],
  "pausoak": [
   "Zutik, belaunak apur bat tolestuta.",
   "Aurrera makurtu, burua eta besoak erlaxatuta.",
   "Eutsi arnasa sakon hartuz; poliki zutitu."
  ],
  "aholkua": "Poliki zutitu, zorabiorik ez izateko."
 },
 "seated-straddle-stretch": {
  "izena": "Izter-barrualdea luzatu",
  "arloak": [
   "AL",
   "IZ"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": false,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "seated-straddle-stretch-main.webp"
  ],
  "pausoak": [
   "Lurrean eseri, hankak zabal-zabalik.",
   "Bizkarra zuzen eta poliki aurrera makurtu.",
   "Eutsi eta poliki zuzendu."
  ],
  "aholkua": "Belaunak apur bat tolestu daitezke."
 },
 "butterfly-stretch": {
  "izena": "Oin-zolak elkartuta luzaketa",
  "arloak": [
   "AL"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": false,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "butterfly-stretch-main.webp"
  ],
  "pausoak": [
   "Lurrean eseri, oin-zolak elkartuta eta belaunak zabalduta.",
   "Oinei heldu eta bizkarra zuzen mantendu.",
   "Belaunak lurrerantz jaisten utzi, behartu gabe."
  ],
  "aholkua": "Izterren barrualdean luzaketa lasaia."
 },
 "pigeon-stretch": {
  "izena": "Ipurmasaila luzatu (usoa)",
  "arloak": [
   "IP",
   "AL"
  ],
  "mota": "luzaketa",
  "zaila": 2,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "pigeon-stretch-main.webp"
  ],
  "pausoak": [
   "Lau hankatik hasi, belaun bat aurrera eta zeharka eraman.",
   "Atzeko hanka luze utzi eta gorputza aurrera makurtu.",
   "Eutsi arnasa hartuz eta aldea aldatu."
  ],
  "aholkua": "Belaunean mina badago, ez egin."
 },
 "90-90-hold": {
  "izena": "90/90 aldaka-luzaketa",
  "arloak": [
   "AL"
  ],
  "mota": "luzaketa",
  "zaila": 2,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "90-90-hold-main.webp"
  ],
  "pausoak": [
   "Lurrean eseri, bi belaunak 90 gradutan: bat aurrean eta bestea alboan.",
   "Bizkarra zuzen eta ipurmasailak lurrera hurbil.",
   "Eutsi arnasa hartuz eta aldea aldatu."
  ],
  "aholkua": "Aldakak mugikortasun gehiago irabazten du poliki-poliki."
 },
 "standing-calf-stretch": {
  "izena": "Txahala luzatu",
  "arloak": [
   "TX"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "standing-calf-stretch-main.webp"
  ],
  "pausoak": [
   "Zutik, hanka bat atzera, orpoa lurrean.",
   "Aurreko belauna tolestu eta euskarri bati eutsi.",
   "Eutsi eta aldea aldatu."
  ],
  "aholkua": "Atzeko orpoa ez altxatu."
 },
 "standing-adductor-stretch": {
  "izena": "Izter-barrualdea luzatu zutik",
  "arloak": [
   "AL"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": true,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "standing-adductor-stretch-main.webp"
  ],
  "pausoak": [
   "Zutik, hankak zabal-zabalik.",
   "Gorputz-pisua alde batera pasatu belauna tolestuz.",
   "Eutsi eta aldea aldatu."
  ],
  "aholkua": "Oinak aurrerantz begira."
 },
 "low-lunge": {
  "izena": "Zantzo baxuko luzaketa",
  "arloak": [
   "AL",
   "IZ"
  ],
  "mota": "luzaketa",
  "zaila": 2,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "low-lunge-main.webp"
  ],
  "pausoak": [
   "Zantzo-posturan, atzeko belauna lurrean.",
   "Aldakak aurrera eraman eta bularra altxatu.",
   "Eutsi arnasa hartuz eta aldea aldatu."
  ],
  "aholkua": "Belaunaren azpian toalla bat jarri."
 },
 "head-to-knee-pose": {
  "izena": "Burua belaunera (izterrondoa)",
  "arloak": [
   "IZ"
  ],
  "mota": "luzaketa",
  "zaila": 1,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "head-to-knee-pose-main.webp"
  ],
  "pausoak": [
   "Lurrean eseri, hanka bat luze eta bestea tolestuta.",
   "Aurrera makurtu luzatutako hankarantz.",
   "Eutsi eta aldea aldatu."
  ],
  "aholkua": "Bizkarra luze; ez biribildu gehiegi."
 },
 "worlds-greatest-stretch": {
  "izena": "Munduko luzaketa onena",
  "arloak": [
   "AL",
   "GB",
   "IZ"
  ],
  "mota": "mugi",
  "zaila": 2,
  "aldeak": true,
  "lurra": true,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "worlds-greatest-stretch-start.webp",
   "worlds-greatest-stretch-peak.webp"
  ],
  "pausoak": [
   "Zantzo luze batean hasi, eskuak lurrean.",
   "Aurreko aldeko besoa gora biratu eta begirada eskuari jarraitu.",
   "Hasierara itzuli eta aldea aldatu."
  ],
  "aholkua": "Mugimendu geldoa."
 },
 "jumping-jacks": {
  "izena": "Jumping jack-ak",
  "arloak": [
   "AL",
   "OK"
  ],
  "mota": "mugi",
  "zaila": 1,
  "aldeak": false,
  "lurra": false,
  "inpaktua": true,
  "eutsi": false,
  "irudiak": [
   "jumping-jacks-start.webp",
   "jumping-jacks-peak.webp"
  ],
  "pausoak": [
   "Zutik, oinak elkarrekin.",
   "Salto eginez hankak zabaldu eta besoak gora luzatu.",
   "Salto eginez itzuli."
  ],
  "aholkua": "Lurreratzean belaunak leunki tolestu."
 },
 "high-knees": {
  "izena": "Belaun altuak",
  "arloak": [
   "AL",
   "OK"
  ],
  "mota": "mugi",
  "zaila": 2,
  "aldeak": false,
  "lurra": false,
  "inpaktua": true,
  "eutsi": false,
  "irudiak": [
   "high-knees-main.webp"
  ],
  "pausoak": [
   "Zutik, besoak tolestuta.",
   "Belaunak txandaka altxatu aldakaren altuerara arte.",
   "Erritmo bizian, baina kontrolatuta."
  ],
  "aholkua": "Gerria zuzen."
 },
 "walking": {
  "izena": "Martxa lekuan",
  "arloak": [
   "AL",
   "OK",
   "OR"
  ],
  "mota": "mugi",
  "zaila": 1,
  "aldeak": false,
  "lurra": false,
  "inpaktua": false,
  "eutsi": false,
  "irudiak": [
   "walking-main.webp"
  ],
  "pausoak": [
   "Zutik, bizkarra zuzen.",
   "Belaunak txandaka altxatu, besoak mugituz.",
   "Erritmo lasai eta jarraituan."
  ],
  "aholkua": "Behar baduzu, eutsi euskarri bati."
 },
 "mountain-climbers": {
  "izena": "Mendizale-ariketa (mountain climbers)",
  "arloak": [
   "SA",
   "OK"
  ],
  "mota": "mugi",
  "zaila": 3,
  "aldeak": false,
  "lurra": true,
  "inpaktua": true,
  "eutsi": false,
  "irudiak": [
   "mountain-climbers-start.webp",
   "mountain-climbers-peak.webp"
  ],
  "pausoak": [
   "Plank-posturan, eskuak lurrean.",
   "Belaunak txandaka bularrerantz ekarri.",
   "Erritmo kontrolatuan; gerria ez erori."
  ],
  "aholkua": "Erritmoa jaitsi behar baduzu, jaitsi."
 }
};
for (const id in EGIKARIAK) EGIKARIAK[id].id = id;
const EGIKARI_ZERRENDA = Object.values(EGIKARIAK).sort((a, b) => (a.id < b.id ? -1 : 1));

/* ---------- Adin-taldeak ---------- */
const ADIN_TALDEAK = [
  { id: 1, izena: "18-39 urte" }, { id: 2, izena: "40-59 urte" },
  { id: 3, izena: "60-74 urte" }, { id: 4, izena: "75 urte edo gehiago" },
];
function adinTaldea(adina) { return adina < 40 ? 1 : adina < 60 ? 2 : adina < 75 ? 3 : 4; }
const GEHIENEZKO_ZAILA = { 1: 3, 2: 3, 3: 2, 4: 1 };      // adin-taldeko zailtasun-mugak
const ADINA_FAKTOREA = { 1: 1, 2: 1, 3: 0.9, 4: 0.85 };   // iraupenen murrizketa

/* ---------- Arloak (zer lantzea nahi den) ---------- */
const ARLOAK = [
  { id: "orokorra", izena: "Gorputz osoa", azal: "Plan orekatua: lepoa, besoak, hankak, bizkarra eta luzaketak." },
  { id: "bizkarra", izena: "Bizkarra", azal: "Gerria eta bizkarra: mugikortasuna, egonkortasuna eta indarra." },
  { id: "lepoa", izena: "Lepoa eta sorbaldak", azal: "Lepoko eta sorbaldetako tentsioa arintzeko, posturari begira." },
  { id: "hankak", izena: "Hankak eta belaunak", azal: "Izterrak, aldakak, belaunak eta txahalak indartzeko." },
  { id: "oreka", izena: "Oreka eta mugikortasuna", azal: "Oreka, koordinazioa eta mugitzeko erraztasuna lantzeko." },
];
// Txanda bakoitza: izena, arloak (gorputz-zatiak) eta motak (i=indarra, m=mugikortasuna, l=luzaketa, o=oreka)
const MOTA_LABURRA = { i: "indarra", m: "mugi", l: "luzaketa", o: "oreka" };
const PROFILAK = {
  orokorra: [
    ["Berotzea", "SO,GB,GE,AL,OK,OR", "m"], ["Lepoa eta sorbaldak", "LE,SO", "m,l,i"], ["Besoak eta bularra", "BU,BE", "i"],
    ["Hankak", "IZ,BL", "i"], ["Ipurmasailak eta aldakak", "IP,AL", "i"], ["Bizkarra eta sabela", "GE,GB,SA", "i,m"],
    ["Oreka eta txahalak", "OR,TX", "o,i"], ["Amaierako luzaketa", "IZ,AL,GE,TX,BU", "l"],
  ],
  bizkarra: [
    ["Berotzea", "GE,GB,SO,AL", "m"], ["Bizkar-mugikortasuna", "GE,GB", "m,l"], ["Bizkar-indarra", "GE,GB", "i"],
    ["Egonkortasuna", "SA,GE", "i"], ["Ipurmasailak", "IP", "i"], ["Aldakak", "AL", "m,l,i"],
    ["Sorbaldak eta goi-bizkarra", "GB,SO,BU", "m,l,i"], ["Amaierako luzaketa", "GE,AL,IZ", "l"],
  ],
  lepoa: [
    ["Berotzea", "SO,GB,LE", "m"], ["Lepoa", "LE", "m,l,i"], ["Lepoa eta postura", "LE,GB", "i,m,l"],
    ["Sorbaldak", "SO,BE", "i,l"], ["Goi-bizkarra", "GB,BU", "m,l,i"], ["Bularra eta besoak", "BU,BE", "i,l"],
    ["Postura eta gerria", "GE,SA,IP", "i,m"], ["Amaierako luzaketa", "SO,BU,GB,LE", "l"],
  ],
  hankak: [
    ["Berotzea", "AL,OK,OR,IZ", "m"], ["Aldaka-mugikortasuna", "AL", "m,l"], ["Izterrak", "IZ,BL", "i"],
    ["Izterrak eta belaunak", "IZ,BL,IP", "i"], ["Ipurmasailak eta aldakak", "IP,AL", "i"], ["Txahalak eta oreka", "TX,OR,OK", "i,o"],
    ["Aldaka-egonkortasuna", "AL,IP", "i,o"], ["Amaierako luzaketa", "IZ,TX,AL", "l"],
  ],
  oreka: [
    ["Berotzea", "AL,OK,SO,GB", "m"], ["Oreka", "OR", "o"], ["Oreka eta txahalak", "OR,TX", "o,i"],
    ["Hankak", "IZ,BL", "i"], ["Aldakak", "AL,IP", "i,m"], ["Sorbaldak eta bizkarra", "SO,GB,GE", "m,l"],
    ["Postura", "GE,GB,BU", "i,m"], ["Amaierako luzaketa", "IZ,AL,TX,GE", "l"],
  ],
};
const PROFILAK_ZERRENDA = {};
for (const k in PROFILAK) PROFILAK_ZERRENDA[k] = PROFILAK[k].map(([izena, ar, mo]) => ({ izena, arloak: ar.split(","), motak: mo.split(",").map((m) => MOTA_LABURRA[m]) }));

function hurbildu5(s) { return Math.round(s / 5) * 5; }
function egokiaDa(e, taldea, zorua) {
  if (e.lurra && !zorua) return false;            // zoruko ariketak (etzan/belauniko) desaktibatuta
  if (e.inpaktua && taldea >= 3) return false;    // 60+: inpakturik ez
  return e.zaila <= GEHIENEZKO_ZAILA[taldea];
}

// mes: 1..6 | egun: 1..31 | aukerak: { arloa, adina, zorua }  ->  [{id, segundoak, txanda}] (8 elementu)
function sortuEguna(mes, egun, aukerak) {
  const arloa = (aukerak && PROFILAK_ZERRENDA[aukerak.arloa]) ? aukerak.arloa : "orokorra";
  const taldea = adinTaldea((aukerak && aukerak.adina) || 40);
  const maila = (aukerak && aukerak.maila) || mailaHilabetea(mes);
  const maxZ = Math.min(maila, GEHIENEZKO_ZAILA[taldea]);
  const lehenHil = (mes - 1) % 2 === 0;
  const n = (mes - 1) * EGUNAK_HILABETEKO + (egun - 1);
  const p = n / (HILABETEAK_GUZTIRA * EGUNAK_HILABETEKO);
  const erabiliak = new Set();
  const zorua = (aukerak && typeof aukerak.zorua === "boolean") ? aukerak.zorua : taldea < 4;
  const egokiak = EGIKARI_ZERRENDA.filter((e) => egokiaDa(e, taldea, zorua));
  const mailaz = egokiak.filter((e) => e.zaila <= maxZ);   // intentsitate-mailaren gehieneko zailtasuna
  const sortu = (aurkitu, zabala) => (zabala ? egokiak : mailaz).filter((e) => !erabiliak.has(e.id) && aurkitu(e));
  return PROFILAK_ZERRENDA[arloa].map((txanda, i) => {
    const bat = (e) => e.arloak.some((a) => txanda.arloak.includes(a));
    const mota = (e) => txanda.motak.includes(e.mota);
    let kand = [];
    const saiakerak = [[(e) => bat(e) && mota(e), false], [(e) => bat(e) && mota(e), true], [bat, false], [bat, true], [mota, true], [() => true, true]];
    for (const [f, z] of saiakerak) { kand = sortu(f, z); if (kand.length) break; }
    // maila barruko lehen hilabetean tarte zabalagoa, bigarrenean zorrotzagoa (indarra soilik)
    const tarte = kand.filter((e) => e.mota !== "indarra" || e.zaila === maxZ || (lehenHil && e.zaila === maxZ - 1));
    if (tarte.length >= 3) kand = tarte;
    const e = kand[(egun - 1 + i * 2 + (mes - 1) * 5) % kand.length];
    erabiliak.add(e.id);
    let base = e.mota === "indarra" ? (e.eutsi ? 30 : 35) : 30;
    const gehigarria = Math.round(p * 10) + (maila - 1) * 5;
    let seg = hurbildu5(base * ADINA_FAKTOREA[taldea] + gehigarria);
    seg = Math.max(25, Math.min(e.mota === "indarra" ? 55 : 50, seg));
    return { id: e.id, segundoak: seg, txanda: txanda.izena };
  });
}

/* ---------- Mezu motibatzaileak ---------- */
const MEZUAK = [
  "Gaur ez dago aitzakiarik. Gaur da eguna.",
  "Egunero %1 hobeto. Horrela eraldatzen da gorputza.",
  "Gorputza ariketa egitean aldatzen da, ez pentsatzean.",
  "Konstantea izatea ez da gogorra: ohitura da.",
  "Hasteko ez duzu sentitu behar. Hasi, eta gero sentituko duzu.",
  "Atzoko zu baino hobeto: hori da helburu bakarra.",
  "Minutu hauek zureak dira. Aprobetxatu.",
  "Zer da zailagoa: hastea ala gero damutzea? Hasi.",
  "Gaurko saioa etorkizuneko zuretzako inbertsioa da.",
  "Eraldatzea ez da bat-batekoa. Egunero egiten da.",
  "Erritmoa zuk jartzen duzu. Gelditu gabe.",
  "Ez duzu perfektua izan behar. Hasi besterik ez.",
  "Indarra irabazi egiten da, ez da oparitzen.",
  "Zure gorputza gai da. Utzi frogatzen.",
  "Pausoz pauso, baina beti aurrera.",
  "Gaur egiten duzuna bihar nabarituko duzu.",
  "Oraindik ez zaude lekuan. Baina hurbiltzen ari zara.",
  "Disziplina motibazioa baino gehiago irauten du.",
  "Ariketa bakoitza boto bat da, nahi duzun zuren alde.",
  "Egunak ez dira berdinak. Saioak, bai: bete ezazu.",
  "Pixka bat gehiago gaur ere. Horrela eraikitzen da.",
  "Amaitzean ez duzu damutuko. Seguru.",
  "Kalitatea, erregulartasuna eta pazientzia. Hirurak behar dira.",
  "Zure gorputza zaintzea ez da luxua: beharra da.",
];
const AMAIERAK = [
  "Gaur zeuk irabazi duzu.", "Beste egun bat poltsikoan.", "Hori da erregulartasuna.", "Zure gorputzak eskertuko dizu.",
  "Ondo egina. Bihar, gehiago.", "Ez da erraza, baina egin duzu.", "Beste pauso bat aurrera.", "Hori da jarrera.",
];
const AHOLKUAK = [
  "Edan ur pixka bat entrenatu aurretik eta ondoren.",
  "Mina sentitzen baduzu, gelditu. Luzaketak tentsioa sortzen du, ez mina.",
  "Arnasa ez eten: hartu sudurretik eta bota ahotik astiro.",
  "Kalitatea abiadura baino garrantzitsuagoa da: mugimendu geldoak eta kontrolatuak.",
  "Luzaketetan, eutsi mugimenduari eta ez egin saltoka.",
  "Sabela apur bat estututa mantentzeak bizkarra babesten du ariketa gehienetan.",
  "Zutik zaudenean, sorbaldak atzera eta beherantz, lepoa luze.",
  "Ordu luzez eserita bazaude, jaiki eta luzatu ordu betean behin.",
  "Erregulartasunak intentsitateak baino gehiago laguntzen du.",
  "Lo ondo egitea berreskuratzearen parte da.",
  "Oreka lantzean, euskarri bat izan beti hurbil.",
  "Eguneroko ibilaldi labur batek asko laguntzen du, ariketak ordezkatu gabe osatzen ditu.",
];

/* ---------- Eguneroko erronkak (60 urtetik beherakoentzat) ---------- */
const ERRONKA_URRATSAK = [5000, 6000, 7000, 8000];
// [testua, id, zergatik]
const ERRONKA_ohiturak = [
  ["Edan 2 litro ur", "ur", "Giharrak eta artikulazioak hobeto mugitzen dira."], ["Igo eskailerak igogailurik gabe", "eskailerak", "Hankak eta bihotza indartzen ditu."],
  ["Jaiki eta ibili 5 minutuz, 4 aldiz", "mugitu", "Eserita luzaro egoteak bizkarra gogortzen du."], ["Egin 3 arnasketa sakon saio, minutu bana", "arnasa", "Lasaitzen du eta bizkarra askatzen."],
  ["Ez egon ordubete baino gehiago eserita", "eserita", "Etenaldi txikiek bizkarra zaintzen dute."], ["Atera 10 minutu kanpora", "kanpoan", "Eguzkiak hezurrak indartzen ditu eta aldartea hobetzen."],
  ["Afaldu arin eta lasai", "afaria", "Lo hobea egingo duzu, gorputza hobeto berreskuratzen da."], ["Lo egin 7 ordu gaur gauean", "loa", "Gorputza lo egiten ari dela berreskuratzen da."],
];
function erronkaMiniak(maila) {
  const k = maila;
  return [
    [`Egin ${15 + 5 * k} makurdura egunean`, "makurdura", "Hanken eta ipurmasailen indarra."],
    [`Egin ${8 + 4 * k} horma-flexio`, "flexioak", "Besoak, bularra eta sorbaldak indartzen ditu."],
    [`Oreka ${20 + 10 * k} segundo hanka bakoitzean`, "oreka", "Erorketak saihesteko eta oreka hobetzeko."],
    [`Egin ${10 + 5 * k} orkatila-altxaketa`, "orkatilak", "Orkatilak eta txonkak sendotzen ditu."],
    [`Horma-eserialdia ${30 + 15 * k} segundo`, "horma", "Izterrak indartzen ditu belaunak zamatu gabe."],
    ["3 minutuko luzaketa lotara joan aurretik", "luzaketa", "Gihar-tentsioa kentzen du eta loa errazten."],
  ];
}
// eguna: egun-zenbakia (epoch egunak), maila: 1..3  ->  3 erronka { id, izena, zergatik, xp }
function eguneanErronkak(egunZenbakia, maila) {
  const d = egunZenbakia;
  const urratsak = ERRONKA_URRATSAK[d % ERRONKA_URRATSAK.length] + (maila - 1) * 2000;
  const oh = ERRONKA_ohiturak[(d * 3 + 1) % ERRONKA_ohiturak.length];
  const mi = erronkaMiniak(maila)[(d * 5 + 2) % 6];
  return [
    { id: "urratsak", izena: `Ibili ${urratsak.toLocaleString("eu-ES")} urrats`, zergatik: "Bihotza eta zirkulazioa zaintzen ditu.", xp: 20 },
    { id: "o-" + oh[1], izena: oh[0], zergatik: oh[2], xp: 15 },
    { id: "e-" + mi[1], izena: mi[0], zergatik: mi[2], xp: 15 },
  ];
}
const XP_SAIOA = 60;
const XP_BONUSA = 25;
const MAILA_XP = [
  { xp: 0, izena: "Hasiberria" }, { xp: 150, izena: "Konstantea" }, { xp: 400, izena: "Indartsua" },
  { xp: 800, izena: "Sendoa" }, { xp: 1500, izena: "Eraldatua" },
];
