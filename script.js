(() => {
  const $ = (id) => document.getElementById(id);
  const boga = $("boga"),
    mouth = $("mouth"),
    boomText = $("boomText"),
    msg = $("message");
  const countEl = $("count"),
    btn = $("boomBtn");
  const canvas = $("fx"),
    g = canvas.getContext("2d");
  let count = 0;
  const boomSound = new Audio("UNGOL PRANK SOUND.mp3");
  boomSound.preload = "auto";

  const messages = [
    "MATA NA KOL!!",
    "MATA NA!!🖐️",
    "BUTO NANG LIKOD NIMO RON!! ",
    "BADING!!💥",
    "GAI KO SINGKO💸",
    "HUMOTA NIMO OI KISS KO  BI ",
    "BOANGG!!",
    "GANAHAN SAD",
    "TIYA KALUOD!",
  ];
  let lastMsg = -1;

  /* ---------- sound ---------- */
  function playBoom() {
    boomSound.pause();
    boomSound.currentTime = 0;
    boomSound.play().catch((error) => {
      console.warn("Could not play boom sound:", error);
    });
  }

  /* ---------- particles ---------- */
  let parts = [],
    running = false;
  const colors = [
    "#ff5a2c",
    "#ffc83d",
    "#3ddc84",
    "#3db8ff",
    "#c06bff",
    "#ff4fa3",
    "#ffffff",
  ];
  function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
  }
  addEventListener("resize", resize);
  resize();

  function spawnParticles(x, y) {
    for (let i = 0; i < 90; i++) {
      const a = Math.random() * Math.PI * 2,
        sp = 4 + Math.random() * 13;
      parts.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 3,
        r: 3 + Math.random() * 5,
        life: 1,
        decay: 0.008 + Math.random() * 0.014,
        c: colors[(Math.random() * colors.length) | 0],
        sq: Math.random() < 0.5,
        rot: Math.random() * 6,
      });
    }
    if (!running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }
  function tick() {
    g.clearRect(0, 0, canvas.width, canvas.height);
    parts = parts.filter((p) => p.life > 0);
    for (const p of parts) {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.985;
      p.vy = p.vy * 0.985 + 0.28;
      p.life -= p.decay;
      p.rot += 0.15;
      g.globalAlpha = Math.max(p.life, 0);
      g.fillStyle = p.c;
      g.save();
      g.translate(p.x, p.y);
      g.rotate(p.rot);
      if (p.sq) g.fillRect(-p.r, -p.r, p.r * 2, p.r * 2);
      else {
        g.beginPath();
        g.arc(0, 0, p.r, 0, 6.3);
        g.fill();
      }
      g.restore();
    }
    g.globalAlpha = 1;
    if (parts.length) requestAnimationFrame(tick);
    else {
      running = false;
      g.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  /* ---------- smoke ---------- */
  function spawnSmoke(x, y) {
    for (let i = 0; i < 9; i++) {
      const s = document.createElement("div"),
        size = 50 + Math.random() * 70;
      s.className = "smoke";
      s.style.cssText =
        `width:${size}px;height:${size}px;left:${x - size / 2 + (Math.random() * 40 - 20)}px;top:${y - size / 2 + (Math.random() * 40 - 20)}px;` +
        `--dx:${-60 - Math.random() * 200}px;--dy:${-30 - Math.random() * 120}px;animation-delay:${i * 35}ms`;
      document.body.appendChild(s);
      s.addEventListener("animationend", () => s.remove());
    }
  }

  /* ---------- the BOOM ---------- */
  function restart(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }
  function fire() {
    playBoom();
    restart(boga, "recoil");
    restart(boomText, "go");
    document.body.classList.remove("shake");
    void document.body.offsetWidth;
    document.body.classList.add("shake");
    const r = mouth.getBoundingClientRect(),
      x = r.left + r.width / 2,
      y = r.top + r.height / 2;
    spawnSmoke(x, y);
    spawnParticles(x, y);
    spawnParticles(
      innerWidth * (0.2 + Math.random() * 0.6),
      innerHeight * (0.15 + Math.random() * 0.3),
    );
    let i;
    do {
      i = (Math.random() * messages.length) | 0;
    } while (i === lastMsg);
    lastMsg = i;
    msg.textContent = messages[i];
    restart(msg, "pop");
    countEl.textContent = ++count;
  }

  /* ---------- controls ---------- */
  btn.addEventListener("click", fire);
  addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      if (!e.repeat) fire();
    }
 
  });
})();
