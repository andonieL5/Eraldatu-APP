<div align="center">

<img src="assets/icons/icon-192.png" width="110" alt="Eraldatu-ren logotipoa">

# 🦋 Eraldatu

### *Mugitu. Luzatu. Indartu.*

**Zure fisioa etxean: eguneroko mugikortasun-, indar- eta luzaketa-plana, euskaraz eta mugikorrerako pentsatua.**

![PWA](https://img.shields.io/badge/PWA-instalagarria-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Euskara](https://img.shields.io/badge/Hizkuntza-Euskara-D52B1E?style=for-the-badge)
![Offline](https://img.shields.io/badge/Funtzionatzen-konexiorik%20gabe-2E8F5B?style=for-the-badge)

**[👉 Ireki app-a](https://andoniel5.github.io/Eraldatu-APP/)**

</div>

---

## 📖 Zer da Eraldatu?

**Eraldatu** (*«eraldatzea»* euskaraz) web aplikazio progresiboa (PWA) da, etxean egiteko ariketa-plan bat eskaintzen duena. Fisioterapiako ariketa funtzionaletan oinarritzen da: mugikortasuna, hanken eta aldakaren indarra, bizkarraren zaintza eta luzaketak. Plana bere kabuz doa aurrera, eta ez duzu inoiz pentsatu behar egunero zer egin.

- 🗓️ **31 egun zikloko**, guztira **6 hilabete** (2 hilabete maila bakoitzeko).
- 🏋️ **8 ariketa egunero**, GIF animatuarekin, azalpen pausoz pausokoarekin eta atzerako kontaketarekin.
- 📈 **Aurrerapen leuna**: egunez egun pixka bat zailagoa, gehiegi sartu gabe.
- 🎯 **Motibazioa barneratuta**: eguneko mezuak, erreka eta lorpenak.
- 🎨 **Kolore ezberdin bat hilabete bakoitzean**, app-a inoiz monotono ez bihurtzeko.
- 🔊 Atzeko musika lasaigarria eta soinu diskretuak (desaktibatu daitezke).
- 📴 **Konexiorik gabe funtzionatzen du**, behin instalatuta.

---

## ✨ Funtzionalitateak

| Pantaila | Zer egiten du |
|---|---|
| 🦋 **Hasi** (ongietorria) | Sarrera garbia, logotipoarekin. |
| 🏠 **Menu nagusia** | Uneko eguna, hilabeteko aurrerapena, mezu motibatzailea eta **«Eguna hasi / Jarraitu»** botoi handia. |
| 📅 **Egutegia** | Hilabeteko 31 egunak: eginak, uneko eguna eta zain daudenak. Eguna **ezin da aukeratu**: app-a ordenan doa aurrera. |
| 📊 **Nire aurrerapena** | Erreka, maila, egindako egunak, denbora osoa, aholkuak eta **lorpenak**. |
| ⚙️ **Ezarpenak** | Musika, soinuak eta maila aldatzea (berrezartze-abisuarekin). |
| ▶️ **Entrenamendua** | Ariketaren aurrebista (GIF + azalpena + iraupena) → **«Ariketa hasi»** → atzerako kontaketa, pausarekin. |

### 🔁 Ariketa bakoitzaren fluxua

```
Eguneko plana (8 ariketa + iraupen osoa)
        │
        ▼
Aurrebista: GIF osoa · azalpena · segundoak · gutxi gorabeherako errepikapenak
        │   [ Ariketa hasi ]
        ▼
Atzerako kontaketa, aurrerapen-eraztunarekin · pausa · «aldatu aldea» erdian
        │
        ▼
Hurrengo ariketa … 8ak osatu arte → 🎉 amaierako pantaila + lorpenak
```

---

## 🧠 Nola dago pentsatuta plana

Saio bakoitzak oinarrizko **fisioterapia-egitura** jarraitzen du: lehenik mugikortasuna, gero indarra gorputz-zatika, eta amaieran luzaketak.

| # | Blokea | Helburua |
|:-:|---|---|
| 1 | 🔥 Berotzea | Mugikortasun dinamikoa, gorputza prestatzeko |
| 2 | 🧣 Lepoa | Lepoaren mugikortasuna eta luzaketa leuna |
| 3 | 💪 Sorbaldak eta besoak | Horma-flexioak → euskarri baten gainean → belauniko |
| 4 | 🦵 Hankak | Makurdura funtzionala → zantzoak (hilabeteka aurrera egiten du) |
| 5 | 🍑 Ipurmasailak eta aldakak | Zubiak → alboko altxaketak → hanka bakarreko zubia |
| 6 | 🦶 Txahalak eta izterrondoak | Txahal-altxaketak → hanka bakarrekoak → eskaileran |
| 7 | 🧘 Bizkarra eta sorbaldak | Gerri-mugikortasuna, bizkarrezurra eta sorbaldak |
| 8 | 🌿 Amaierako luzaketa | Aldakaren, izterren eta txahalen luzaketa |

### 📈 Mailak eta aurrerapena

| Hilabeteak | Maila | Deskribapena |
|:-:|---|---|
| 1 – 2 | 🟢 **Hasiera** | Aldaera errazagoak, erritmo lasaia |
| 3 – 4 | 🟠 **Ertaina** | Tarteko aldaerak |
| 5 – 6 | 🔵 **Zaila** | Aldaera zorrotzagoak (beti seguruak) |

- Ariketa bakoitzaren **segundoak** 15 s inguru igotzen dira 6 hilabeteetan.
- **Hirugarren egun bakoitza pixka bat arinagoa da**, berreskuratzeko.
- 6 hilabeteak osatzean, zikloa **berriro hasten da**.
- Maila eskuz aldatzeak **aurrerapena berrezartzen du** (app-ak aurretik abisatzen du).

---

## 🗂️ Proiektuaren egitura

```
Eraldatu-APP/
├── 📄 index.html          # App-aren pantailak (orri bakarra)
├── 📄 manifest.json       # PWA konfigurazioa (izena, ikonoak, koloreak)
├── 📄 sw.js               # Service worker: cachea eta offline modua
├── 📄 README.md
├── 📁 css/
│   └── style.css          # Estiloak: glassmorphism, hilabeteko paletak, animazioak
├── 📁 js/
│   ├── rutinak.js         # Ariketen katalogoa + eguneko planaren sortzailea
│   └── app.js             # Logika: egoera, nabigazioa, tenporizadorea, audioa, lorpenak
└── 📁 assets/
    ├── gifs/              # Ariketen GIFak
    └── icons/             # App-aren ikonoak (192 eta 512 px)
```

---

## 🛠️ Teknologiak

- **HTML5 / CSS3 / JavaScript (vanilla)**: frameworkik eta mendekotasunik gabe.
- **PWA**: `manifest.json` + Service Worker (instalagarria eta offline).
- **Web Audio API**: soinu-efektuak eta atzeko musika nabigatzailean bertan sortuak (audio-fitxategirik gabe).
- **localStorage**: aurrerapena gailuan gordetzen du.
- **Screen Wake Lock API**: pantaila ez da itzaltzen ariketan zehar (nabigatzaileak onartzen badu).

---

## 📲 Mugikorrean instalatzea

1. Ireki app-aren helbidea mugikorrean.
2. **Android (Chrome):** ⋮ menua → **Instalatu aplikazioa** / *Gehitu hasierako pantailara*.
3. **iPhone (Safari):** **Partekatu** botoia → **Gehitu hasierako pantailara**.

> 💡 Instalatu beti helbide beretik: aurrerapena helbide bakoitzeko eta gailu bakoitzeko gordetzen da.

## 💻 Tokian exekutatzea

```bash
git clone https://github.com/andoniel5/Eraldatu-APP.git
cd Eraldatu-APP
python3 -m http.server 8000
# → ireki http://localhost:8000
```

---

## 🔧 Pertsonalizazioa

**Ariketa bat gehitzeko edo aldatzeko**, editatu `js/rutinak.js`: gehitu sarrera `EGIKARIAK` objektuan (izena, GIFa, pausoak, iraupena) eta kokatu `TXANDAK` zerrendan.

> 🔄 Fitxategiak eguneratzen badituzu, aldatu cachearen bertsio-zenbakia `sw.js`-n (`eraldatu-v5` → `eraldatu-v6`), mugikorrek bertsio berria kargatzeko.

---

## 💾 Gordetako datuak

Dena nabigatzailearen `localStorage`-n gelditzen da (`eraldatu-v1` gakoa): uneko eguna eta hilabetea, osatutako egunak, erreka, denbora osoa, lorpenak eta lehentasunak. **Ez da ezer zerbitzari batera bidaltzen.**

---

## ⚠️ Oharra

Eraldatu ariketa leuneko plan orokor bat da, eta **ez ditu ordezkatzen** osasun-profesional baten aholkuak. Zerbaitek mina ematen badu, gelditu ariketa; zalantzarik izanez gero, kontsultatu zure fisioterapeutarekin.

## 🙏 Kredituak

- 🎞️ Ariketen GIFak: **ExerciseGymGifsDB** datu-basea (berrerabili aurretik, begiratu bere lizentzia).

<div align="center">

**Eraldatu** · *egunez egun, pausoz pauso*

</div>
