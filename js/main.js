/*
  EMOBRAS – comportamento do site
  - topo que encolhe ao rolar
  - links de WhatsApp com mensagem pronta (atributo data-zap)
  - desenho dos formatos de tijolo
  - etapas da obra com fotos ("Do chão ao telhado")
  - obras: lista + mapa de distâncias a partir da sede
  - galeria de fotos em modal (Bootstrap)
  - aviso de cookies e Google Analytics (só se ANALYTICS_ID estiver preenchido em dados.js)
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
  a.addEventListener("click", () => {
    if (typeof window.gtag !== "function") return;
    const lugar = a.closest("section[id], header, footer, .menu-site");
    window.gtag("event", "clique_whatsapp", {
      pagina: location.pathname,
      local: a.classList.contains("zap-flutuante") ? "botao-flutuante" : lugar ? lugar.id || lugar.tagName.toLowerCase() : "pagina"
    });
  });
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

/* ---------- Etapas da obra (abas com fotos) ---------- */
document.querySelectorAll("[data-passos]").forEach((caixa) => {
  const abas = [...caixa.querySelectorAll('[role="tab"]')];
  const paineis = [...caixa.querySelectorAll('[role="tabpanel"]')];
  const barra = caixa.querySelector(".op-barra span");
  let atual = 0;

  function ir(i, focar) {
    atual = (i + abas.length) % abas.length;
    abas.forEach((a, n) => {
      a.setAttribute("aria-selected", String(n === atual));
      a.tabIndex = n === atual ? 0 : -1;
    });
    paineis.forEach((p, n) => p.classList.toggle("ativo", n === atual));
    if (barra) barra.style.width = ((atual + 1) / abas.length) * 100 + "%";
    // no celular as abas rolam na horizontal: mantém a aba atual à vista
    const lista = abas[atual].parentElement;
    if (lista.scrollWidth > lista.clientWidth) {
      lista.scrollTo({ left: abas[atual].offsetLeft - lista.clientWidth / 2 + abas[atual].offsetWidth / 2, behavior: "smooth" });
    }
    if (focar) abas[atual].focus();
    // carrega a foto da próxima etapa antes de o visitante chegar nela
    const prox = paineis[(atual + 1) % paineis.length].querySelector("img");
    if (prox) prox.loading = "eager";
  }

  abas.forEach((a, n) => a.addEventListener("click", () => ir(n)));
  caixa.querySelector('[role="tablist"]').addEventListener("keydown", (ev) => {
    const teclas = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (ev.key in teclas) { ev.preventDefault(); ir(atual + teclas[ev.key], true); }
    if (ev.key === "Home") { ev.preventDefault(); ir(0, true); }
    if (ev.key === "End") { ev.preventDefault(); ir(abas.length - 1, true); }
  });
  caixa.querySelectorAll("[data-passo]").forEach((b) =>
    b.addEventListener("click", () => ir(atual + Number(b.dataset.passo))));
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
  // obras vizinhas (mesmo bairro) ficariam uma em cima da outra: afasta o ponto só no desenho
  const ocupados = [];
  dados.forEach((o) => {
    if (!o.p) return;
    const base = o.p;
    for (let t = 0; t < 12 && ocupados.some((q) => Math.hypot(q.x - o.p.x, q.y - o.p.y) < 11); t++) {
      o.p = { x: base.x + Math.cos(t * 2.4) * 12, y: base.y + Math.sin(t * 2.4) * 12 };
    }
    ocupados.push(o.p);
  });
  const txtKm = (o) => (o.km == null ? "região" : "≈ " + Math.round(o.km) + " km");

  // lista da mais recente para a mais antiga
  lista.innerHTML = [...dados].sort((a, b) => b.ano - a.ano).map((o) => `
    <li data-grupo="${o.grupo}">
      <button type="button" class="ol-item" data-i="${o.i}" aria-pressed="false">
        <span class="ol-ano">${o.ano}</span>
        <span class="ol-nome">${o.nome}<small>${o.local}</small></span>
        <span class="etiqueta">${o.tipo}</span>
        <span class="ol-km">${txtKm(o)}</span>
      </button>
    </li>`).join("");

  // rótulos dos anéis na diagonal (embaixo à direita), para não ficarem fora do enquadramento
  const ANG = 35 * RAD;
  const aneis = [25, 50, 100].map((km) =>
    `<circle class="mp-anel" cx="${CX}" cy="${CY}" r="${km * ESC}"/>` +
    `<text class="mp-km" x="${(CX + Math.cos(ANG) * km * ESC + 6).toFixed(1)}" y="${(CY + Math.sin(ANG) * km * ESC + 4).toFixed(1)}">${km} km</text>`).join("");
  const pontos = dados.filter((o) => o.p).map((o) =>
    `<g class="mp-ponto" data-i="${o.i}" data-grupo="${o.grupo}">` +
    `<circle class="alvo" cx="${o.p.x.toFixed(1)}" cy="${o.p.y.toFixed(1)}" r="16"/>` +
    `<circle class="vis" cx="${o.p.x.toFixed(1)}" cy="${o.p.y.toFixed(1)}" r="6.5"/></g>`).join("");

  // enquadra só a área com obras (sede, pontos e o nome da sede), com folga em cima para a legenda
  const xs = [CX - 60, CX + 40, ...dados.filter((o) => o.p).map((o) => o.p.x)];
  const ys = [CY - 20, CY + 40, ...dados.filter((o) => o.p).map((o) => o.p.y)];
  const vb = { x: Math.min(...xs) - 28, y: Math.min(...ys) - 60 };
  vb.w = Math.max(...xs) + 40 - vb.x;
  vb.h = Math.max(...ys) + 30 - vb.y;

  mapa.innerHTML = `
    <span class="mapa-legenda">Distância em linha reta da sede</span>
    <svg viewBox="${vb.x.toFixed(0)} ${vb.y.toFixed(0)} ${vb.w.toFixed(0)} ${vb.h.toFixed(0)}" role="img" aria-label="Mapa de distâncias das obras a partir da sede da Emobras, na CIC, em Curitiba">
      ${aneis}
      <g transform="translate(${(vb.x + vb.w - 26).toFixed(0)} ${(vb.y + 34).toFixed(0)})"><path class="mp-norte" d="M0 -16 L7 8 L0 3 L-7 8 Z"/><text class="mp-norte-t" x="-4" y="24">N</text></g>
      <line class="mp-fio" id="mp-fio" x1="${CX}" y1="${CY}" x2="${CX}" y2="${CY}" visibility="hidden"/>
      <circle class="mp-sede-halo" cx="${CX}" cy="${CY}" r="16"/>
      <circle class="mp-sede" cx="${CX}" cy="${CY}" r="7"/>
      <text class="mp-sede-t" x="${CX - 12}" y="${CY + 30}" text-anchor="middle">${SEDE.nome}</text>
      ${pontos}
    </svg>
    <div class="mapa-cartao" aria-live="polite">
      <div id="mp-foto"></div>
      <div><b id="mp-nome"></b><small id="mp-info" style="white-space:pre-line"></small><span id="mp-link"></span></div>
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
      ? `<div class="foto-real"><img src="img/obras/mini/${o.fotos[0]}.webp" alt="${o.nome}"></div>`
      : `<div class="foto-slot"><span>sem foto</span></div>`;
    mapa.querySelector("#mp-nome").textContent = o.nome;
    mapa.querySelector("#mp-info").textContent =
      `${o.local} · ${o.ano}\n${o.tipo} · ${o.km == null ? "local não informado" : txtKm(o) + " da sede"}`;
    mapa.querySelector("#mp-link").innerHTML = o.fotos.length
      ? `<a class="mp-ver" href="obras.html?obra=${o.id}" data-abrir-galeria="${o.id}">Ver ${o.fotos.length} fotos</a>`
      : "";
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
  selecionar(+lista.querySelector(".ol-item").dataset.i);
})();

/* ---------- Galeria de fotos (modal + carrossel do Bootstrap) ---------- */
(function galeria() {
  const grade = document.getElementById("galeria-grade");
  const modalEl = document.getElementById("galeria-modal");
  if (!grade || !modalEl || !window.bootstrap) return;

  const comFotos = OBRAS.filter((o) => o.fotos.length);
  grade.innerHTML = comFotos.map((o, i) => `
    <button type="button" class="galeria-card${GALERIA_DESTAQUES.includes(o.id) ? " galeria-destaque" : ""}" data-obra="${o.id}" data-in style="--d:${(i % 3) * 0.06}s">
      <img src="img/obras/mini/${o.fotos[0]}.webp" alt="${o.nome}" loading="lazy">
      <span class="gc-qtd">${o.fotos.length} fotos</span>
      <span class="gc-txt"><b>${o.nome}</b><span>${o.local} · ${o.ano}</span></span>
    </button>`).join("");

  const modal = new bootstrap.Modal(modalEl);
  const itens = modalEl.querySelector(".carousel-inner");
  const titulo = modalEl.querySelector(".modal-title");
  const contador = modalEl.querySelector(".galeria-contador");
  const carrosselEl = modalEl.querySelector(".carousel");
  let total = 0;

  // fotos antigas (pequenas) aparecem no máximo com o dobro do tamanho original, para não borrar
  function limitar(img) {
    if (img.naturalWidth && img.naturalWidth < 900) img.style.maxWidth = img.naturalWidth * 2 + "px";
  }

  function abrir(id) {
    const o = OBRAS.find((x) => x.id === id);
    if (!o || !o.fotos.length) return;
    total = o.fotos.length;
    titulo.textContent = o.nome;
    itens.innerHTML = o.fotos.map((f, i) => `
      <div class="carousel-item${i === 0 ? " active" : ""}">
        <div class="gal-foto"><img src="img/obras/${f}.webp" alt="${o.nome}, foto ${i + 1} de ${o.fotos.length}"${i > 1 ? ' loading="lazy"' : ""}></div>
      </div>`).join("");
    itens.querySelectorAll("img").forEach((img) => {
      if (img.complete) limitar(img); else img.addEventListener("load", () => limitar(img), { once: true });
    });
    contador.textContent = `foto 1 de ${total}`;
    bootstrap.Carousel.getOrCreateInstance(carrosselEl, { interval: false, keyboard: true }).to(0);
    modal.show();
  }

  carrosselEl.addEventListener("slid.bs.carousel", (ev) => {
    contador.textContent = `foto ${ev.to + 1} de ${total}`;
    const prox = itens.children[ev.to + 1];
    if (prox) prox.querySelector("img").loading = "eager";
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
  // links "Ver fotos" (inclusive os criados depois, no cartão do mapa)
  document.addEventListener("click", (ev) => {
    const a = ev.target.closest("[data-abrir-galeria]");
    if (!a) return;
    ev.preventDefault();
    abrir(a.dataset.abrirGaleria);
  });

  // Abre direto pelo endereço: obras.html?obra=matinhos
  const pedido = new URLSearchParams(location.search).get("obra");
  if (pedido) abrir(pedido);
})();

/* ---------- Aviso de cookies + Google Analytics 4 ---------- */
(function medicao() {
  if (typeof ANALYTICS_ID === "undefined" || !ANALYTICS_ID) return;
  const CHAVE = "emobras-cookies";
  const ler = () => { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } };
  const gravar = (v) => { try { localStorage.setItem(CHAVE, v); } catch (e) { /* navegação privada */ } };

  function carregar() {
    if (typeof window.gtag === "function") return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", ANALYTICS_ID);
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ANALYTICS_ID);
    document.head.appendChild(s);
  }

  function aviso() {
    if (document.querySelector(".aviso-cookies")) return;
    const el = document.createElement("div");
    el.className = "aviso-cookies";
    el.setAttribute("role", "region");
    el.setAttribute("aria-label", "Aviso de cookies");
    el.innerHTML = `
      <p>Usamos cookies do Google Analytics só para contar visitas e cliques no WhatsApp, se você deixar. <a href="privacidade.html">Saiba mais</a></p>
      <div class="aviso-botoes">
        <button type="button" data-escolha="nao">Recusar</button>
        <button type="button" data-escolha="sim" class="aceitar">Aceitar</button>
      </div>`;
    el.addEventListener("click", (ev) => {
      const b = ev.target.closest("[data-escolha]");
      if (!b) return;
      gravar(b.dataset.escolha);
      if (b.dataset.escolha === "sim") {
        carregar();
      } else if (typeof window.gtag === "function") {
        // recusou depois de ter aceitado: recarrega a página sem o Analytics
        location.reload();
      }
      el.remove();
    });
    document.body.appendChild(el);
  }

  const escolha = ler();
  if (escolha === "sim") carregar();
  else if (escolha !== "nao") aviso();
  document.querySelectorAll("[data-cookies]").forEach((b) => {
    b.hidden = false;
    b.addEventListener("click", aviso);
  });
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
