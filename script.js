(() => {
  const $ = (sel) => document.querySelector(sel);
  const STORAGE_KEY = "bday-opened-v1";
  const gifts = CONFIG.gifts || [];
  const boxColors = [
    ["#ff9a9e", "#fecfef"], ["#a1c4fd", "#c2e9fb"], ["#ffecd2", "#fcb69f"],
    ["#84fab0", "#8fd3f4"], ["#fbc2eb", "#a6c1ee"], ["#fddb92", "#d1fdff"],
    ["#f6d365", "#fda085"], ["#d4fc79", "#96e6a1"], ["#cfd9df", "#e2ebf0"],
  ];

  let opened = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
  let currentIndex = 0;
  let typeTimer = null;

  // ---------- Fill in names / texts ----------
  document.querySelectorAll(".friend-name").forEach((el) => (el.textContent = CONFIG.friendName));
  document.querySelectorAll(".from-name").forEach((el) => (el.textContent = CONFIG.fromName));
  $("#intro-text").textContent = CONFIG.intro;
  document.title = `Happy Birthday ${CONFIG.friendName} 🎂`;

  // ---------- Lock / countdown ----------
  const bday = CONFIG.birthday ? new Date(CONFIG.birthday + "T00:00:00") : null;
  const isLocked = () => CONFIG.lockUntilBirthday && bday && new Date() < bday;

  function updateCountdown() {
    const el = $("#countdown");
    if (!bday) return;
    const diff = bday - new Date();
    if (diff <= 0) {
      const sameDay = new Date().toDateString() === bday.toDateString();
      el.textContent = sameDay ? "🎉 Hôm nay chính là ngày đó! 🎉" : "";
      return;
    }
    const d = Math.floor(diff / 864e5);
    const h = Math.floor((diff % 864e5) / 36e5);
    const m = Math.floor((diff % 36e5) / 6e4);
    const s = Math.floor((diff % 6e4) / 1e3);
    el.textContent = `Còn ${d} ngày ${h} giờ ${m} phút ${s} giây nữa ⏳`;
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ---------- Background floaties ----------
  const floatEmojis = ["🎈", "💖", "✨", "🎉", "🌸", "⭐", "🎀"];
  const floatWrap = $(".bg-floaties");
  for (let i = 0; i < 16; i++) {
    const f = document.createElement("span");
    f.className = "floaty";
    f.textContent = floatEmojis[i % floatEmojis.length];
    f.style.left = Math.random() * 100 + "vw";
    f.style.fontSize = 18 + Math.random() * 22 + "px";
    f.style.animationDuration = 14 + Math.random() * 16 + "s";
    f.style.animationDelay = -Math.random() * 30 + "s";
    floatWrap.appendChild(f);
  }

  // ---------- Image helper (falls back to emoji if photo missing) ----------
  function setPhoto(frame, img, src) {
    frame.classList.remove("no-photo");
    if (!src) { frame.classList.add("no-photo"); img.removeAttribute("src"); return; }
    img.onerror = () => frame.classList.add("no-photo");
    img.src = src;
  }

  // ---------- Build grid ----------
  const grid = $("#grid");
  gifts.forEach((g, i) => {
    const [c1, c2] = boxColors[i % boxColors.length];
    const btn = document.createElement("button");
    btn.className = "gift";
    btn.setAttribute("aria-label", `Hộp quà số ${i + 1}`);
    btn.innerHTML = `
      <div class="gift-inner">
        <div class="gift-face gift-front" style="background:linear-gradient(135deg,${c1},${c2})">
          <span class="gift-bow">🎀</span>
          <span class="gift-num">${i + 1}</span>
        </div>
        <div class="gift-face gift-back">
          <div class="thumb-fallback">${g.emoji || "🎁"}</div>
          <span class="thumb-title"></span>
        </div>
      </div>`;
    btn.querySelector(".thumb-title").textContent = g.title || "";
    if (g.photo) {
      const img = new Image();
      img.alt = g.title || "";
      img.onload = () => btn.querySelector(".thumb-fallback").replaceWith(img);
      img.src = g.photo;
    }
    btn.addEventListener("click", (e) => onGiftClick(i, e));
    grid.appendChild(btn);
  });
  $("#total-count").textContent = gifts.length;

  function refreshState() {
    const locked = isLocked();
    [...grid.children].forEach((el, i) => {
      el.classList.toggle("opened", opened.has(i));
      el.classList.toggle("locked", locked && !opened.has(i));
    });
    const n = [...opened].filter((i) => i < gifts.length).length;
    $("#opened-count").textContent = n;
    $("#progress-fill").style.width = gifts.length ? (n / gifts.length) * 100 + "%" : "0";

    const finalBtn = $("#final-btn");
    const allDone = n >= gifts.length;
    finalBtn.disabled = !allDone;
    finalBtn.classList.toggle("locked", !allDone);
    finalBtn.classList.toggle("unlocked", allDone);
    finalBtn.textContent = allDone
      ? "💝 Mở món quà cuối cùng 💝"
      : `🔒 Mở thêm ${gifts.length - n} hộp nữa để nhận quà cuối`;
  }

  function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify([...opened])); }

  function onGiftClick(i, e) {
    if (isLocked() && !opened.has(i)) {
      const el = grid.children[i];
      el.animate(
        [{ transform: "translateX(0)" }, { transform: "translateX(-8px)" }, { transform: "translateX(8px)" }, { transform: "translateX(0)" }],
        { duration: 300 }
      );
      toast("Chưa tới sinh nhật đâu, đợi chút nha! 🤫");
      return;
    }
    const firstTime = !opened.has(i);
    opened.add(i);
    save();
    refreshState();
    if (firstTime) {
      const r = e.currentTarget.getBoundingClientRect();
      confetti.burst(r.left + r.width / 2, r.top + r.height / 2, 70);
      setTimeout(() => openModal(i), 550);
    } else {
      openModal(i);
    }
  }

  // ---------- Gift modal ----------
  const modal = $("#modal");
  function openModal(i) {
    currentIndex = i;
    const g = gifts[i];
    setPhoto(modal.querySelector(".photo-frame"), $("#modal-img"), g.photo);
    $("#modal-emoji").textContent = g.emoji || "🎁";
    $("#modal-title").textContent = g.title || `Món quà số ${i + 1}`;
    $("#modal-date").textContent = g.date || "";
    typeText($("#modal-wish"), g.wish || "");
    updateNav();
    showModal(modal);
  }

  function updateNav() {
    const prev = findOpened(currentIndex, -1);
    const next = findOpened(currentIndex, 1);
    $("#prev-btn").style.visibility = prev === -1 ? "hidden" : "visible";
    $("#next-btn").style.visibility = next === -1 ? "hidden" : "visible";
  }
  function findOpened(from, dir) {
    for (let j = from + dir; j >= 0 && j < gifts.length; j += dir) if (opened.has(j)) return j;
    return -1;
  }
  $("#prev-btn").onclick = () => { const j = findOpened(currentIndex, -1); if (j > -1) openModal(j); };
  $("#next-btn").onclick = () => { const j = findOpened(currentIndex, 1); if (j > -1) openModal(j); };

  function typeText(el, text) {
    clearInterval(typeTimer);
    const chars = [...text];
    let k = 0;
    el.innerHTML = "";
    const span = document.createElement("span");
    const caret = document.createElement("span");
    caret.className = "caret";
    el.append(span, caret);
    const finish = () => { clearInterval(typeTimer); span.textContent = text; caret.remove(); el.onclick = null; };
    el.onclick = finish; // click to skip
    typeTimer = setInterval(() => {
      span.textContent += chars[k++] || "";
      if (k >= chars.length) finish();
    }, 32);
  }

  function showModal(m) { m.classList.add("open"); m.setAttribute("aria-hidden", "false"); }
  function closeModal(m) { m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); clearInterval(typeTimer); }
  document.querySelectorAll(".modal").forEach((m) =>
    m.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => closeModal(m)))
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") document.querySelectorAll(".modal.open").forEach(closeModal);
    if (modal.classList.contains("open")) {
      if (e.key === "ArrowLeft") $("#prev-btn").click();
      if (e.key === "ArrowRight") $("#next-btn").click();
    }
  });

  // ---------- Final letter ----------
  $("#final-btn").addEventListener("click", () => {
    const f = CONFIG.finalGift || {};
    const letter = $("#letter");
    setPhoto(letter.querySelector(".photo-frame"), $("#letter-img"), f.photo);
    $("#letter-title").textContent = f.title || "Chúc mừng sinh nhật!";
    $("#letter-message").textContent = f.message || "";
    showModal(letter);
    confetti.rain(4000);
  });

  // ---------- Start / reset ----------
  // Called by intro.js when the intro finishes
  window.showCalendar = () => {
    $("#calendar").classList.add("active");
    window.scrollTo(0, 0);
    setTimeout(() => confetti.burst(window.innerWidth / 2, window.innerHeight / 3, 120), 300);
    playMusic();
  };
  $("#replay-btn").addEventListener("click", () => location.reload());
  $("#reset-btn").addEventListener("click", () => {
    if (!confirm("Đóng lại tất cả các hộp quà?")) return;
    opened.clear();
    save();
    refreshState();
  });

  // ---------- Music ----------
  const audio = $("#bg-music");
  const musicBtn = $("#music-btn");
  if (CONFIG.music) {
    audio.src = CONFIG.music;
    musicBtn.hidden = false;
    musicBtn.onclick = () => (audio.paused ? playMusic() : (audio.pause(), musicBtn.classList.remove("playing")));
  }
  function playMusic() {
    if (!CONFIG.music) return;
    audio.play().then(() => musicBtn.classList.add("playing")).catch(() => {});
  }

  // ---------- Toast ----------
  function toast(msg) {
    const t = document.createElement("div");
    t.textContent = msg;
    Object.assign(t.style, {
      position: "fixed", left: "50%", bottom: "30px", transform: "translateX(-50%)",
      background: "white", padding: "12px 20px", borderRadius: "999px", zIndex: 200,
      boxShadow: "0 6px 20px rgba(0,0,0,.15)", fontWeight: 600,
    });
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }

  // ---------- Confetti (no library) ----------
  const confetti = (() => {
    const canvas = $("#confetti");
    const ctx = canvas.getContext("2d");
    const colors = ["#ff7eb3", "#ffd166", "#06d6a0", "#118ab2", "#c3aed6", "#ff9f1c"];
    let parts = [];
    let running = false;
    const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
    resize();
    addEventListener("resize", resize);

    function add(x, y, vx, vy) {
      parts.push({
        x, y, vx, vy,
        w: 6 + Math.random() * 6, h: 8 + Math.random() * 8,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
        color: colors[(Math.random() * colors.length) | 0], life: 0,
      });
    }
    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts = parts.filter((p) => p.y < canvas.height + 40 && p.life < 400);
      for (const p of parts) {
        p.vy += 0.18; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life++;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (parts.length) requestAnimationFrame(loop);
      else running = false;
    }
    const start = () => { if (!running) { running = true; requestAnimationFrame(loop); } };

    return {
      burst(x, y, n = 60) {
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2;
          const s = 4 + Math.random() * 8;
          add(x, y, Math.cos(a) * s, Math.sin(a) * s - 4);
        }
        start();
      },
      rain(ms = 3000) {
        const end = Date.now() + ms;
        const tick = () => {
          for (let i = 0; i < 6; i++) add(Math.random() * canvas.width, -20, (Math.random() - 0.5) * 3, 2 + Math.random() * 3);
          start();
          if (Date.now() < end) setTimeout(tick, 50);
        };
        tick();
      },
    };
  })();

  window.bdayConfetti = confetti;
  window.bdayMusic = playMusic;
  refreshState();
})();
