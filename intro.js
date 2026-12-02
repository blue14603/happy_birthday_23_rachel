// =====================================================================
//  Intro: a desk lamp hops onto the "I", gets bounced into the sky,
//  then floats back down in party gear with a birthday banner.
//  Everything is drawn with SVG/HTML and animated with a tiny tween engine.
// =====================================================================
(() => {
  const ICFG = Object.assign(
    { enabled: true, word: "PIXAR", bannerText: `Happy Birthday ${CONFIG.friendName}!` },
    CONFIG.introAnimation || {}
  );
  const stage = document.getElementById("intro");
  if (!ICFG.enabled) { stage.remove(); window.showCalendar(); return; }

  const $ = (s) => stage.querySelector(s);
  const wordEl = $("#intro-word"), rigEl = $("#rig"), lampSvg = $(".lamp"), head = $("#lamp-head");
  const bannerWrap = $("#banner-wrap"), shadow = $("#lamp-shadow"), sparkle = $("#sparkle");
  const floorEl = $(".floor"), skipBtn = $("#intro-skip"), endBox = $("#intro-end"), startBox = $("#intro-start");
  $("#banner-text").textContent = ICFG.bannerText;

  // ---------- Stars ----------
  const starBox = $(".sky-stars");
  for (let i = 0; i < 60; i++) {
    const s = document.createElement("span");
    s.className = "star";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 70 + "%";
    s.style.animationDelay = -Math.random() * 3 + "s";
    if (Math.random() < 0.2) s.style.width = s.style.height = "3px";
    starBox.appendChild(s);
  }

  // ---------- Letters ----------
  const letters = [...ICFG.word].map((ch) => {
    const s = document.createElement("span");
    s.className = "letter";
    s.textContent = ch;
    wordEl.appendChild(s);
    return s;
  });
  let iIdx = letters.findIndex((s) => s.textContent === "I");
  if (iIdx < 0) iIdx = letters.findIndex((s) => /i/i.test(s.textContent));
  if (iIdx < 0) iIdx = Math.floor(letters.length / 2);
  const I = letters[iIdx];

  // ---------- Layout ----------
  const FONT = '"Playfair Display", Georgia, serif';
  const L = {};
  function layout() {
    const W = innerWidth, Hs = innerHeight;
    L.W = W; L.H = Hs;
    L.floorY = Hs * (Hs > W ? 0.68 : 0.8);

    wordEl.style.fontSize = "100px";
    const w100 = wordEl.getBoundingClientRect().width || 1;
    const fs = Math.min(((Hs > W ? 0.7 : 0.86) * W * 100) / w100, 0.24 * Hs);
    wordEl.style.fontSize = fs + "px";

    // Where is the baseline inside a line box of height = fs?
    const ctx = document.createElement("canvas").getContext("2d");
    ctx.font = `800 ${fs}px ${FONT}`;
    const m = ctx.measureText(I.textContent);
    const A = m.fontBoundingBoxAscent || fs * 0.95;
    const D = m.fontBoundingBoxDescent || fs * 0.25;
    const baseline = (fs - (A + D)) / 2 + A;
    L.cap = m.actualBoundingBoxAscent || fs * 0.7;

    wordEl.style.top = L.floorY - baseline + "px";
    letters.forEach((s) => (s.style.transformOrigin = `50% ${baseline}px`));
    floorEl.style.top = L.floorY + "px";

    const r = I.getBoundingClientRect();
    L.ix = r.left + r.width / 2;
    L.iTop = L.floorY - L.cap;
    L.wordRight = wordEl.getBoundingClientRect().right;

    // Lamp size follows the letter height
    L.lampH = 1.08 * L.cap;
    L.k = L.lampH / 170; // px per SVG unit
    const k = L.k;
    Object.assign(lampSvg.style, {
      width: 260 * k + "px", height: 380 * k + "px",
      left: -130 * k + "px", top: -380 * k + "px",
    });
    bannerWrap.style.fontSize = 40 * k + "px";
    Object.assign(shadow.style, { width: 120 * k + "px", height: 20 * k + "px" });
  }

  // Final resting pose: centered above the word, scaled up a bit on small screens
  function finalPose() {
    rigEl.classList.add("festive");
    const k = L.k;
    const gap = 0.15 * L.cap + 10;
    const avail = L.iTop - 8;
    let s = Math.min(1.8, Math.max(1, 130 / L.lampH));
    let bh = 0;
    for (let i = 0; i < 4; i++) {
      bannerWrap.style.maxWidth = (0.92 * L.W) / s + "px";
      bh = bannerWrap.offsetHeight;
      const need = (370 * k + bh) * s + gap;
      if (need <= avail) break;
      s = Math.max(0.4, (s * avail) / need);
    }
    return { x: L.W / 2, y: L.iTop - gap - bh * s, s, yStart: -bh * s - 30 };
  }

  // ---------- Rig state ----------
  const rig = { x: 0, y: 0, rot: 0, s: 1, sx: 1, sy: 1 };
  function render() {
    rigEl.style.transform =
      `translate(${rig.x}px,${rig.y}px) rotate(${rig.rot}deg) scale(${rig.s * rig.sx},${rig.s * rig.sy})`;
    const f = Math.max(0, Math.min(1, 1 - (L.floorY - rig.y) / (2.5 * L.lampH)));
    shadow.style.transform = `translate(${rig.x}px,${L.floorY}px) translate(-50%,-50%) scale(${0.4 + 0.6 * f})`;
    shadow.style.opacity = rigEl.classList.contains("festive") ? 0 : 0.6 * f;
  }
  const setHead = (a) => head.setAttribute("transform", `translate(22 -140) rotate(${a})`);
  const setI = (sy) => (I.style.transform = `scaleY(${sy})`);

  // ---------- Tiny tween engine ----------
  let skipping = false;
  const tween = (dur, fn) =>
    new Promise((res) => {
      if (skipping) { fn(1); return res(); }
      const t0 = performance.now();
      const step = (now) => {
        if (skipping) { fn(1); return res(); }
        const t = Math.min(1, (now - t0) / dur);
        fn(t);
        t < 1 ? requestAnimationFrame(step) : res();
      };
      requestAnimationFrame(step);
    });
  const wait = (ms) => tween(ms, () => {});
  const E = {
    outQuad: (t) => 1 - (1 - t) * (1 - t),
    outCubic: (t) => 1 - Math.pow(1 - t, 3),
    inOut: (t) => -(Math.cos(Math.PI * t) - 1) / 2,
    outBack: (t) => 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2),
  };

  // ---------- Sound effects (Web Audio, no files needed) ----------
  let ac = null;
  function tone({ f = 440, f2 = null, type = "sine", dur = 0.2, vol = 0.2, delay = 0 }) {
    if (!ac || skipping) return null;
    const t = ac.currentTime + delay;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ac.destination);
    o.start(t);
    o.stop(t + dur + 0.05);
    return o;
  }
  const sfx = {
    hop: () => tone({ f: 500, f2: 900, type: "triangle", dur: 0.1, vol: 0.1 }),
    land: () => tone({ f: 170, f2: 60, dur: 0.14, vol: 0.35 }),
    boing() {
      const o = tone({ f: 90, f2: 850, dur: 0.75, vol: 0.28 });
      if (!o) return;
      const lfo = ac.createOscillator(), lg = ac.createGain();
      lfo.frequency.value = 16; lg.gain.value = 45;
      lfo.connect(lg).connect(o.frequency);
      lfo.start(); lfo.stop(ac.currentTime + 0.8);
    },
    ting() {
      tone({ f: 1568, dur: 0.9, vol: 0.08 });
      tone({ f: 2349, dur: 0.9, vol: 0.05, delay: 0.08 });
    },
    happyBirthday() {
      const b = 0.36;
      const notes = [[392, .75], [392, .25], [440, 1], [392, 1], [523, 1], [494, 2],
                     [392, .75], [392, .25], [440, 1], [392, 1], [587, 1], [523, 2]];
      let t = 0;
      for (const [f, d] of notes) {
        tone({ f, type: "triangle", dur: d * b * 0.95, vol: 0.16, delay: t });
        tone({ f: f * 2, dur: d * b * 0.9, vol: 0.04, delay: t });
        t += d * b;
      }
    },
  };

  // ---------- Moves ----------
  async function hop(x2, y2, height, dur) {
    const x1 = rig.x, y1 = rig.y;
    await tween(110, (t) => { rig.sx = 1 + 0.12 * t; rig.sy = 1 - 0.18 * t; render(); });
    sfx.hop();
    await tween(dur, (t) => {
      const st = Math.sin(Math.PI * t);
      rig.x = x1 + (x2 - x1) * t;
      rig.y = y1 + (y2 - y1) * t - height * 4 * t * (1 - t);
      rig.sx = 1 - 0.07 * st; rig.sy = 1 + 0.12 * st;
      rig.rot = -7 * st;
      setHead(-25 - 12 * st);
      render();
    });
    sfx.land();
    await tween(80, (t) => { rig.sx = 1 + 0.14 * t; rig.sy = 1 - 0.2 * t; render(); });
    await tween(180, (t) => { const e = E.outBack(t); rig.sx = 1.14 - 0.14 * e; rig.sy = 0.8 + 0.2 * e; render(); });
  }

  function lettersJump(dur) {
    return tween(dur, (t) => {
      letters.forEach((s, j) => {
        if (s === I) return;
        const d = Math.abs(j - iIdx);
        const tt = Math.max(0, Math.min(1, (t - d * 0.1) / 0.5));
        s.style.transform = `translateY(${-0.14 * L.cap * Math.sin(Math.PI * tt)}px)`;
      });
    });
  }

  function showSparkle(x, y) {
    sparkle.style.left = x + "px";
    sparkle.style.top = y + "px";
    sparkle.classList.remove("show");
    void sparkle.offsetWidth;
    sparkle.classList.add("show");
  }

  // ---------- The show ----------
  let finished = false;
  async function run() {
    skipBtn.hidden = false;
    const H = L.lampH;
    rig.x = L.W + H; rig.y = L.floorY; setHead(-25); render();
    await wait(600);

    // 1) Hop in from the right
    const stopX = Math.min(L.wordRight + 0.9 * H, L.W - 0.5 * H);
    const x0 = rig.x;
    for (let i = 1; i <= 3; i++) await hop(x0 + ((stopX - x0) * i) / 3, L.floorY, 0.5 * H, 420);
    await wait(350);

    // 2) Look at the "I"... nod... get ready
    await tween(350, (t) => setHead(-25 + 20 * E.inOut(t)));
    await wait(450);
    await tween(160, (t) => setHead(-5 - 25 * E.inOut(t)));
    await tween(160, (t) => setHead(-30 + 25 * E.inOut(t)));
    await wait(350);

    // 3) Big jump onto the I
    await tween(280, (t) => { rig.sx = 1 + 0.16 * t; rig.sy = 1 - 0.26 * t; render(); });
    sfx.hop();
    const x1 = rig.x, y1 = rig.y;
    await tween(720, (t) => {
      const st = Math.sin(Math.PI * t);
      rig.x = x1 + (L.ix - x1) * t;
      rig.y = y1 + (L.iTop - y1) * t - 1.1 * H * 4 * t * (1 - t);
      rig.sx = 1 - 0.06 * st; rig.sy = 1 + 0.12 * st;
      rig.rot = -9 * st;
      setHead(-5 - 20 * t);
      render();
    });
    rig.rot = 0;

    // 4) ...but the I is a trampoline. BOING!
    sfx.boing();
    await tween(170, (t) => {
      const c = 0.3 * E.outQuad(t);
      setI(1 - c);
      rig.y = L.iTop + L.cap * c;
      rig.sx = 1 + 0.18 * t; rig.sy = 1 - 0.3 * t;
      render();
    });
    await tween(110, (t) => {
      setI(0.7 + 0.55 * t);
      rig.y = L.floorY - L.cap * (0.7 + 0.55 * t);
      rig.sx = 1.18 - 0.3 * t; rig.sy = 0.7 + 0.6 * t;
      render();
    });
    const yA = rig.y, xA = rig.x;
    const wobble = tween(1200, (t) => setI(1 + 0.25 * Math.exp(-4 * t) * Math.cos(t * Math.PI * 7)));
    const jump = lettersJump(700);
    await tween(800, (t) => {
      const e = E.outQuad(t);
      rig.y = yA - (yA + 4 * H) * e;
      rig.x = xA + 0.05 * L.W * e;
      rig.rot = 400 * e;
      rig.sy = 1.3 - 0.3 * t; rig.sx = 0.88 + 0.12 * t;
      render();
    });
    await Promise.all([wobble, jump]);
    setI(1);

    // 5) Silence... a twinkle in the sky
    await wait(500);
    sfx.ting();
    showSparkle(xA + 0.05 * L.W, Math.max(30, L.H * 0.08));
    await wait(1100);

    // 6) Float back down in party gear with the banner
    const P = finalPose();
    rig.rot = 0; rig.sx = rig.sy = 1; rig.s = P.s;
    rig.x = P.x; rig.y = P.yStart; setHead(-25); render();
    sfx.happyBirthday();
    const amp = 0.06 * L.W;
    await tween(4800, (t) => {
      const e = E.outCubic(t);
      const damp = 1 - e;
      rig.y = P.yStart + (P.y - P.yStart) * e;
      rig.x = P.x + amp * Math.sin(2 * Math.PI * 1.3 * t) * damp;
      rig.rot = 7 * Math.cos(2 * Math.PI * 1.3 * t) * damp;
      render();
    });
    finish();
  }

  function finish() {
    if (finished) return;
    finished = true;
    skipBtn.hidden = true;
    rigEl.classList.add("bobbing");
    endBox.classList.add("show");
    window.bdayConfetti?.rain(2500);
    // Locked until the birthday? Show a live countdown instead of the button.
    const lock = window.bdayLock;
    if (lock && lock.isLocked()) {
      const go = $("#intro-go");
      go.disabled = true;
      go.style.animation = "none";
      const upd = () => {
        if (lock.isLocked()) go.textContent = lock.countdownText();
        else { go.disabled = false; go.textContent = "Start"; clearInterval(timer); }
      };
      const timer = setInterval(upd, 1000);
      upd();
    }
  }

  function placeFinal() {
    const P = finalPose();
    Object.assign(rig, { x: P.x, y: P.y, s: P.s, rot: 0, sx: 1, sy: 1 });
    setHead(-25);
    render();
  }

  // ---------- Controls ----------
  const fontsReady = Promise.race([
    Promise.all([
      document.fonts.load(`800 100px "Playfair Display"`),
      document.fonts.load(`italic 600 40px "Playfair Display"`),
    ]).catch(() => {}),
    new Promise((r) => setTimeout(r, 3000)),
  ]);

  let started = false;
  fontsReady.then(() => {
    layout();
    rig.x = L.W + L.lampH * 2; rig.y = L.floorY; render();
  });

  $("#intro-play").addEventListener("click", async () => {
    if (started) return;
    started = true;
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {}
    startBox.classList.add("hide");
    await fontsReady;
    layout();
    run();
  });

  skipBtn.addEventListener("click", () => { skipping = true; });

  $("#intro-go").addEventListener("click", () => {
    stage.classList.add("leaving");
    window.showCalendar();
    setTimeout(() => (stage.style.display = "none"), 850);
  });
  $("#intro-replay").addEventListener("click", () => location.reload());

  let rt;
  addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      if (finished) { layout(); placeFinal(); }
      else if (!started) { layout(); rig.x = L.W + L.lampH * 2; rig.y = L.floorY; render(); }
    }, 150);
  });
})();
