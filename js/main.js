/*
  EMOBRAS – comportamento do site
  - topo que encolhe ao rolar
  - links de WhatsApp com mensagem pronta (atributo data-zap)
  - desenho dos formatos de tijolo
  - obras: lista + mapa de distâncias a partir da sede
  - galeria de fotos em modal (Bootstrap)
  - animações de entrada e contadores
*/

function linkZap(mensagem) {
  return "https://wa.me/" + EMOBRAS.whatsapp + "?text=" + encodeURIComponent(mensagem);
}

/* ---------- Topo ---------- */
(function topo() {
  const el = document.querySelector(".topo");
  if (!el) return;
  const atualizar = () => el.classList.toggle("solto", window.scrollY > 40);
  atualizar();
  window.addEventListener("scroll", atualizar, { passive: true });
})();

/* ---------- Links de WhatsApp ---------- */
document.querySelectorAll("[data-zap]").forEach((a) => {
  a.href = linkZap(a.dataset.zap || "Olá! Vim pelo site da Emobras e quero um orçamento.");
  a.target = "_blank";
  a.rel = "noopener";
});
document.querySelectorAll("[data-ano]").forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---------- Formatos do tijolo (desenho em SVG) ---------- */
function tijoloSVG(o) {
  const x = o.x, y = o.y, w = o.w, h = o.h, dx = 30, dy = -24, furos = o.furos ?? 2;
  let s = `<polygon class="fm-topo" points="${x},${y} ${x + dx},${y + dy} ${x + w + dx},${y + dy} ${x + w},${y}"/>` +
    `<rect class="fm-frente" x="${x}" y="${y}" width="${w}" height="${h}"/>` +
    `<polygon class="fm-lado" points="${x + w},${y} ${x + w + dx},${y + dy} ${x + w + dx},${y + dy + h} ${x + w},${y + h}"/>`;
  if (o.canaleta) {
    s += `<polygon class="fm-furo" points="${x + 0.05 * w + 0.3 * dx},${y + 0.3 * dy} ${x + 0.95 * w + 0.3 * dx},${y + 0.3 * dy} ${x + 0.95 * w + 0.7 * dx},${y + 0.7 * dy} ${x + 0.05 * w + 0.7 * dx},${y + 0.7 * dy}"/>`;
  } else {
    for (let i = 0; i < furos; i++) {
      s += `<ellipse class="fm-furo" cx="${x + (w * (i + 0.5)) / furos + dx / 2}" cy="${y + dy / 2}" rx="${Math.min((w / furos) * 0.24, 15)}" ry="6"/>`;
    }
  }
  return s;
}
const FORMATOS = {
  inteiro: { x: 20, y: 60, w: 130, h: 34 },
  meio: { x: 60, y: 60, w: 65, h: 34, furos: 1 },
  canaleta: { x: 20, y: 60, w: 130, h: 34, canaleta: true }
};
document.querySelectorAll("[data-formato]").forEach((el) => {
  el.innerHTML = `<svg viewBox="0 0 200 110" aria-hidden="true">${tijoloSVG(FORMATOS[el.dataset.formato])}</svg>`;
});

