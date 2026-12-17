<div align="center">

<img src="assets/icons/icon-192.png" width="110" alt="Logo de Eraldatu">

# 🦋 Eraldatu

### *Mugitu. Luzatu. Indartu.*

**Tu fisioterapeuta en casa: un plan diario de ejercicio y estiramientos, en euskera, pensado para el móvil.**

![PWA](https://img.shields.io/badge/PWA-instalable-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Euskara](https://img.shields.io/badge/Idioma-Euskara-D52B1E?style=for-the-badge)
![Offline](https://img.shields.io/badge/Funciona-sin%20conexi%C3%B3n-2E8F5B?style=for-the-badge)

**[👉 Abrir la app](https://andonie15.github.io/eraldatu/)**

</div>

---

## 📖 ¿Qué es Eraldatu?

**Eraldatu** (*«transformarse»* en euskera) es una aplicación web progresiva (PWA) creada como **regalo de cumpleaños** para mi madre, que acaba de terminar sus sesiones de fisioterapia. La idea: **seguir teniendo su fisio en casa**, a su ritmo, con un plan que avanza solo y sin tener que pensar qué toca cada día.

- 🗓️ **31 días por ciclo**, **6 meses** en total (2 meses por nivel).
- 🏋️ **8 ejercicios cada día**, con GIF animado, explicación paso a paso y cuenta atrás.
- 📈 **Progresión suave**: cada día un poquito más exigente, sin pasarse.
- 🎯 **Motivación integrada**: mensajes diarios, rachas, logros y una dedicatoria personal.
- 🎨 **Un color distinto cada mes** para que la app nunca se haga monótona.
- 🔊 Música de fondo relajante y sonidos sutiles (se pueden desactivar).
- 📴 **Funciona sin internet** una vez instalada.

---

## ✨ Funcionalidades

| Pantalla | Qué hace |
|---|---|
| 🦋 **Hasi** (bienvenida) | Entrada limpia con el logo. El día del cumpleaños, ¡sorpresa! 🎉 |
| 💌 **Dedikatoria** | Mensaje personal la primera vez que se abre (editable). |
| 🏠 **Menú principal** | Día actual, progreso del mes, mensaje motivador y botón grande **«Eguna hasi / Jarraitu»**. |
| 📅 **Egutegia** | Los 31 días del mes: hechos, día actual y días pendientes. El día **no se elige**: la app avanza en orden. |
| 📊 **Nire aurrerapena** | Racha, nivel, días hechos, tiempo total, consejos y **lorpenak** (logros). |
| ⚙️ **Ezarpenak** | Música, sonidos, cambio de nivel (con aviso de reinicio) y relectura de la dedicatoria. |
| ▶️ **Entrenamiento** | Vista previa del ejercicio (GIF + explicación + duración) → **«Ariketa hasi»** → cuenta atrás con pausa. |

### 🔁 Flujo de cada ejercicio

```
Plan del día (8 ejercicios + duración total)
        │
        ▼
Vista previa: GIF completo · explicación · segundos · repeticiones aprox.
        │   [ Ariketa hasi ]
        ▼
Cuenta atrás con anillo de progreso · pausa · «aldatu aldea» a mitad
        │
        ▼
Siguiente ejercicio … hasta completar los 8 → 🎉 pantalla final + logros
```

---

## 🧠 Cómo está pensado el plan

Cada sesión sigue una estructura de **fisioterapia básica**: primero movilidad, luego fuerza por zonas y al final estiramientos.

| # | Bloque | Objetivo |
|:-:|---|---|
| 1 | 🔥 Berotzea | Movilidad dinámica para preparar el cuerpo |
| 2 | 🧣 Lepoa | Movilidad y estiramiento suave del cuello |
| 3 | 🦵 Hankak | Sentadilla → zancadas (progresión por meses) |
| 4 | 🍑 Ipurmasailak | Puentes de glúteo → puente a una pierna |
| 5 | 💪 Besoak eta bularra | Flexiones en pared → inclinadas → de rodillas |
| 6 | 🎯 Sabela | Estabilidad lumbopélvica y abdominales seguros |
| 7 | 🧘 Bizkarra eta sorbaldak | Espalda, hombros y columna |
| 8 | 🌿 Amaierako luzaketa | Estiramiento final de cadera / pierna |

### 📈 Niveles y progresión

| Meses | Nivel | Descripción |
|:-:|---|---|
| 1 – 2 | 🟢 **Hasiera** | Variantes más sencillas, ritmo tranquilo |
| 3 – 4 | 🟠 **Ertaina** | Variantes intermedias |
| 5 – 6 | 🟣 **Zaila** | Variantes más exigentes (siempre seguras) |

- Los **segundos** de cada ejercicio suben unos 15 s a lo largo de los 6 meses.
- **Cada tercer día es un poco más ligero** para recuperar.
- Al completar los 6 meses, el ciclo **vuelve a empezar**.
- Cambiar de nivel manualmente **reinicia el progreso** (la app avisa antes).

---

## 🗂️ Estructura del proyecto

```
eraldatu/
├── 📄 index.html          # Pantallas de la app (una sola página)
├── 📄 manifest.json       # Configuración PWA (nombre, iconos, colores)
├── 📄 sw.js               # Service worker: caché y modo offline
├── 📄 README.md
├── 📁 css/
│   └── style.css          # Estilos: glassmorphism, paletas por mes, animaciones
├── 📁 js/
│   ├── config.js          # ⭐ Personalización (nombre, cumpleaños, dedicatoria)
│   ├── rutinak.js         # Catálogo de ejercicios + generador del plan diario
│   └── app.js             # Lógica: estado, navegación, temporizador, audio, logros
└── 📁 assets/
    ├── gifs/              # GIFs de los ejercicios
    └── icons/             # Iconos de la app (192 y 512 px)
```

---

## 🛠️ Tecnologías

- **HTML5 / CSS3 / JavaScript (vanilla)**: sin frameworks ni dependencias.
- **PWA**: `manifest.json` + Service Worker (instalable y offline).
- **Web Audio API**: efectos de sonido y música de fondo generados en el propio navegador (sin archivos de audio).
- **localStorage**: guarda el progreso en el dispositivo.
- **Screen Wake Lock API**: la pantalla no se apaga durante el ejercicio (si el navegador lo permite).

---

## 📲 Instalar en el móvil

1. Abre la dirección de la app en el móvil.
2. **Android (Chrome):** menú ⋮ → **Instalar aplicación** / *Añadir a pantalla de inicio*.
3. **iPhone (Safari):** botón **Compartir** → **Añadir a pantalla de inicio**.

> 💡 Instálala siempre desde la misma dirección: el progreso se guarda por dirección y por dispositivo.

## 💻 Ejecutar en local

```bash
git clone https://github.com/andonie15/eraldatu.git
cd eraldatu
python3 -m http.server 8000
# → abre http://localhost:8000
```

---

## 🎁 Personalización (`js/config.js`)

```js
const KONFIGURAZIOA = {
  izena: "",                                   // nombre (opcional)
  urtebetetzea: { hilabetea: 12, eguna: 19 },  // mes y día del cumpleaños
  dedikatoria: [ "…", "…" ],                   // párrafos del mensaje
  sinadura: "",                                // firma (opcional)
};
```

Para **añadir o cambiar un ejercicio**, edita `js/rutinak.js`: añade la entrada en `EGIKARIAK` (nombre, GIF, pasos, duración) y colócala en `TXANDAK`.

> 🔄 Si actualizas archivos, cambia el número de versión de la caché en `sw.js` (`eraldatu-v4` → `eraldatu-v5`) para que los móviles carguen la versión nueva.

---

## 💾 Datos guardados

Todo queda en el `localStorage` del navegador (clave `eraldatu-v1`): día y mes actuales, días completados, racha, tiempo total, logros y preferencias. **No se envía nada a ningún servidor.**

---

## ⚠️ Aviso

Eraldatu es un plan de ejercicio suave de carácter general y **no sustituye** el consejo de un profesional sanitario. Si algo duele, se detiene el ejercicio; ante cualquier duda, consulta con tu fisioterapeuta.

## 🙏 Créditos

- 🎞️ GIFs de ejercicios: base de datos **ExerciseGymGifsDB** (revisa su licencia antes de reutilizarlos).
- 💛 Hecho con cariño, para una madre.

<div align="center">

**Eraldatu** · *egunez egun, pausoz pauso*

</div>
