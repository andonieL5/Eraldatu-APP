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
  "close-grip-push-up-on-knees": {
    gif: "close-grip-push-up-on-knees.gif", izena: "Flexio itxiak belauniko", mota: "Besoak", base: 30, max: 50,
    jarrera: "Belauniko, eskuak elkarrengandik hurbil, sorbalden azpian.",
    pausoak: ["Ukondoak gorputzaren ondoan mantendu.", "Poliki jaitsi bularra eskuetara.", "Bultzatu eta besoak luzatu."],
    aholkua: "Besoaren atzealdea lantzen da; mugimendua geldoa."
  },
  "scapula-push-up": {
    gif: "scapula-push-up.gif", izena: "Sorbalda-hezurren mugimendua", mota: "Sorbaldak", base: 30, max: 50,
    jarrera: "Plank-postura, besoak luze; nahi baduzu belaunak lurrean jarri.",
    pausoak: ["Besoak luze mantenduta, bular artea lurrerantz utzi.", "Gero bizkar goikoa gora bultzatu, sorbalda-hezurrak banatuz.", "Mugimendu txikia da; errepikatu astiro."],
    aholkua: "Ukondoak ez tolestu: sorbalda-hezurrak soilik mugitzen dira."
  },

  /* ---------- Sabela (zailtasun-katea) ---------- */
  "pelvic-tilt": {
    gif: "pelvic-tilt.gif", izena: "Pelbisa makurtu etzanda", mota: "Sabela", base: 30, max: 45,
    jarrera: "Bizkarraz etzan, belaunak tolestuta eta oinak lurrean.",
    pausoak: ["Sabela barrurantz eraman eta gerria lurrera leunki sakatu.", "Segundo batzuk eutsi.", "Askatu eta errepikatu poliki."],
    aholkua: "Arnasa ez eten; mugimendu txikia da."
  },
  "quarter-sit-up": {
    gif: "quarter-sit-up.gif", izena: "Sabel-flexio txikia", mota: "Sabela", base: 30, max: 45,
    jarrera: "Bizkarraz etzan, belaunak tolestuta, besoak aurrera luzatuta.",
    pausoak: ["Sorbaldak oso gutxi altxatu lurretik.", "Une batez eutsi.", "Poliki jaitsi eta errepikatu."],
    aholkua: "Lepoa ez tiratu; sabelak egiten du lana."
  },
  "dead-bug": {
    gif: "dead-bug.gif", izena: "Akats hila", mota: "Sabela", base: 30, max: 50,
    jarrera: "Bizkarraz etzan, besoak gora eta belaunak 90 gradutan altxatuta.",
    pausoak: ["Beso bat atzera eta kontrako hanka luzatu, lurra ukitu gabe.", "Hasierara itzuli.", "Beste aldearekin egin eta txandakatu."],
    aholkua: "Gerria beti lurrean; ez altxatu."
  },
  "reverse-crunch": {
    gif: "reverse-crunch.gif", izena: "Alderantzizko sabel-flexioa", mota: "Sabela", base: 30, max: 50,
    jarrera: "Bizkarraz etzan, besoak alboetan, belaunak tolestuta.",
    pausoak: ["Belaunak bularrerantz ekarri, ipurdia lurretik pixka bat altxatuz.", "Poliki jaitsi.", "Errepikatu astiro."],
    aholkua: "Ez abiatu indarrez: mugimendu kontrolatua."
  },
  "crunch-floor": {
    gif: "crunch-floor.gif", izena: "Sabel-flexioa", mota: "Sabela", base: 30, max: 50,
    jarrera: "Bizkarraz etzan, belaunak tolestuta, eskuak sorbalden ondoan.",
    pausoak: ["Sorbaldak lurretik altxatu, sabelak lan eginez.", "Une batez eutsi.", "Poliki jaitsi."],
    aholkua: "Begirada gorantz; ez tiratu lepotik."
  },
  "side-bridge-v-2": {
    gif: "side-bridge-v-2.gif", izena: "Alboko zubia", mota: "Sabela", base: 30, max: 45, aldeak: true,
    jarrera: "Aldean etzan, ukondoa sorbaldaren azpian, hankak luze.",
    pausoak: ["Aldakak lurretik altxatu gorputza lerro zuzenean jarriz.", "Mantendu arnasa hartuz.", "Erdian aldea aldatu."],
    aholkua: "Gogorra egiten bazaizu, belaunak tolestuta egin."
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
  "curtsey-squat": {
    gif: "curtsey-squat.gif", izena: "Erreberentzia-makurdura", mota: "Hankak", base: 30, max: 50, aldeak: true,
    jarrera: "Zutik, oinak sorbaldaren zabaleran, eskuak bularrean.",
    pausoak: ["Hanka bat atzera eta zeharka eraman, kontrakoaren atzean.", "Belaunak tolestu poliki.", "Zutitu eta aldea aldatu."],
    aholkua: "Bizkarra zuzen mantendu eta orekari erreparatu."
  },
  "forward-lunge-male": {
    gif: "forward-lunge-male.gif", izena: "Aurrerako zantzoa", mota: "Hankak", base: 30, max: 50, aldeak: true,
    jarrera: "Zutik, eskuak gerrian.",
    pausoak: ["Aurrera urrats luzea eman.", "Bi belaunak tolestu, atzekoa lurra ukitu gabe.", "Atzera bultzatu eta beste hankarekin egin."],
    aholkua: "Aurreko belauna ez da oinaren aurretik pasatu behar."
  },
  "lunge-with-twist": {
    gif: "lunge-with-twist.gif", izena: "Zantzoa gorputz-biraketarekin", mota: "Hankak", base: 30, max: 50, aldeak: true,
    jarrera: "Zutik, eskuak bularraren aurrean elkarlotuta.",
    pausoak: ["Aurrera zantzoa egin.", "Gorputz-enborra aurreko hankaren aldera biratu.", "Zentrora itzuli eta aldea aldatu."],
    aholkua: "Mugimendu geldoa; bat-bateko biraketarik ez."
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
  }
};

