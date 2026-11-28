(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // Effet machine à écrire
  const typed = $(".typed");
  const text = typed.dataset.text;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) typed.textContent = text;
  else {
    let i = 0;
    const tick = () => {
      typed.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(tick, 90 + Math.random() * 80);
    };
    setTimeout(tick, 400);
  }

  // Horloge / timecode
  const clock = $("#clock");
  const start = Date.now();
  const pad = n => String(n).padStart(2, "0");
  setInterval(() => {
    const s = Math.floor((Date.now() - start) / 1000);
    clock.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
    $(".tag").textContent = `> REC ${clock.textContent}:${pad(Math.floor((Date.now() % 1000) / 41.7))}`;
  }, 1000 / 24);

  $("#year").textContent = new Date().getFullYear();

  // Menu mobile
  const btn = $(".menu-btn"), nav = $(".links");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  $$(".links a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

  // Projets
  const grid = $("#projects");
  const labels = { video: "Vidéo", web: "Web", design: "Design" };
  const hues = { video: 0, web: 190, design: 280 };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const render = filter => {
    grid.innerHTML = "";
    window.PROJECTS.forEach((p, i) => {
      if (filter !== "all" && p.category !== filter) return;
      const card = document.createElement("button");
      card.className = "card";
      const h = hues[p.category] ?? 0;
      card.innerHTML = `
        <div class="thumb" style="${p.image ? `background-image:url('${esc(p.image)}')` : `background:linear-gradient(135deg,hsl(${h} 70% 25%),hsl(${h + 40} 60% 8%))`}">
          <span class="mono frame">#${String(i + 1).padStart(3, "0")}</span>
        </div>
        <div class="meta">
          <h3>${esc(p.title)}</h3>
          <p class="mono dim">${labels[p.category] || ""} · ${esc(p.year)}</p>
        </div>`;
      card.addEventListener("click", () => openModal(p));
      grid.appendChild(card);
    });
  };

  $$(".filters button").forEach(b => b.addEventListener("click", () => {
    $$(".filters button").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    render(b.dataset.filter);
  }));
  render("all");

  // Modal
  const modal = $("#modal"), body = $("#modal-body");
  const openModal = p => {
    body.innerHTML = `
      ${p.video ? `<div class="embed"><iframe src="${esc(p.video)}" allowfullscreen loading="lazy" title="${esc(p.title)}"></iframe></div>`
        : p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}">` : ""}
      <p class="mono dim">${labels[p.category] || ""} · ${esc(p.year)}</p>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.description)}</p>
      ${p.link ? `<a class="btn primary" href="${esc(p.link)}" target="_blank" rel="noopener">Voir le projet ↗</a>` : ""}`;
    modal.showModal();
  };
  $(".close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => { body.innerHTML = ""; });

  // Apparition au scroll
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$(".section").forEach(s => io.observe(s));
})();
