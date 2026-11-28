(() => {
  const $ = s => document.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const GLYPHS = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ△▽◇◉⊕⌬⍟⟁01";
  const HEX = "0123456789ABCDEF";
  const rnd = s => s[Math.floor(Math.random() * s.length)];
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  /* ---------- pluie de caractères ---------- */
  const cv = $("#rain"), cx = cv.getContext("2d");
  let cols, drops, fs = 14;
  const resize = () => {
    cv.width = innerWidth; cv.height = innerHeight;
    cols = Math.ceil(cv.width / fs);
    drops = Array.from({ length: cols }, () => Math.random() * -100);
  };
  resize(); addEventListener("resize", resize);
  const rain = () => {
    cx.fillStyle = "rgba(0,0,0,.08)";
    cx.fillRect(0, 0, cv.width, cv.height);
    cx.font = fs + "px JetBrains Mono, monospace";
    for (let i = 0; i < cols; i++) {
      if (Math.random() > .55) continue;
      const y = drops[i] * fs;
      cx.fillStyle = Math.random() < .02 ? "#e10600" : "rgba(120,120,120,.55)";
      cx.fillText(Math.random() < .5 ? rnd(HEX) : rnd(GLYPHS), i * fs, y);
      if (y > cv.height && Math.random() > .975) drops[i] = 0;
      drops[i] += .5;
    }
  };
  if (!reduce) setInterval(rain, 60);

  /* ---------- anneau de symboles ---------- */
  $("#ring-text").textContent = "· ILS · OBSERVENT · TOUT · EST · CODE · RIEN · N'EST · HASARD ";

  /* ---------- effet de décodage ---------- */
  const decode = (el, target, speed = 28) => new Promise(done => {
    let frame = 0;
    const total = target.length * 3;
    const t = setInterval(() => {
      el.textContent = [...target].map((c, i) =>
        c === " " ? " " : i < frame / 3 ? c : rnd(HEX + GLYPHS)
      ).join("");
      if (++frame > total) { clearInterval(t); el.textContent = target; done(); }
    }, speed);
  });

  /* ---------- boot ---------- */
  const log = $("#boot-log");
  const lines = [
    "> init sequence ............ ok",
    "> routing through 7 nodes ... ok",
    "> handshake ................. ok",
    "> decrypting identity ....... ",
    "> <span class='r'>warning: you are being watched</span>",
    "> access granted.",
  ];
  const boot = async () => {
    if (reduce || sessionStorageGet("seen")) { log.innerHTML = ""; return; }
    for (const l of lines) {
      log.innerHTML += l + "\n";
      await sleep(260 + Math.random() * 260);
    }
    await sleep(500);
    sessionStorageSet("seen", "1");
  };
  function sessionStorageGet(k) { try { return sessionStorage.getItem(k); } catch { return null; } }
  function sessionStorageSet(k, v) { try { sessionStorage.setItem(k, v); } catch {} }

  /* ---------- présages ---------- */
  const omens = [
    "ils observent.",
    "rien n'est un hasard.",
    "tout est code.",
    "décode-moi.",
    "la porte est déjà ouverte.",
    "tu n'es pas seul ici.",
    "regarde l'œil.",
  ];
  const omen = $("#omen");
  const cycleOmens = async () => {
    let i = 0;
    while (true) {
      await decode(omen, omens[i++ % omens.length], 35);
      await sleep(3800);
      await decode(omen, " ".repeat(1) , 20);
      await sleep(700);
    }
  };

  /* ---------- glitch du nom ---------- */
  const name = $("#name");
  const glitch = async (ms = 260) => {
    name.classList.add("glitch");
    document.body.classList.add("shake");
    await sleep(ms);
    name.classList.remove("glitch");
    document.body.classList.remove("shake");
  };
  const glitchLoop = async () => {
    while (true) {
      await sleep(3000 + Math.random() * 6000);
      if (Math.random() < .5) await decode(name, "CodeXdecodE", 22);
      else await glitch();
    }
  };

  /* ---------- horloge & coordonnées ---------- */
  const pad = n => String(n).padStart(2, "0");
  setInterval(() => {
    const d = new Date();
    $("#clock").textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }, 1000);
  const coord = () => {
    const a = () => `${pad(Math.floor(Math.random() * 90))}°${pad(Math.floor(Math.random() * 60))}'${pad(Math.floor(Math.random() * 60))}"`;
    $("#coords").textContent = `◉ ${a()} N · ${a()} E`;
  };
  setInterval(coord, 2200); coord();

  /* ---------- l'œil suit le curseur ---------- */
  const pupil = document.querySelector(".pupil");
  const sigil = $("#sigil");
  addEventListener("pointermove", e => {
    const r = sigil.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * .52);
    const a = Math.atan2(dy, dx), d = Math.min(4, Math.hypot(dx, dy) / 60);
    pupil.style.transform = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px)`;
  });

  /* ---------- secrets ---------- */
  const reveal = $("#reveal");
  const show = async text => {
    reveal.textContent = "";
    reveal.classList.add("on");
    await decode(reveal, text, 30);
    await sleep(2600);
    reveal.classList.remove("on");
  };
  let clicks = 0;
  sigil.addEventListener("click", async () => {
    clicks++;
    await glitch(180);
    if (clicks === 3) { clicks = 0; show("tu m'as trouvé."); }
  });

  // taper « decode » au clavier
  let buf = "";
  addEventListener("keydown", e => {
    buf = (buf + e.key.toLowerCase()).slice(-6);
    if (buf === "decode") {
      document.body.classList.add("invert");
      setTimeout(() => document.body.classList.remove("invert"), 160);
      show("bienvenue, initié.");
    }
  });

  // indice : message caché en console
  console.log("%c◉ CodeXdecodE", "color:#e10600;font:20px monospace");
  console.log("%ctape « decode ». ou clique trois fois sur l'œil.", "color:#888;font:12px monospace");

  /* ---------- lancement ---------- */
  (async () => {
    await boot();
    $("#boot").classList.add("done");
    $("#main").classList.add("on");
    await decode(name, "CodeXdecodE", 40);
    cycleOmens();
    if (!reduce) glitchLoop();
  })();
})();