/* ---------------------------------------------------------------------
   EGUNEKO PLANA: 8 txanda. Batzuk "hobiak" dira (egunez egun txandakatzen
   dira), beste batzuk "kateak" (zailtasunez gora egiten dute hilabeteka).
   --------------------------------------------------------------------- */
const TXANDAK = [
  { izena: "Berotzea", hobia: ["dynamic-chest-stretch-male", "posterior-step-to-overhead-reach", "standing-pelvic-tilt", "ankle-circles", "wrist-circles", "bodyweight-standing-calf-raise"] },
  { izena: "Lepoa", hobia: ["neck-side-stretch", "side-push-neck-stretch"] },
  { izena: "Hankak", katea: ["squat-to-overhead-reach", "forward-lunge-male", "curtsey-squat", "lunge-with-twist", "walking-lunge"] },
  { izena: "Ipurmasailak", katea: ["pelvic-tilt-into-bridge", "low-glute-bridge-on-floor", "side-hip-abduction", "glute-bridge-march", "single-leg-bridge-with-outstretched-leg"] },
  { izena: "Besoak eta bularra", katea: ["push-up-wall", "push-up-wall-v-2", "incline-push-up", "kneeling-push-up-male", "close-grip-push-up-on-knees", "scapula-push-up"] },
  { izena: "Sabela", katea: ["pelvic-tilt", "dead-bug", "quarter-sit-up", "reverse-crunch", "side-bridge-v-2", "crunch-floor"] },
  { izena: "Bizkarra eta sorbaldak", hobia: ["lower-back-curl", "rear-deltoid-stretch", "sphinx", "standing-lateral-stretch", "iron-cross-stretch", "triceps-stretch", "rocking-frog-stretch", "overhead-triceps-stretch", "spine-stretch", "seated-lower-back-stretch"] },
  { izena: "Amaierako luzaketa", hobia: ["hamstring-stretch", "seated-glute-stretch", "calf-stretch-with-hands-against-wall", "butterfly-yoga-pose", "leg-up-hamstring-stretch", "seated-piriformis-stretch", "lying-side-quads-stretch"] },
];

// Ariketa-mota: errepikapenak (indarra) edo eutsi (luzaketa/mugikortasuna)
const LUZAKETA_IDAK = new Set(["neck-side-stretch","side-push-neck-stretch","rear-deltoid-stretch","triceps-stretch","overhead-triceps-stretch","standing-lateral-stretch","iron-cross-stretch","sphinx","rocking-frog-stretch","spine-stretch","hamstring-stretch","leg-up-hamstring-stretch","seated-glute-stretch","seated-piriformis-stretch","butterfly-yoga-pose","calf-stretch-with-hands-against-wall","lying-side-quads-stretch","seated-lower-back-stretch"]);
const MUGIKORTASUN_IDAK = new Set(["dynamic-chest-stretch-male","posterior-step-to-overhead-reach","standing-pelvic-tilt","ankle-circles","wrist-circles"]);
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
  "Fisioak hasi zuena, zuk jarraitzen duzu. Ondo ari zara.",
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
