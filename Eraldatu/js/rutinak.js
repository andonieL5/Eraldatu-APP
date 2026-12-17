/* ======================================================================
   ERALDATU · rutinak.js
   Ariketen katalogoa, mailak eta eguneko plana sortzeko logika.
   ====================================================================== */

const MAILAK = [
  { id: 1, izena: "Hasiera", osoa: "Hasiera maila", deskribapena: "Leuna eta lasaia: gorputza berotzeko.", hilabeteak: [1, 2] },
  { id: 2, izena: "Ertaina", osoa: "Ertaina maila", deskribapena: "Pixka bat gehiago: indarra irabazten.", hilabeteak: [3, 4] },
  { id: 3, izena: "Zaila", osoa: "Zaila maila", deskribapena: "Indartsu eta seguru: azken pausoa.", hilabeteak: [5, 6] },
];

const EGUNAK_HILABETEKO = 31;
const HILABETEAK_GUZTIRA = 6;

// aldeak: true  -> iraupenaren erdian aldea aldatzeko abisua ematen da
// base / max   -> segundoak (egunez egun pixkanaka igotzen dira)
const EGIKARIAK = {
  /* ---------- Berotzea ---------- */
  "dynamic-chest-stretch-male": {
    gif: "dynamic-chest-stretch-male.gif", izena: "Besoak zabaldu", mota: "Berotzea", base: 30, max: 45,
    jarrera: "Zutik, hanken artean sorbaldaren zabalera, bizkarra zuzen.",
    pausoak: ["Besoak sorbaldaren altueran aurrean elkartu.", "Poliki-poliki alboetara zabaldu, bularra irekiz.", "Berriro aurrera ekarri eta errepikatu, erritmo lasaian."],
    aholkua: "Arnasa hartu besoak zabaltzean eta bota elkartzean."
  },
  "posterior-step-to-overhead-reach": {
    gif: "posterior-step-to-overhead-reach.gif", izena: "Atzera pausoa eta besoak gora", mota: "Berotzea", base: 30, max: 45, aldeak: true,
    jarrera: "Zutik, oinak elkarrekin, besoak gorputzaren alboan.",
    pausoak: ["Hanka bat atzera eraman eta, aldi berean, besoak buru gainera luzatu.", "Hasierako postura itzuli poliki.", "Beste hankarekin errepikatu eta txandakatu."],
    aholkua: "Orekarik ez baduzu, eutsi aulki bati eskuarekin."
  },
  "wrist-circles": {
    gif: "wrist-circles.gif", izena: "Eskumuturren biraketak", mota: "Berotzea", base: 30, max: 40, aldeak: true,
    jarrera: "Zutik edo eserita, besoak aurrean pixka bat tolestuta.",
    pausoak: ["Eskumuturrekin zirkulu leun eta zabalak marraztu.", "Erdia igarota, norabidea aldatu.", "Soilik eskumuturrak mugitu, besoak geldi."],
    aholkua: "Mugimendua lasaia izan dadila; ez da lasterketa bat."
  },
  "ankle-circles": {
    gif: "ankle-circles.gif", izena: "Orkatilen biraketak", mota: "Berotzea", base: 30, max: 40, aldeak: true,
    jarrera: "Zutik, aulki bati edo horma bati heldu oreka izateko.",
    pausoak: ["Oin bat lurretik pixka bat altxatu.", "Orkatilarekin zirkulu leunak egin.", "Erdian, beste oinarekin errepikatu."],
    aholkua: "Orekarik gabe sentitzen bazara, eseri eta egin eserita."
  },
  "standing-pelvic-tilt": {
    gif: "standing-pelvic-tilt.gif", izena: "Pelbisa zutik mugitu", mota: "Berotzea", base: 30, max: 45,
    jarrera: "Zutik, oinak sorbaldaren zabaleran, belaunak apur bat tolestuta.",
    pausoak: ["Ipurmasailak leunki estutu eta pelbisa aurrera eraman.", "Gerria zuzentzen sentituko duzu.", "Askatu poliki eta errepikatu."],
    aholkua: "Mugimendu txikia da; ez behartu."
  },

  /* ---------- Lepoa ---------- */
  "neck-side-stretch": {
    gif: "neck-side-stretch.gif", izena: "Lepoa albora luzatu", mota: "Lepoa", base: 30, max: 40, aldeak: true,
    jarrera: "Eseri edo zutik, bizkarra zuzen, sorbaldak erlaxatuta.",
    pausoak: ["Burua albo batera makurtu, belarria sorbaldarantz hurbilduz.", "Sorbalda beherantz erlaxatu eta lepoaren alde luzatua sentitu.", "Mantendu arnasa lasai hartuz eta beste aldera aldatu."],
    aholkua: "Ez tiratu eskuekin eta ez egin inoiz mina."
  },
  "side-push-neck-stretch": {
    gif: "side-push-neck-stretch.gif", izena: "Lepoa eskuz lagunduta luzatu", mota: "Lepoa", base: 30, max: 40, aldeak: true,
    jarrera: "Zutik, oinak sorbaldaren zabaleran, bizkarra zuzen.",
    pausoak: ["Eskuak buruaren atzean elkarlotu, ukondoak zabalik.", "Burua poliki albo batera makurtu, eskuen pisu leunarekin.", "Luzaketa atsegina mantendu eta aldea aldatu."],
    aholkua: "Hozka edo mina sentitzen baduzu, arindu presioa berehala."
  },

  /* ---------- Sorbaldak eta besoak (luzaketak) ---------- */
  "rear-deltoid-stretch": {
    gif: "rear-deltoid-stretch.gif", izena: "Atzeko sorbalda luzatu", mota: "Sorbaldak", base: 30, max: 40, aldeak: true,
    jarrera: "Zutik, bizkarra zuzen.",
    pausoak: ["Beso bat bularraren aurretik zeharka luzatu.", "Beste besoarekin leunki bularrerantz hurbildu.", "Mantendu eta aldea aldatu."],
    aholkua: "Sorbaldak behean mantendu, belarrietatik urrun."
  },
  "triceps-stretch": {
    gif: "triceps-stretch.gif", izena: "Besoaren atzealdea luzatu", mota: "Besoak", base: 30, max: 40, aldeak: true,
    jarrera: "Zutik edo eserita, bizkarra zuzen.",
    pausoak: ["Beso bat tolestu eta eskua bizkarrera eraman, ukondoa gorantz.", "Beste eskuarekin ukondoa leunki sakatu.", "Mantendu eta aldea aldatu."],
    aholkua: "Lepoa luzea eta burua zuzen."
  },
  "overhead-triceps-stretch": {
    gif: "overhead-triceps-stretch.gif", izena: "Beso bat buru gainetik luzatu", mota: "Besoak", base: 30, max: 40, aldeak: true,
    jarrera: "Zutik, hanka zabalera sorbaldaren neurrikoa.",
    pausoak: ["Beso bat buru gainera eraman eta ukondoa tolestu.", "Beste eskuarekin ukondoari eutsi eta leunki atzerantz sakatu.", "Mantendu eta aldea aldatu."],
    aholkua: "Ez makurtu gerria; bizkarra zuzen."
  },
  "standing-lateral-stretch": {
    gif: "standing-lateral-stretch.gif", izena: "Alboko luzaketa zutik", mota: "Bizkarra", base: 30, max: 45, aldeak: true,
    jarrera: "Zutik, oinak sorbaldaren zabaleran.",
    pausoak: ["Beso bat gora luzatu.", "Gorputza kontrako aldera makurtu, alboa luzatuz.", "Mantendu arnasa hartuz eta aldea aldatu."],
    aholkua: "Aurrera edo atzera ez makurtu; alboan soilik."
  },

  /* ---------- Besoen indarra (zailtasun-katea) ---------- */
  "push-up-wall": {
    gif: "push-up-wall.gif", izena: "Horma-flexioak", mota: "Besoak", base: 30, max: 50,
    jarrera: "Horma aurrean zutik, beso-luzera inguruko distantziara.",
    pausoak: ["Esku-palmak horman jarri, sorbaldaren altueran.", "Ukondoak tolestu eta bularra hormara hurbildu.", "Besoak luzatu eta hasierara itzuli, poliki."],
    aholkua: "Gorputza lerro zuzenean; ez makurtu gerritik."
  },
  "push-up-wall-v-2": {
    gif: "push-up-wall-v-2.gif", izena: "Horma-flexioak (aldaera)", mota: "Besoak", base: 30, max: 50,
    jarrera: "Horma aurrean zutik, oinak pixka bat urrunago.",
    pausoak: ["Esku-palmak horman jarri.", "Ukondoak tolestu eta gorputza hormara hurbildu.", "Besoak luzatu eta errepikatu erritmo lasaian."],
    aholkua: "Arnasa hartu jaisterakoan, bota igotzean."
  },
  "incline-push-up": {
    gif: "incline-push-up.gif", izena: "Flexio makurtuak (euskarri baten gainean)", mota: "Besoak", base: 30, max: 50,
    jarrera: "Esku biak aulki sendo baten edo mahai-ertz sendo baten gainean.",
    pausoak: ["Gorputza lerro zuzenean mantendu, oinak atzera.", "Ukondoak tolestu eta bularra euskarrira hurbildu.", "Bultzatu eta besoak luzatu."],
    aholkua: "Euskarriak ez du irristatu behar: begiratu ondo."
  },
  "kneeling-push-up-male": {
    gif: "kneeling-push-up-male.gif", izena: "Flexioak belauniko", mota: "Besoak", base: 30, max: 50,
    jarrera: "Lau hankatan, belaunak koltxoneta batean, eskuak sorbaldaren azpian.",
    pausoak: ["Gorputza belaunetatik bururaino lerro zuzenean jarri.", "Ukondoak tolestu eta bularra lurrera hurbildu.", "Besoak luzatu poliki."],
    aholkua: "Sabela apur bat estutu, gerria erori gabe."
  },

  /* ---------- Sabela (zailtasun-katea) ---------- */
  "pelvic-tilt": {
    gif: "pelvic-tilt.gif", izena: "Pelbisa makurtu etzanda", mota: "Sabela", base: 30, max: 45,
    jarrera: "Bizkarraz etzan, belaunak tolestuta eta oinak lurrean.",
    pausoak: ["Sabela barrurantz eraman eta gerria lurrera leunki sakatu.", "Segundo batzuk eutsi.", "Askatu eta errepikatu poliki."],
    aholkua: "Arnasa ez eten; mugimendu txikia da."
  },

  /* ---------- Hankak (zailtasun-katea) ---------- */
  "bodyweight-standing-calf-raise": {
    gif: "bodyweight-standing-calf-raise.gif", izena: "Orkatilak altxatu", mota: "Hankak", base: 30, max: 50,
    jarrera: "Zutik, aulki bati edo horma bati heldu.",
    pausoak: ["Behatzen puntan poliki altxatu.", "Segundo batez eutsi.", "Poliki jaitsi."],
    aholkua: "Orekarik ez baduzu, eutsi indarrez euskarriari."
  },
  "squat-to-overhead-reach": {
    gif: "squat-to-overhead-reach.gif", izena: "Makurdura eta besoak gora", mota: "Hankak", base: 30, max: 50,
    jarrera: "Zutik, oinak sorbaldaren zabaleran.",
    pausoak: ["Ipurdia atzerantz eraman, belaunak tolestuz (ahal duzun neurrian).", "Zutitu eta besoak gora luzatu.", "Poliki jaitsi eta errepikatu."],
    aholkua: "Belaunak oinen norabidean; ez sartu barrurantz."
  },
  "forward-lunge-male": {
    gif: "forward-lunge-male.gif", izena: "Aurrerako zantzoa", mota: "Hankak", base: 30, max: 50, aldeak: true,
    jarrera: "Zutik, eskuak gerrian.",
    pausoak: ["Aurrera urrats luzea eman.", "Bi belaunak tolestu, atzekoa lurra ukitu gabe.", "Atzera bultzatu eta beste hankarekin egin."],
    aholkua: "Aurreko belauna ez da oinaren aurretik pasatu behar."
  },
  "walking-lunge": {
    gif: "walking-lunge.gif", izena: "Zantzo ibiliak", mota: "Hankak", base: 30, max: 50,
    jarrera: "Zutik, eskuak gerrian, espazio libre bat aurrean.",
    pausoak: ["Aurrera urrats luzea eman eta belaunak tolestu.", "Atzeko hankarekin aurrera pasa, beste zantzo bat eginez.", "Txandakatu poliki."],
    aholkua: "Hasieran urrats txikiak; azkenean zabaldu."
  },

  /* ---------- Ipurmasailak eta bizkar-gerria (zailtasun-katea) ---------- */
  "pelvic-tilt-into-bridge": {
    gif: "pelvic-tilt-into-bridge.gif", izena: "Pelbisa eta zubi leuna", mota: "Ipurmasailak", base: 30, max: 45,
    jarrera: "Bizkarraz etzan, belaunak tolestuta eta oinak lurrean.",
    pausoak: ["Gerria lurrera sakatu.", "Ipurdia pixka bat altxatu, zubi leun bat eginez.", "Poliki jaitsi, orno bat bestearen ondoren."],
    aholkua: "Gora igotzean ipurmasailak estutu."
  },
  "lower-back-curl": {
    gif: "lower-back-curl.gif", izena: "Bizkar-gerria leunki altxatu", mota: "Bizkarra", base: 30, max: 40,
    jarrera: "Sabelaz etzan, besoak gorputzaren alboan edo eskuak bizkarrean.",
    pausoak: ["Bularra eta burua lurretik pixka bat altxatu.", "Bizkar-gerriko giharrak aktibatu.", "Poliki jaitsi eta errepikatu."],
    aholkua: "Oso gutxi altxatu; ez da atzerantz makurtzea."
  },
  "low-glute-bridge-on-floor": {
    gif: "low-glute-bridge-on-floor.gif", izena: "Ipurmasail-zubia", mota: "Ipurmasailak", base: 30, max: 50,
    jarrera: "Bizkarraz etzan, belaunak tolestuta, oinak lurrean.",
    pausoak: ["Ipurdia altxatu gorputza lerro zuzenean jarri arte.", "Segundo batez eutsi.", "Poliki jaitsi."],
    aholkua: "Oinekin bultzatu eta ipurmasailak estutu."
  },
  "side-hip-abduction": {
    gif: "side-hip-abduction.gif", izena: "Alboko hanka-altxaketa", mota: "Aldakak", base: 30, max: 50, aldeak: true,
    jarrera: "Aldean etzan, ukondoaren gainean, gorputza lerro zuzenean.",
    pausoak: ["Goiko hanka luze poliki altxatu, aldakak finko.", "Segundo batez eutsi.", "Jaitsi kontrolatuta eta errepikatu; erdian aldea aldatu."],
    aholkua: "Aldakak ez atzera erori."
  },
  "glute-bridge-march": {
    gif: "glute-bridge-march.gif", izena: "Zubia ibilaldiarekin", mota: "Ipurmasailak", base: 30, max: 50, aldeak: true,
    jarrera: "Zubi-posturan, ipurdia altxatuta.",
    pausoak: ["Belauna bularrerantz altxatu, ipurdia jaitsi gabe.", "Hanka itzuli eta beste hankarekin egin.", "Pelbisa gelditu."],
    aholkua: "Mugimendu geldoa eta kontrolatua."
  },
  "single-leg-bridge-with-outstretched-leg": {
    gif: "single-leg-bridge-with-outstretched-leg.gif", izena: "Zubia hanka bat luzatuta", mota: "Ipurmasailak", base: 30, max: 45, aldeak: true,
    jarrera: "Bizkarraz etzan, belaunak tolestuta.",
    pausoak: ["Hanka bat luze altxatu.", "Beste hankarekin bultzatu ipurdia altxatuz.", "Poliki jaitsi eta erdian aldea aldatu."],
    aholkua: "Gogorregia bada, bi hankekin egin."
  },

  /* ---------- Amaierako luzaketak ---------- */
  "iron-cross-stretch": {
    gif: "iron-cross-stretch.gif", izena: "Bizkarrezurra biratu etzanda", mota: "Luzaketa", base: 30, max: 45, aldeak: true,
    jarrera: "Bizkarraz etzan, besoak gurutze moduan zabalduta.",
    pausoak: ["Hanka bat kontrako aldera zeharka eraman.", "Sorbaldak lurrean mantendu.", "Eutsi eta aldatu aldea."],
    aholkua: "Arnasa sakon hartu; bihurdura geldoan nabarituko duzu."
  },
  "sphinx": {
    gif: "sphinx.gif", izena: "Esfinge luzaketa", mota: "Luzaketa", base: 30, max: 45,
    jarrera: "Sabelaz etzan, ukondoak sorbalden azpian.",
    pausoak: ["Bularra pixka bat altxatu, sorbaldak beherantz.", "Sabela lurrean utzi.", "Arnasa sakon hartu."],
    aholkua: "Gerrian hozka nabaritzen baduzu, jaitsi apur bat."
  },
  "rocking-frog-stretch": {
    gif: "rocking-frog-stretch.gif", izena: "Igel luzaketa", mota: "Luzaketa", base: 30, max: 45,
    jarrera: "Lau hankatan, belaunak zabalduta.",
    pausoak: ["Ipurdia poliki atzera eraman, orkatiletara.", "Aurrera itzuli lasai.", "Mugimendu leuna errepikatu."],
    aholkua: "Belaunetan mina sentitzen baduzu, jarri toalla bat azpian."
  },
  "spine-stretch": {
    gif: "spine-stretch.gif", izena: "Bizkarrezur luzaketa eserita", mota: "Luzaketa", base: 30, max: 45,
    jarrera: "Lurrean eseri, hankak aurrera luzatuta.",
    pausoak: ["Besoak aurrera luzatu.", "Bizkarra poliki biribildu eta aurrera makurtu.", "Eutsi eta poliki zuzendu."],
    aholkua: "Behartu gabe; hankak apur bat tolestu daitezke."
  },
  "hamstring-stretch": {
    gif: "hamstring-stretch.gif", izena: "Izterrondoa luzatu etzanda", mota: "Luzaketa", base: 30, max: 45, aldeak: true,
    jarrera: "Bizkarraz etzan.",
    pausoak: ["Hanka bat altxatu eta eskuekin izterretik heldu.", "Poliki bularrerantz hurbildu.", "Eutsi eta aldea aldatu."],
    aholkua: "Burua eta sorbaldak erlaxatuta lurrean."
  },
  "leg-up-hamstring-stretch": {
    gif: "leg-up-hamstring-stretch.gif", izena: "Izterrondoa luzatu hanka gora", mota: "Luzaketa", base: 30, max: 45, aldeak: true,
    jarrera: "Bizkarraz etzan, beste hanka tolestuta.",
    pausoak: ["Hanka bat gora luzatu.", "Eskuekin leunki heldu eta gorputzerantz hurbildu.", "Eutsi eta aldatu."],
    aholkua: "Belauna ez da zertan guztiz luzatu behar."
  },
  "seated-glute-stretch": {
    gif: "seated-glute-stretch.gif", izena: "Ipurmasaila luzatu eserita", mota: "Luzaketa", base: 30, max: 45, aldeak: true,
    jarrera: "Lurrean eseri, belaunak tolestuta eta eskuak lurrean.",
    pausoak: ["Oin bat kontrako belaunaren gainean jarri.", "Bizkarra zuzen mantenduta, gorputza apur bat aurrera makurtu.", "Eutsi ipurmasailean luzaketa nabaritu arte eta aldea aldatu."],
    aholkua: "Bizkarra ez biribildu; luzaketa ipurmasailean sentitu behar da."
  },
  "seated-piriformis-stretch": {
    gif: "seated-piriformis-stretch.gif", izena: "Aldaka luzatu aulkian", mota: "Luzaketa", base: 30, max: 45, aldeak: true,
    jarrera: "Aulki sendo batean eseri, bizkarra zuzen.",
    pausoak: ["Oin bat kontrako belaunaren gainean jarri.", "Bizkarra zuzen mantenduta, aurrera makurtu poliki.", "Eutsi eta aldatu."],
    aholkua: "Luzaketa ipurmasailean nabarituko duzu."
  },
  "butterfly-yoga-pose": {
    gif: "butterfly-yoga-pose.gif", izena: "Tximeleta luzaketa", mota: "Luzaketa", base: 30, max: 45,
    jarrera: "Lurrean eseri, oin-zolak elkartuta eta belaunak zabalduta.",
    pausoak: ["Oinei heldu.", "Bizkarra zuzen mantendu eta pixka bat aurrera makurtu.", "Belaunak lurrerantz jaisten utzi, behartu gabe."],
    aholkua: "Izterren barrualdean luzaketa lasaia nabarituko duzu."
  },
  "calf-stretch-with-hands-against-wall": {
    gif: "calf-stretch-with-hands-against-wall.gif", izena: "Txahalak luzatu horman", mota: "Luzaketa", base: 30, max: 45, aldeak: true,
    jarrera: "Horma aurrean zutik, eskuak horman.",
    pausoak: ["Hanka bat atzera eraman, orpoa lurrean.", "Aurreko belauna tolestu eta gorputza hormara hurbildu.", "Eutsi eta aldatu."],
    aholkua: "Atzeko orpoa ez altxatu."
  },
  "lying-side-quads-stretch": {
    gif: "lying-side-quads-stretch.gif", izena: "Izterrak luzatu aldean etzanda", mota: "Luzaketa", base: 30, max: 45, aldeak: true,
    jarrera: "Aldean etzan, burua besoaren gainean.",
    pausoak: ["Goiko hankaren oinari heldu eta ipurmasailerantz hurbildu.", "Belaunak elkarrengandik hurbil mantendu.", "Eutsi eta aldea aldatu."],
    aholkua: "Ez tiratu indarrez; luzaketa atsegina izan behar da."
  },
  "seated-lower-back-stretch": {
    gif: "seated-lower-back-stretch.gif", izena: "Gerria luzatu aulkian", mota: "Luzaketa", base: 30, max: 45, aldeak: true,
    jarrera: "Aulkian eseri, bizkarra zuzen.",
    pausoak: ["Beso bat gora luzatu.", "Gorputza alboko batera makurtu eta bihurdura leun bat egin.", "Eutsi eta aldea aldatu."],
    aholkua: "Beti poliki; ez egin bat-bateko mugimendurik."
  },

  /* ---------- Fisioterapia: funtzionala, belauna, orkatila, lumbarra ---------- */
  "potty-squat": {
    gif: "potty-squat.gif", izena: "Makurdura funtzionala", mota: "Hankak", base: 30, max: 50,
    jarrera: "Zutik, oinak sorbaldaren zabaleran, besoak aurrera luzatuta.",
    pausoak: ["Ipurdia atzerantz eraman, aulki batera eseriko bazina bezala.", "Belaunak poliki tolestu, bizkarra zuzen eta orpoak lurrean.", "Hanken indarrarekin zutitu."],
    aholkua: "Belaunak oinen norabidean; mina sentitzen baduzu, tolestu gutxiago."
  },
  "split-squats": {
    gif: "split-squats.gif", izena: "Zantzo estatikoa", mota: "Hankak", base: 30, max: 50, aldeak: true,
    jarrera: "Zutik, hanka bat aurrean eta bestea atzean, oin biak aurrerantz.",
    pausoak: ["Gorputz-enborra zuzen mantenduta, belaunak tolestu eta zuzen behera jaitsi.", "Atzeko belauna lurrera hurbildu, ukitu gabe.", "Hanken indarrarekin igo. Erdian aldea aldatu."],
    aholkua: "Orekarik ez baduzu, eutsi aulki bati eskuarekin."
  },
  "standing-single-leg-curl": {
    gif: "standing-single-leg-curl.gif", izena: "Belaun-flexioa zutik", mota: "Izterrondoak", base: 30, max: 50, aldeak: true,
    jarrera: "Zutik, aulki bati edo horma bati heldu.",
    pausoak: ["Hanka bat tolestu eta orpoa ipurmasailerantz altxatu.", "Izterra geldi mantendu: belaunetik soilik mugitu.", "Poliki jaitsi. Erdian aldea aldatu."],
    aholkua: "Mugimendu geldoa; ez egin bultzadarik."
  },
  "one-leg-floor-calf-raise": {
    gif: "one-leg-floor-calf-raise.gif", izena: "Txahal-altxaketa hanka batean", mota: "Txahalak", base: 30, max: 50, aldeak: true,
    jarrera: "Zutik hanka batean, eskuarekin euskarri bati heldu.",
    pausoak: ["Behatzen puntan poliki altxatu.", "Segundo batez eutsi.", "Poliki jaitsi. Erdian aldea aldatu."],
    aholkua: "Orkatila zuzen mantendu; ez makurtu kanporantz."
  },
  "standing-calf-raise-on-a-staircase": {
    gif: "standing-calf-raise-on-a-staircase.gif", izena: "Txahal-altxaketa eskaileran", mota: "Txahalak", base: 30, max: 50,
    jarrera: "Eskailera-mailaren ertzean, behatzak mailan eta orpoak airean; barandari heldu.",
    pausoak: ["Orpoak poliki jaitsi maila azpitik, txahala luzatuz.", "Behatzen puntan goraino altxatu.", "Mugimendu geldoa eta kontrolatua."],
    aholkua: "Beti euskarri batekin."
  },
  "hug-keens-to-chest": {
    gif: "hug-keens-to-chest.gif", izena: "Belaunak bularrera", mota: "Bizkarra", base: 30, max: 45,
    jarrera: "Bizkarraz etzan, belaunak tolestuta.",
    pausoak: ["Belaunak bularrerantz ekarri eta eskuekin heldu.", "Gerria lurrean mantendu eta lasai arnasa hartu.", "Eutsi eta poliki askatu."],
    aholkua: "Burua lurrean utzi; ez tiratu indarrez."
  },
  "one-arm-against-wall": {
    gif: "one-arm-against-wall.gif", izena: "Alboko luzaketa horman", mota: "Bizkarra", base: 30, max: 45, aldeak: true,
    jarrera: "Horman alboan zutik, bizkarra zuzen.",
    pausoak: ["Beso bat gora luzatu eta eskua horman jarri.", "Gorputza poliki albo batera makurtu, bizkar-alboa luzatuz.", "Eutsi eta aldea aldatu."],
    aholkua: "Sorbaldak behean; ez altxatu belarrietarantz."
  },
  "kneeling-lat-stretch": {
    gif: "kneeling-lat-stretch.gif", izena: "Bizkarra luzatu belauniko", mota: "Bizkarra", base: 30, max: 45,
    jarrera: "Lau hankatan, belaunak lurrean.",
    pausoak: ["Besoak aurrera luzatu lurrean.", "Ipurdia orpoetarantz atzeratu, bizkarra luzatuz.", "Eutsi arnasa sakon hartuz."],
    aholkua: "Belaunak min ematen badu, jarri toalla bat azpian."
  },
  "seated-calf-stretch-male": {
    gif: "seated-calf-stretch-male.gif", izena: "Txahala eta izterrondoa luzatu eserita", mota: "Luzaketa", base: 30, max: 45, aldeak: true,
    jarrera: "Lurrean eseri, hanka bat luze eta bestea tolestuta.",
    pausoak: ["Bizkarra zuzen mantenduta, aurrera makurtu.", "Eskuekin oinaren aldera iritsi, ahal duzun arte.", "Eutsi eta aldea aldatu."],
    aholkua: "Belauna apur bat tolestu daiteke."
  },
  "seated-wide-angle-pose-sequence": {
    gif: "seated-wide-angle-pose-sequence.gif", izena: "Izter-barrualdea luzatu", mota: "Luzaketa", base: 30, max: 45,
    jarrera: "Lurrean eseri, hankak zabal-zabalik.",
    pausoak: ["Bizkarra zuzen eta eskuak aurrean.", "Poliki aurrera makurtu, izterren barrualdea luzatuz.", "Eutsi eta poliki zuzendu."],
    aholkua: "Ez behartu; belaunak apur bat tolestu daitezke."
  }
};

