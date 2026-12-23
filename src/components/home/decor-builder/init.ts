// @ts-nocheck
/* Comportamento do "Monte a sua decoração" (vindo da prévia aprovada).
   Limitado ao elemento raiz; ouvintes são desfeitos na limpeza. */
export type BuilderItem = { n: number; nome: string; cat: string; img: string; t: string };
export function initDecorBuilder(
  root: HTMLElement,
  opts: { items: BuilderItem[]; phone: string },
): () => void {
  const ac = new AbortController();
  const origAdd = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (t, f, o) {
    const opt =
      o && typeof o === "object"
        ? { ...o, signal: ac.signal }
        : { capture: !!o, signal: ac.signal };
    return origAdd.call(this, t, f, opt);
  };
  try {
    const WA = opts.phone;
    const $ = (s) => root.querySelector(s),
      $$ = (s) => [...root.querySelectorAll(s)];
    const esc = (s) =>
      String(s).replace(
        /[&<>"']/g,
        (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
      );
    const pad = (n) => String(n).padStart(2, "0");
    const IT = opts.items;
    /* ---------- Monte sua decoração ---------- */
    const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const mix = (a, b, t) =>
      "#" +
      hex(a)
        .map((v, i) =>
          Math.round(v + (hex(b)[i] - v) * t)
            .toString(16)
            .padStart(2, "0"),
        )
        .join("");
    const lum = (h) => {
      const [r, g, b] = hex(h);
      return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    };
    const FMT = [
      { id: "mesa", n: "Festa na Mesa", p: 60, img: "/mv-imagens/t/foto-05.jpg" },
      { id: "kit", n: "Kit Pegue e Monte", p: 100, img: "/mv-imagens/t/foto-12.jpg" },
      { id: "pronta", n: "Decoração Pronta", p: 300, img: "/mv-imagens/t/foto-40.jpg" },
    ];
    const PAN = [
      ["redondo", "Redondo"],
      ["arco", "Arco romano"],
      ["trio", "Trio de painéis"],
      ["quadrado", "Quadro com moldura"],
    ];
    const PANC = [
      ["Rosa", "#f3b7c6"],
      ["Rosé", "#e8bcae"],
      ["Branco", "#f8f4ef"],
      ["Azul bebê", "#b9d6f2"],
      ["Azul royal", "#3f6fd8"],
      ["Lilás", "#cdb8ec"],
      ["Verde menta", "#bfe6d8"],
      ["Amarelo", "#f6e19a"],
      ["Vinho", "#7a2338"],
      ["Preto", "#2a2326"],
      ["Dourado", "#d9b465"],
    ];
    const ARC = [
      ["lateral", "Arco lateral"],
      ["completo", "Arco completo"],
      ["duplo", "Dois lados"],
      ["nenhum", "Sem arco"],
    ];
    const BAL = [
      ["Rosa", "#f29bb8"],
      ["Rosé gold", "#d8a39b"],
      ["Pink", "#e0487f"],
      ["Lilás", "#b99be6"],
      ["Azul bebê", "#9cc8f2"],
      ["Azul royal", "#3f6fd8"],
      ["Verde menta", "#8fd6c2"],
      ["Verde", "#3aa05a"],
      ["Amarelo", "#f6d36b"],
      ["Laranja", "#f39a4a"],
      ["Vermelho", "#d8323c"],
      ["Dourado", "#c79a3e"],
      ["Prata", "#c4c8cf"],
      ["Branco", "#f7f3f0"],
      ["Preto", "#2a2326"],
      ["Marrom", "#8a5a44"],
    ];
    const MESA = [
      ["cavalete", "Cavalete provençal"],
      ["dourada", "Mesa dourada"],
      ["cilindros", "Trio de cilindros"],
    ];
    const CILC = [
      ["Branco", "#f7f3ef"],
      ["Dourado", "#d2aa5a"],
      ["Rosa", "#f0b3c3"],
      ["Azul", "#a9c9ec"],
      ["Verde menta", "#bfe6d8"],
      ["Preto", "#2b2427"],
    ];
    const ENF = [
      ["bolo", "Bolo fake"],
      ["doces", "Bandeja de doces"],
      ["flores", "Vaso de flores"],
      ["neon", "Número neon"],
      ["tapete", "Tapete"],
    ];
    const DEF = () => ({
      fmt: "kit",
      pan: "redondo",
      panC: "Azul bebê",
      nome: "Helena",
      tema: null,
      temaTxt: "",
      arc: "lateral",
      bal: ["Azul royal", "Pink", "Branco"],
      bub: true,
      chao: false,
      mesa: "cavalete",
      cil: 2,
      cilC: "Branco",
      enf: ["bolo", "flores", "doces"],
      idade: "1",
      ent: "Quero entrega",
    });
    let S = DEF(),
      tab = 0;
    const colOf = (L, n) => (L.find((x) => x[0] === n) || L[0])[1];

    /* ícones das opções */
    const icoP = {
      redondo: '<circle cx="27" cy="22" r="17" fill="#f3b7c6"/>',
      arco: '<path d="M15 42V20a12 12 0 0 1 24 0v22z" fill="#f3b7c6"/>',
      trio: '<path d="M20 42V14a7 7 0 0 1 14 0v28zM7 42V24a5 5 0 0 1 10 0v18zM37 42V24a5 5 0 0 1 10 0v18z" fill="#f3b7c6"/>',
      quadrado:
        '<rect x="11" y="5" width="32" height="36" rx="3" fill="#f3b7c6" stroke="#c9a04f" stroke-width="2.5"/>',
    };
    const bb = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
    const icoA = {
      lateral:
        '<circle cx="27" cy="24" r="13" fill="#f3e8dc"/>' +
        [
          [12, 36],
          [11, 28],
          [13, 20],
          [18, 13],
          [25, 9],
        ]
          .map(([x, y], i) => bb(x, y, 5, ["#f29bb8", "#c9a04f", "#e0487f"][i % 3]))
          .join(""),
      completo:
        '<circle cx="27" cy="24" r="13" fill="#f3e8dc"/>' +
        [
          [12, 34],
          [12, 24],
          [16, 15],
          [24, 10],
          [32, 10],
          [39, 15],
          [42, 24],
          [42, 34],
        ]
          .map(([x, y], i) => bb(x, y, 4.6, ["#f29bb8", "#c9a04f", "#e0487f"][i % 3]))
          .join(""),
      duplo:
        '<circle cx="27" cy="24" r="13" fill="#f3e8dc"/>' +
        [
          [12, 36],
          [11, 28],
          [14, 20],
          [42, 36],
          [43, 28],
          [40, 20],
        ]
          .map(([x, y], i) => bb(x, y, 5, ["#f29bb8", "#c9a04f", "#e0487f"][i % 3]))
          .join(""),
      nenhum: '<circle cx="27" cy="24" r="13" fill="#f3e8dc"/>',
    };
    const icoM = {
      cavalete:
        '<rect x="8" y="16" width="38" height="4" rx="1" fill="#e6dcd2"/><rect x="11" y="20" width="32" height="18" fill="#f6f1ea" stroke="#ddd0c3"/>',
      dourada:
        '<rect x="8" y="16" width="38" height="3" fill="#c9a04f"/><path d="M12 19l9 20M42 19l-9 20M14 30h26" stroke="#c9a04f" stroke-width="2"/>',
      cilindros:
        '<rect x="6" y="20" width="12" height="20" fill="#f1e9e1" stroke="#ddd0c3"/><rect x="21" y="12" width="12" height="28" fill="#f1e9e1" stroke="#ddd0c3"/><rect x="36" y="24" width="12" height="16" fill="#f1e9e1" stroke="#ddd0c3"/>',
    };
    const optBtns = (L, ico, key) =>
      L.map(
        ([id, n]) =>
          `<button class="op" data-k="${key}" data-v="${id}"><svg viewBox="0 0 54 44">${ico[id]}</svg>${n}</button>`,
      ).join("");
    const swBtns = (L, key) =>
      L.map(
        ([n, c]) =>
          `<button data-k="${key}" data-v="${n}" style="--c:${c}" aria-label="${n}" title="${n}"></button>`,
      ).join("");
    $("#oFmt").innerHTML = FMT.map(
      (f) =>
        `<button class="op" data-k="fmt" data-v="${f.id}"><img src="${f.img}" alt=""><div><b style="display:block;font-size:.85rem">${f.n}</b><small>a partir de R$ ${f.p}</small></div></button>`,
    ).join("");
    $("#oPan").innerHTML = optBtns(PAN, icoP, "pan");
    $("#oArc").innerHTML = optBtns(ARC, icoA, "arc");
    $("#oMesa").innerHTML = optBtns(MESA, icoM, "mesa");
    $("#oPanC").innerHTML = swBtns(PANC, "panC");
    $("#oBal").innerHTML = swBtns(BAL, "bal");
    $("#oCilC").innerHTML = swBtns(CILC, "cilC");
    $("#oEnf").innerHTML = ENF.map(
      ([id, n]) => `<label><input type="checkbox" data-e="${id}">${n}</label>`,
    ).join("");
    $("#oTema").innerHTML = IT.map(
      (i) =>
        `<button data-tema="${i.n}"><img src="${i.t}" alt="" loading="lazy"><span>${esc(i.nome)}</span></button>`,
    ).join("");

    /* cena */
    const svg = $("#scene");
    const CX = 400,
      FLOOR = 535;
    function rng(seed) {
      return () => {
        seed |= 0;
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    const PG = {
      redondo: { c: [400, 250], rx: 180, ry: 180 },
      arco: { c: [400, 300], rx: 140, ry: 190 },
      trio: { c: [400, 295], rx: 200, ry: 195 },
      quadrado: { c: [400, 280], rx: 180, ry: 200 },
    };
    /* ===== Versão realista: luz suave vinda de cima/esquerda, sombras de contato,
   látex acetinado nos balões (como a foto de referência), madeira, metal e tecido. ===== */
    const tint = (c, t) => mix(c, "#ffffff", t);
    const shade = (c, t) => mix(c, "#22142c", t);
    const gradB = (id, c) => {
      const metal = c === "#c79a3e" || c === "#c4c8cf",
        claro = lum(c) > 0.82,
        escuro = lum(c) < 0.22;
      if (metal)
        return `<radialGradient id="${id}" cx="42%" cy="38%" r="62%" fx="34%" fy="28%"><stop offset="0" stop-color="${tint(c, 0.85)}"/><stop offset=".14" stop-color="${tint(c, 0.4)}"/><stop offset=".34" stop-color="${c}"/><stop offset=".52" stop-color="${shade(c, 0.26)}"/><stop offset=".7" stop-color="${tint(c, 0.18)}"/><stop offset=".86" stop-color="${shade(c, 0.22)}"/><stop offset="1" stop-color="${shade(c, 0.55)}"/></radialGradient>`;
      if (claro)
        return `<radialGradient id="${id}" cx="44%" cy="40%" r="62%" fx="36%" fy="30%"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#f6f3f6"/><stop offset=".78" stop-color="#e2dde6"/><stop offset=".94" stop-color="#c9c2cf"/><stop offset="1" stop-color="#b3aabb"/></radialGradient>`;
      return `<radialGradient id="${id}" cx="44%" cy="40%" r="62%" fx="36%" fy="30%"><stop offset="0" stop-color="${tint(c, escuro ? 0.3 : 0.32)}"/><stop offset=".22" stop-color="${tint(c, 0.08)}"/><stop offset=".6" stop-color="${c}"/><stop offset=".86" stop-color="${shade(c, 0.24)}"/><stop offset="1" stop-color="${shade(c, 0.5)}"/></radialGradient>`;
    };
    // camadas compartilhadas do balão: brilho largo acetinado, reflexo pequeno, luz de rebote na borda e sombra de contato
    const BAL_FX = `<radialGradient id="bsh" cx="36%" cy="30%" r="36%"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".55" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="bsp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".62" stop-color="#fff" stop-opacity=".92"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="brm" cx="50%" cy="50%" r="50%" fx="60%" fy="66%"><stop offset=".8" stop-color="#fff" stop-opacity="0"/><stop offset=".95" stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="bao" cx="50%" cy="50%" r="50%"><stop offset=".55" stop-color="#2a1830" stop-opacity=".32"/><stop offset="1" stop-color="#2a1830" stop-opacity="0"/></radialGradient><radialGradient id="bub" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset=".78" stop-color="#fff" stop-opacity=".12"/><stop offset=".94" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity=".15"/></radialGradient><radialGradient id="csh" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3b2418" stop-opacity=".38"/><stop offset=".6" stop-color="#3b2418" stop-opacity=".14"/><stop offset="1" stop-color="#3b2418" stop-opacity="0"/></radialGradient><linearGradient id="gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a6420"/><stop offset=".22" stop-color="#d9b560"/><stop offset=".38" stop-color="#fff1c2"/><stop offset=".55" stop-color="#c99a3e"/><stop offset=".8" stop-color="#e8c878"/><stop offset="1" stop-color="#7d5a1c"/></linearGradient><linearGradient id="goldv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c2"/><stop offset=".4" stop-color="#d4ab52"/><stop offset="1" stop-color="#8a6420"/></linearGradient>`;
    // um balão: sombra de contato, corpo levemente oval (girado ao acaso), brilho, reflexo e borda
    function balao(cx, cy, r, fill, rot, dl, bolha) {
      const cab = dl == null ? "<g>" : `<g class="bb" style="--dl:${dl}s">`;
      const x = cx.toFixed(1),
        y = cy.toFixed(1),
        ry = (r * 1.06).toFixed(1),
        rr = r.toFixed(1);
      const ao = `<ellipse cx="${(cx + r * 0.16).toFixed(1)}" cy="${(cy + r * 0.22).toFixed(1)}" rx="${(r * 1.12).toFixed(1)}" ry="${(r * 1.16).toFixed(1)}" fill="url(#bao)"/>`;
      if (bolha)
        return `${cab}${ao}<circle cx="${x}" cy="${y}" r="${rr}" fill="url(#bub)" stroke="#fff" stroke-opacity=".7" stroke-width=".8"/><ellipse cx="${(cx - r * 0.36).toFixed(1)}" cy="${(cy - r * 0.42).toFixed(1)}" rx="${(r * 0.22).toFixed(1)}" ry="${(r * 0.12).toFixed(1)}" fill="#fff" opacity=".85" transform="rotate(-35 ${(cx - r * 0.36).toFixed(1)} ${(cy - r * 0.42).toFixed(1)})"/><path d="M${(cx + r * 0.2).toFixed(1)} ${(cy + r * 0.72).toFixed(1)}a${(r * 0.8).toFixed(1)} ${(r * 0.8).toFixed(1)} 0 0 0 ${(r * 0.52).toFixed(1)} ${(-r * 0.5).toFixed(1)}" stroke="#fff" stroke-opacity=".55" stroke-width="${(r * 0.06).toFixed(1)}" fill="none" stroke-linecap="round"/></g>`;
      const sx = cx - r * 0.36,
        sy = cy - r * 0.42,
        f = (v) => v.toFixed(1);
      return `${cab}${ao}<g transform="rotate(${rot.toFixed(0)} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${rr}" ry="${ry}" fill="${fill}"/><ellipse cx="${x}" cy="${y}" rx="${rr}" ry="${ry}" fill="url(#bsh)"/><ellipse cx="${x}" cy="${y}" rx="${rr}" ry="${ry}" fill="url(#brm)"/></g><g transform="rotate(-40 ${f(sx)} ${f(sy)})"><ellipse cx="${f(sx)}" cy="${f(sy)}" rx="${f(r * 0.22)}" ry="${f(r * 0.1)}" fill="url(#bsp)"/></g><circle cx="${f(cx - r * 0.12)}" cy="${f(cy - r * 0.56)}" r="${f(r * 0.045)}" fill="#fff" opacity=".85"/><path d="M${f(cx + r * 0.5)} ${f(cy + r * 0.58)}q${f(r * 0.28)} ${f(-r * 0.22)} ${f(r * 0.32)} ${f(-r * 0.55)}" stroke="#fff" stroke-opacity=".28" stroke-width="${f(r * 0.07)}" stroke-linecap="round" fill="none"/></g>`;
    }
    function L_wall() {
      return `<defs><linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6efe8"/><stop offset=".7" stop-color="#f3e8de"/><stop offset="1" stop-color="#e9dacc"/></linearGradient><radialGradient id="wlz" cx="50%" cy="22%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset=".6" stop-color="#3a2418" stop-opacity="0"/><stop offset="1" stop-color="#3a2418" stop-opacity=".22"/></radialGradient><linearGradient id="ripa" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".035"/><stop offset=".12" stop-color="#fff" stop-opacity=".3"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".04"/></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcc3a4"/><stop offset=".4" stop-color="#d2b591"/><stop offset="1" stop-color="#bd9a72"/></linearGradient><linearGradient id="rfg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="rfm" maskUnits="userSpaceOnUse" x="0" y="${FLOOR}" width="800" height="${600 - FLOOR}"><rect x="0" y="${FLOOR}" width="800" height="${600 - FLOOR}" fill="url(#rfg)"/></mask><linearGradient id="flr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient><filter id="glw" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="4" dy="10" stdDeviation="9" flood-color="#3a2014" flood-opacity=".26"/></filter><filter id="shb" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="2" dy="6" stdDeviation="5" flood-color="#2a1830" flood-opacity=".28"/></filter>${BAL_FX}${OBJ_FX}</defs>
<rect width="800" height="600" fill="url(#wl)"/>${[...Array(9)].map((_, i) => `<rect x="${i * 92 - 10}" y="0" width="92" height="${FLOOR - 60}" fill="url(#ripa)"/><rect x="${i * 92 - 12}" y="0" width="4" height="${FLOOR - 60}" fill="#bfa995" opacity=".35" filter="url(#sb2)"/><rect x="${i * 92 - 10}" y="0" width="1.2" height="${FLOOR - 60}" fill="#cdb7a3"/><rect x="${i * 92 - 8.6}" y="0" width="1" height="${FLOOR - 60}" fill="#fff" opacity=".7"/>`).join("")}<rect width="800" height="${FLOOR - 60}" fill="url(#wlz)"/>
<rect y="${FLOOR - 66}" width="800" height="8" fill="#f7f0e8"/><rect y="${FLOOR - 58}" width="800" height="2" fill="#c9b09a"/>
<rect y="${FLOOR - 56}" width="800" height="${600 - FLOOR + 56}" fill="url(#fl)"/>${[...Array(7)].map((_, i) => `<line x1="0" x2="800" y1="${FLOOR - 56 + i * 20 + 6}" y2="${FLOOR - 56 + i * 20 + 6}" stroke="#9c7a56" stroke-opacity=".28"/>`).join("")}${[
        ...Array(14),
      ]
        .map((_, i) => {
          const row = i % 7;
          return `<line x1="${(i * 137 + row * 61) % 800}" x2="${(i * 137 + row * 61) % 800}" y1="${FLOOR - 56 + row * 20 + 6}" y2="${FLOOR - 56 + row * 20 + 26}" stroke="#9c7a56" stroke-opacity=".22"/>`;
        })
        .join("")}<rect y="${FLOOR - 56}" width="800" height="60" fill="url(#flr)"/>`;
    }
    function L_panel() {
      const c = colOf(PANC, S.panC),
        dk = lum(c) < 0.45,
        tx = dk ? "#F6D36B" : "#1B3A8A";
      // tecido sublimado esticado: centro mais claro, bordas que curvam para trás
      const g = `<defs><radialGradient id="pg" cx="44%" cy="38%" r="65%"><stop offset="0" stop-color="${tint(c, 0.32)}"/><stop offset=".55" stop-color="${tint(c, 0.06)}"/><stop offset=".88" stop-color="${shade(c, 0.1)}"/><stop offset="1" stop-color="${shade(c, 0.26)}"/></radialGradient><pattern id="pd" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.4" fill="#fff" opacity=".28"/></pattern><pattern id="glt" width="57" height="61" patternUnits="userSpaceOnUse">${[
        [5, 9, 0.9],
        [23, 4, 0.6],
        [41, 17, 1],
        [13, 31, 0.7],
        [33, 38, 0.8],
        [50, 47, 0.6],
        [7, 52, 0.9],
        [27, 56, 0.5],
        [46, 28, 0.7],
        [18, 20, 0.5],
      ]
        .map(([a, b, s]) => `<circle cx="${a}" cy="${b}" r="${s}" fill="#fff" opacity=".75"/>`)
        .join(
          "",
        )}</pattern><linearGradient id="prl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
      let sh = "",
        ty = 250,
        w = 300;
      if (S.pan === "redondo") {
        sh = `<circle cx="400" cy="250" r="170" fill="url(#pg)"/><circle cx="400" cy="250" r="170" fill="url(#pd)"/><circle cx="400" cy="250" r="170" fill="url(#prl)"/><circle cx="400" cy="250" r="158" fill="none" stroke="url(#gold)" stroke-width="2.5" opacity=".85"/>`;
        ty = 205;
        w = 250;
      }
      if (S.pan === "arco") {
        const p = "M265 476V280a135 135 0 0 1 270 0v196z";
        sh = `<path d="${p}" fill="url(#pg)"/><path d="${p}" fill="url(#pd)"/><path d="${p}" fill="url(#prl)"/><path d="M279 476V282a121 121 0 0 1 242 0v194" fill="none" stroke="url(#gold)" stroke-width="2.5" opacity=".85"/>`;
        ty = 245;
        w = 220;
      }
      if (S.pan === "trio") {
        const a = "M325 476V185a75 75 0 0 1 150 0v291z",
          b = "M218 476V290a48 48 0 0 1 96 0v186z",
          d = "M486 476V290a48 48 0 0 1 96 0v186z";
        sh = `<path d="${b}" fill="url(#pg)" opacity=".75"/><path d="${d}" fill="url(#pg)" opacity=".75"/><path d="${b}" fill="url(#pd)"/><path d="${d}" fill="url(#pd)"/><path d="${a}" fill="url(#pg)" filter="url(#sh)"/><path d="${a}" fill="url(#pd)"/><path d="${a}" fill="url(#prl)"/>`;
        ty = 215;
        w = 135;
      }
      if (S.pan === "quadrado") {
        sh = `<rect x="250" y="95" width="300" height="381" rx="10" fill="url(#pg)" stroke="url(#gold)" stroke-width="10"/><rect x="250" y="95" width="300" height="381" rx="10" fill="url(#pd)"/><rect x="266" y="111" width="268" height="349" rx="4" fill="none" stroke="#fff3cf" stroke-width="1.5" opacity=".8"/>`;
        ty = 215;
        w = 250;
      }
      const nm = S.nome.trim(),
        fs = Math.min(78, (w * 1.9) / Math.max(nm.length, 3));
      const tema = S.tema ? IT.find((i) => i.n === S.tema).nome : S.temaTxt;
      return (
        g +
        `<g class="pop sway"><g transform="translate(14 18)" opacity=".24" filter="url(#sb3)">${sh.replace(/fill="[^"]*"/g, 'fill="#2a1a10"').replace(/stroke="[^"]*"/g, 'stroke="none"')}</g><g transform="translate(3 4)">${sh
          .replace(/fill="url\(#pg\)"/g, `fill="${shade(c, 0.32)}"`)
          .replace(/fill="url\(#p[dr]l?\)"/g, 'fill="none"')
          .replace(/stroke="[^"]*"/g, 'stroke="none"')}</g>${sh}${sh
          .replace(/fill="[^"]*"/g, 'fill="url(#glt)"')
          .replace(/stroke="[^"]*"/g, 'stroke="none"')
          .replace(/filter="[^"]*"/g, "")}</g>` +
        (nm
          ? `<text class="pop" style="--dl:.15s" x="400" y="${ty}" text-anchor="middle" font-family="Great Vibes,cursive" font-size="${fs}" fill="${tx}" stroke="${dk ? "#00000033" : "#ffffff66"}" stroke-width=".6" paint-order="stroke">${esc(nm)}</text>`
          : "") +
        (tema
          ? `<text class="pop" style="--dl:.25s" x="400" y="${ty + (nm ? 36 : 0)}" text-anchor="middle" font-family="Poppins,sans-serif" font-size="13" letter-spacing="3" fill="${tx}" opacity=".85">${esc(tema.toUpperCase().slice(0, 28))}</text>`
          : "")
      );
    }
    function L_bal() {
      const cols = S.bal.length ? S.bal : ["Branco"];
      const d = cols.map((n, i) => gradB("b" + i, colOf(BAL, n))).join("");
      if (S.arc === "nenhum") return `<defs>${d}</defs>`;
      const bs = balloons();
      const R = rng(99);
      return (
        `<defs>${d}</defs><g filter="url(#shb)">` +
        (() => {
          // Em blocos: ~8 animações em vez de ~100 (muito mais leve no celular)
          const BL = 8,
            tam = Math.ceil(bs.length / BL);
          let h = "";
          for (let c = 0; c < BL; c++) {
            const grupo = bs
              .slice(c * tam, (c + 1) * tam)
              .map((b) => balao(b.x, b.y, b.r, `url(#b${b.ci})`, R() * 180, null, b.bub))
              .join("");
            if (grupo) h += `<g class="bc" style="--dl:${(c * 0.022).toFixed(3)}s">${grupo}</g>`;
          }
          return h;
        })() +
        "</g>"
      );
    }
    function L_cyl() {
      if (!S.cil) return "";
      const c = colOf(CILC, S.cilC);
      return (
        `<defs>${cylDef(c)}</defs>` +
        cyl(150, 92, 165, c) +
        cyl(650, 92, 120, c, 0.08) +
        (S.arc !== "nenhum"
          ? (() => {
              const cols = S.bal.length ? S.bal : ["Branco"];
              const R = rng(5);
              return (
                `<g filter="url(#shb)">` +
                [
                  [150, FLOOR - 165],
                  [650, FLOOR - 120],
                ]
                  .map(([x, y], j) =>
                    [...Array(5)]
                      .map((_, i) =>
                        balao(
                          x - 22 + i * 11,
                          y - 14 - (i % 2) * 14,
                          14 - (i % 2) * 3,
                          `url(#b${(i + j) % cols.length})`,
                          R() * 180,
                          (0.2 + i * 0.05).toFixed(2),
                          false,
                        ),
                      )
                      .join(""),
                  )
                  .join("") +
                "</g>"
              );
            })()
          : "")
      );
    }
    function L_chao() {
      if (!S.chao) return "";
      const cols = S.bal.length ? S.bal : ["Branco"];
      const R = rng(11);
      return (
        `<g filter="url(#shb)">` +
        [
          [70, FLOOR - 10],
          [730, FLOOR - 10],
        ]
          .map(
            ([x, y], j) =>
              `<ellipse cx="${x + 6}" cy="${y + 4}" rx="48" ry="9" fill="url(#csh)"/>` +
              [
                [0, 0, 30],
                [-30, -10, 22],
                [28, -14, 24],
                [-12, -40, 26],
                [16, -46, 20],
                [-4, -72, 22],
                [24, -6, 16],
              ]
                .map(([dx, dy, r], i) =>
                  balao(
                    x + dx,
                    y + dy - r,
                    r,
                    `url(#b${(i + j) % cols.length})`,
                    R() * 180,
                    (0.1 + i * 0.05 + j * 0.1).toFixed(2),
                    false,
                  ),
                )
                .join(""),
          )
          .join("") +
        "</g>"
      );
    }
    /* ===== Objetos realistas: sombras suaves projetadas (luz do alto à esquerda),
   oclusão nos encontros, textura fosca de pintura/tecido e brilho de metal. ===== */
    const OBJ_FX = `<filter id="sb" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="6"/></filter><filter id="sb2" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="2.2"/></filter><filter id="sb3" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="12"/></filter><filter id="tx" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.9" numOctaves="3" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .22 0 0 0 0 .15 0 0 0 0 .1 .1 0 0 0 -.035" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in" result="mm"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="mm"/></feMerge></filter><filter id="gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="8" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 .35 0 0 0 0 .28 0 0 0 0 .24 .16 0 0 0 -.05"/></filter><linearGradient id="aob" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a12" stop-opacity="0"/><stop offset="1" stop-color="#2a1a12" stop-opacity=".28"/></linearGradient><linearGradient id="aot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a12" stop-opacity=".3"/><stop offset="1" stop-color="#2a1a12" stop-opacity="0"/></linearGradient><radialGradient id="knob" cx="38%" cy="34%" r="70%"><stop offset="0" stop-color="#fff6d6"/><stop offset=".45" stop-color="#d4ab52"/><stop offset="1" stop-color="#6e4e16"/></radialGradient><radialGradient id="pearl" cx="36%" cy="32%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#efe8ea"/><stop offset="1" stop-color="#b9adb2"/></radialGradient>`;

    // sombra projetada no chão (para a direita, luz vem da esquerda) + contato escuro
    const sombraChao = (x, w, d = 1) =>
      `<ellipse cx="${x + w * 0.22}" cy="${FLOOR + 3}" rx="${w * 0.62}" ry="${w * 0.1 + 4}" fill="#3a2416" opacity="${0.34 * d}" filter="url(#sb)"/><ellipse cx="${x + 2}" cy="${FLOOR}" rx="${w * 0.5}" ry="${w * 0.06 + 1.5}" fill="#2a170e" opacity="${0.5 * d}" filter="url(#sb2)"/>`;

    const cylDef = (c) =>
      `<linearGradient id="cg${c.slice(1)}"><stop offset="0" stop-color="${shade(c, 0.28)}"/><stop offset=".08" stop-color="${shade(c, 0.1)}"/><stop offset=".24" stop-color="${tint(c, 0.42)}"/><stop offset=".38" stop-color="${tint(c, 0.22)}"/><stop offset=".7" stop-color="${shade(c, 0.08)}"/><stop offset=".92" stop-color="${shade(c, 0.26)}"/><stop offset="1" stop-color="${shade(c, 0.18)}"/></linearGradient><radialGradient id="ct${c.slice(1)}" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="${tint(c, 0.75)}"/><stop offset=".7" stop-color="${tint(c, 0.3)}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
    const cyl = (x, w, h, c, dl = 0) => {
      const top = FLOOR - h,
        ry = w * 0.13,
        k = c.slice(1),
        corpo = `M${x - w / 2} ${top}V${FLOOR}a${w / 2} ${ry} 0 0 0 ${w} 0V${top}z`;
      return `<g class="pop" style="--dl:${dl}s">${sombraChao(x, w)}<path d="${corpo}" fill="url(#cg${k})" filter="url(#tx)"/><path d="M${x - w / 2} ${FLOOR - 26}V${FLOOR}a${w / 2} ${ry} 0 0 0 ${w} 0V${FLOOR - 26}z" fill="url(#aob)"/><path d="M${x - w / 2} ${top}v6a${w / 2} ${ry} 0 0 0 ${w} 0v-6z" fill="${shade(c, 0.12)}" opacity=".35"/><ellipse cx="${x}" cy="${top}" rx="${w / 2}" ry="${ry}" fill="url(#ct${k})"/><ellipse cx="${x}" cy="${top}" rx="${w / 2 - 1}" ry="${ry - 1}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.4"/><ellipse cx="${x - w * 0.12}" cy="${top - ry * 0.15}" rx="${w * 0.22}" ry="${ry * 0.35}" fill="#fff" opacity=".35" filter="url(#sb2)"/></g>`;
    };

    function L_rug() {
      if (!S.enf.includes("tapete")) return "";
      const c = colOf(PANC, S.panC);
      return `<defs><radialGradient id="rg" cx="46%" cy="35%" r="65%"><stop offset="0" stop-color="${tint(c, 0.5)}"/><stop offset=".8" stop-color="${tint(c, 0.12)}"/><stop offset="1" stop-color="${c}"/></radialGradient><filter id="pelo" x="-3%" y="-15%" width="106%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="1.6 .9" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" result="d"/><feColorMatrix in="n" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 .7 0 0 0 -.2" result="w"/><feComposite in="w" in2="d" operator="in" result="ww"/><feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 .1 0 .5 0 0 -.18" result="k"/><feComposite in="k" in2="d" operator="in" result="kk"/><feMerge><feMergeNode in="d"/><feMergeNode in="kk"/><feMergeNode in="ww"/></feMerge></filter></defs><g class="pop"><ellipse cx="410" cy="${FLOOR + 27}" rx="274" ry="38" fill="#3a2416" opacity=".28" filter="url(#sb)"/><ellipse cx="400" cy="${FLOOR + 22}" rx="270" ry="36" fill="url(#rg)" filter="url(#pelo)"/><ellipse cx="400" cy="${FLOOR + 24}" rx="268" ry="33" fill="none" stroke="${shade(c, 0.15)}" stroke-opacity=".25" stroke-width="3" filter="url(#sb2)"/></g>`;
    }

    function L_mesa() {
      const c = colOf(CILC, S.cilC);
      if (S.mesa === "cavalete") {
        SLOT = { L: [322, 380], C: [400, 380], R: [478, 380] };
        // porta com moldura rebaixada e almofada em relevo (luz de cima/esquerda)
        const porta = (x) =>
          `<rect x="${x}" y="418" width="70" height="80" rx="2" fill="url(#mfr)"/><path d="M${x} 498V418H${x + 70}" fill="none" stroke="#b9a48f" stroke-width="1.6" opacity=".7"/><path d="M${x + 70} 418V498H${x}" fill="none" stroke="#fff" stroke-width="1.6"/><rect x="${x + 9}" y="427" width="52" height="62" rx="3" fill="url(#mal)"/><path d="M${x + 9} 489V427H${x + 61}" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M${x + 61} 427V489H${x + 9}" fill="none" stroke="#bfa891" stroke-width="1.4" opacity=".8"/><circle cx="${x + 35}" cy="455" r="4" fill="url(#knob)"/><ellipse cx="${x + 36.5}" cy="459" rx="3.5" ry="1.5" fill="#3a2416" opacity=".25" filter="url(#sb2)"/>`;
        const perna = (x, dir) =>
          `<path d="M${x - 7} 508h14c0 10-${dir > 0 ? 2 : 6} 14 ${dir * 2} 22c-2 3-1 5 1 5h-14c1-3 2-5 0-8c-${dir > 0 ? 6 : 2}-6-1-14-1-19z" fill="url(#mpe)" filter="url(#tx)"/>`;
        return `<defs><linearGradient id="mfr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf7f1"/><stop offset="1" stop-color="#e7dbcd"/></linearGradient><linearGradient id="mal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf9"/><stop offset="1" stop-color="#ece1d4"/></linearGradient><linearGradient id="mtp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffefc"/><stop offset="1" stop-color="#f1e8de"/></linearGradient><linearGradient id="mbo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f0e7"/><stop offset=".5" stop-color="#fffaf4"/><stop offset="1" stop-color="#d9c9b8"/></linearGradient><linearGradient id="mpe" x1="0" x2="1"><stop offset="0" stop-color="#cdbcaa"/><stop offset=".4" stop-color="#fbf6f0"/><stop offset="1" stop-color="#c2b09d"/></linearGradient><linearGradient id="mla" x1="0" x2="1"><stop offset="0" stop-color="#e2d5c7"/><stop offset="1" stop-color="#cbb9a6"/></linearGradient></defs><g class="pop"><ellipse cx="430" cy="${FLOOR + 2}" rx="190" ry="16" fill="#3a2416" opacity=".3" filter="url(#sb3)"/><ellipse cx="400" cy="${FLOOR - 1}" rx="150" ry="6" fill="#2a170e" opacity=".22" filter="url(#sb)"/>${perna(282, -1)}${perna(518, 1)}<path d="M530 404l14-10v104l-14 14z" fill="url(#mla)" filter="url(#tx)"/><rect x="270" y="402" width="260" height="110" fill="url(#mfr)" filter="url(#tx)"/><rect x="270" y="402" width="260" height="14" fill="url(#aot)"/><path d="M270 512h260v-6q-20 10-40 0t-40 0-40 0-40 0-40 0-40 0-20 0z" fill="#e9ddd0"/><path d="M270 512h260" stroke="#bda792" stroke-width="1"/>${[0, 1, 2].map((i) => porta(284 + i * 81)).join("")}<path d="M262 374h276l12 10H250z" fill="url(#mtp)"/><rect x="248" y="384" width="304" height="13" rx="2.5" fill="url(#mbo)" filter="url(#tx)"/><path d="M552 384l-8 -9v21l8 1z" fill="#e3d6c8"/><rect x="250" y="384.5" width="300" height="1.4" fill="#fff"/><rect x="252" y="397" width="296" height="5" fill="#3a2416" opacity=".18" filter="url(#sb2)"/></g>`;
      }
      if (S.mesa === "dourada") {
        SLOT = { L: [322, 382], C: [400, 382], R: [478, 382] };
        return `<g class="pop"><ellipse cx="428" cy="${FLOOR + 2}" rx="170" ry="14" fill="#3a2416" opacity=".26" filter="url(#sb3)"/><g stroke="#3a2416" stroke-width="6" stroke-linecap="round" fill="none" opacity=".18" filter="url(#sb)" transform="translate(10 4)"><path d="M336 ${FLOOR}L344 ${FLOOR - 4}M464 ${FLOOR}L476 ${FLOOR - 4}"/></g><g stroke="url(#gold)" stroke-width="6.5" stroke-linecap="round" fill="none"><path d="M280 398L336 ${FLOOR}M520 398L464 ${FLOOR}M280 ${FLOOR}L336 398M520 ${FLOOR}L464 398M300 470H500"/></g><g stroke="#fff6d8" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".8"><path d="M281 396L337 ${FLOOR - 3}M519 396L463 ${FLOOR - 3}M301 468.5H499"/></g><circle cx="400" cy="470" r="6" fill="url(#knob)"/><rect x="252" y="388" width="296" height="10" rx="3" fill="url(#gold)"/><path d="M262 376h276l12 12H250z" fill="#dff0f4" opacity=".6"/><path d="M262 376h276l12 12H250z" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="1"/><path d="M300 378l40 9M420 377l30 10" stroke="#fff" stroke-width="2" opacity=".7"/></g>`;
      }
      const cc = mix(c, "#ffffff", 0.25);
      SLOT = { L: [308, FLOOR - 125], C: [400, FLOOR - 158], R: [492, FLOOR - 104] };
      return (
        `<defs>${cylDef(cc)}</defs>` +
        cyl(308, 86, 125, cc) +
        cyl(400, 92, 158, cc, 0.06) +
        cyl(492, 86, 104, cc, 0.12)
      );
    }

    function L_items() {
      const b1 = colOf(BAL, S.bal[0] || "Rosa"),
        b2 = colOf(BAL, S.bal[1] || S.bal[0] || "Branco"),
        o = [];
      const lado = (id, c) =>
        `<linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${shade(c, 0.22)}"/><stop offset=".22" stop-color="${tint(c, 0.4)}"/><stop offset=".45" stop-color="${tint(c, 0.15)}"/><stop offset=".8" stop-color="${shade(c, 0.08)}"/><stop offset="1" stop-color="${shade(c, 0.28)}"/></linearGradient>`;
      // boleira dourada com prato
      const prato = (x, y, rx) =>
        `<ellipse cx="${x + rx * 0.3}" cy="${y + 2}" rx="${rx * 1.05}" ry="${rx * 0.14}" fill="#3a2416" opacity=".3" filter="url(#sb2)"/><path d="M${x - rx} ${y - 3}a${rx} ${rx * 0.14} 0 0 0 ${2 * rx} 0v2a${rx} ${rx * 0.14} 0 0 1 -${2 * rx} 0z" fill="url(#gold)"/><ellipse cx="${x}" cy="${y - 3}" rx="${rx}" ry="${rx * 0.14}" fill="url(#goldv)"/><ellipse cx="${x - rx * 0.2}" cy="${y - 3.6}" rx="${rx * 0.55}" ry="${rx * 0.06}" fill="#fff" opacity=".45"/>`;
      if (S.enf.includes("bolo")) {
        const [x, y] = SLOT.C,
          ck = mix(b1, "#ffffff", 0.55),
          ck2 = mix(b2, "#ffffff", 0.6);
        // andar: lateral cilíndrica, topo, pérolas na base e calda escorrendo
        const andar = (cx, base, w, h, c, id) => {
          const top = base - h,
            r = w / 2,
            ry = w * 0.09;
          const per = [...Array(Math.round(w / 5.4))]
            .map((_, i, a) => {
              const t = -1 + (2 * (i + 0.5)) / a.length,
                px = cx + t * r * 0.98,
                py = base + Math.sqrt(1 - t * t) * ry - 1;
              return `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="2.5" fill="url(#pearl)"/>`;
            })
            .join("");
          const gotas = [...Array(Math.round(w / 9))]
            .map((_, i, a) => {
              const t = -1 + (2 * (i + 0.5)) / a.length,
                px = cx + t * r * 0.92,
                py = top + Math.sqrt(1 - t * t) * ry,
                L = 5 + ((i * 7) % 11);
              return `<path d="M${(px - 3.6).toFixed(1)} ${py.toFixed(1)}v${L}a3.6 3.9 0 0 0 7.2 0v-${L}z" fill="#fffaf6"/><path d="M${(px + 3.6).toFixed(1)} ${(py + 1).toFixed(1)}v${L}a3.6 3.9 0 0 1 -2 3.3" stroke="#d9cfd2" stroke-width="1.1" fill="none" opacity=".8"/><path d="M${(px - 1.6).toFixed(1)} ${(py + 2).toFixed(1)}v${L - 2}" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>`;
            })
            .join("");
          return `<path d="M${cx - r} ${top}V${base}a${r} ${ry} 0 0 0 ${w} 0V${top}z" fill="url(#${id})" filter="url(#tx)"/><path d="M${cx - r} ${top}a${r} ${ry} 0 0 0 ${w} 0v5a${r} ${ry} 0 0 1 -${w} 0z" fill="#fffaf6"/>${gotas}<ellipse cx="${cx}" cy="${top}" rx="${r}" ry="${ry}" fill="#fffdfb"/><ellipse cx="${cx - r * 0.25}" cy="${top - ry * 0.2}" rx="${r * 0.45}" ry="${ry * 0.35}" fill="#fff" opacity=".9"/>${per}`;
        };
        o.push(
          `<g class="pop" style="--dl:.1s"><defs>${lado("ck1", ck)}${lado("ck2", ck2)}</defs>${prato(x, y, 46)}<path d="M${x - 6} ${y - 4}h12l-2 -10h-8z" fill="url(#gold)"/>${prato(x, y - 13, 42)}<ellipse cx="${x + 8}" cy="${y - 17}" rx="38" ry="4" fill="#3a2416" opacity=".22" filter="url(#sb2)"/>${andar(x, y - 18, 72, 42, ck, "ck1")}<ellipse cx="${x + 6}" cy="${y - 62}" rx="26" ry="3" fill="#3a2416" opacity=".18" filter="url(#sb2)"/>${andar(x, y - 62, 50, 32, ck2, "ck2")}<path d="M${x} ${y - 98}v-14" stroke="url(#gold)" stroke-width="2"/><path d="M${x} ${y - 128}l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="url(#goldv)" stroke="#94681f" stroke-width=".7"/><path d="M${x - 2} ${y - 124}l2 -4 2 4" stroke="#fff" stroke-width="1" fill="none" opacity=".8"/></g>`,
        );
      }
      if (S.enf.includes("doces")) {
        const [x, y] = SLOT.L,
          dc = ["#4a2418", "#e0bd6a", b1, "#fbf3ea"];
        const R = rng(21);
        const doce = (cx, cy, r, c, k) => {
          const forma = c === "#fbf3ea" ? "#d9b465" : c === "#4a2418" ? "#d9b465" : tint(c, 0.4);
          const gran =
            c === "#4a2418"
              ? [...Array(7)]
                  .map(() => {
                    const a = R() * 6.28,
                      d = R() * r * 0.8;
                    return `<rect x="${(cx + Math.cos(a) * d).toFixed(1)}" y="${(cy - 1 + Math.sin(a) * d).toFixed(1)}" width="1.6" height=".7" rx=".3" fill="#2a1208" transform="rotate(${(R() * 180).toFixed(0)} ${(cx + Math.cos(a) * d).toFixed(1)} ${(cy - 1 + Math.sin(a) * d).toFixed(1)})"/>`;
                  })
                  .join("")
              : c === "#fbf3ea"
                ? [...Array(5)]
                    .map(
                      () =>
                        `<circle cx="${(cx + (R() - 0.5) * r * 1.4).toFixed(1)}" cy="${(cy - 1 + (R() - 0.5) * r * 1.2).toFixed(1)}" r=".55" fill="${["#e0487f", "#3f6fd8", "#f6d36b"][Math.floor(R() * 3)]}"/>`,
                    )
                    .join("")
                : "";
          return `<path d="M${cx - r - 1.5} ${cy}l1.6 ${r}h${2 * r - 0.2}l1.6 -${r}z" fill="${forma}"/><path d="M${cx - r} ${cy + 1}v${r - 1.5}M${cx - r / 2} ${cy + 1}v${r - 0.5}M${cx} ${cy + 1}v${r - 0.5}M${cx + r / 2} ${cy + 1}v${r - 0.5}M${cx + r} ${cy + 1}v${r - 1.5}" stroke="${shade(forma, 0.25)}" stroke-width=".6" opacity=".6"/><circle cx="${cx}" cy="${cy - 1}" r="${r}" fill="${c}"/><circle cx="${cx}" cy="${cy - 1}" r="${r}" fill="url(#bsh)"/><circle cx="${cx + r * 0.2}" cy="${cy + r * 0.1}" r="${r}" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="${r * 0.3}" clip-path="none" opacity=".5"/>${gran}<ellipse cx="${cx - r * 0.35}" cy="${cy - r * 0.5}" rx="${r * 0.28}" ry="${r * 0.18}" fill="#fff" opacity=".7"/>`;
        };
        o.push(
          `<g class="pop" style="--dl:.18s">${prato(x, y, 36)}<path d="M${x} ${y - 4}c0-14 -8-16 -8-26s8-14 8-24" stroke="url(#gold)" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M${x - 1} ${y - 6}c0-12 -7-14 -7-24" stroke="#fff6d8" stroke-width=".9" fill="none" opacity=".8"/><circle cx="${x}" cy="${y - 4}" r="3" fill="url(#knob)"/>${[-24, -14, -4, 6, 16, 26].map((d, i) => doce(x + d - 1, y - 12, 5.2, dc[i % 4], i)).join("")}${prato(x, y - 52, 26)}${[-14, -4, 6, 16].map((d, i) => doce(x + d - 1, y - 61, 4.8, dc[(i + 1) % 4], i + 6)).join("")}<circle cx="${x}" cy="${y - 60}" r="2.6" fill="url(#knob)"/></g>`,
        );
      }
      if (S.enf.includes("flores")) {
        const [x, y] = SLOT.R,
          f = ["#ffffff", mix(b1, "#ffffff", 0.45), "#f8e6ea", mix(b2, "#ffffff", 0.2)];
        // rosa com pétalas em espiral
        const rosa = (cx, cy, r, c, k) => {
          const p = (a, s, op) =>
            `<path d="M${(cx + Math.cos(a) * r * s * 0.2).toFixed(1)} ${(cy + Math.sin(a) * r * s * 0.2).toFixed(1)}a${(r * s).toFixed(1)} ${(r * s * 0.8).toFixed(1)} ${((a * 180) / Math.PI).toFixed(0)} 0 1 ${(Math.cos(a + 2.2) * r * s * 1.2).toFixed(1)} ${(Math.sin(a + 2.2) * r * s * 1.2).toFixed(1)}" fill="none" stroke="${shade(c, 0.3)}" stroke-opacity="${op}" stroke-width="1" stroke-linecap="round"/>`;
          return `<radialGradient id="fl${k}" cx="46%" cy="42%" r="58%"><stop offset="0" stop-color="${shade(c, 0.2)}"/><stop offset=".3" stop-color="${tint(c, 0.15)}"/><stop offset=".75" stop-color="${c}"/><stop offset="1" stop-color="${shade(c, 0.22)}"/></radialGradient><circle cx="${cx + 1.5}" cy="${cy + 2}" r="${r}" fill="#2a1a12" opacity=".2" filter="url(#sb2)"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#fl${k})"/>${p(0.4, 0.85, 0.35)}${p(2.6, 0.7, 0.4)}${p(4.6, 0.55, 0.45)}${p(1.2, 0.38, 0.55)}<path d="M${cx - r * 0.75} ${cy - r * 0.35}q${r * 0.7} ${-r * 0.7} ${r * 1.4} ${-r * 0.1}" stroke="#fff" stroke-opacity=".6" stroke-width="1.2" fill="none"/>`;
        };
        const folha = (fx, fy, ang, s) =>
          `<g transform="rotate(${ang} ${fx} ${fy})"><path d="M${fx} ${fy}q${7 * s} ${-6 * s} ${16 * s} 0q${-9 * s} ${6 * s} ${-16 * s} 0z" fill="url(#fo)"/><path d="M${fx + 1} ${fy}h${14 * s}" stroke="#2f5e36" stroke-width=".6" opacity=".7"/></g>`;
        o.push(
          `<g class="pop" style="--dl:.26s"><defs><linearGradient id="vs" x1="0" x2="1"><stop offset="0" stop-color="#7d5a1c"/><stop offset=".18" stop-color="#d9b560"/><stop offset=".32" stop-color="#fff3cc"/><stop offset=".5" stop-color="#c99a3e"/><stop offset=".82" stop-color="#9c7428"/><stop offset="1" stop-color="#6e4e16"/></linearGradient><linearGradient id="fo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a9d2a0"/><stop offset=".6" stop-color="#5e9a62"/><stop offset="1" stop-color="#3d7344"/></linearGradient></defs><ellipse cx="${x + 9}" cy="${y + 1}" rx="22" ry="4" fill="#3a2416" opacity=".32" filter="url(#sb2)"/><path d="M${x - 14} ${y}l-4-34h36l-4 34z" fill="url(#vs)"/><path d="M${x - 14} ${y}a14 2.5 0 0 0 28 0" fill="#6e4e16" opacity=".5"/><ellipse cx="${x}" cy="${y - 34}" rx="18" ry="3" fill="#5e4210"/><path d="M${x - 9} ${y - 30}l2 26" stroke="#fff8dc" stroke-width="1.6" opacity=".7"/>${[
            [-22, -42, -20, 1.1],
            [12, -40, 10, 1],
            [-18, -60, -60, 0.9],
            [10, -66, 40, 0.95],
            [-28, -52, 160, 0.9],
            [18, -54, 20, 1],
            [-6, -36, 190, 0.8],
          ]
            .map(([dx, dy, a, s]) => folha(x + dx, y + dy, a, s))
            .join("")}${[
            [-16, -46, 12],
            [0, -54, 14],
            [16, -46, 12],
            [-8, -66, 10],
            [10, -68, 11],
            [0, -40, 9],
          ]
            .map(([dx, dy, r], i) => rosa(x + dx, y + dy, r, f[i % 4], i))
            .join(
              "",
            )}${[...Array(10)].map((_, i) => `<circle cx="${x - 22 + ((i * 17) % 44)}" cy="${y - 74 + ((i * 11) % 26)}" r="1.6" fill="#fff" stroke="#e8dede" stroke-width=".4"/>`).join("")}</g>`,
        );
      }
      if (S.enf.includes("neon")) {
        const n = (S.idade || "1").replace(/\D/g, "").slice(0, 2) || "1",
          c = colOf(BAL, S.bal.find((b) => !["Branco", "Prata", "Preto"].includes(b)) || "Pink"),
          xx = S.cil ? 236 : 190,
          w = n.length > 1 ? 150 : 96;
        o.push(
          `<g class="pop" style="--dl:.34s"><ellipse cx="${xx}" cy="${FLOOR + 44}" rx="${w * 0.75}" ry="14" fill="${c}" opacity=".35" filter="url(#sb3)"/><rect x="${xx - w / 2}" y="${FLOOR - 70}" width="${w}" height="118" rx="8" fill="#fff" opacity=".1" stroke="#fff" stroke-opacity=".55"/><path d="M${xx - w / 2 + 6} ${FLOOR - 64}v104" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><text x="${xx}" y="${FLOOR + 38}" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="600" font-size="140" fill="${c}" fill-opacity=".22" stroke="${c}" stroke-width="11" filter="url(#glw)" class="glow">${n}</text><text x="${xx}" y="${FLOOR + 38}" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="600" font-size="140" fill="none" stroke="#fff" stroke-width="3.4">${n}</text></g>`,
        );
      }
      return o.join("");
    }
    function L_vig() {
      return `<rect width="800" height="600" fill="url(#vig)" pointer-events="none"/><rect width="800" height="600" filter="url(#gr)" pointer-events="none"/>`;
    }

    function balloons() {
      const g = PG[S.pan],
        cols = S.bal.length ? S.bal : ["Branco"];
      const R = rng(7 + S.pan.length * 13);
      const segs = {
        lateral: [[148, 288]],
        completo: [[150, 390]],
        duplo: [
          [146, 218],
          [322, 394],
        ],
        nenhum: [],
      }[S.arc];
      const out = [];
      segs.forEach(([a0, a1]) => {
        for (let a = a0; a <= a1; a += 6.5) {
          for (let k = 0; k < 3; k++) {
            const r = 11 + R() * 21,
              off = (R() - 0.5) * 52,
              ang = ((a + (R() - 0.5) * 5) * Math.PI) / 180;
            const ci = Math.floor(R() * cols.length);
            const bub = S.bub && R() < 0.1;
            out.push({
              x: g.c[0] + (g.rx + off) * Math.cos(ang),
              y: g.c[1] + (g.ry + off) * Math.sin(ang),
              r: bub ? 24 + R() * 8 : r,
              ci,
              bub,
            });
          }
        }
      });
      return out.sort((p, q) => q.r - p.r);
    }
    let SLOT = {};

    const LAY = ["wall", "panel", "bal", "refl", "rug", "cyl", "mesa", "items", "chao", "vig"];
    const L_refl = () =>
      `<g mask="url(#rfm)">${["cyl", "mesa", "items", "chao"].map((l) => `<use href="#ly-${l}" transform="matrix(1 0 0 -1 0 ${2 * FLOOR})"/>`).join("")}</g>`;
    const FN = {
      wall: L_wall,
      panel: L_panel,
      bal: L_bal,
      refl: L_refl,
      rug: L_rug,
      cyl: L_cyl,
      mesa: L_mesa,
      items: L_items,
      chao: L_chao,
      vig: L_vig,
    };
    svg.innerHTML = LAY.map((l) => `<g id="ly-${l}"></g>`).join("");
    // tira as classes de animação de entrada (pop/bb/bc) do trecho; mantém o resto
    const semAnim = (h) =>
      h.replace(/class="([^"]*)"/g, (m, c) => {
        const r = c
          .split(/\s+/)
          .filter((t) => t && t !== "pop" && t !== "bb" && t !== "bc")
          .join(" ");
        return r ? `class="${r}"` : "";
      });
    let QUIET = new Set();
    const draw = (...ls) => {
      const pedidas = new Set(ls);
      if (ls.includes("mesa") && !ls.includes("items")) ls.push("items");
      if (ls.includes("bal")) {
        ["cyl", "chao"].forEach((x) => {
          if (!ls.includes(x)) ls.push(x);
        });
      }
      LAY.forEach((l) => {
        if (ls.includes(l)) {
          if (l === "items") L_mesaSlots();
          const h = FN[l]();
          // camadas que só foram refeitas por tabela (ex.: cilindros quando o arco muda)
          // ou que mudaram só de cor/texto entram direto, sem repetir a animação
          $("#ly-" + l).innerHTML = QUIET.has(l) || (!pedidas.has(l) && l !== "items") ? semAnim(h) : h;
        }
      });
    };
    // desenha sem animação de entrada nas camadas indicadas (troca de cor, texto etc.)
    const drawQ = (quietas, ...ls) => {
      QUIET = new Set(quietas);
      try {
        draw(...ls);
      } finally {
        QUIET = new Set();
      }
    };
    function L_mesaSlots() {
      if (!SLOT.C) L_mesa();
    }
    /* desenhar a mesa antes dos enfeites para conhecer as posições */
    const drawAll = () => draw(...LAY);

    /* estado → interface */
    function sync() {
      $$("[data-k]").forEach((b) => {
        const k = b.dataset.k,
          v = b.dataset.v;
        const on = k === "bal" ? S.bal.includes(v) : S[k] === v;
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", on);
        if (k === "bal") b.dataset.n = on ? S.bal.indexOf(v) + 1 : "";
      });
      $("#nPanC").textContent = S.panC;
      $("#nCilC").textContent = S.cilC;
      $("#nBal").textContent = S.bal.length ? S.bal.join(" · ") : "Escolha pelo menos uma cor";
      $$("#oCil .chip").forEach((b) => b.classList.toggle("on", +b.dataset.v === S.cil));
      $$("#oEnt .chip").forEach((b) => b.classList.toggle("on", b.dataset.v === S.ent));
      $$("#oEnf input").forEach((i) => (i.checked = S.enf.includes(i.dataset.e)));
      $$("#oTema button").forEach((b) => b.classList.toggle("on", +b.dataset.tema === S.tema));
      $("#iNome").value = S.nome;
      $("#iIdade").value = S.idade;
      $("#cBub").checked = S.bub;
      $("#cChao").checked = S.chao;
      $("#iTema").value = S.temaTxt;
      upd();
    }
    function upd() {
      const f = FMT.find((x) => x.id === S.fmt);
      $("#sbadge").textContent = f.n;
      const pz = "a partir de R$ " + f.p;
      $("#price").textContent = pz;
      $("#price2").textContent = pz;
      const tema = S.tema ? IT.find((i) => i.n === S.tema).nome : S.temaTxt;
      const v = (id) => $(id).value.trim();
      const fd = v("#iData") ? v("#iData").split("-").reverse().join("/") : "";
      const L = ["Olá, MV Decorações! Montei minha decoração pelo site:", ""];
      if (v("#iCli")) L.push("Nome: " + v("#iCli"));
      L.push("Formato: " + f.n + " (" + pz + ")");
      if (tema) L.push("Tema: " + tema);
      L.push(
        "Painel: " +
          PAN.find((p) => p[0] === S.pan)[1] +
          ", cor " +
          S.panC +
          (S.nome.trim() ? ', com o nome "' + S.nome.trim() + '"' : ""),
      );
      L.push(
        "Balões: " +
          (S.arc === "nenhum"
            ? "sem arco"
            : ARC.find((a) => a[0] === S.arc)[1] +
              " nas cores " +
              (S.bal.join(", ") || "a definir")) +
          (S.bub && S.arc !== "nenhum" ? ", com bubbles" : "") +
          (S.chao ? ", com buquês no chão" : ""),
      );
      L.push(
        "Mesa: " +
          MESA.find((m) => m[0] === S.mesa)[1] +
          (S.cil ? ", com 2 cilindros " + S.cilC.toLowerCase() : ""),
      );
      if (S.enf.length)
        L.push(
          "Enfeites: " +
            S.enf
              .map(
                (e) =>
                  ENF.find((x) => x[0] === e)[1] +
                  (e === "neon" && S.idade ? " (" + S.idade + ")" : ""),
              )
              .join(", "),
        );
      if (fd) L.push("Data da festa: " + fd);
      if (v("#iLocal")) L.push("Local: " + v("#iLocal"));
      L.push(S.ent);
      if (v("#iObs")) L.push("Observações: " + v("#iObs"));
      L.push("", "Essa data está disponível?");
      const href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(L.join("\n"));
      $$(".sendwa").forEach((a) => (a.href = href));
    }
    /* abas */
    const TN = ["Formato", "Painel", "Balões", "Mesa", "Enfeites", "Festa"];
    const tabs = $("#tabs");
    const goTab = (i) => {
      tab = Math.max(0, Math.min(5, i));
      tabs.innerHTML = TN.map(
        (n, j) =>
          `<button class="${j === tab ? "on" : ""}" data-tab="${j}"><b>${j + 1}</b>${n}</button>`,
      ).join("");
      $$(".tp").forEach((p) => p.classList.toggle("on", +p.dataset.t === tab));
      $("#prev").style.visibility = tab ? "visible" : "hidden";
      $("#next").hidden = tab === 5;
      const a = tabs.querySelector(".on");
      if (a)
        tabs.scrollTo({
          left: a.offsetLeft - tabs.clientWidth / 2 + a.clientWidth / 2,
          behavior: "smooth",
        });
    };
    tabs.addEventListener("click", (e) => {
      const b = e.target.closest("[data-tab]");
      if (b) goTab(+b.dataset.tab);
    });
    $("#prev").onclick = () => goTab(tab - 1);
    $("#next").onclick = () => goTab(tab + 1);
    /* escolhas */
    $(".ctl").addEventListener("click", (e) => {
      const b = e.target.closest("[data-k]");
      if (!b) return;
      const k = b.dataset.k,
        v = b.dataset.v;
      if (k === "bal") {
        const i = S.bal.indexOf(v);
        if (i > -1) S.bal.splice(i, 1);
        else {
          if (S.bal.length >= 4) S.bal.shift();
          S.bal.push(v);
        }
        sync();
        drawQ(["bal", "items"], "bal", "items");
        return;
      }
      S[k] = v;
      sync();
      ({
        fmt: () => {},
        pan: () => draw("panel", "bal"),
        panC: () => drawQ(["panel", "rug"], "panel", "rug"),
        arc: () => draw("bal"),
        mesa: () => draw("mesa"),
        cilC: () => drawQ(["cyl", "mesa"], "cyl", "mesa"),
      })[k]?.();
      if (k === "fmt" && e.isTrusted) setTimeout(() => goTab(1), 300);
    });
    $("#oCil").addEventListener("click", (e) => {
      const b = e.target.closest("[data-v]");
      if (!b) return;
      S.cil = +b.dataset.v;
      sync();
      draw("cyl", "items");
    });
    $("#oEnt").addEventListener("click", (e) => {
      const b = e.target.closest("[data-v]");
      if (!b) return;
      S.ent = b.dataset.v;
      sync();
    });
    $("#oEnf").addEventListener("change", () => {
      S.enf = $$("#oEnf input:checked").map((i) => i.dataset.e);
      upd();
      draw("rug", "items");
    });
    $("#oTema").addEventListener("click", (e) => {
      const b = e.target.closest("[data-tema]");
      if (!b) return;
      const n = +b.dataset.tema;
      S.tema = S.tema === n ? null : n;
      S.temaTxt = "";
      sync();
      drawQ(["panel"], "panel");
    });
    $("#iTema").addEventListener("input", (e) => {
      S.temaTxt = e.target.value;
      if (S.temaTxt) S.tema = null;
      $$("#oTema button").forEach((b) => b.classList.remove("on"));
      upd();
      drawQ(["panel"], "panel");
    });
    $("#iNome").addEventListener("input", (e) => {
      S.nome = e.target.value;
      upd();
      $("#ly-panel").innerHTML = L_panel().replace(/class="pop[^"]*"/g, "");
    });
    $("#iIdade").addEventListener("input", (e) => {
      S.idade = e.target.value;
      upd();
      drawQ(["items"], "items");
    });
    $("#cBub").addEventListener("change", (e) => {
      S.bub = e.target.checked;
      upd();
      draw("bal");
    });
    $("#cChao").addEventListener("change", (e) => {
      S.chao = e.target.checked;
      upd();
      draw("chao");
    });
    ["#iCli", "#iData", "#iLocal", "#iObs"].forEach((s) => $(s).addEventListener("input", upd));
    const td = new Date();
    $("#iData").min = `${td.getFullYear()}-${pad(td.getMonth() + 1)}-${pad(td.getDate())}`;
    const any = (L) => L[Math.floor(Math.random() * L.length)][0];
    $("#rnd").onclick = () => {
      const pool = BAL.map((b) => b[0]).sort(() => Math.random() - 0.5);
      Object.assign(S, {
        pan: any(PAN),
        panC: any(PANC),
        arc: any(ARC.slice(0, 3)),
        bal: pool.slice(0, 2 + Math.floor(Math.random() * 2)),
        mesa: any(MESA),
        cil: Math.random() < 0.6 ? 2 : 0,
        cilC: any(CILC),
        bub: Math.random() < 0.6,
        chao: Math.random() < 0.4,
        enf: ENF.map((e) => e[0]).filter(() => Math.random() < 0.6),
      });
      sync();
      drawAll();
    };
    $("#rst").onclick = () => {
      S = DEF();
      sync();
      drawAll();
      goTab(0);
    };
    $$("[data-fmt]").forEach(
      (b) =>
        (b.onclick = () => {
          S.fmt = b.dataset.fmt;
          sync();
          goTab(1);
          root.scrollIntoView({ behavior: "smooth" });
        }),
    );
    L_mesa();
    drawAll();
    sync();
    goTab(0);

    // Botões "Montar" dos serviços (fora deste bloco) escolhem o formato
    window.addEventListener("mv:fmt", (e) => {
      if (!FMT.some((f) => f.id === e.detail)) return;
      S.fmt = e.detail;
      sync();
      goTab(1);
    });
  } catch (err) {
    console.error("[MV] erro ao iniciar o Monte a sua", err);
  } finally {
    EventTarget.prototype.addEventListener = origAdd;
  }
  return () => ac.abort();
}
