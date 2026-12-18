/* ======================================================================
   ERALDATU · sw.js — cache lokala, offline funtzionamendua
   ====================================================================== */
const CACHE_IZENA = "eraldatu-v9";

const FITXATEGIAK = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/rutinak.js",
  "./js/app.js",
  "./manifest.json",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-512-maskable.png",
  "./assets/img/90-90-hold-main.webp",
  "./assets/img/bird-dog-peak.webp",
  "./assets/img/bird-dog-start.webp",
  "./assets/img/bodyweight-calf-raise-peak.webp",
  "./assets/img/bodyweight-calf-raise-start.webp",
  "./assets/img/bodyweight-good-morning-peak.webp",
  "./assets/img/bodyweight-good-morning-start.webp",
  "./assets/img/bodyweight-lateral-raise-peak.webp",
  "./assets/img/bodyweight-lateral-raise-start.webp",
  "./assets/img/bodyweight-overhead-press-peak.webp",
  "./assets/img/bodyweight-overhead-press-start.webp",
  "./assets/img/bodyweight-reverse-lunge-peak.webp",
  "./assets/img/bodyweight-reverse-lunge-start.webp",
  "./assets/img/bodyweight-squat-peak.webp",
  "./assets/img/bodyweight-squat-start.webp",
  "./assets/img/box-squat-peak.webp",
  "./assets/img/box-squat-start.webp",
  "./assets/img/butterfly-stretch-main.webp",
  "./assets/img/cat-cow-main.webp",
  "./assets/img/chair-pose-main.webp",
  "./assets/img/childs-pose-main.webp",
  "./assets/img/chin-tuck-hold-main.webp",
  "./assets/img/clamshells-peak.webp",
  "./assets/img/clamshells-start.webp",
  "./assets/img/cobra-stretch-main.webp",
  "./assets/img/cow-face-pose-main.webp",
  "./assets/img/cross-body-shoulder-stretch-main.webp",
  "./assets/img/dead-bug-peak.webp",
  "./assets/img/dead-bug-start.webp",
  "./assets/img/doorway-chest-stretch-main.webp",
  "./assets/img/fire-hydrant-peak.webp",
  "./assets/img/fire-hydrant-start.webp",
  "./assets/img/glute-bridge-peak.webp",
  "./assets/img/glute-bridge-start.webp",
  "./assets/img/glute-kickback-peak.webp",
  "./assets/img/glute-kickback-start.webp",
  "./assets/img/head-to-knee-pose-main.webp",
  "./assets/img/heel-to-toe-walk-main.webp",
  "./assets/img/high-knees-main.webp",
  "./assets/img/incline-push-ups-peak.webp",
  "./assets/img/incline-push-ups-start.webp",
  "./assets/img/isometric-neck-side-main.webp",
  "./assets/img/jumping-jacks-peak.webp",
  "./assets/img/jumping-jacks-start.webp",
  "./assets/img/knee-push-ups-peak.webp",
  "./assets/img/knee-push-ups-start.webp",
  "./assets/img/knee-to-chest-stretch-main.webp",
  "./assets/img/kneeling-hip-flexor-stretch-main.webp",
  "./assets/img/lateral-leg-swing-peak.webp",
  "./assets/img/lateral-leg-swing-start.webp",
  "./assets/img/leg-swing-front-to-back-peak.webp",
  "./assets/img/leg-swing-front-to-back-start.webp",
  "./assets/img/legs-up-the-wall-main.webp",
  "./assets/img/locust-pose-main.webp",
  "./assets/img/low-lunge-main.webp",
  "./assets/img/lunge-peak.webp",
  "./assets/img/lunge-start.webp",
  "./assets/img/lying-quad-stretch-main.webp",
  "./assets/img/mountain-climbers-peak.webp",
  "./assets/img/mountain-climbers-start.webp",
  "./assets/img/neck-side-stretch-main.webp",
  "./assets/img/overhead-triceps-stretch-main.webp",
  "./assets/img/pigeon-stretch-main.webp",
  "./assets/img/plank-main.webp",
  "./assets/img/puppy-pose-main.webp",
  "./assets/img/push-up-peak.webp",
  "./assets/img/push-up-start.webp",
  "./assets/img/reverse-tabletop-hold-main.webp",
  "./assets/img/seated-forward-fold-main.webp",
  "./assets/img/seated-spinal-twist-main.webp",
  "./assets/img/seated-straddle-stretch-main.webp",
  "./assets/img/side-lunge-peak.webp",
  "./assets/img/side-lunge-start.webp",
  "./assets/img/side-lying-hip-abduction-peak.webp",
  "./assets/img/side-lying-hip-abduction-start.webp",
  "./assets/img/side-plank-main.webp",
  "./assets/img/single-leg-calf-raise-peak.webp",
  "./assets/img/single-leg-calf-raise-start.webp",
  "./assets/img/single-leg-glute-bridge-peak.webp",
  "./assets/img/single-leg-glute-bridge-start.webp",
  "./assets/img/sphinx-pose-main.webp",
  "./assets/img/split-squat-peak.webp",
  "./assets/img/split-squat-start.webp",
  "./assets/img/squat-hold-main.webp",
  "./assets/img/standing-adductor-stretch-main.webp",
  "./assets/img/standing-calf-stretch-main.webp",
  "./assets/img/standing-forward-fold-main.webp",
  "./assets/img/standing-hip-abduction-peak.webp",
  "./assets/img/standing-hip-abduction-start.webp",
  "./assets/img/standing-quad-stretch-main.webp",
  "./assets/img/standing-side-bend-main.webp",
  "./assets/img/step-up-to-balance-peak.webp",
  "./assets/img/step-up-to-balance-start.webp",
  "./assets/img/step-ups-peak.webp",
  "./assets/img/step-ups-start.webp",
  "./assets/img/superman-peak.webp",
  "./assets/img/superman-start.webp",
  "./assets/img/supine-spinal-twist-main.webp",
  "./assets/img/supported-single-leg-stand-main.webp",
  "./assets/img/tandem-stance-main.webp",
  "./assets/img/thread-the-needle-main.webp",
  "./assets/img/torso-twists-main.webp",
  "./assets/img/tree-pose-main.webp",
  "./assets/img/walking-lunge-peak.webp",
  "./assets/img/walking-lunge-start.webp",
  "./assets/img/walking-main.webp",
  "./assets/img/wall-hamstring-stretch-main.webp",
  "./assets/img/wall-push-ups-peak.webp",
  "./assets/img/wall-push-ups-start.webp",
  "./assets/img/wall-sit-main.webp",
  "./assets/img/worlds-greatest-stretch-peak.webp",
  "./assets/img/worlds-greatest-stretch-start.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_IZENA).then((cache) =>
      // Fitxategi bakoitza bere aldetik: batek huts egiten badu, besteak gordetzen dira.
      Promise.all(FITXATEGIAK.map((f) => cache.add(f).catch(() => null)))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((izenak) =>
      Promise.all(izenak.filter((i) => i !== CACHE_IZENA).map((i) => caches.delete(i)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cachean) => {
      if (cachean) return cachean;
      return fetch(event.request)
        .then((erantzuna) => {
          if (!erantzuna || erantzuna.status !== 200 || erantzuna.type === "opaque") return erantzuna;
          const kopia = erantzuna.clone();
          caches.open(CACHE_IZENA).then((c) => c.put(event.request, kopia));
          return erantzuna;
        })
        .catch(() => new Response("", { status: 404 }));
    })
  );
});