/* ---------------------------------------------------------------------
   EGUNEKO PLANA: 8 txanda. Batzuk "hobiak" dira (egunez egun txandakatzen
   dira), beste batzuk "kateak" (zailtasunez gora egiten dute hilabeteka).
   --------------------------------------------------------------------- */
const TXANDAK = [
  { izena: "Berotzea", hobia: ["dynamic-chest-stretch-male", "posterior-step-to-overhead-reach", "standing-pelvic-tilt", "ankle-circles", "wrist-circles"] },
  { izena: "Lepoa", hobia: ["neck-side-stretch", "side-push-neck-stretch"] },
  { izena: "Sorbaldak eta besoak", katea: ["push-up-wall", "push-up-wall-v-2", "incline-push-up", "kneeling-push-up-male"] },
  { izena: "Hankak", katea: ["potty-squat", "squat-to-overhead-reach", "split-squats", "forward-lunge-male", "walking-lunge"] },
  { izena: "Ipurmasailak eta aldakak", katea: ["pelvic-tilt-into-bridge", "low-glute-bridge-on-floor", "side-hip-abduction", "glute-bridge-march", "single-leg-bridge-with-outstretched-leg"] },
  { izena: "Txahalak eta izterrondoak", katea: ["bodyweight-standing-calf-raise", "standing-single-leg-curl", "one-leg-floor-calf-raise", "standing-calf-raise-on-a-staircase"] },
  { izena: "Bizkarra eta sorbaldak", hobia: ["pelvic-tilt", "hug-keens-to-chest", "iron-cross-stretch", "lower-back-curl", "sphinx", "rocking-frog-stretch", "rear-deltoid-stretch", "spine-stretch", "kneeling-lat-stretch", "triceps-stretch", "one-arm-against-wall", "standing-lateral-stretch", "overhead-triceps-stretch", "seated-lower-back-stretch"] },
  { izena: "Amaierako luzaketa", hobia: ["hamstring-stretch", "seated-glute-stretch", "calf-stretch-with-hands-against-wall", "butterfly-yoga-pose", "leg-up-hamstring-stretch", "seated-piriformis-stretch", "lying-side-quads-stretch", "seated-calf-stretch-male", "seated-wide-angle-pose-sequence"] },
];

