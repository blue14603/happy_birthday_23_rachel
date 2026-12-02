(() => {
  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const pad = (n) => String(n).padStart(2, "0");
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const C = CONFIG;
  const scenes = C.scenes || [];
  const songs = C.songs || [];
  const EASE = "cubic-bezier(0.4, 0, 0.2, 1)";

  // ---------- Text ----------
  document.querySelectorAll(".friend-name").forEach((e) => (e.textContent = C.friendName));
  document.querySelectorAll(".from-name").forEach((e) => (e.textContent = C.fromName));
  document.title = (C.room && C.room.title) || `Happy Birthday ${C.friendName}`;
  const R = Object.assign(
    { nowShowing: "NOW SHOWING", title: C.friendName, subtitle: "Happy Birthday", hint: "Chạm vào từng khung hình để lật xem nhé" },
    C.room || {}
  );
  $(".now-showing").textContent = R.nowShowing;
  $(".marquee-title").textContent = R.title;
  $(".marquee-sub").textContent = R.subtitle;
  $("#room-hint").textContent = R.hint;

  // ---------- Lock until birthday (used by intro) ----------
  const bday = C.birthday ? new Date(C.birthday + "T00:00:00") : null;
  const isLocked = () => !!(C.lockUntilBirthday && bday && new Date() < bday);
  function countdownText() {
    const diff = Math.max(0, bday - new Date());
    const d = Math.floor(diff / 864e5), h = Math.floor((diff % 864e5) / 36e5);
    const m = Math.floor((diff % 36e5) / 6e4), s = Math.floor((diff % 6e4) / 1e3);
    return `🔒 Phòng chiếu mở cửa sau ${d} ngày ${h} giờ ${m} phút ${s} giây`;
  }
  window.bdayLock = { isLocked, countdownText };

  // =================================================================
  //  GALLERY
  // =================================================================
  const STORE = "khue-scenes-v1";
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(STORE) || "[]"); } catch (e) { return []; } },
    set(v) { try { localStorage.setItem(STORE, JSON.stringify(v)); } catch (e) {} },
  };
  const seen = new Set(store.get());
  const gallery = $("#gallery");
  // Hand-tuned widths/offsets so the wall looks "salon hung", not like a grid
  const hang = [
    { w: "100%", mt: 0 }, { w: "92%", mt: 34 }, { w: "100%", mt: 8 }, { w: "100%", mt: 20 },
    { w: "96%", mt: 0 }, { w: "80%", mt: 26 }, { w: "86%", mt: 10 }, { w: "100%", mt: 16 },
    { w: "94%", mt: 30 }, { w: "100%", mt: 4 },
  ];
  const frameType = (s) => (s.frame === "film" ? "film" : "gold");
  const shapeOf = (s) => (["portrait", "landscape", "square"].includes(s.shape) ? s.shape : "portrait");

  function buildFrame(s, i) {
    const frame = el("div", "frame");
    const mat = el("div", "mat");
    const photo = el("div", "photo");
    const ph = el("div", "ph");
    ph.append(el("b", null, "🎬"), el("span", null, s.title || `Scene ${pad(i + 1)}`));
    photo.append(ph);
    if (s.photo) {
      const img = new Image();
      img.alt = s.title || `Scene ${pad(i + 1)}`;
      img.decoding = "async";
      img.onload = () => photo.classList.add("has-img");
      img.onerror = () => img.remove();
      img.src = s.photo;
      photo.append(img);
    }
    mat.append(photo);
    frame.append(mat);
    if (frameType(s) === "film") {
      frame.append(el("span", "edge-print", `${C.friendName.toUpperCase()} 400  ▸ ${pad(i + 1)}A`));
    }
    return frame;
  }

  scenes.forEach((s, i) => {
    const fig = el("figure", `scene frame-${frameType(s)} shape-${shapeOf(s)}`);
    const h = hang[i % hang.length];
    fig.style.setProperty("--w", h.w);
    fig.style.setProperty("--mt", h.mt + "px");
    if (s.ratio) { fig.classList.add("has-ratio"); fig.style.setProperty("--ar", s.ratio); }
    const inner = el("div", "scene-inner");
    if (frameType(s) === "gold") inner.append(el("span", "picture-light"));
    const btn = el("button", "scene-btn");
    btn.setAttribute("aria-label", `Xem ${s.title || "cảnh " + (i + 1)}`);
    btn.append(buildFrame(s, i));
    btn.addEventListener("click", () => openViewer(i));
    inner.append(btn, el("figcaption", "plaque", s.title || `Scene ${pad(i + 1)}`));
    fig.append(inner);
    if (seen.has(i)) fig.classList.add("seen");
    gallery.append(fig);
  });
  $("#scene-total").textContent = scenes.length;

  const endBtn = $("#the-end");
  function updateProgress() {
    const n = [...seen].filter((i) => i < scenes.length).length;
    $("#seen-count").textContent = n;
    const done = n >= scenes.length;
    endBtn.disabled = !done;
    endBtn.textContent = done ? "🎬  The End" : `🔒 Xem hết ${scenes.length} cảnh để mở The End`;
  }
  function markSeen(i) {
    if (seen.has(i)) return;
    seen.add(i);
    store.set([...seen]);
    gallery.children[i].classList.add("seen");
    updateProgress();
    if (seen.size === scenes.length) setTimeout(() => confetti.rain(2000), 900);
  }

  // =================================================================
  //  VIEWER — container transform (thumbnail grows to center), then flip
  // =================================================================
  const viewer = $("#viewer");
  const card = viewer.querySelector(".viewer-card");
  const front = viewer.querySelector(".vc-front");
  const back = viewer.querySelector(".vc-back");
  let cur = -1, busy = false;

  const place = (r) =>
    Object.assign(card.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
  let frontRect = null, backRect = null;

  // Front: the photo at its own aspect ratio, as large as fits
  function photoRect(ar) {
    const vw = innerWidth, vh = innerHeight;
    let w = Math.min(vw * 0.88, 520), h = w / ar;
    const maxH = vh * 0.74;
    if (h > maxH) { h = maxH; w = h * ar; }
    return { left: (vw - w) / 2, top: (vh - h) / 2 - 12, width: w, height: h };
  }
  function buildBack(s, i) {
    const sb = el("div", "scene-back");
    const wrap = el("div", "sb-wrap");
    wrap.append(el("p", "sb-title", s.title || `Scene ${pad(i + 1)}`));
    if (s.caption) wrap.append(el("h3", "sb-caption", s.caption));
    wrap.append(el("p", "sb-text", s.text || ""), el("span", "sb-orn", "❦"));
    sb.append(wrap);
    return sb;
  }
  // Back: a card tall enough for the note (scrolls only if it really must)
  function noteRect(s, i) {
    const vw = innerWidth, vh = innerHeight;
    const w = Math.min(vw * 0.9, 500);
    const probe = buildBack(s, i);
    probe.style.cssText = `position:fixed;left:-9999px;top:0;width:${w}px;height:auto;visibility:hidden;overflow:visible`;
    document.body.append(probe);
    const need = probe.offsetHeight;
    probe.remove();
    const h = Math.min(vh * 0.84, Math.max(w * 0.8, need));
    return { left: (vw - w) / 2, top: (vh - h) / 2 - 12, width: w, height: h };
  }
  function setFlipped(f) {
    card.classList.add("resizing");
    viewer.classList.toggle("flipped", f);
    place(f ? backRect : frontRect);
  }
  const flipTransform = (a, b) =>
    `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`;

  async function openViewer(i) {
    if (busy) return;
    busy = true;
    cur = i;
    const s = scenes[i];
    const fig = gallery.children[i];
    const src = fig.querySelector(".frame").getBoundingClientRect();

    front.replaceChildren();
    const f = buildFrame(s, i);
    f.classList.add(`frame-${frameType(s)}`);
    front.append(f);
    back.replaceChildren(buildBack(s, i));

    frontRect = photoRect(src.width / src.height);
    backRect = noteRect(s, i);
    card.classList.remove("resizing");
    place(frontRect);
    viewer.classList.remove("flipped");
    viewer.classList.add("open");
    viewer.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    fig.classList.add("hidden-for-viewer");
    requestAnimationFrame(() => viewer.classList.add("visible"));

    await card.animate([{ transform: flipTransform(src, frontRect) }, { transform: "none" }], { duration: 300, easing: EASE }).finished;
    markSeen(i);
    await sleep(160);
    setFlipped(true);
    busy = false;
  }

  async function closeViewer() {
    if (busy || cur < 0) return;
    busy = true;
    if (viewer.classList.contains("flipped")) {
      setFlipped(false);
      await sleep(560);
    }
    card.classList.remove("resizing");
    const fig = gallery.children[cur];
    const src = fig.querySelector(".frame").getBoundingClientRect();
    viewer.classList.remove("visible");
    await card.animate([{ transform: "none" }, { transform: flipTransform(src, frontRect) }], { duration: 250, easing: EASE }).finished;
    fig.classList.remove("hidden-for-viewer");
    viewer.classList.remove("open");
    viewer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    cur = -1;
    busy = false;
  }

  card.addEventListener("click", (e) => {
    if (busy || e.target.closest(".scene-back.scrolling")) return;
    setFlipped(!viewer.classList.contains("flipped"));
  });
  viewer.querySelector(".viewer-scrim").addEventListener("click", closeViewer);
  viewer.querySelector(".viewer-close").addEventListener("click", closeViewer);

  // =================================================================
  //  TURNTABLE + SPOTIFY
  // =================================================================
  const turntable = $("#turntable");
  const sheet = $("#sheet"), sheetScrim = $("#sheet-scrim");
  const mini = $("#mini-player");
  const sleeves = $("#sleeves");
  const embedWrap = sheet.querySelector(".embed-wrap");
  const trackId = (url) => ((url || "").match(/track[/:]([A-Za-z0-9]{22})/) || [])[1];

  let controller = null, apiRequested = false, apiFailed = false;
  let current = -1, queuedUri = null, pendingPlay = false;

  songs.forEach((s, i) => {
    const b = el("button", "sleeve");
    b.style.setProperty("--c", s.color || "#8a5a3a");
    b.setAttribute("aria-label", `${s.title} – ${s.artist}`);
    const art = el("div", "sleeve-art");
    const cover = el("div", "sleeve-cover");
    cover.append(el("b", null, s.title), el("small", null, s.artist));
    art.append(el("span", "sleeve-record"), cover);
    b.append(art);
    b.addEventListener("click", () => selectSong(i));
    sleeves.append(b);
  });

  function setPlaying(p) {
    turntable.classList.toggle("playing", p);
    mini.classList.toggle("playing", p);
  }

  function openSheet() {
    sheet.classList.add("open");
    sheetScrim.classList.add("open");
    sheet.setAttribute("aria-hidden", "false");
  }
  function closeSheet() {
    sheet.classList.remove("open");
    sheetScrim.classList.remove("open");
    sheet.setAttribute("aria-hidden", "true");
  }

  function showSpotifyFallback(i) {
    const s = songs[i];
    embedWrap.replaceChildren();
    const box = el("div", null);
    box.style.cssText = "position:relative;padding:22px;text-align:center;line-height:1.7";
    box.append(el("p", null, `${s.title} — ${s.artist}`));
    if (s.spotify) {
      const a = el("a", null, "Mở bài này trên Spotify ↗");
      a.href = s.spotify; a.target = "_blank"; a.rel = "noopener";
      a.style.color = "#f6dc8f";
      box.append(a);
    }
    embedWrap.append(box);
  }

  function loadSpotifyApi() {
    if (apiRequested) return;
    apiRequested = true;
    window.onSpotifyIframeApiReady = (API) => {
      const host = el("div");
      $("#spotify-embed").append(host);
      API.createController(host, { uri: queuedUri, width: "100%", height: 152 }, (ctrl) => {
        controller = ctrl;
        ctrl.addListener("ready", () => {
          if (pendingPlay) { pendingPlay = false; ctrl.play(); }
        });
        ctrl.addListener("playback_update", (e) => setPlaying(!e.data.isPaused));
      });
    };
    const s = document.createElement("script");
    s.src = "https://open.spotify.com/embed/iframe-api/v1";
    s.async = true;
    s.onerror = () => { apiFailed = true; if (current >= 0) { showSpotifyFallback(current); setPlaying(true); } };
    document.body.append(s);
  }

  function selectSong(i) {
    current = i;
    const s = songs[i];
    [...sleeves.children].forEach((b, j) => b.classList.toggle("active", j === i));
    mini.hidden = false;
    mini.style.setProperty("--c", s.color || "#b8323f");
    $("#record-label").setAttribute("fill", s.color || "#b8323f");

    const id = trackId(s.spotify);
    if (!id || apiFailed) { showSpotifyFallback(i); setPlaying(true); return; }
    queuedUri = `spotify:track:${id}`;
    pendingPlay = true;
    if (controller) {
      controller.loadUri(queuedUri);
      setTimeout(() => { if (pendingPlay) { pendingPlay = false; controller.play(); } }, 1500);
    } else {
      loadSpotifyApi();
    }
  }

  turntable.addEventListener("click", () => {
    openSheet();
    if (current < 0 && songs.length) selectSong(0);
  });
  mini.addEventListener("click", openSheet);
  sheetScrim.addEventListener("click", closeSheet);
  sheet.querySelector(".sheet-handle").addEventListener("click", closeSheet);

  // =================================================================
  //  THE END — long letter rolling like end credits
  // =================================================================
  const F = C.finale || {};
  const credits = $("#credits");
  const scroller = credits.querySelector(".credits-scroll");
  const letter = $("#letter");
  (F.letter || "").split(/\n\s*\n/).forEach((para) => {
    const p = el("p", null, para.trim());
    p.style.whiteSpace = "pre-line";
    letter.append(p);
  });
  $("#letter-sign").textContent = F.signature ? `— ${F.signature}` : "";
  (F.credits || []).forEach((c) => {
    const item = el("div", "credit-item");
    item.append(el("p", "role", c.role), el("p", "name", c.name));
    $("#credit-list").append(item);
  });
  $("#credits-closing").textContent = F.closing || "";

  let raf = 0, last = 0, acc = 0, pausedUntil = 0, celebrated = false;
  function tick(now) {
    const dt = last ? now - last : 0;
    last = now;
    if (now > pausedUntil) {
      acc += dt * 0.034; // ~34px per second
      const step = Math.floor(acc);
      if (step) { scroller.scrollTop += step; acc -= step; }
    }
    if (!celebrated && scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4) {
      celebrated = true;
      confetti.rain(3500);
    }
    raf = requestAnimationFrame(tick);
  }
  const holdScroll = () => (pausedUntil = performance.now() + 4000);
  ["wheel", "touchstart", "pointerdown", "keydown"].forEach((ev) => scroller.addEventListener(ev, holdScroll, { passive: true }));

  function openCredits() {
    credits.classList.add("open");
    credits.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    scroller.scrollTop = 0;
    last = 0; acc = 0; celebrated = false;
    pausedUntil = performance.now() + 3400;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  }
  function closeCredits() {
    cancelAnimationFrame(raf);
    credits.classList.remove("open");
    credits.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }
  endBtn.addEventListener("click", openCredits);
  $("#credits-close").addEventListener("click", closeCredits);
  credits.querySelector(".credits-x").addEventListener("click", closeCredits);

  // Keyboard
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (credits.classList.contains("open")) closeCredits();
    else if (viewer.classList.contains("open")) closeViewer();
    else if (sheet.classList.contains("open")) closeSheet();
  });

  // =================================================================
  //  DECOR: string lights + marquee bulbs
  // =================================================================
  const room = $("#room");
  function drawLights() {
    const svg = $("#string-lights");
    const W = room.clientWidth;
    const spans = Math.max(2, Math.round(W / 320));
    const seg = W / spans;
    const sag = 34;
    let out = `<defs><radialGradient id="bulbHalo"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient></defs>`;
    for (let k = 0; k < spans; k++) {
      const x0 = k * seg, x2 = x0 + seg, x1 = x0 + seg / 2, y0 = 6, y1 = y0 + sag * 2;
      out += `<path d="M${x0} ${y0} Q${x1} ${y1} ${x2} ${y0}" fill="none" stroke="#1a120c" stroke-width="2"/>`;
      const n = Math.max(3, Math.round(seg / 75));
      for (let j = 1; j <= n; j++) {
        const t = j / (n + 1);
        const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * x1 + t * t * x2;
        const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * y1 + t * t * y0;
        const delay = (-Math.random() * 4).toFixed(2);
        out += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
          <rect x="-3" y="0" width="6" height="7" fill="#2a1d12"/>
          <circle class="bulb-glow" cy="15" r="18" fill="url(#bulbHalo)" style="animation-delay:${delay}s"/>
          <ellipse cy="14" rx="6" ry="7.5" fill="#fff2c4" stroke="#e8c27a" stroke-width="1"/>
          <path d="M-2 13 l2 4 l2 -4" stroke="#ff9d3b" stroke-width="1" fill="none"/>
        </g>`;
      }
    }
    svg.setAttribute("viewBox", `0 0 ${W} 110`);
    svg.innerHTML = out;
  }

  function drawMarqueeBulbs() {
    const box = $(".marquee-bulbs");
    box.replaceChildren();
    const w = box.clientWidth, h = box.clientHeight;
    const gap = 24;
    const nx = Math.max(2, Math.round(w / gap)), ny = Math.max(2, Math.round(h / gap));
    const put = (x, y) => {
      const b = el("span", "m-bulb");
      b.style.left = x + "px";
      b.style.top = y + "px";
      box.append(b);
    };
    for (let i = 0; i < nx; i++) { put((i / nx) * w, 0); put(w - (i / nx) * w, h); }
    for (let j = 0; j < ny; j++) { put(w, (j / ny) * h); put(0, h - (j / ny) * h); }
  }

  let rt;
  addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => { if (!room.hidden) { drawLights(); drawMarqueeBulbs(); } }, 150);
  });

  // =================================================================
  //  ENTER THE ROOM (called by intro.js) — velvet curtain opens
  // =================================================================
  const curtain = $("#curtain");
  window.showRoom = window.showCalendar = () => {
    room.hidden = false;
    window.scrollTo(0, 0);
    drawLights();
    drawMarqueeBulbs();
    curtain.classList.add("show");
    setTimeout(() => curtain.classList.add("open"), 650);
    setTimeout(() => curtain.classList.remove("show", "open"), 3400);
    setTimeout(() => confetti.burst(innerWidth / 2, innerHeight * 0.32, 90), 1500);
  };
  $("#replay-btn").addEventListener("click", () => location.reload());

  // =================================================================
  //  CONFETTI (no library)
  // =================================================================
  const confetti = (() => {
    const canvas = $("#confetti");
    const ctx = canvas.getContext("2d");
    const colors = ["#f6dc8f", "#d4a94c", "#c9333e", "#fff5e0", "#e8457f", "#7c8cb5"];
    let parts = [], running = false;
    const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
    resize();
    addEventListener("resize", resize);
    function add(x, y, vx, vy) {
      parts.push({ x, y, vx, vy, w: 5 + Math.random() * 6, h: 8 + Math.random() * 8, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, color: colors[(Math.random() * colors.length) | 0], life: 0 });
    }
    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts = parts.filter((p) => p.y < canvas.height + 40 && p.life < 420);
      for (const p of parts) {
        p.vy += 0.16; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life++;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (parts.length) requestAnimationFrame(loop); else running = false;
    }
    const start = () => { if (!running) { running = true; requestAnimationFrame(loop); } };
    return {
      burst(x, y, n = 60) {
        for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, s = 4 + Math.random() * 8; add(x, y, Math.cos(a) * s, Math.sin(a) * s - 4); }
        start();
      },
      rain(ms = 3000) {
        const end = Date.now() + ms;
        const tickR = () => {
          for (let i = 0; i < 5; i++) add(Math.random() * canvas.width, -20, (Math.random() - 0.5) * 3, 2 + Math.random() * 3);
          start();
          if (Date.now() < end) setTimeout(tickR, 50);
        };
        tickR();
      },
    };
  })();
  window.bdayConfetti = confetti;

  updateProgress();
})();