/* ---------- Obras: lista + mapa de distâncias ---------- */
(function obras() {
  const lista = document.getElementById("obras-lista");
  const mapa = document.getElementById("obras-mapa");
  const filtros = document.getElementById("obras-filtros");
  if (!lista || !mapa) return;

  const CX = 130, CY = 150, ESC = 3.2; // pixels por km
  const RAD = Math.PI / 180;
  const kmDe = (o) => {
    if (o.lat == null) return null;
    const dLat = (o.lat - SEDE.lat) * RAD, dLon = (o.lon - SEDE.lon) * RAD;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(SEDE.lat * RAD) * Math.cos(o.lat * RAD) * Math.sin(dLon / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(a));
  };
  const xy = (o) => ({
    x: CX + (o.lon - SEDE.lon) * 111.32 * Math.cos(SEDE.lat * RAD) * ESC,
    y: CY - (o.lat - SEDE.lat) * 110.57 * ESC
  });
  const dados = OBRAS.map((o, i) => ({ ...o, i, km: kmDe(o), p: o.lat == null ? null : xy(o) }));
  const txtKm = (o) => (o.km == null ? "região" : "≈ " + Math.round(o.km) + " km");

  lista.innerHTML = dados.map((o) => `
    <li data-grupo="${o.grupo}">
      <button type="button" class="ol-item" data-i="${o.i}" aria-pressed="false">
        <span class="ol-ano">${o.ano}</span>
        <span class="ol-nome">${o.nome}<small>${o.local}</small></span>
        <span class="etiqueta">${o.tipo}</span>
        <span class="ol-km">${txtKm(o)}</span>
      </button>
    </li>`).join("");

  const aneis = [25, 50, 100].map((km) =>
    `<circle class="mp-anel" cx="${CX}" cy="${CY}" r="${km * ESC}"/>` +
    `<text class="mp-km" x="${CX + km * ESC + 5}" y="${CY - 5}">${km} km</text>`).join("");
  const pontos = dados.filter((o) => o.p).map((o) =>
    `<g class="mp-ponto" data-i="${o.i}" data-grupo="${o.grupo}">` +
    `<circle class="alvo" cx="${o.p.x.toFixed(1)}" cy="${o.p.y.toFixed(1)}" r="16"/>` +
    `<circle class="vis" cx="${o.p.x.toFixed(1)}" cy="${o.p.y.toFixed(1)}" r="6.5"/></g>`).join("");

  mapa.innerHTML = `
    <span class="mapa-legenda">Distância em linha reta da sede</span>
    <svg viewBox="0 0 500 520" role="img" aria-label="Mapa de distâncias das obras a partir da sede da Emobras, na CIC, em Curitiba">
      ${aneis}
      <g transform="translate(462 44)"><path class="mp-norte" d="M0 -16 L7 8 L0 3 L-7 8 Z"/><text class="mp-norte-t" x="-4" y="24">N</text></g>
      <line class="mp-fio" id="mp-fio" x1="${CX}" y1="${CY}" x2="${CX}" y2="${CY}" visibility="hidden"/>
      <circle class="mp-sede-halo" cx="${CX}" cy="${CY}" r="16"/>
      <circle class="mp-sede" cx="${CX}" cy="${CY}" r="7"/>
      <text class="mp-sede-t" x="${CX - 12}" y="${CY + 30}" text-anchor="middle">${SEDE.nome}</text>
      ${pontos}
    </svg>
    <div class="mapa-cartao" aria-live="polite">
      <div id="mp-foto"></div>
      <div><b id="mp-nome"></b><small id="mp-info" style="white-space:pre-line"></small></div>
    </div>`;

  const fio = mapa.querySelector("#mp-fio");
  function selecionar(i) {
    const o = dados[i];
    lista.querySelectorAll(".ol-item").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.i === i)));
    mapa.querySelectorAll(".mp-ponto").forEach((g) => g.classList.toggle("on", +g.dataset.i === i));
    if (o.p) {
      fio.setAttribute("x2", o.p.x.toFixed(1));
      fio.setAttribute("y2", o.p.y.toFixed(1));
      fio.setAttribute("visibility", "visible");
    } else {
      fio.setAttribute("visibility", "hidden");
    }
    mapa.querySelector("#mp-foto").innerHTML = o.fotos.length
      ? `<div class="foto-real"><img src="img/obras/${o.fotos[0]}.webp" alt="${o.nome}"></div>`
      : `<div class="foto-slot"><span>sem foto</span></div>`;
    mapa.querySelector("#mp-nome").textContent = o.nome;
    mapa.querySelector("#mp-info").textContent =
      `${o.local} · ${o.ano}\n${o.tipo} · ${o.km == null ? "local não informado" : txtKm(o) + " da sede"}`;
  }

  lista.addEventListener("click", (ev) => { const b = ev.target.closest(".ol-item"); if (b) selecionar(+b.dataset.i); });
  lista.addEventListener("mouseover", (ev) => {
    const b = ev.target.closest(".ol-item");
    if (b && window.matchMedia("(hover: hover)").matches) selecionar(+b.dataset.i);
  });
  lista.addEventListener("focusin", (ev) => { const b = ev.target.closest(".ol-item"); if (b) selecionar(+b.dataset.i); });
  mapa.addEventListener("click", (ev) => { const g = ev.target.closest(".mp-ponto"); if (g) selecionar(+g.dataset.i); });

  if (filtros) {
    filtros.innerHTML = GRUPOS_OBRA.map((g, i) =>
      `<button type="button" data-grupo="${g.id}" aria-pressed="${i === 0}">${g.nome}</button>`).join("");
    filtros.addEventListener("click", (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      const grupo = b.dataset.grupo;
      filtros.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const ok = (el) => grupo === "todas" || el.dataset.grupo === grupo;
      lista.querySelectorAll("li").forEach((li) => (li.hidden = !ok(li)));
      mapa.querySelectorAll(".mp-ponto").forEach((g) => (g.style.display = ok(g) ? "" : "none"));
      const primeiro = lista.querySelector("li:not([hidden]) .ol-item");
      if (primeiro) selecionar(+primeiro.dataset.i);
    });
  }
  selecionar(0);
})();

