/* ======================================================================
   ERALDATU · app.js
   ====================================================================== */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const GAKOA = "eraldatu-v2";
  const GAKO_ZAHARRA = "eraldatu-v1";
  const EGUNAK = EGUNAK_HILABETEKO;
  const FRASEAK = ["Hasi zaitez!", "Segi horrela!", "Erdia pasata!", "Azken indarra!"];

  /* ------------------------------------------------------------------
     Egoera (localStorage)
     ------------------------------------------------------------------ */
  const lehenetsia = () => ({
    mes: 1, egun: 1, osatuak: [], saioa: null, erreka: 0, azkenData: null, denbora: 0, zikloak: 0,
    soinuak: true, musika: true, musikaMota: "lofi", lorpenak: [], guztira: 0,
    izena: "", adina: null, arloa: "orokorra", zorua: null, mezuaIkusita: false, retoak: {}, intentsitatea: 0, historia: {},
  });
  let S = lehenetsia();
  try {
    const g = JSON.parse(localStorage.getItem(GAKOA) || localStorage.getItem(GAKO_ZAHARRA) || "null");
    if (g && typeof g === "object") S = Object.assign(lehenetsia(), g);
  } catch (e) { /* ezer */ }
  if (!S.historia || typeof S.historia !== "object") S.historia = {};
  if (S.azkenData) S.historia[S.azkenData] = true;
  let calHil = null;
  const gorde = () => { try { localStorage.setItem(GAKOA, JSON.stringify(S)); } catch (e) { /* ezer */ } };

  const maila = () => S.intentsitatea || mailaHilabetea(S.mes);
  const globala = (mes = S.mes, egun = S.egun) => (mes - 1) * EGUNAK + (egun - 1);
  const zifra2 = (n) => String(n).padStart(2, "0");
  const dataDe = (d) => `${d.getFullYear()}-${zifra2(d.getMonth() + 1)}-${zifra2(d.getDate())}`;
  const dataGaur = () => dataDe(new Date());
  const dataAtzo = () => dataDe(new Date(Date.now() - 864e5));
  const egunZenbakia = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  const errekaOraingoa = () => (S.azkenData === dataGaur() || S.azkenData === dataAtzo()) ? S.erreka : 0;
  const minutuak = (s) => Math.max(1, Math.round(s / 60));
  const denboraTestua = (s) => { const m = Math.floor(s / 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };
  const aukerak = () => ({ maila: maila(), arloa: S.arloa, adina: S.adina || 40, zorua: typeof S.zorua === "boolean" ? S.zorua : undefined });
  const plana = () => sortuEguna(S.mes, S.egun, aukerak());
  const arloaIzena = () => (ARLOAK.find((a) => a.id === S.arloa) || ARLOAK[0]).izena;
  const erronkakAktibo = () => !!S.adina && S.adina < 60;
  const normalizatu = (s) => String(s || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const mezuBereziaDa = () => normalizatu(S.izena).split(/\s+/)[0] === "maite" && S.adina === 50;
  const gaurEginda = () => S.azkenData === dataGaur();
  const urtebetetzea = () => { const d = new Date(); return d.getMonth() === 11 && d.getDate() === 19; };
  const esk = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---- XP, erronkak eta erangoak ---- */
  function xpGuztira() {
    let xp = (S.guztira || 0) * XP_SAIOA;
    for (const d in S.retoak) {
      const l = S.retoak[d] || [];
      const u = l.includes("urratsak");
      xp += (u ? 20 : 0) + (l.length - (u ? 1 : 0)) * 15 + (l.length >= 3 ? XP_BONUSA : 0);
    }
    return xp;
  }
  function erangoa() {
    const xp = xpGuztira();
    let idx = 0;
    MAILA_XP.forEach((m, i) => { if (xp >= m.xp) idx = i; });
    const hurrengoa = MAILA_XP[idx + 1] || null;
    const hasi = MAILA_XP[idx].xp;
    const ehuneko = hurrengoa ? Math.min(100, Math.round(((xp - hasi) / (hurrengoa.xp - hasi)) * 100)) : 100;
    return { xp, idx, izena: MAILA_XP[idx].izena, hurrengoa, ehuneko };
  }
  const erronkaGuztiak = () => Object.values(S.retoak).reduce((a, l) => a + l.length, 0);
  const LORPENAK = [
    { id: "lehena", izena: "Lehen pausoa", azal: "Lehen eguna osatu duzu", ok: () => S.guztira >= 1 },
    { id: "erreka3", izena: "Ritmoan", azal: "3 egun jarraian entrenatuta", ok: () => S.erreka >= 3 },
    { id: "aste", izena: "Aste bat", azal: "7 egun osatuta", ok: () => S.guztira >= 7 },
    { id: "erreka7", izena: "Etenik gabe", azal: "7 egun jarraian entrenatuta", ok: () => S.erreka >= 7 },
    { id: "hamabost", izena: "Erdibidean", azal: "15 egun osatuta", ok: () => S.guztira >= 15 },
    { id: "hilabetea", izena: "Hilabete osoa", azal: "31 egun osatuta", ok: () => S.guztira >= 31 },
    { id: "ordu", izena: "Ordubete", azal: "Ordubete entrenatuta", ok: () => S.denbora >= 3600 },
    { id: "erronkari", izena: "Erronkari", azal: "5 erronka osatuta", ok: () => erronkaGuztiak() >= 5 },
    { id: "hirukoa", izena: "Hirukoa", azal: "Egun bateko 3 erronkak", ok: () => Object.values(S.retoak).some((l) => l.length >= 3) },
    { id: "maila", izena: "Maila berria", azal: "Intentsitate maila bat igo duzu", ok: () => false },
    { id: "eraldatua", izena: "Eraldatua", azal: "Mailarik altuena lortu duzu", ok: () => erangoa().idx >= MAILA_XP.length - 1 },
    { id: "zikloa", izena: "Plana osatuta", azal: "6 hilabeteak amaituta", ok: () => S.zikloak >= 1 },
  ];
  function lorpenakEguneratu(behartu = []) {
    const berriak = LORPENAK.filter((l) => !S.lorpenak.includes(l.id) && (l.ok() || behartu.includes(l.id)));
    berriak.forEach((l) => S.lorpenak.push(l.id));
    return berriak;
  }

  /* ------------------------------------------------------------------
     Audioa: soinuak, alarma eta lo-fi musika (Web Audio, fitxategirik gabe)
     ------------------------------------------------------------------ */
  let ctx = null, master = null;
  function audioHasi() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 1; master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function tonua(freq, dur = 0.12, mota = "sine", bol = 0.07, atzeratu = 0) {
    if (!audioHasi()) return;
    const t = ctx.currentTime + atzeratu;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = mota; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(bol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function kanpaia(freq, atzeratu, bol = 0.09) { // kanpai leuna: tonu nagusia + harmonikoak
    tonua(freq, 1.6, "sine", bol, atzeratu);
    tonua(freq * 2.01, 0.9, "sine", bol * 0.35, atzeratu);
    tonua(freq * 3.02, 0.5, "sine", bol * 0.15, atzeratu);
  }
  const SOINUAK = {
    klik() { tonua(620, 0.06, "triangle", 0.05); tonua(930, 0.08, "sine", 0.03, 0.03); },
    hasi() { [392, 523.25, 659.25].forEach((f, i) => tonua(f, 0.45, "sine", 0.07, i * 0.09)); },
    tik() { tonua(740, 0.08, "triangle", 0.04); },
    aldatu() { kanpaia(660, 0, 0.07); kanpaia(880, 0.2, 0.07); },
    alarma() { [0, 1.5].forEach((b) => [659.25, 783.99, 987.77].forEach((f, i) => kanpaia(f, b + i * 0.28))); },
    jaia() { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tonua(f, 0.8, "triangle", 0.07, i * 0.11)); },
  };
  const jo = (izena) => { if (S.soinuak) { try { SOINUAK[izena](); } catch (e) { /* ezer */ } } };

  const MUSIKA_ESTILOAK = {
    lofi: { izena: "Lo-fi lasaia", azal: "Lo-fi: erritmo motela, bonbo biguna eta disko zaharraren kraskada.", mota: "lofi", bpm: 76, fb: 0.28, kraska: true, bol: 0.95 },
    pianoa: { izena: "Piano hutsa", azal: "Piano bakarrik: mantsoa, bateriarik gabe, nota luzeak.", mota: "pianoa", bpm: 52, fb: 0.45, kraska: false, bol: 1.0 },
    bizia: { izena: "Erritmo bizia", azal: "Bateria indartsua eta baxu sintetizatua, energia piztzeko.", mota: "bizia", bpm: 124, fb: 0.1, kraska: false, bol: 0.7 },
  };
  const Musika = (() => {
    let g = null, delay = null, tim = null, martxan = false, urratsa = 0, hurrengoa = 0, zarata = null, kraskatu = null, probaTim = null;
    let PAUSOA = 60 / 76 / 2, mota = "lofi", AK = null, ERR = null;
    const AKORDEAK = {
      lofi: [
        { b: 73.42, n: [146.83, 174.61, 220.0, 261.63, 329.63] },   // Dm9
        { b: 98.0, n: [196.0, 246.94, 293.66, 329.63, 349.23] },    // G13
        { b: 65.41, n: [130.81, 164.81, 196.0, 246.94, 293.66] },   // Cmaj9
        { b: 110.0, n: [220.0, 261.63, 329.63, 392.0, 493.88] },    // Am9
      ],
      pianoa: [
        { b: 65.41, n: [261.63, 329.63, 392.0, 493.88, 523.25] },   // Cmaj7
        { b: 55.0, n: [220.0, 261.63, 329.63, 392.0, 440.0] },      // Am7
        { b: 87.31, n: [174.61, 220.0, 261.63, 329.63, 440.0] },    // Fmaj7
        { b: 98.0, n: [196.0, 246.94, 293.66, 329.63, 392.0] },     // G6
      ],
      bizia: [
        { b: 110.0, n: [220.0, 261.63, 329.63, 440.0, 523.25] },    // Am
        { b: 87.31, n: [174.61, 220.0, 261.63, 349.23, 440.0] },    // F
        { b: 130.81, n: [196.0, 261.63, 329.63, 392.0, 523.25] },   // C
        { b: 98.0, n: [196.0, 246.94, 293.66, 392.0, 493.88] },     // G
      ],
    };
    const ERRITMOAK = { lofi: [0, 3, 2, 4, 3, 1, 2, 4], pianoa: [0, 2, 1, 3, 2, 4, 3, 2], bizia: [0, 2, 3, 2, 1, 3, 4, 3] };
    function piano(f, t, vol, dur = 1.6, lpf = 1800) {
      const v = ctx.createGain(), lp = ctx.createBiquadFilter();
      lp.type = "lowpass"; lp.frequency.value = lpf;
      v.gain.setValueAtTime(0.0001, t);
      v.gain.exponentialRampToValueAtTime(vol, t + 0.012);
      v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      lp.connect(v); v.connect(g); v.connect(delay);
      [["sine", f, 1], ["triangle", f * 2, 0.22], ["sine", f * 3, 0.07], ["sine", f * 4, 0.03]].forEach(([tp, fr, k]) => {
        const o = ctx.createOscillator(), gg = ctx.createGain();
        o.type = tp; o.frequency.value = fr; o.detune.value = (Math.random() - 0.5) * 8; gg.gain.value = k;
        o.connect(gg); gg.connect(lp); o.start(t); o.stop(t + dur + 0.1);
      });
    }
    function sinte(f, t, vol, dur, tp, lpf) {
      const o = ctx.createOscillator(), v = ctx.createGain(), lp = ctx.createBiquadFilter();
      lp.type = "lowpass"; lp.frequency.value = lpf;
      o.type = tp; o.frequency.value = f;
      v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + 0.01); v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(lp); lp.connect(v); v.connect(g); o.start(t); o.stop(t + dur + 0.05);
    }
    function baxua(f, t) {
      const o = ctx.createOscillator(), v = ctx.createGain();
      o.type = "sine"; o.frequency.value = f;
      v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(0.15, t + 0.03); v.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
      o.connect(v); v.connect(g); o.start(t); o.stop(t + 1.3);
    }
    function bonbo(t, bol = 0.22) {
      const o = ctx.createOscillator(), v = ctx.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
      v.gain.setValueAtTime(bol, t); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      o.connect(v); v.connect(g); o.start(t); o.stop(t + 0.32);
    }
    function zarataSortu(t, maiz, bol, luzera) {
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), v = ctx.createGain();
      s.buffer = zarata; f.type = maiz > 3000 ? "highpass" : "bandpass"; f.frequency.value = maiz;
      v.gain.setValueAtTime(bol, t); v.gain.exponentialRampToValueAtTime(0.0001, t + luzera);
      s.connect(f); f.connect(v); v.connect(g); s.start(t); s.stop(t + luzera + 0.02);
    }
    function pausoa(t) {
      const p = urratsa % 8, ak = AK[Math.floor(urratsa / 8) % AK.length];
      if (mota === "lofi") {
        const swing = (p % 2 === 1) ? PAUSOA * 0.22 : 0;
        if (p === 0 || p === 5) baxua(ak.b, t);
        if (p === 0 || p === 3 || p === 6) bonbo(t);
        if (p === 4) zarataSortu(t, 1800, 0.05, 0.16);
        if (p % 2 === 1) zarataSortu(t + swing, 7000, 0.018, 0.05);
        if (Math.random() < 0.88) piano(ak.n[ERR[p]], t + swing, 0.05);
        if (p === 0) { piano(ak.n[0], t, 0.035); piano(ak.n[2], t, 0.03); }
      } else if (mota === "pianoa") {
        if (p === 0) { piano(ak.b, t, 0.1, 4.2, 1300); piano(ak.n[0], t, 0.045, 4.0, 3200); piano(ak.n[2], t, 0.035, 4.0, 3200); }
        if (p === 4) piano(ak.b * 2, t, 0.05, 3.0, 1600);
        if (Math.random() < 0.93) piano(ak.n[ERR[p]], t, p % 4 === 0 ? 0.08 : 0.055, 3.4, 3600);
        if (p === 6 && Math.random() < 0.55) piano(ak.n[4] * 2, t, 0.035, 3.4, 4200);
      } else {
        if (p % 2 === 0) bonbo(t, 0.34);
        if (p === 2 || p === 6) { zarataSortu(t, 1900, 0.13, 0.2); zarataSortu(t, 400, 0.05, 0.1); }
        zarataSortu(t, 8000, p % 2 ? 0.045 : 0.022, p % 2 ? 0.07 : 0.04);
        sinte(p % 4 === 3 ? ak.b * 2 : ak.b, t, 0.2, PAUSOA * 0.9, "sawtooth", 520);
        sinte(ak.n[ERR[p]], t, 0.07, PAUSOA * 0.7, "square", 2600);
        if (p === 0 || p === 4) sinte(ak.n[0] * 2, t, 0.035, PAUSOA * 1.6, "sawtooth", 1800);
      }
      urratsa++;
    }
    function programatu() {
      if (!martxan || !ctx) return;
      while (hurrengoa < ctx.currentTime + 0.6) { pausoa(hurrengoa); hurrengoa += PAUSOA; }
    }
    return {
      hasi() {
        if (martxan || !S.musika || !audioHasi()) return;
        const es = MUSIKA_ESTILOAK[S.musikaMota] || MUSIKA_ESTILOAK.lofi;
        mota = es.mota; PAUSOA = 60 / es.bpm / 2; AK = AKORDEAK[mota]; ERR = ERRITMOAK[mota];
        martxan = true;
        g = ctx.createGain(); g.gain.value = 0.0001; g.connect(master);
        delay = ctx.createDelay(1.5); delay.delayTime.value = PAUSOA * 3;
        const fb = ctx.createGain(); fb.gain.value = es.fb;
        const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = mota === "pianoa" ? 3000 : 2000;
        delay.connect(lp); lp.connect(fb); fb.connect(delay); lp.connect(g);
        zarata = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.4), ctx.sampleRate);
        const dt = zarata.getChannelData(0); for (let k = 0; k < dt.length; k++) dt[k] = Math.random() * 2 - 1;
        if (es.kraska) {
          kraskatu = ctx.createBufferSource(); kraskatu.buffer = zarata; kraskatu.loop = true; // diskoaren kraskada, oso baxua
          const kf = ctx.createBiquadFilter(); kf.type = "bandpass"; kf.frequency.value = 3200;
          const kg = ctx.createGain(); kg.gain.value = 0.006;
          kraskatu.connect(kf); kf.connect(kg); kg.connect(g); kraskatu.start();
        } else { kraskatu = null; }
        g.gain.linearRampToValueAtTime(es.bol, ctx.currentTime + 1.2);
        urratsa = 0; hurrengoa = ctx.currentTime + 0.15;
        programatu(); tim = setInterval(programatu, 120);
      },
      gelditu() {
        if (!martxan) return;
        martxan = false; clearInterval(tim);
        const gg = g, dd = delay, kk = kraskatu, t = ctx.currentTime;
        try { gg.gain.cancelScheduledValues(t); gg.gain.setValueAtTime(gg.gain.value, t); gg.gain.linearRampToValueAtTime(0.0001, t + 0.6); } catch (e) { /* ezer */ }
        setTimeout(() => { try { if (kk) kk.stop(); gg.disconnect(); dd.disconnect(); } catch (e) { /* ezer */ } }, 900);
      },
      martxan: () => martxan,
      // estiloa aldatzean: berehala entzuteko. Entrenamenduan ez bada, 10 segundo geroago gelditzen da.
      proba(pantaila) {
        clearTimeout(probaTim);
        if (!S.musika) return;
        this.gelditu();
        setTimeout(() => this.hasi(), 150);
        if (!["eguna", "aurrebista", "kronometroa"].includes(pantaila)) {
          probaTim = setTimeout(() => { if (!["eguna", "aurrebista", "kronometroa"].includes(uneko)) this.gelditu(); }, 10000);
        }
      },
    };
  })();
  document.addEventListener("visibilitychange", () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend(); else if (Musika.martxan() || S.soinuak) ctx.resume();
  });

  /* ------------------------------------------------------------------
     Elkarrizketa, toast, konfeti
     ------------------------------------------------------------------ */
  function galdetu({ izenburua, testua, bai = "Ados", ez = "Utzi" }) {
    return new Promise((ebatzi) => {
      const m = $("#modala");
      $("#modalIzenburua").textContent = izenburua;
      $("#modalTestua").textContent = testua;
      $("#modalBai span").textContent = bai; $("#modalEz span").textContent = ez;
      m.hidden = false;
      const itxi = (v) => { m.hidden = true; $("#modalBai").onclick = null; $("#modalEz").onclick = null; ebatzi(v); };
      $("#modalBai").onclick = () => itxi(true);
      $("#modalEz").onclick = () => itxi(false);
    });
  }
  let toastTim = null;
  function toast(testua, ms = 2200) {
    const t = $("#toast"); t.textContent = testua; t.classList.add("ikusi");
    clearTimeout(toastTim); toastTim = setTimeout(() => t.classList.remove("ikusi"), ms);
  }
  function konfeti() {
    const c = $("#konfeti"), g = c.getContext("2d");
    if (!g) return;
    const dpr = window.devicePixelRatio || 1;
    c.width = innerWidth * dpr; c.height = innerHeight * dpr; g.scale(dpr, dpr);
    const cs = getComputedStyle(document.body);
    const koloreak = [cs.getPropertyValue("--acc").trim() || "#1fb6ff", cs.getPropertyValue("--acc2").trim() || "#6ee7ff", "#ffffff", "#ffd166"];
    const ps = Array.from({ length: 120 }, () => ({
      x: innerWidth / 2 + (Math.random() - .5) * 60, y: innerHeight * .42,
      vx: (Math.random() - .5) * 14, vy: -Math.random() * 15 - 4,
      s: 6 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .4,
      k: koloreak[Math.floor(Math.random() * koloreak.length)],
    }));
    let frame = 0;
    (function anima() {
      g.clearRect(0, 0, innerWidth, innerHeight);
      ps.forEach((p) => {
        p.vy += .33; p.vx *= .992; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.k; g.globalAlpha = Math.max(0, 1 - frame / 160);
        g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s * .5); g.restore();
      });
      if (++frame < 160) requestAnimationFrame(anima); else g.clearRect(0, 0, innerWidth, innerHeight);
    })();
  }

  /* ------------------------------------------------------------------
     Nabigazioa
     ------------------------------------------------------------------ */
  let uneko = "hasiera";
  function joan(id) {
    if (id === uneko) return;
    $("#" + uneko).classList.remove("aktibo");
    $("#" + id).classList.add("aktibo");
    uneko = id;
    if (id === "menua") renderMenua();
    if (id === "egutegia") { calHil = null; renderEgutegia(); }
    if (id === "aurrerapena") renderAurrerapena();
    if (id === "ezarpenak") renderEzarpenak();
    const entrenamendua = ["eguna", "aurrebista", "kronometroa"].includes(id);
    if (entrenamendua) { if (S.musika) Musika.hasi(); } else Musika.gelditu();
    if (id !== "kronometroa") askatuPantaila();
    const e = $("#" + id).querySelector(".edukia"); if (e) e.scrollTop = 0;
  }
  function ezarriMaila() { document.body.dataset.maila = String(maila()); }
  const EGUN_IZENAK = ["Igandea", "Astelehena", "Asteartea", "Asteazkena", "Osteguna", "Ostirala", "Larunbata"];
  const HIL_IZENAK = ["urtarrilaren", "otsailaren", "martxoaren", "apirilaren", "maiatzaren", "ekainaren", "uztailaren", "abuztuaren", "irailaren", "urriaren", "azaroaren", "abenduaren"];

  /* ------------------------------------------------------------------
     Onboarding: profila -> mezu berezia -> helburua
     ------------------------------------------------------------------ */
  let profilModua = "hasiera", arloModua = "hasiera", arloAuk = "orokorra", mezuItzulera = "arloa";

  function profilaIreki(modua) {
    profilModua = modua;
    $("#inIzena").value = S.izena || "";
    $("#inAdina").value = S.adina || 45;
    $("#adinaBalioa").textContent = $("#inAdina").value;
    $("#izenaErrorea").textContent = "";
    $("#btnIzenaAtzera").hidden = modua !== "ezarpenak";
    joan("izena");
  }
  function profilaGorde() {
    const izena = $("#inIzena").value.trim().replace(/\s+/g, " ");
    const adina = parseInt($("#inAdina").value, 10);
    const er = $("#izenaErrorea");
    if (izena.length < 2) { er.textContent = "Sartu zure izena, mesedez."; return; }
    if (!Number.isFinite(adina) || adina < 12 || adina > 100) { er.textContent = "Sartu zure adina (12 eta 100 artean)."; return; }
    S.izena = izena; S.adina = adina; gorde();
    if (profilModua === "ezarpenak") {
      if (mezuBereziaDa() && !S.mezuaIkusita) { mezuaErakutsi("ezarpenak"); return; }
      toast("Profila eguneratuta"); joan("ezarpenak"); return;
    }
    if (mezuBereziaDa() && !S.mezuaIkusita) mezuaErakutsi("arloa"); else arloaIreki("hasiera");
  }
  function mezuaErakutsi(nora) {
    mezuItzulera = nora;
    $("#mezuIzenburua").textContent = urtebetetzea() ? "Zorionak, ama!" : "Kaixo, ama!";
    $("#mezuTestua").innerHTML = [
      "Pilatesa utzi zenuenetik, badakit zerbait falta zaizula: mugitzeko ohitura, zure ordua, zure gorputza zaintzeko momentua.",
      "Horregatik egin dut hau: zuretzat, zure erritmoan eta etxean. Egunero ariketa pixka bat, eta aldea sentituko duzu.",
      "Ez da erositako app bat, ama. Nik egin dut, zuretzat pentsatuta: ariketa bakoitza, hitz bakoitza.",
      "Eraldatu: pixkanaka aldatzea. Zu zara protagonista.",
      "Maite zaitut.",
    ].map((p) => `<p>${p}</p>`).join("");
    $("#mezuSinadura").textContent = "Andoni";
    $("#btnMezuaTestua").textContent = nora === "ezarpenak" ? "Itzuli" : "Jarraitu";
    joan("mezua"); setTimeout(konfeti, 450);
  }
  function arloaIreki(modua) {
    arloModua = modua; arloAuk = S.arloa || "orokorra";
    $("#btnArloaAtzera").hidden = modua === "hasiera";
    renderArloak(); joan("arloa");
  }
  function renderArloak() {
    $("#arloZerrenda").innerHTML = ARLOAK.map((a) => `
      <button class="arlo-txartela ${a.id === arloAuk ? "aukeratua" : ""}" data-arlo="${a.id}">
        <span><b>${a.izena}</b><small>${a.azal}</small></span>
        <span class="tik"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span>
      </button>`).join("");
  }

  /* ------------------------------------------------------------------
     Menu nagusia
     ------------------------------------------------------------------ */
  function saioaBalioduna() { return S.saioa && S.saioa.n === globala() && S.saioa.idx > 0 && S.saioa.idx < 8; }
  function erronkaRender() {
    const zerrenda = eguneanErronkak(egunZenbakia(), maila());
    const egunekoak = S.retoak[dataGaur()] || [];
    const eginak = zerrenda.filter((e) => egunekoak.includes(e.id)).length;
    return `<div class="txartela erronkak">
      <div class="erronka-buru"><b>Gaurko 3 erronkak</b><span>${eginak} / ${zerrenda.length}</span></div>
      <p class="erronka-azpi">${eginak === zerrenda.length ? "Oso ondo! Hiru erronkak eginda." : "Erronka bat betetzen duzunean, ukitu dagokion laukia."}</p>
      ${zerrenda.map((e) => `<button class="erronka ${egunekoak.includes(e.id) ? "egina" : ""}" data-erronka="${e.id}">
        <span class="kutxa"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span>
        <span class="nork"><b>${esk(e.izena)}</b><small>${esk(e.zergatik || "")}</small></span></button>`).join("")}
    </div>`;
  }
  function renderMenua() {
    ezarriMaila();
    const mm = maila();
    const d = new Date(), ordua = d.getHours();
    const iz = S.izena ? `, ${esk(S.izena)}` : "";
    const agurra = (ordua < 6 ? "Gau on" : ordua < 13 ? "Egun on" : ordua < 20 ? "Arratsalde on" : "Gabon") + iz + "!";
    const data = `${EGUN_IZENAK[d.getDay()]}, ${HIL_IZENAK[d.getMonth()]} ${d.getDate()}a`;
    const p = plana(), guztira = guztiraSegundoak(p);
    const er = erangoa(), erreka = errekaOraingoa(), eginda = gaurEginda();
    $("#menuEdukia").innerHTML = `
      <div class="kaixo"><h2>${agurra}</h2></div>
      <div class="txartela fokua">
        <button class="fokua-lerroa" data-act="arloa"><span><small>Gaur zer lantzen duzu?</small><b>${esk(arloaIzena())}</b></span><span class="gezia">Aldatu</span></button>
        <div class="fokua-maila"><small>Intentsitatea</small>
          <div class="seg-taldea">${MAILAK.map((m) => `<button class="seg-botoia ${m.id === mm ? "aukeratua" : ""}" data-maila="${m.id}">${m.izena}</button>`).join("")}</div>
        </div>
      </div>
      <div class="hero">
        <div class="hero-goi"><span>${data}</span></div>
        <div class="hero-zenbakia"><b>${d.getDate()}</b></div>
        <div class="hero-erreka"><b>${erreka}</b> ${erreka === 1 ? "egun jarraian" : "egun jarraian"}</div>
        <div class="hero-azpi">${eginda ? "Gaurko entrenamendua eginda. Bihar jarraituko dugu!" : `8 ariketa · ${minutuak(guztira)} minutu`}</div>
      </div>
      ${erronkakAktibo() ? erronkaRender() : `<div class="txartela mezua"><small>Gaurko aholkua</small><p>${AHOLKUAK[(d.getDate() + S.egun) % AHOLKUAK.length]}</p></div>`}
      <div class="txartela erangoa">
        <div class="erangoa-goi"><div><small>Zure maila</small><b>${er.izena}</b></div><span>${er.xp} puntu${er.hurrengoa ? " / " + er.hurrengoa.xp : ""}</span></div>
        <div class="xp-barra"><i style="width:0" data-w="${er.ehuneko}"></i></div>
      </div>
      <div class="hiru-saretak bi-saretak">
        <button class="txartela txikia" data-joan="egutegia"><svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg><span>Egutegia</span></button>
        <button class="txartela txikia" data-joan="aurrerapena"><svg viewBox="0 0 24 24"><path d="M4 19V9M10 19V5M16 19v-7M21 19H3"/></svg><span>Aurrerapena</span></button>
      </div>`;
    requestAnimationFrame(() => requestAnimationFrame(() => { const b = $(".xp-barra i"); if (b) b.style.width = b.dataset.w + "%"; }));
    const bt = $("#btnEguna");
    bt.disabled = eginda && !saioaBalioduna();
    $("#btnEgunaTestua").textContent = bt.disabled ? "Gaur eginda" : saioaBalioduna() ? "Jarraitu" : "Eguna hasi";
  }
  function erronkaAldatu(id) {
    const gaur = dataGaur();
    const l = S.retoak[gaur] || (S.retoak[gaur] = []);
    const aurretik = erangoa().idx;
    const i = l.indexOf(id);
    if (i >= 0) l.splice(i, 1); else l.push(id);
    const berriak = lorpenakEguneratu();
    gorde(); renderMenua();
    const orain = erangoa();
    if (orain.idx > aurretik) { toast(`Maila berria: ${orain.izena}!`, 2800); jo("jaia"); konfeti(); }
    else if (berriak.length) { toast(`Lorpen berria: ${berriak[0].izena}`, 2600); jo("hasi"); }
  }

  /* ------------------------------------------------------------------
     Egutegia eta aurrerapena
     ------------------------------------------------------------------ */
  const HIL_ZUZENAK = ["Urtarrila", "Otsaila", "Martxoa", "Apirila", "Maiatza", "Ekaina", "Uztaila", "Abuztua", "Iraila", "Urria", "Azaroa", "Abendua"];
  const ASTE_LAB = ["Al", "Ar", "Az", "Og", "Ol", "Lr", "Ig"];
  function renderEgutegia() {
    const gaur = new Date();
    if (!calHil) calHil = { y: gaur.getFullYear(), m: gaur.getMonth() };
    const { y, m } = calHil;
    const lehena = new Date(y, m, 1), luzera = new Date(y, m + 1, 0).getDate();
    const hutsak = (lehena.getDay() + 6) % 7;           // astelehena = 0
    const gaurData = dataGaur();
    let gelaxkak = ASTE_LAB.map((a) => `<div class="kal-aste">${a}</div>`).join("") + '<div class="kal-hutsa"></div>'.repeat(hutsak);
    let eginak = 0;
    for (let k = 1; k <= luzera; k++) {
      const dt = `${y}-${zifra2(m + 1)}-${zifra2(k)}`;
      const egina = !!S.historia[dt]; if (egina) eginak++;
      gelaxkak += `<div class="kal-egun ${egina ? "egina" : ""} ${dt === gaurData ? "gaur" : ""}">${k}</div>`;
    }
    $("#egutegiEdukia").innerHTML = `
      <div class="txartela kal-txartela">
        <div class="kal-buru">
          <button class="kal-gezia" data-cal="-1" aria-label="Aurreko hilabetea"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
          <div><b>${HIL_ZUZENAK[m]} ${y}</b><small>${eginak} egun eginda</small></div>
          <button class="kal-gezia" data-cal="1" aria-label="Hurrengo hilabetea"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
        </div>
        <div class="kal-sareta">${gelaxkak}</div>
      </div>
      <div class="azalpen-lerroa">
        <span><i style="background:linear-gradient(135deg,var(--acc2),var(--acc))"></i>Eginda</span>
        <span><i style="border:2px solid var(--acc)"></i>Gaur</span>
      </div>
      <p class="oharra">Egunean saio bat egin daiteke. Egina dagoenean, egun hori markatuta geratzen da.</p>
      <p class="oharra">Zure plana: ${S.mes}. hilabetea, ${S.egun}. eguna.</p>`;
  }
  function renderAurrerapena() {
    const m = MAILAK[maila() - 1], er = erangoa();
    $("#aurrerapenEdukia").innerHTML = `
      <div class="estatistika-sareta">
        <div class="txartela estat"><small>Eguneko erreka</small><b>${errekaOraingoa()}</b></div>
        <div class="txartela estat"><small>Zure maila</small><b>${er.izena}</b></div>
        <div class="txartela estat"><small>Egindako egunak</small><b>${S.guztira}</b></div>
        <div class="txartela estat"><small>Denbora guztira</small><b>${denboraTestua(S.denbora)}</b></div>
        <div class="txartela estat"><small>Intentsitatea</small><b>${m.izena}</b></div>
        <div class="txartela estat"><small>XP guztira</small><b>${er.xp}</b></div>
      </div>
      <div class="txartela aholku-txartela"><small>Zure plana</small><p>${esk(arloaIzena())} · ${S.mes}. hilabetea, ${S.egun}. eguna.${S.zikloak ? ` Zikloak osatuta: ${S.zikloak}.` : ""} Hilabete bakoitzean ariketak pixka bat zailagoak dira.</p></div>
      <h3 class="atal-izena">Lorpenak · ${S.lorpenak.length}/${LORPENAK.length}</h3>
      <div class="lorpen-sareta">${LORPENAK.map((l) => `<div class="txartela lorpena ${S.lorpenak.includes(l.id) ? "lortua" : ""}"><span class="su">${S.lorpenak.includes(l.id) ? "★" : "☆"}</span><span><b>${l.izena}</b><small>${l.azal}</small></span></div>`).join("")}</div>`;
  }

  /* ------------------------------------------------------------------
     Ezarpenak
     ------------------------------------------------------------------ */
  const MAILA_KOLOREAK = { 1: ["#1fb6ff", "#6ee7ff"], 2: ["#ff7a1a", "#ffbb4d"], 3: ["#ff3b5c", "#ff8a5c"] };
  function zoruaGaitua() { return typeof S.zorua === "boolean" ? S.zorua : (S.adina || 40) < 75; }
  function renderEzarpenak() {
    const taldea = ADIN_TALDEAK[adinTaldea(S.adina || 40) - 1].izena;
    $("#ezarpenEdukia").innerHTML = `
      <div class="txartela profil-txartela"><span class="avatara">${esk((S.izena || "?").charAt(0).toUpperCase())}</span><div><b>${esk(S.izena || "Zu")}</b><small>${S.adina || "-"} urte · ${taldea}</small></div></div>
      <div class="txartela zerrenda" style="margin-top:10px">
        <button class="lerroa" data-act="profila"><span class="lerro-testua"><b>Izena eta adina</b><small>Adinaren arabera ariketak egokitzen dira</small></span><span class="gezia">Aldatu</span></button>
        <button class="lerroa" data-act="arloa"><span class="lerro-testua"><b>Zure helburua</b><small>${esk(arloaIzena())}</small></span><span class="gezia">Aldatu</span></button>
        <label class="lerroa"><span class="lerro-testua"><b>Zoruko ariketak</b><small>Etzanda edo belauniko egiten diren ariketak</small></span><input type="checkbox" id="swZorua" class="aldagailua" ${zoruaGaitua() ? "checked" : ""}><i class="aldagai-ikusgarria"></i></label>
      </div>
      <h3 class="atal-izena">Intentsitatea</h3>
      <div class="mailak">${MAILAK.map((m) => `
        <button class="maila-txartela ${m.id === maila() ? "aukeratua" : ""}" data-maila="${m.id}" style="--m-acc:${MAILA_KOLOREAK[m.id][0]};--m-acc2:${MAILA_KOLOREAK[m.id][1]}">
          <span class="maila-zenbaki">${m.id}</span>
          <span><b>${m.izena}</b><small>${m.deskribapena}</small></span>
          <span class="tik"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span>
        </button>`).join("")}</div>
      <p class="oharra">Intentsitatea aldatzean zure aurrerapena ez da galtzen: ariketen zailtasuna bakarrik aldatzen da.</p>
      <h3 class="atal-izena">Soinua</h3>
      <div class="txartela zerrenda">
        <label class="lerroa"><span class="lerro-testua"><b>Atzeko musika</b><small>Entrenamenduan zehar jotzen den soinu-giroa</small></span><input type="checkbox" id="swMusika" class="aldagailua" ${S.musika ? "checked" : ""}><i class="aldagai-ikusgarria"></i></label>
        <label class="lerroa"><span class="lerro-testua"><b>Botoien soinua</b><small>Klik leuna eta alarma ariketa amaitzean</small></span><input type="checkbox" id="swSoinuak" class="aldagailua" ${S.soinuak ? "checked" : ""}><i class="aldagai-ikusgarria"></i></label>
      </div>
      <div class="musika-motak">${Object.entries(MUSIKA_ESTILOAK).map(([k, e]) => `
        <button class="musika-txapa ${S.musikaMota === k ? "aukeratua" : ""}" data-musika-mota="${k}">${e.izena}</button>`).join("")}</div>
      <p class="oharra musika-azala">${(MUSIKA_ESTILOAK[S.musikaMota] || MUSIKA_ESTILOAK.lofi).azal} Ukitu estilo bat entzuteko.</p>
      ${mezuBereziaDa() ? `<h3 class="atal-izena">Mezua</h3><div class="txartela zerrenda"><button class="lerroa" data-act="mezua"><span class="lerro-testua"><b>Zuretzako mezua</b><small>Berriro irakurri</small></span><span class="gezia">Ireki</span></button></div>` : ""}
      <h3 class="atal-izena">Kredituak</h3>
      <div class="txartela" style="padding:14px 16px"><p class="oharra" style="margin:0">Ariketen irudiak eta datuak: <a href="https://repdb.co" target="_blank" rel="nofollow noopener">Exercise data by RepDB (repdb.co)</a>. Eraldatu ez da osasun-profesional baten ordezkoa: mina sentitzen baduzu, gelditu eta kontsultatu zure fisioterapeutarekin.</p></div>`;
  }
  function mailaAldatu(id) {
    if (id === maila()) return;
    S.intentsitatea = id; gorde(); ezarriMaila();
    if (uneko === "menua") renderMenua(); else renderEzarpenak();
    toast(`Intentsitatea: ${MAILAK[id - 1].izena}`);
  }

  /* ------------------------------------------------------------------
     Eguneko plana, aurrebista eta kronometroa
     ------------------------------------------------------------------ */
  let planaUnekoa = [], idx = 0;
  function renderPlana() {
    const p = plana(), guztira = guztiraSegundoak(p);
    const hasia = saioaBalioduna() ? S.saioa.idx : 0;
    $("#egunaIzenburua").textContent = "Gaurko entrenamendua";
    $("#egunaEdukia").innerHTML = `
      <div class="plan-laburpena">
        <div class="txartela"><b>8</b><small>ariketa</small></div>
        <div class="txartela"><b>~${minutuak(guztira)}'</b><small>guztira</small></div>
        <div class="txartela"><b>${MAILAK[maila() - 1].izena}</b><small>intentsitatea</small></div>
      </div>
      <div class="plan-zerrenda">${p.map((x, i) => {
        const e = EGIKARIAK[x.id];
        return `<div class="txartela plan-lerroa ${i < hasia ? "egina" : i === hasia ? "orain" : ""}">
          <span class="mini"><img src="assets/img/${e.irudiak[e.irudiak.length - 1]}" alt="" loading="lazy" draggable="false"></span>
          <span class="nor"><b>${e.izena}</b><small>${x.txanda}</small></span><span class="seg">${x.segundoak}s</span></div>`;
      }).join("")}</div>`;
  }
  function puntuak(el) { el.innerHTML = planaUnekoa.map((_, i) => `<i class="${i < idx ? "egina" : i === idx ? "orain" : ""}"></i>`).join(""); }
  function irudiaJarri(kutxa, e) {
    kutxa.classList.remove("prest", "huts", "anim");
    kutxa.innerHTML = '<div class="zain"></div><div class="irudi-errorea">Irudia ezin izan da kargatu. Azalpena jarraitu dezakezu.</div>';
    e.irudiak.forEach((f, i) => {
      const im = new Image(); im.alt = ""; im.draggable = false; im.className = "a" + i;
      if (i === 0) { im.onload = () => kutxa.classList.add("prest"); im.onerror = () => kutxa.classList.add("huts"); }
      im.src = "assets/img/" + f; kutxa.appendChild(im);
      if (i === 0 && im.complete && im.naturalWidth) kutxa.classList.add("prest");
    });
    if (e.irudiak.length > 1) kutxa.classList.add("anim");
  }
  function jarduera(e, seg) {
    if (e.mota === "indarra") return e.eutsi ? "Eutsi posizioari" : `${Math.max(4, Math.round(seg / 4))} errepikapen inguru`;
    if (e.mota === "luzaketa") return "Eutsi luzaketari";
    if (e.mota === "oreka") return "Mantendu oreka";
    return "Mugimendu leuna";
  }
  function aurrebista(i) {
    idx = i;
    const x = planaUnekoa[i], e = EGIKARIAK[x.id];
    S.saioa = { n: globala(), idx: i }; gorde();
    puntuak($("#puntuak"));
    $("#aurreZenbakia").textContent = `${i + 1}/${planaUnekoa.length}`;
    $("#aurreMota").textContent = x.txanda;
    $("#aurreIzena").textContent = e.izena;
    $("#aurreIraupena").textContent = `${x.segundoak} segundo`;
    const er = $("#aurreErrep"); er.hidden = false; er.textContent = jarduera(e, x.segundoak);
    $("#aurreAldea").hidden = !e.aldeak;
    $("#aurreAzalpena").innerHTML = `<h4 class="nola">Nola egin</h4><ol>${e.pausoak.map((p) => `<li><span>${p}</span></li>`).join("")}</ol><div class="aholkua"><b>Aholkua:</b> ${e.aholkua}</div>`;
    $("#aurreAzalpena").scrollTop = 0;
    irudiaJarri($("#aurreGifKutxa"), e);
    if (uneko !== "aurrebista") joan("aurrebista");
  }

  const ZIRKUNF = 2 * Math.PI * 88;
  let kr = null, wake = null;
  async function blokeatuPantaila() { try { if ("wakeLock" in navigator) wake = await navigator.wakeLock.request("screen"); } catch (e) { /* ezer */ } }
  function askatuPantaila() { try { if (wake) wake.release(); } catch (e) { /* ezer */ } wake = null; }
  document.addEventListener("visibilitychange", () => { if (!document.hidden && uneko === "kronometroa" && !wake) blokeatuPantaila(); if (!document.hidden && uneko === "menua") renderMenua(); });

  function kronometroaHasi() {
    audioHasi(); jo("hasi");
    const x = planaUnekoa[idx], e = EGIKARIAK[x.id];
    puntuak($("#puntuakK"));
    $("#kronoZenbakia").textContent = `${idx + 1}/${planaUnekoa.length}`;
    $("#kronoIzena").textContent = e.izena;
    $("#kronoGida").innerHTML = `<b>${esk(jarduera(e, x.segundoak))}${e.aldeak ? " · alde bakoitzean" : ""}</b><span>${esk(e.aholkua || "")}</span>`;
    irudiaJarri($("#kronoGifKutxa"), e);
    const hurrengoa = planaUnekoa[idx + 1];
    $("#kronoHurrengoa").textContent = hurrengoa ? `Hurrengoa: ${EGIKARIAK[hurrengoa.id].izena}` : "Azken ariketa. Ia amaitu duzu.";
    kr = { fasea: 0, total: x.segundoak, rem: x.segundoak, last: performance.now(), pausa: false, raf: 0, erdia: !!e.aldeak, erdiaEginda: false, azkenSeg: x.segundoak + 1 };
    $("#eraztunAurrera").style.strokeDasharray = ZIRKUNF;
    $("#eraztunAurrera").style.strokeDashoffset = 0;
    ikonoaEzarri(false);
    $("#kronoMezua").textContent = FRASEAK[0];
    $("#kronoSegundoak").textContent = String(x.segundoak);
    $("#eraztuna").classList.remove("amaitzen");
    joan("kronometroa"); blokeatuPantaila();
    kr.raf = requestAnimationFrame(tik);
  }
  function ikonoaEzarri(pausan) {
    $("#ikPausa").innerHTML = pausan ? '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>' : '<path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>';
    $("#btnPausa").setAttribute("aria-label", pausan ? "Jarraitu" : "Pausatu");
  }
  function tik(now) {
    if (!kr) return;
    if (!kr.pausa) {
      kr.rem -= (now - kr.last) / 1000;
      const seg = Math.max(0, Math.ceil(kr.rem));
      if (seg !== kr.azkenSeg) {
        kr.azkenSeg = seg;
        $("#kronoSegundoak").textContent = String(seg);
        const er = $("#eraztuna"); er.classList.remove("taupada"); void er.offsetWidth; er.classList.add("taupada");
        if (seg <= 3 && seg > 0) { jo("tik"); try { navigator.vibrate && navigator.vibrate(30); } catch (e) { /* ezer */ } }
        if (seg <= 5) er.classList.add("amaitzen");
      }
      const f = kr.rem <= 5 ? 3 : kr.rem <= kr.total / 2 ? 2 : kr.rem <= kr.total * 0.85 ? 1 : 0;
      if (f !== kr.fasea) { kr.fasea = f; $("#kronoMezua").textContent = FRASEAK[f]; }
      if (kr.erdia && !kr.erdiaEginda && kr.rem <= kr.total / 2 && kr.total >= 20) {
        kr.erdiaEginda = true; jo("aldatu"); toast("Aldatu aldea!"); try { navigator.vibrate && navigator.vibrate([60, 60, 60]); } catch (e) { /* ezer */ }
      }
      $("#eraztunAurrera").style.strokeDashoffset = String(ZIRKUNF * (1 - Math.max(0, kr.rem) / kr.total));
      if (kr.rem <= 0) { amaituAriketa(true); return; }
    }
    kr.last = now;
    kr.raf = requestAnimationFrame(tik);
  }
  function pausatu() {
    if (!kr) return;
    kr.pausa = !kr.pausa; kr.last = performance.now();
    ikonoaEzarri(kr.pausa);
    $("#kronoMezua").textContent = kr.pausa ? "Pausatuta" : FRASEAK[kr.fasea];
  }
  function amaituAriketa(osoa) {
    if (!kr) return;
    cancelAnimationFrame(kr.raf);
    S.denbora += osoa ? kr.total : Math.max(0, Math.round(kr.total - Math.max(0, kr.rem)));
    kr = null;
    if (osoa) { jo("alarma"); try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) { /* ezer */ } }
    if (idx + 1 >= planaUnekoa.length) { egunaAmaitu(); return; }
    gorde();
    if (osoa) toast("Ariketa osatuta", 1400);
    aurrebista(idx + 1);
  }

  /* ------------------------------------------------------------------
     Eguna amaitu
     ------------------------------------------------------------------ */
  function egunaAmaitu() {
    const n = globala(), erAurretik = erangoa().idx;
    if (!S.osatuak.includes(n)) S.osatuak.push(n);
    S.guztira = (S.guztira || 0) + 1;
    const gaur = dataGaur();
    S.historia[gaur] = true;
    if (S.azkenData !== gaur) { S.erreka = (S.azkenData === dataAtzo()) ? S.erreka + 1 : 1; S.azkenData = gaur; }
    const egunBukatua = S.egun, hilBukatua = S.mes, denbora = guztiraSegundoak(planaUnekoa);
    let testua = `Gaurko saioa osatu duzu. ${AMAIERAK[egunBukatua % AMAIERAK.length]}`, izenburua = "Oso ondo!", mailaBerria = false;
    if (S.egun < EGUNAK) S.egun++;
    else if (S.mes < HILABETEAK_GUZTIRA) {
      const zaharra = maila(); S.mes++; S.egun = 1; mailaBerria = maila() !== zaharra;
      izenburua = mailaBerria ? "Maila berria" : "Hilabetea osatuta";
      testua = `Gaurko saioa osatu duzu. Planaren ${hilBukatua}. hilabetea amaitu duzu.`;
    } else {
      S.zikloak++; S.mes = 1; S.egun = 1; S.osatuak = [];
      izenburua = "Plana osatuta"; testua = "6 hilabeteak osatu dituzu. Plana 1. egunetik hasiko da berriro.";
    }
    const berriak = lorpenakEguneratu(mailaBerria ? ["maila"] : []);
    S.saioa = null; gorde(); ezarriMaila();
    const er = erangoa();
    $("#amaieraIzenburua").textContent = izenburua;
    $("#amaieraTestua").textContent = testua;
    $("#amaieraDatuak").innerHTML = `
      <div class="txartela"><b>+${XP_SAIOA}</b><small>XP</small></div>
      <div class="txartela"><b>${minutuak(denbora)}'</b><small>entrenatuta</small></div>
      <div class="txartela"><b>${errekaOraingoa()}</b><small>erreka</small></div>`;
    const extra = er.idx > erAurretik ? [`<div class="txartela">Erango berria: ${er.izena}</div>`] : [];
    $("#amaieraLorpenak").innerHTML = extra.concat(berriak.map((l) => `<div class="txartela">★ Lorpen berria: ${l.izena}</div>`)).join("");
    jo("jaia"); try { navigator.vibrate && navigator.vibrate([100, 60, 100, 60, 200]); } catch (e) { /* ezer */ }
    joan("amaiera"); setTimeout(konfeti, 350);
  }

  /* ------------------------------------------------------------------
     Gertaerak
     ------------------------------------------------------------------ */
  document.addEventListener("click", (ev) => {
    const b = ev.target.closest("button");
    if (!b) return;
    audioHasi(); jo("klik");
    if (b.classList.contains("btn")) {
      const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height);
      const s = document.createElement("span"); s.className = "ripple";
      s.style.cssText = `width:${d}px;height:${d}px;left:${ev.clientX - r.left - d / 2}px;top:${ev.clientY - r.top - d / 2}px`;
      b.appendChild(s); setTimeout(() => s.remove(), 650);
    }
  }, true);
  document.addEventListener("click", (ev) => {
    const j = ev.target.closest("[data-joan]"); if (j) { joan(j.dataset.joan); return; }
    const er = ev.target.closest("[data-erronka]"); if (er) { erronkaAldatu(er.dataset.erronka); return; }
    const motaBtn = ev.target.closest("[data-musika-mota]");
    if (motaBtn) { S.musikaMota = motaBtn.dataset.musikaMota; gorde(); renderEzarpenak(); audioHasi(); jo("klik"); Musika.proba(uneko); return; }
    const ar = ev.target.closest("[data-arlo]"); if (ar) { arloAuk = ar.dataset.arlo; renderArloak(); return; }
    const ma = ev.target.closest("button[data-maila]"); if (ma) { mailaAldatu(Number(ma.dataset.maila)); return; }
    const kl = ev.target.closest("[data-cal]");
    if (kl) { const t = new Date(calHil.y, calHil.m + Number(kl.dataset.cal), 1); calHil = { y: t.getFullYear(), m: t.getMonth() }; renderEgutegia(); return; }
    const ac = ev.target.closest("[data-act]");
    if (ac) {
      if (ac.dataset.act === "profila") profilaIreki("ezarpenak");
      if (ac.dataset.act === "arloa") arloaIreki(ac.closest("#menua") ? "menua" : "ezarpenak");
      if (ac.dataset.act === "mezua") mezuaErakutsi("ezarpenak");
    }
  });
  document.addEventListener("change", (ev) => {
    if (ev.target.id === "swMusika") { S.musika = ev.target.checked; gorde(); audioHasi(); jo("klik"); if (!S.musika) Musika.gelditu(); }
    if (ev.target.id === "swSoinuak") { S.soinuak = ev.target.checked; gorde(); if (S.soinuak) { audioHasi(); jo("klik"); } }
    if (ev.target.id === "swZorua") { S.zorua = ev.target.checked; gorde(); }
  });

  $("#btnHasi").addEventListener("click", () => { if (!S.izena || !S.adina) profilaIreki("hasiera"); else joan("menua"); });
  $("#btnIzenaJarraitu").addEventListener("click", profilaGorde);
  $("#btnIzenaAtzera").addEventListener("click", () => joan("ezarpenak"));
  $("#inAdina").addEventListener("input", () => { $("#adinaBalioa").textContent = $("#inAdina").value; });
  $("#btnMezuaJarraitu").addEventListener("click", () => { S.mezuaIkusita = true; gorde(); if (mezuItzulera === "ezarpenak") joan("ezarpenak"); else arloaIreki("hasiera"); });
  $("#btnArloaJarraitu").addEventListener("click", () => { S.arloa = arloAuk; gorde(); if (arloModua === "ezarpenak") { toast("Helburua eguneratuta"); joan("ezarpenak"); } else { if (arloModua === "menua") toast("Helburua eguneratuta"); joan("menua"); } });
  $("#btnArloaAtzera").addEventListener("click", () => joan(arloModua === "menua" ? "menua" : "ezarpenak"));
  $("#btnEguna").addEventListener("click", () => {
    if (gaurEginda() && !saioaBalioduna()) { toast("Gaur eginda duzu. Bihar jarraituko dugu!"); return; }
    planaUnekoa = plana();
    if (saioaBalioduna()) { idx = S.saioa.idx; aurrebista(idx); } else { S.saioa = null; renderPlana(); joan("eguna"); }
  });
  $("#btnPlanaHasi").addEventListener("click", () => { planaUnekoa = plana(); idx = 0; aurrebista(0); });
  $("#btnAriketaHasi").addEventListener("click", kronometroaHasi);
  $("#btnPausa").addEventListener("click", pausatu);
  $("#btnHurrengoa").addEventListener("click", () => { if (kr) amaituAriketa(false); });
  $("#btnAurreAtzera").addEventListener("click", () => { gorde(); joan("menua"); });
  $("#btnKronoAtzera").addEventListener("click", async () => {
    if (kr && !kr.pausa) pausatu();
    const bai = await galdetu({ izenburua: "Entrenamendua eten?", testua: "Aurrera egindakoa gordeta geratuko da eta hurrengoan ariketa honetatik jarraitu ahal izango duzu.", bai: "Bai, menura itzuli", ez: "Jarraitu" });
    if (bai) { if (kr) cancelAnimationFrame(kr.raf); kr = null; gorde(); joan("menua"); } else if (kr && kr.pausa) pausatu();
  });
  $("#btnAmaieraMenua").addEventListener("click", () => joan("menua"));

  /* ------------------------------------------------------------------
     Hasieratzea
     ------------------------------------------------------------------ */
  S.mes = Math.min(HILABETEAK_GUZTIRA, Math.max(1, Number(S.mes) || 1));
  S.egun = Math.min(EGUNAK, Math.max(1, Number(S.egun) || 1));
  if (!Array.isArray(S.osatuak)) S.osatuak = [];
  if (!Array.isArray(S.lorpenak)) S.lorpenak = [];
  if (!S.retoak || typeof S.retoak !== "object") S.retoak = {};
  if (!ARLOAK.some((a) => a.id === S.arloa)) S.arloa = "orokorra";
  ezarriMaila();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => { /* ezer */ }));
  }
})();
