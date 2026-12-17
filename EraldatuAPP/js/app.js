/* ======================================================================
   ERALDATU · app.js
   ====================================================================== */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const GAKOA = "eraldatu-v1";
  const EGUNAK = EGUNAK_HILABETEKO;
  const MAX_N = EGUNAK * HILABETEAK_GUZTIRA;

  /* ------------------------------------------------------------------
     Egoera (localStorage)
     ------------------------------------------------------------------ */
  const K = (typeof KONFIGURAZIOA !== "undefined") ? KONFIGURAZIOA : { izena: "", urtebetetzea: null, dedikatoria: [], sinadura: "" };
  const FRASEAK = ["Hasi zaitez!", "Zoragarri, segi!", "Erdia pasata!", "Azken indarra!"];
  const lehenetsia = () => ({
    mes: 1, egun: 1, osatuak: [], saioa: null, erreka: 0, azkenData: null,
    denbora: 0, zikloak: 0, soinuak: true, musika: true,
    oparia: false, opariData: null, lorpenak: [], guztira: 0,
  });
  let S = lehenetsia();
  try {
    const g = JSON.parse(localStorage.getItem(GAKOA) || "null");
    if (g && typeof g === "object") S = Object.assign(lehenetsia(), g);
  } catch (e) { /* ezer */ }
  const gorde = () => { try { localStorage.setItem(GAKOA, JSON.stringify(S)); } catch (e) { /* ezer */ } };

  const maila = () => mailaHilabetea(S.mes);
  const globala = (mes = S.mes, egun = S.egun) => (mes - 1) * EGUNAK + (egun - 1);
  const dataGaur = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const dataAtzo = () => { const d = new Date(Date.now() - 864e5); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const errekaOraingoa = () => (S.azkenData === dataGaur() || S.azkenData === dataAtzo()) ? S.erreka : 0;
  const urtebetetzeaGaur = () => {
    const u = K.urtebetetzea, d = new Date();
    return !!u && d.getMonth() + 1 === u.hilabetea && d.getDate() === u.eguna;
  };
  const LORPENAK = [
    { id: "lehena", izena: "Lehen pausoa", azal: "Lehen eguna osatu duzu", ok: () => S.guztira >= 1 },
    { id: "erreka3", izena: "Ritmoan", azal: "3 eguneko erreka", ok: () => S.erreka >= 3 },
    { id: "aste", izena: "Aste bat", azal: "7 egun osatuta", ok: () => S.guztira >= 7 },
    { id: "erreka7", izena: "Etenik gabe", azal: "7 eguneko erreka", ok: () => S.erreka >= 7 },
    { id: "hamabost", izena: "Erdibidean", azal: "15 egun osatuta", ok: () => S.guztira >= 15 },
    { id: "hilabetea", izena: "Hilabete osoa", azal: "31 egun osatuta", ok: () => S.guztira >= 31 },
    { id: "ordu", izena: "Ordubete", azal: "Ordubete entrenatuta", ok: () => S.denbora >= 3600 },
    { id: "maila", izena: "Maila berria", azal: "Maila bat igo duzu", ok: () => false },
    { id: "zikloa", izena: "Plana osatuta", azal: "6 hilabeteak amaituta", ok: () => S.zikloak >= 1 },
  ];
  const minutuak = (s) => Math.max(1, Math.round(s / 60));
  const denboraTestua = (s) => {
    const m = Math.floor(s / 60);
    if (m < 60) return `${m} min`;
    return `${Math.floor(m / 60)} h ${m % 60} min`;
  };

  /* ------------------------------------------------------------------
     Soinuak (Web Audio) + atzeko musika sortzailea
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
  function tonua(freq, dur = 0.12, mota = "sine", bol = 0.07, atzeratu = 0, dest) {
    if (!audioHasi()) return;
    const t = ctx.currentTime + atzeratu;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = mota; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(bol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || master);
    o.start(t); o.stop(t + dur + 0.05);
  }
  const SOINUAK = {
    klik() { tonua(740, 0.07, "sine", 0.05); tonua(1110, 0.09, "sine", 0.035, 0.035); },
    hasi() { [523.25, 659.25, 783.99].forEach((f, i) => tonua(f, 0.5, "sine", 0.07, i * 0.09)); },
    tik() { tonua(880, 0.09, "triangle", 0.06); },
    aldatu() { tonua(660, 0.18, "sine", 0.08); tonua(880, 0.3, "sine", 0.08, 0.14); },
    amaitu() { [659.25, 783.99, 987.77].forEach((f, i) => tonua(f, 0.5, "sine", 0.08, i * 0.1)); },
    jaia() { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tonua(f, 0.7, "triangle", 0.07, i * 0.11)); },
  };
  const jo = (izena) => { if (S.soinuak) { try { SOINUAK[izena](); } catch (e) { /* ezer */ } } };

  // Atzeko musika: lo-fi leuna (pianoa, baxua eta eskobila-hotsa), fitxategirik gabe
  const Musika = (() => {
    let g = null, delay = null, tim = null, martxan = false, urratsa = 0, hurrengoa = 0, zarata = null;
    const BPM = 84, PAUSOA = 60 / BPM / 2; // zortzirenak
    const AKORDEAK = [
      { b: 110.0, n: [220.0, 261.63, 329.63, 392.0, 493.88] },   // Am7
      { b: 87.31, n: [174.61, 220.0, 261.63, 329.63, 392.0] },   // Fmaj7
      { b: 130.81, n: [261.63, 329.63, 392.0, 493.88, 523.25] }, // Cmaj7
      { b: 98.0, n: [196.0, 246.94, 293.66, 329.63, 392.0] },    // G6
    ];
    const ERRITMOA = [0, 2, 3, 4, 3, 2, 1, 2];
    function piano(f, t, vol) {
      const v = ctx.createGain();
      v.gain.setValueAtTime(0.0001, t);
      v.gain.exponentialRampToValueAtTime(vol, t + 0.012);
      v.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
      v.connect(g); v.connect(delay);
      [["sine", f, 1], ["triangle", f * 2, 0.25]].forEach(([mota, fr, k]) => {
        const o = ctx.createOscillator(), gg = ctx.createGain();
        o.type = mota; o.frequency.value = fr; gg.gain.value = k;
        o.connect(gg); gg.connect(v); o.start(t); o.stop(t + 1.6);
      });
    }
    function baxua(f, t) {
      const o = ctx.createOscillator(), v = ctx.createGain();
      o.type = "sine"; o.frequency.value = f;
      v.gain.setValueAtTime(0.0001, t);
      v.gain.exponentialRampToValueAtTime(0.13, t + 0.03);
      v.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
      o.connect(v); v.connect(g); o.start(t); o.stop(t + 1.2);
    }
    function hotsa(t) {
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), v = ctx.createGain();
      s.buffer = zarata; f.type = "highpass"; f.frequency.value = 6500;
      v.gain.setValueAtTime(0.022, t); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      s.connect(f); f.connect(v); v.connect(g); s.start(t); s.stop(t + 0.08);
    }
    function pausoa(t) {
      const p = urratsa % 8, ak = AKORDEAK[Math.floor(urratsa / 8) % AKORDEAK.length];
      if (p === 0 || p === 5) baxua(ak.b, t);
      if (Math.random() < 0.85) piano(ak.n[ERRITMOA[p]], t, 0.05);
      if (p === 0) piano(ak.n[0] / 2, t, 0.035);
      if (p % 2 === 1 && Math.random() < 0.7) hotsa(t);
      urratsa++;
    }
    function programatu() {
      if (!martxan || !ctx) return;
      while (hurrengoa < ctx.currentTime + 0.6) { pausoa(hurrengoa); hurrengoa += PAUSOA; }
    }
    return {
      hasi() {
        if (martxan || !S.musika || !audioHasi()) return;
        martxan = true;
        g = ctx.createGain(); g.gain.value = 0.0001; g.connect(master);
        delay = ctx.createDelay(1.5); delay.delayTime.value = PAUSOA * 3;
        const fb = ctx.createGain(); fb.gain.value = 0.28;
        const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2200;
        delay.connect(lp); lp.connect(fb); fb.connect(delay); lp.connect(g);
        zarata = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.1), ctx.sampleRate);
        const dt = zarata.getChannelData(0); for (let k = 0; k < dt.length; k++) dt[k] = Math.random() * 2 - 1;
        g.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 2);
        urratsa = 0; hurrengoa = ctx.currentTime + 0.15;
        programatu(); tim = setInterval(programatu, 120);
      },
      gelditu() {
        if (!martxan) return;
        martxan = false; clearInterval(tim);
        const gg = g, dd = delay, t = ctx.currentTime;
        try { gg.gain.cancelScheduledValues(t); gg.gain.setValueAtTime(gg.gain.value, t); gg.gain.linearRampToValueAtTime(0.0001, t + 1.2); } catch (e) { /* ezer */ }
        setTimeout(() => { try { gg.disconnect(); dd.disconnect(); } catch (e) { /* ezer */ } }, 1500);
      },
      martxan: () => martxan,
    };
  })();
  document.addEventListener("visibilitychange", () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend(); else if (Musika.martxan() || S.soinuak) ctx.resume();
  });

  /* ------------------------------------------------------------------
     Elkarrizketa eta toast
     ------------------------------------------------------------------ */
  function galdetu({ izenburua, testua, bai = "Ados", ez = "Utzi" }) {
    return new Promise((ebatzi) => {
      const m = $("#modala");
      $("#modalIzenburua").textContent = izenburua;
      $("#modalTestua").textContent = testua;
      $("#modalBai").textContent = bai; $("#modalEz").textContent = ez;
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

  /* ------------------------------------------------------------------
     Nabigazioa
     ------------------------------------------------------------------ */
  let uneko = "hasiera";
  function joan(id) {
    if (id === uneko) return;
    const zaharra = $("#" + uneko), berria = $("#" + id);
    zaharra.classList.remove("aktibo");
    berria.classList.add("aktibo");
    uneko = id;
    if (id === "menua") renderMenua();
    if (id === "egutegia") renderEgutegia();
    if (id === "aurrerapena") renderAurrerapena();
    if (id === "ezarpenak") renderEzarpenak();
    const entrenamendua = ["eguna", "aurrebista", "kronometroa"].includes(id);
    if (entrenamendua) { if (S.musika) Musika.hasi(); } else Musika.gelditu();
    if (id !== "kronometroa") askatuPantaila();
    const e = berria.querySelector(".edukia"); if (e) e.scrollTop = 0;
  }
  function ezarriMaila() { document.body.dataset.maila = String(maila()); document.body.dataset.hil = String(S.mes); }

  /* ------------------------------------------------------------------
     Menu nagusia
     ------------------------------------------------------------------ */
  function plana() { return sortuEguna(S.mes, S.egun); }
  function saioaBalioduna() {
    return S.saioa && S.saioa.n === globala() && S.saioa.idx > 0 && S.saioa.idx < 8;
  }
  function renderMenua() {
    ezarriMaila();
    const m = MAILAK[maila() - 1];
    $("#menuMaila").textContent = m.izena;
    const d = new Date();
    const EGUN_IZENAK = ["Igandea", "Astelehena", "Asteartea", "Asteazkena", "Osteguna", "Ostirala", "Larunbata"];
    const HIL_IZENAK = ["urtarrilaren", "otsailaren", "martxoaren", "apirilaren", "maiatzaren", "ekainaren", "uztailaren", "abuztuaren", "irailaren", "urriaren", "azaroaren", "abenduaren"];
    $("#menuData").textContent = `${EGUN_IZENAK[d.getDay()]}, ${HIL_IZENAK[d.getMonth()]} ${d.getDate()}a`;
    const ordua = d.getHours();
    const iz = K.izena ? ", " + K.izena : "";
    $("#menuKaixo").textContent = urtebetetzeaGaur() ? `Zorionak${iz}!` : (ordua < 6 ? "Gau on" : ordua < 13 ? "Egun on" : ordua < 20 ? "Arratsalde on" : "Gabon") + iz + "!";
    $("#menuMezua").innerHTML = `<small>Gaurko mezua</small><p>${MEZUAK[(S.mes * EGUNAK + S.egun) % MEZUAK.length]}</p>`;
    const p = plana(), guztira = guztiraSegundoak(p);
    const eginak = S.osatuak.filter((n) => n >= (S.mes - 1) * EGUNAK && n < S.mes * EGUNAK).length;
    const zirkunf = 2 * Math.PI * 46;
    $("#menuEgoera").innerHTML = `
      <div class="hilabete-eraztuna">
        <svg viewBox="0 0 110 110"><circle class="h" cx="55" cy="55" r="46"/><circle class="a" cx="55" cy="55" r="46" stroke-dasharray="${zirkunf}" stroke-dashoffset="${zirkunf}" id="menuEraztuna"/></svg>
        <div class="z"><div><b>${S.egun}</b><small>/ ${EGUNAK} egun</small></div></div>
      </div>
      <div class="egoera-testua">
        <h3>${S.egun}. eguna</h3>
        <p>${S.mes}. hilabetea · ${m.izena}<br>8 ariketa · gutxi gorabehera ${minutuak(guztira)} min</p>
      </div>`;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const el = $("#menuEraztuna"); if (el) el.style.strokeDashoffset = String(zirkunf * (1 - eginak / EGUNAK));
    }));
    $("#btnEgunaTestua").textContent = saioaBalioduna() ? "Jarraitu" : "Eguna hasi";
  }

  /* ------------------------------------------------------------------
     Egutegia
     ------------------------------------------------------------------ */
  function renderEgutegia() {
    const m = MAILAK[maila() - 1];
    const base = (S.mes - 1) * EGUNAK;
    const set = new Set(S.osatuak);
    const eginak = S.osatuak.filter((n) => n >= base && n < base + EGUNAK).length;
    let gelaxkak = "";
    for (let d = 1; d <= EGUNAK; d++) {
      const kl = set.has(base + d - 1) ? "egina" : d === S.egun ? "gaur" : "itxia";
      gelaxkak += `<div class="egun ${kl}">${d}</div>`;
    }
    let hilak = "";
    for (let h = 1; h <= HILABETEAK_GUZTIRA; h++) {
      const b = (h - 1) * EGUNAK;
      const k = S.osatuak.filter((n) => n >= b && n < b + EGUNAK).length;
      hilak += `<div class="hil ${h === S.mes ? "uneko" : ""}"><b>${h}</b>${k}/${EGUNAK}</div>`;
    }
    $("#egutegiEdukia").innerHTML = `
      <div class="txartela hilabete-buru"><div><h3>${S.mes}. hilabetea</h3><p>${m.osoa}</p></div><span class="txapa">${eginak}/${EGUNAK}</span></div>
      <div class="txartela egun-sareta">${gelaxkak}</div>
      <div class="azalpen-lerroa">
        <span><i style="background:linear-gradient(135deg,var(--acc2),var(--acc))"></i>Eginda</span>
        <span><i style="background:#fff;border:2px solid var(--acc)"></i>Gaurko eguna</span>
        <span><i style="background:rgba(255,255,255,.7)"></i>Etorkizunean</span>
      </div>
      <h3 class="atal-izena">6 hilabeteak</h3>
      <div class="hilabete-ilarak">${hilak}</div>
      <p class="oharra">Egunak ordenan egiten dira: bat amaitzean hurrengoa irekitzen da.</p>`;
  }

  /* ------------------------------------------------------------------
     Ezarpenak
     ------------------------------------------------------------------ */
  const MAILA_KOLOREAK = { 1: ["#0b8fb0", "#6fe0cf"], 2: ["#e8602c", "#ffb84d"], 3: ["#7c3aed", "#f472b6"] };
  function renderEzarpenak() {
    $("#swMusika").checked = !!S.musika;
    $("#swSoinuak").checked = !!S.soinuak;
    $("#mailaZerrenda").innerHTML = MAILAK.map((m) => `
      <button class="txartela maila-txartela ${m.id === maila() ? "aukeratua" : ""}" data-maila="${m.id}" style="--m-acc:${MAILA_KOLOREAK[m.id][0]};--m-acc2:${MAILA_KOLOREAK[m.id][1]}">
        <span class="maila-zenbaki">${m.id}</span>
        <span><b>${m.izena}</b><small>${m.hilabeteak[0]}.–${m.hilabeteak[1]}. hilabetea · ${m.deskribapena}</small></span>
        <span class="tik"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span>
      </button>`).join("");
  }
  async function mailaAldatu(id) {
    if (id === maila()) return;
    const m = MAILAK[id - 1];
    const bai = await galdetu({
      izenburua: "Maila aldatu?",
      testua: `Maila aldatzen baduzu, orain arteko aurrerapen guztia ezabatuko da eta "${m.izena}" mailako 1. egunetik hasiko zara. Ziur zaude?`,
      bai: "Bai, aldatu", ez: "Utzi",
    });
    if (!bai) return;
    S.mes = (id - 1) * 2 + 1; S.egun = 1; S.osatuak = []; S.saioa = null;
    S.erreka = 0; S.azkenData = null; S.denbora = 0; S.lorpenak = []; S.guztira = 0; gorde();
    ezarriMaila(); renderEzarpenak(); toast(`${m.izena} maila aukeratu da`);
  }

  /* ------------------------------------------------------------------
     Aurrerapena
     ------------------------------------------------------------------ */
  function renderAurrerapena() {
    const m = MAILAK[maila() - 1];
    const guztiraEginak = S.osatuak.length;
    $("#aurrerapenEdukia").innerHTML = `
      <div class="estatistika-sareta">
        <div class="txartela estat"><small>Eguneko erreka</small><b>${errekaOraingoa()}</b></div>
        <div class="txartela estat"><small>Uneko maila</small><b>${m.izena}</b></div>
        <div class="txartela estat"><small>Egindako egunak</small><b>${guztiraEginak}</b></div>
        <div class="txartela estat"><small>Denbora guztira</small><b>${denboraTestua(S.denbora)}</b></div>
      </div>
      <div class="txartela aholku-txartela"><small>Gaurko aholkua</small><p>${AHOLKUAK[(new Date().getDate() + S.egun) % AHOLKUAK.length]}</p></div>
      <div class="txartela aholku-txartela"><small>Zure bidea</small><p>${S.mes}. hilabetea, ${S.egun}. eguna.${S.zikloak ? ` Zikloak osatuta: ${S.zikloak}.` : ""} Hilabete bakoitzean ariketen aldaerak pixka bat zailagoak dira.</p></div>
      <h3 class="atal-izena">Lorpenak · ${S.lorpenak.length}/${LORPENAK.length}</h3>
      <div class="lorpen-sareta">${LORPENAK.map((l) => `<div class="txartela lorpena ${S.lorpenak.includes(l.id) ? "lortua" : ""}"><span class="su">${S.lorpenak.includes(l.id) ? "★" : "☆"}</span><span><b>${l.izena}</b><small>${l.azal}</small></span></div>`).join("")}</div>`;
  }

  /* ------------------------------------------------------------------
     Eguneko plana (laburpena)
     ------------------------------------------------------------------ */
  function renderPlana() {
    const p = plana(), guztira = guztiraSegundoak(p);
    const idx = saioaBalioduna() ? S.saioa.idx : 0;
    $("#egunaIzenburua").textContent = `${S.egun}. eguna`;
    $("#egunaEdukia").innerHTML = `
      <div class="plan-laburpena">
        <div class="txartela"><b>8</b><small>ariketa</small></div>
        <div class="txartela"><b>~${minutuak(guztira)} min</b><small>guztira</small></div>
        <div class="txartela"><b>${MAILAK[maila() - 1].izena}</b><small>maila</small></div>
      </div>
      <div class="plan-zerrenda">${p.map((x, i) => {
        const e = EGIKARIAK[x.id];
        return `<div class="txartela plan-lerroa ${i < idx ? "egina" : i === idx ? "orain" : ""}">
          <span class="mini"><img src="assets/gifs/${e.gif}" alt="" loading="lazy" draggable="false"></span>
          <span class="nor"><b>${e.izena}</b><small>${x.txanda}</small></span>
          <span class="seg">${x.segundoak} s</span></div>`;
      }).join("")}</div>`;
  }

  /* ------------------------------------------------------------------
     Ariketa: aurrebista
     ------------------------------------------------------------------ */
  let planaUnekoa = [];
  let idx = 0;
  function puntuak(el) {
    el.innerHTML = planaUnekoa.map((_, i) => `<i class="${i < idx ? "egina" : i === idx ? "orain" : ""}"></i>`).join("");
  }
  function gifaKargatu(kutxa, img, gif) {
    kutxa.classList.remove("prest", "huts");
    img.classList.remove("prest");
    let errorea = kutxa.querySelector(".gif-errorea");
    if (!errorea) { errorea = document.createElement("div"); errorea.className = "gif-errorea"; errorea.textContent = "Irudia ezin izan da kargatu. Azalpena jarraitu dezakezu."; kutxa.appendChild(errorea); }
    img.onload = () => { kutxa.classList.add("prest"); img.classList.add("prest"); };
    img.onerror = () => { kutxa.classList.add("huts"); };
    img.src = "assets/gifs/" + gif;
    if (img.complete && img.naturalWidth) img.onload();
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
    const er = $("#aurreErrep"); er.hidden = e.tipoa !== "indarra"; er.textContent = `${Math.round(x.segundoak / 4)} errepikapen inguru, erritmo geldoan`;
    $("#aurreAldea").hidden = !e.aldeak;
    $("#aurreAzalpena").innerHTML = `
      <p class="jarrera">${e.jarrera}</p>
      <ol>${e.pausoak.map((p) => `<li><span>${p}</span></li>`).join("")}</ol>
      <div class="aholkua"><b>Aholkua:</b> ${e.aholkua}</div>`;
    $("#aurreAzalpena").scrollTop = 0;
    gifaKargatu($("#aurreGifKutxa"), $("#aurreGif"), e.gif);
    // animazioa berrabiarazi
    const k = $("#aurreGifKutxa"); k.style.animation = "none"; void k.offsetWidth; k.style.animation = "";
    if (uneko !== "aurrebista") joan("aurrebista");
  }

  /* ------------------------------------------------------------------
     Kronometroa
     ------------------------------------------------------------------ */
  const ZIRKUNF = 2 * Math.PI * 88;
  let kr = null; // {total, rem, last, pausa, raf, erdia, azkenSeg}
  let wake = null;
  async function blokeatuPantaila() { try { if ("wakeLock" in navigator) wake = await navigator.wakeLock.request("screen"); } catch (e) { /* ezer */ } }
  function askatuPantaila() { try { if (wake) wake.release(); } catch (e) { /* ezer */ } wake = null; }
  document.addEventListener("visibilitychange", () => { if (!document.hidden && uneko === "kronometroa" && !wake) blokeatuPantaila(); });

  function kronometroaHasi() {
    audioHasi(); jo("hasi");
    const x = planaUnekoa[idx], e = EGIKARIAK[x.id];
    puntuak($("#puntuakK"));
    $("#kronoZenbakia").textContent = `${idx + 1}/${planaUnekoa.length}`;
    $("#kronoIzena").textContent = e.izena;
    const img = $("#kronoGif"); gifaKargatu($("#kronoGifKutxa"), img, e.gif);
    const hurrengoa = planaUnekoa[idx + 1];
    $("#kronoHurrengoa").textContent = hurrengoa ? `Hurrengoa: ${EGIKARIAK[hurrengoa.id].izena}` : "Azken ariketa! Ia amaitu duzu.";
    kr = { fasea: 0, total: x.segundoak, rem: x.segundoak, last: performance.now(), pausa: false, raf: 0, erdia: !!e.aldeak, erdiaEginda: false, azkenSeg: x.segundoak + 1, hasiera: performance.now() };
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
    $("#ikPausa").innerHTML = pausan
      ? '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'
      : '<path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>';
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
    $("#kronoMezua").textContent = kr.pausa ? "pausatuta" : FRASEAK[kr.fasea];
  }
  function kronoGelditu() { if (kr) { cancelAnimationFrame(kr.raf); } }
  function amaituAriketa(osoa) {
    if (!kr) return;
    cancelAnimationFrame(kr.raf);
    const iragandakoa = Math.max(0, Math.round(kr.total - Math.max(0, kr.rem)));
    S.denbora += osoa ? kr.total : iragandakoa;
    kr = null;
    if (osoa) { jo("amaitu"); try { navigator.vibrate && navigator.vibrate(120); } catch (e) { /* ezer */ } }
    if (idx + 1 >= planaUnekoa.length) { egunaAmaitu(); return; }
    gorde();
    if (osoa) toast("Ariketa osatuta", 1400);
    aurrebista(idx + 1);
  }

  /* ------------------------------------------------------------------
     Eguna amaitu
     ------------------------------------------------------------------ */
  function egunaAmaitu() {
    const n = globala();
    if (!S.osatuak.includes(n)) S.osatuak.push(n);
    S.guztira = (S.guztira || 0) + 1;
    const gaur = dataGaur();
    if (S.azkenData !== gaur) { S.erreka = (S.azkenData === dataAtzo()) ? S.erreka + 1 : 1; S.azkenData = gaur; }
    const amaitutakoEguna = S.egun, amaitutakoHilabetea = S.mes;
    const denbora = guztiraSegundoak(planaUnekoa);
    let testua = `${amaitutakoEguna}. eguna osatu duzu. ${AMAIERAK[amaitutakoEguna % AMAIERAK.length]}`, izenburua = "Eguna osatuta";
    let zikloa = false, mailaBerria = false;
    if (S.egun < EGUNAK) S.egun++;
    else if (S.mes < HILABETEAK_GUZTIRA) {
      const zaharra = maila(); S.mes++; S.egun = 1;
      mailaBerria = maila() !== zaharra;
      izenburua = mailaBerria ? "Maila berria" : "Hilabetea osatuta";
      testua = mailaBerria
        ? `${MAILAK[maila() - 1].izena} mailara igo zara.`
        : `${amaitutakoHilabetea}. hilabetea osatu duzu. ${S.mes}. hilabetea hasten da!`;
    } else {
      zikloa = true; S.zikloak++; S.mes = 1; S.egun = 1; S.osatuak = [];
      izenburua = "Zikloa osatuta";
      testua = "6 hilabeteak osatu dituzu. Plana 1. egunetik hasiko da berriro.";
    }
    const berriak = LORPENAK.filter((l) => !S.lorpenak.includes(l.id) && (l.ok() || (mailaBerria && l.id === "maila")));
    berriak.forEach((l) => S.lorpenak.push(l.id));
    S.saioa = null; gorde(); ezarriMaila();
    $("#amaieraLorpenak").innerHTML = berriak.map((l) => `<div class="txartela">★ Lorpen berria: ${l.izena}</div>`).join("");
    $("#amaieraIzenburua").textContent = izenburua;
    $("#amaieraTestua").textContent = testua;
    $("#amaieraDatuak").innerHTML = `
      <div class="txartela"><b>8</b><small>ariketa</small></div>
      <div class="txartela"><b>${minutuak(denbora)} min</b><small>entrenatuta</small></div>
      <div class="txartela"><b>${errekaOraingoa()}</b><small>eguneko erreka</small></div>`;
    jo("jaia"); try { navigator.vibrate && navigator.vibrate([100, 60, 100, 60, 200]); } catch (e) { /* ezer */ }
    joan("amaiera");
    setTimeout(konfeti, 350);
    return { zikloa, mailaBerria };
  }

  /* ------------------------------------------------------------------
     Konfetia
     ------------------------------------------------------------------ */
  function konfeti() {
    const c = $("#konfeti"), g = c.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    c.width = innerWidth * dpr; c.height = innerHeight * dpr; g.scale(dpr, dpr);
    const kolore = ["#f4a261", "#e0603f", "#7cc9a0", "#f3b55f", "#e5809a", "#ffffff"];
    const ps = Array.from({ length: 130 }, () => ({
      x: innerWidth / 2 + (Math.random() - .5) * 60, y: innerHeight * .42,
      vx: (Math.random() - .5) * 13, vy: -Math.random() * 14 - 4,
      s: 6 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * .35,
      k: kolore[Math.floor(Math.random() * kolore.length)], biribila: Math.random() < .4,
    }));
    let frame = 0;
    (function anima() {
      g.clearRect(0, 0, innerWidth, innerHeight);
      ps.forEach((p) => {
        p.vy += .32; p.vx *= .992; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.k; g.globalAlpha = Math.max(0, 1 - frame / 170);
        if (p.biribila) { g.beginPath(); g.arc(0, 0, p.s / 2, 0, 6.3); g.fill(); } else g.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .6);
        g.restore();
      });
      if (++frame < 170) requestAnimationFrame(anima); else g.clearRect(0, 0, innerWidth, innerHeight);
    })();
  }

  /* ------------------------------------------------------------------
     Gertaerak
     ------------------------------------------------------------------ */
  // Klik soinua + uhina botoi guztietan
  document.addEventListener("click", (ev) => {
    const b = ev.target.closest("button");
    if (!b) return;
    audioHasi(); jo("klik");
    if (b.classList.contains("botoi-handia")) {
      const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height);
      const s = document.createElement("span"); s.className = "ripple";
      s.style.cssText = `width:${d}px;height:${d}px;left:${ev.clientX - r.left - d / 2}px;top:${ev.clientY - r.top - d / 2}px`;
      b.appendChild(s); setTimeout(() => s.remove(), 700);
    }
  }, true);

  $$("[data-joan]").forEach((b) => b.addEventListener("click", () => joan(b.dataset.joan)));

  let opariItzulera = "menua";
  function opariaErakutsi(nondik) {
    opariItzulera = nondik;
    $("#opariIzenburua").textContent = `Zorionak, ${K.izena || "ama"}!`;
    $("#opariTestua").innerHTML = (K.dedikatoria || []).map((p) => `<p>${p}</p>`).join("");
    $("#opariSinadura").textContent = K.sinadura || "";
    $("#btnOpariTestua").textContent = nondik === "ezarpenak" ? "Itzuli" : "Hasi nire plana";
    joan("opari"); setTimeout(konfeti, 450);
  }
  $("#btnHasi").addEventListener("click", () => {
    const behar = (K.dedikatoria || []).length && (!S.oparia || (urtebetetzeaGaur() && S.opariData !== dataGaur()));
    if (behar) opariaErakutsi("menua"); else joan("menua");
  });
  $("#btnOpariHasi").addEventListener("click", () => { S.oparia = true; S.opariData = dataGaur(); gorde(); joan(opariItzulera); });
  $("#btnDedikatoria").addEventListener("click", () => opariaErakutsi("ezarpenak"));

  $("#btnEguna").addEventListener("click", () => {
    planaUnekoa = plana();
    if (saioaBalioduna()) { idx = S.saioa.idx; aurrebista(idx); }
    else { S.saioa = null; renderPlana(); joan("eguna"); }
  });
  $("#btnPlanaHasi").addEventListener("click", () => { planaUnekoa = plana(); idx = 0; aurrebista(0); });
  $("#btnAriketaHasi").addEventListener("click", kronometroaHasi);
  $("#btnPausa").addEventListener("click", pausatu);
  $("#btnHurrengoa").addEventListener("click", () => {
    if (!kr) return;
    amaituAriketa(false);
  });
  $("#btnAurreAtzera").addEventListener("click", () => { gorde(); joan("menua"); });
  $("#btnKronoAtzera").addEventListener("click", async () => {
    if (kr && !kr.pausa) pausatu();
    const bai = await galdetu({ izenburua: "Entrenamendua utzi?", testua: "Aurrera egindakoa gordeta geratuko da eta hurrengoan ariketa honetatik jarraitu ahal izango duzu.", bai: "Bai, menura", ez: "Jarraitu" });
    if (bai) { kronoGelditu(); kr = null; gorde(); joan("menua"); }
    else if (kr && kr.pausa) pausatu();
  });
  $("#btnAmaieraMenua").addEventListener("click", () => joan("menua"));

  $("#swMusika").addEventListener("change", (ev) => { S.musika = ev.target.checked; gorde(); audioHasi(); jo("klik"); if (!S.musika) Musika.gelditu(); });
  $("#swSoinuak").addEventListener("change", (ev) => { S.soinuak = ev.target.checked; gorde(); if (S.soinuak) { audioHasi(); jo("klik"); } });
  $("#mailaZerrenda").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-maila]"); if (b) mailaAldatu(Number(b.dataset.maila));
  });

  /* ------------------------------------------------------------------
     Hasieratzea
     ------------------------------------------------------------------ */
  // Egoera sanitizatu (datu zaharrak edo hondatuak)
  S.mes = Math.min(HILABETEAK_GUZTIRA, Math.max(1, Number(S.mes) || 1));
  S.egun = Math.min(EGUNAK, Math.max(1, Number(S.egun) || 1));
  if (!Array.isArray(S.osatuak)) S.osatuak = [];
  ezarriMaila();
  if (urtebetetzeaGaur()) {
    const l = $("#hasieraLema"); l.textContent = `Zorionak${K.izena ? ", " + K.izena : ""}!`; l.classList.add("zorionak");
    setTimeout(konfeti, 800);
  }

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => { /* ezer */ }));
  }
})();
