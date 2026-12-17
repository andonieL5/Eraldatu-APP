/* ======================================================================
   ERALDATU · sw.js — cache lokala, offline funtzionamendua
   ====================================================================== */
const CACHE_IZENA = "eraldatu-v5";

const FITXATEGIAK = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/rutinak.js",
  "./js/app.js",
  "./manifest.json",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/gifs/ankle-circles.gif",
  "./assets/gifs/bodyweight-standing-calf-raise.gif",
  "./assets/gifs/butterfly-yoga-pose.gif",
  "./assets/gifs/calf-stretch-with-hands-against-wall.gif",
  "./assets/gifs/dynamic-chest-stretch-male.gif",
  "./assets/gifs/forward-lunge-male.gif",
  "./assets/gifs/glute-bridge-march.gif",
  "./assets/gifs/hamstring-stretch.gif",
  "./assets/gifs/hug-keens-to-chest.gif",
  "./assets/gifs/incline-push-up.gif",
  "./assets/gifs/iron-cross-stretch.gif",
  "./assets/gifs/kneeling-lat-stretch.gif",
  "./assets/gifs/kneeling-push-up-male.gif",
  "./assets/gifs/leg-up-hamstring-stretch.gif",
  "./assets/gifs/low-glute-bridge-on-floor.gif",
  "./assets/gifs/lower-back-curl.gif",
  "./assets/gifs/lying-side-quads-stretch.gif",
  "./assets/gifs/neck-side-stretch.gif",
  "./assets/gifs/one-arm-against-wall.gif",
  "./assets/gifs/one-leg-floor-calf-raise.gif",
  "./assets/gifs/overhead-triceps-stretch.gif",
  "./assets/gifs/pelvic-tilt-into-bridge.gif",
  "./assets/gifs/pelvic-tilt.gif",
  "./assets/gifs/posterior-step-to-overhead-reach.gif",
  "./assets/gifs/potty-squat.gif",
  "./assets/gifs/push-up-wall-v-2.gif",
  "./assets/gifs/push-up-wall.gif",
  "./assets/gifs/rear-deltoid-stretch.gif",
  "./assets/gifs/rocking-frog-stretch.gif",
  "./assets/gifs/seated-calf-stretch-male.gif",
  "./assets/gifs/seated-glute-stretch.gif",
  "./assets/gifs/seated-lower-back-stretch.gif",
  "./assets/gifs/seated-piriformis-stretch.gif",
  "./assets/gifs/seated-wide-angle-pose-sequence.gif",
  "./assets/gifs/side-hip-abduction.gif",
  "./assets/gifs/side-push-neck-stretch.gif",
  "./assets/gifs/single-leg-bridge-with-outstretched-leg.gif",
  "./assets/gifs/sphinx.gif",
  "./assets/gifs/spine-stretch.gif",
  "./assets/gifs/split-squats.gif",
  "./assets/gifs/squat-to-overhead-reach.gif",
  "./assets/gifs/standing-calf-raise-on-a-staircase.gif",
  "./assets/gifs/standing-lateral-stretch.gif",
  "./assets/gifs/standing-pelvic-tilt.gif",
  "./assets/gifs/standing-single-leg-curl.gif",
  "./assets/gifs/triceps-stretch.gif",
  "./assets/gifs/walking-lunge.gif",
  "./assets/gifs/wrist-circles.gif"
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