/* ---------- Galeria de fotos (modal + carrossel do Bootstrap) ---------- */
(function galeria() {
  const grade = document.getElementById("galeria-grade");
  const modalEl = document.getElementById("galeria-modal");
  if (!grade || !modalEl || !window.bootstrap) return;

  const comFotos = OBRAS.filter((o) => o.fotos.length);
  grade.innerHTML = comFotos.map((o, i) => `
    <button type="button" class="galeria-card${i === 1 ? " galeria-destaque" : ""}" data-obra="${o.id}" data-in style="--d:${(i % 3) * 0.06}s">
      <img src="img/obras/${o.fotos[0]}.webp" alt="${o.nome}" loading="lazy">
      <span class="gc-qtd">${o.fotos.length} fotos</span>
      <span class="gc-txt"><b>${o.nome}</b><span>${o.local} · ${o.ano}</span></span>
    </button>`).join("");

  const modal = new bootstrap.Modal(modalEl);
  const itens = modalEl.querySelector(".carousel-inner");
  const titulo = modalEl.querySelector(".modal-title");
  const contador = modalEl.querySelector(".galeria-contador");
  const carrosselEl = modalEl.querySelector(".carousel");
  let total = 0;

  function abrir(id) {
    const o = OBRAS.find((x) => x.id === id);
    if (!o) return;
    total = o.fotos.length;
    titulo.textContent = o.nome;
    itens.innerHTML = o.fotos.map((f, i) => `
      <div class="carousel-item${i === 0 ? " active" : ""}">
        <img src="img/obras/${f}.webp" alt="${o.nome}, foto ${i + 1} de ${o.fotos.length}">
      </div>`).join("");
    contador.textContent = `foto 1 de ${total}`;
    bootstrap.Carousel.getOrCreateInstance(carrosselEl, { interval: false, keyboard: true }).to(0);
    modal.show();
  }

  carrosselEl.addEventListener("slid.bs.carousel", (ev) => {
    contador.textContent = `foto ${ev.to + 1} de ${total}`;
  });
  modalEl.addEventListener("keydown", (ev) => {
    const c = bootstrap.Carousel.getOrCreateInstance(carrosselEl);
    if (ev.key === "ArrowRight") c.next();
    if (ev.key === "ArrowLeft") c.prev();
  });
  grade.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-obra]");
    if (b) abrir(b.dataset.obra);
  });
  document.querySelectorAll("[data-abrir-galeria]").forEach((a) =>
    a.addEventListener("click", (ev) => { ev.preventDefault(); abrir(a.dataset.abrirGaleria); }));

  // Abre direto pelo endereço: obras.html?obra=matinhos
  const pedido = new URLSearchParams(location.search).get("obra");
  if (pedido) abrir(pedido);
})();

/* ---------- Animações de entrada e contadores ---------- */
const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function contar(el) {
  const fim = parseFloat(el.dataset.conta);
  if (semMovimento) { el.textContent = fim.toLocaleString("pt-BR"); return; }
  const dur = 1400, t0 = performance.now();
  const passo = (t) => {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = Math.round(fim * (1 - Math.pow(1 - p, 3))).toLocaleString("pt-BR");
    if (p < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      if (el.matches("[data-in]")) el.classList.add("is-in");
      if (el.matches("[data-conta]")) contar(el);
      obs.unobserve(el);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll("[data-in], [data-conta]").forEach((el) => obs.observe(el));
} else {
  document.querySelectorAll("[data-in]").forEach((el) => el.classList.add("is-in"));
}