// Ariketa-mota: errepikapenak (indarra) edo eutsi (luzaketa/mugikortasuna)
const LUZAKETA_IDAK = new Set(["neck-side-stretch","side-push-neck-stretch","rear-deltoid-stretch","triceps-stretch","overhead-triceps-stretch","standing-lateral-stretch","iron-cross-stretch","sphinx","rocking-frog-stretch","spine-stretch","hamstring-stretch","leg-up-hamstring-stretch","seated-glute-stretch","seated-piriformis-stretch","butterfly-yoga-pose","calf-stretch-with-hands-against-wall","lying-side-quads-stretch","seated-lower-back-stretch","hug-keens-to-chest","one-arm-against-wall","kneeling-lat-stretch","seated-calf-stretch-male","seated-wide-angle-pose-sequence"]);
const MUGIKORTASUN_IDAK = new Set(["dynamic-chest-stretch-male","posterior-step-to-overhead-reach","standing-pelvic-tilt","ankle-circles","wrist-circles","pelvic-tilt"]);
for (const id in EGIKARIAK) EGIKARIAK[id].tipoa = LUZAKETA_IDAK.has(id) ? "luzaketa" : MUGIKORTASUN_IDAK.has(id) ? "mugikortasuna" : "indarra";

function hurbildu5(s) { return Math.round(s / 5) * 5; }

// mes: 1..6 | egun: 1..31  ->  [{id, segundoak, txanda}] (8 elementu)
function sortuEguna(mes, egun) {
  const n = (mes - 1) * EGUNAK_HILABETEKO + (egun - 1); // 0..185
  const p = n / (HILABETEAK_GUZTIRA * EGUNAK_HILABETEKO); // 0..<1
  const gehigarria = Math.round(p * 15); // +0..+15 segundo
  return TXANDAK.map((t, i) => {
    let id;
    if (t.katea) {
      let k = Math.min(t.katea.length - 1, Math.floor(p * t.katea.length));
      if (egun % 3 === 0 && k > 0) k--; // hirugarren egun bakoitza leunagoa
      id = t.katea[k];
    } else {
      id = t.hobia[(egun - 1 + i * 2 + (mes - 1) * 3) % t.hobia.length];
    }
    const e = EGIKARIAK[id];
    const seg = Math.min(e.max, hurbildu5(e.base + gehigarria));
    return { id, segundoak: seg, txanda: t.izena };
  });
}

function mailaHilabetea(mes) { return Math.ceil(mes / 2); }
function guztiraSegundoak(plana) { return plana.reduce((a, b) => a + b.segundoak, 0); }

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
];

/* Mezu motibatzaileak (egunero bat, menuan) */
const MEZUAK = [
  "Gaur ere hemen zaude. Hori da garrantzitsuena.",
  "Zure gorputzak egiten duzun guztia eskertzen du.",
  "Pausoz pauso, baina gelditu gabe.",
  "Gaur ere hemen zaude. Ondo ari zara.",
  "Gaurko minutu hauek zure etorkizunerako dira.",
  "Ez da perfektua izan behar. Egin behar da, besterik ez.",
  "Atzoko zu baino hobeto: nahikoa da.",
  "Mugimendua da zure medikurik onena.",
  "Egun txarra baduzu ere, hasi. Gero esango duzu: merezi izan zuen.",
  "Indarra ez da bat-batean agertzen: egunero eraikitzen da.",
  "Zure erritmoa, zure arauak.",
  "Bizkarrak, lepoak eta belaunek eskerrak emango dizkizute.",
  "Konstantzia da sekretu bakarra.",
  "Gaur zure alde egingo duzu zerbait. Hasi dezagun.",
  "Minik gabe, presarik gabe, baina etenik gabe.",
  "Ez duzu motibazioa behar: ohitura bat da. Eta zuk badaukazu.",
  "Ariketa bakoitza aurrerapen bat da.",
  "Gaur zure gorputza indartuko duzu.",
  "Amaitzean hobeto sentituko zara. Beti gertatzen da.",
  "Inbertsio txikia, baina egunero.",
  "Egun bakoitzak balio du.",
  "Hartu arnasa. Hasi. Eta ez pentsatu gehiago.",
  "Gogorra ez da hobea; erregularra bai.",
  "Hemen zaudelako ari zara aurrera.",
  "Zuk badakizu zer egin. Orain egin.",
  "Pixka bat gehiago gaur ere.",
  "Zure fisioa etxean, zure erritmoan.",
  "Zure gorputza ondo zaintzea ere maitasuna da.",
];
const AMAIERAK = [
  "Gaur zeuk irabazi duzu.", "Beste egun bat poltsikoan.", "Hori da erregulartasuna.", "Zure gorputzak eskertuko dizu.",
  "Ondo egina. Bihar, gehiago.", "Ez da erraza, baina egin duzu.", "Pozik egon zaitezke.", "Beste pauso bat aurrera.",
];
