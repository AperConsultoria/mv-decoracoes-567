// @ts-nocheck
/* Desenho da decoração ilustrada (vindo da prévia aprovada).
   Gera o SVG da seção "Veja uma decoração ganhando vida". Cada peça recebe data-at:
   o ponto da rolagem (0 a 1) em que ela aparece. */
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const IT = [];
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
  { id: "mesa", n: "Festa na Mesa", p: 60, img: "img/t/foto-05.jpg" },
  { id: "kit", n: "Kit Pegue e Monte", p: 100, img: "img/t/foto-12.jpg" },
  { id: "pronta", n: "Decoração Pronta", p: 300, img: "img/t/foto-40.jpg" },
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
const gradB = (id, c) =>
  `<radialGradient id="${id}" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="${mix(c, "#ffffff", 0.6)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, "#000000", 0.28)}"/></radialGradient>`;
function L_wall() {
  return `<defs><linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf5f0"/><stop offset="1" stop-color="#efe1d6"/></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6d2bf"/><stop offset="1" stop-color="#cfb294"/></linearGradient><filter id="glw" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="sh"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#3a1420" flood-opacity=".22"/></filter></defs>
<rect width="800" height="600" fill="url(#wl)"/>${[...Array(9)].map((_, i) => `<rect x="${i * 92 - 10}" y="0" width="1" height="${FLOOR - 60}" fill="#e7d7ca"/>`).join("")}
<rect y="${FLOOR - 60}" width="800" height="${600 - FLOOR + 60}" fill="url(#fl)"/>${[...Array(6)].map((_, i) => `<line x1="0" x2="800" y1="${FLOOR - 60 + i * 22 + 8}" y2="${FLOOR - 60 + i * 22 + 8}" stroke="#c9a98a" stroke-opacity=".35"/>`).join("")}<rect y="${FLOOR - 62}" width="800" height="4" fill="#d8c3ae"/>`;
}
function L_panel() {
  const c = colOf(PANC, S.panC),
    c1 = mix(c, "#ffffff", 0.35),
    dk = lum(c) < 0.45,
    tx = dk ? "#F6D36B" : "#1B3A8A";
  const g = `<defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c}"/></linearGradient><pattern id="pd" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.4" fill="#fff" opacity=".35"/></pattern></defs>`;
  let sh = "",
    ty = 250,
    w = 300;
  if (S.pan === "redondo") {
    sh = `<circle cx="400" cy="250" r="170" fill="url(#pg)"/><circle cx="400" cy="250" r="170" fill="url(#pd)"/><circle cx="400" cy="250" r="158" fill="none" stroke="#c9a04f" stroke-width="2" opacity=".7"/><rect x="352" y="418" width="96" height="58" fill="#c9a04f" opacity=".0"/>`;
    ty = 205;
    w = 250;
  }
  if (S.pan === "arco") {
    const p = "M265 476V280a135 135 0 0 1 270 0v196z";
    sh = `<path d="${p}" fill="url(#pg)"/><path d="${p}" fill="url(#pd)"/><path d="M279 476V282a121 121 0 0 1 242 0v194" fill="none" stroke="#c9a04f" stroke-width="2" opacity=".7"/>`;
    ty = 245;
    w = 220;
  }
  if (S.pan === "trio") {
    const a = "M325 476V185a75 75 0 0 1 150 0v291z",
      b = "M218 476V290a48 48 0 0 1 96 0v186z",
      d = "M486 476V290a48 48 0 0 1 96 0v186z";
    const c2 = mix(c, "#ffffff", 0.55);
    sh = `<path d="${b}" fill="${c2}"/><path d="${d}" fill="${c2}"/><path d="${b}" fill="url(#pd)"/><path d="${d}" fill="url(#pd)"/><path d="${a}" fill="url(#pg)" filter="url(#sh)"/><path d="${a}" fill="url(#pd)"/>`;
    ty = 215;
    w = 135;
  }
  if (S.pan === "quadrado") {
    sh = `<rect x="250" y="95" width="300" height="381" rx="10" fill="url(#pg)" stroke="#c9a04f" stroke-width="9"/><rect x="250" y="95" width="300" height="381" rx="10" fill="url(#pd)"/><rect x="266" y="111" width="268" height="349" rx="4" fill="none" stroke="#f0d68f" stroke-width="1.5"/>`;
    ty = 215;
    w = 250;
  }
  const nm = S.nome.trim(),
    fs = Math.min(78, (w * 1.9) / Math.max(nm.length, 3));
  const tema = S.tema ? IT.find((i) => i.n === S.tema).nome : S.temaTxt;
  return (
    g +
    `<g class="pop sway" filter="url(#sh)">${sh}</g>` +
    (nm
      ? `<text class="pop" style="--dl:.15s" x="400" y="${ty}" text-anchor="middle" font-family="Great Vibes,cursive" font-size="${fs}" fill="${tx}">${esc(nm)}</text>`
      : "") +
    (tema
      ? `<text class="pop" style="--dl:.25s" x="400" y="${ty + (nm ? 36 : 0)}" text-anchor="middle" font-family="Poppins,sans-serif" font-size="13" letter-spacing="3" fill="${tx}" opacity=".85">${esc(tema.toUpperCase().slice(0, 28))}</text>`
      : "")
  );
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
function L_bal() {
  const cols = S.bal.length ? S.bal : ["Branco"];
  const d = cols.map((n, i) => gradB("b" + i, colOf(BAL, n))).join("");
  if (S.arc === "nenhum") return `<defs>${d}</defs>`;
  const bs = balloons();
  return (
    `<defs>${d}<radialGradient id="bub" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="#fff" stop-opacity=".15"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></radialGradient></defs><g>` +
    bs
      .map((b, i) =>
        b.bub
          ? `<circle class="bb" style="--dl:${(i * 0.006).toFixed(3)}s" cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="${b.r.toFixed(1)}" fill="url(#bub)" stroke="#fff" stroke-opacity=".8"/>`
          : `<circle class="bb" style="--dl:${(i * 0.006).toFixed(3)}s" cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="${b.r.toFixed(1)}" fill="url(#b${b.ci})"/>`,
      )
      .join("") +
    "</g>"
  );
}
const cyl = (x, w, h, c, dl = 0) => {
  const top = FLOOR - h,
    c2 = mix(c, "#000000", 0.12),
    c3 = mix(c, "#ffffff", 0.45);
  return `<g class="pop" style="--dl:${dl}s" filter="url(#sh)"><rect x="${x - w / 2}" y="${top}" width="${w}" height="${h}" fill="url(#cg${c.slice(1)})"/><ellipse cx="${x}" cy="${FLOOR}" rx="${w / 2}" ry="${w * 0.13}" fill="${c2}"/><ellipse cx="${x}" cy="${top}" rx="${w / 2}" ry="${w * 0.13}" fill="${c3}"/></g>`;
};
const cylDef = (c) =>
  `<linearGradient id="cg${c.slice(1)}"><stop offset="0" stop-color="${mix(c, "#ffffff", 0.3)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, "#000000", 0.2)}"/></linearGradient>`;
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
          return [
            [150, FLOOR - 165],
            [650, FLOOR - 120],
          ]
            .map(([x, y], j) =>
              [...Array(5)]
                .map(
                  (_, i) =>
                    `<circle class="bb" style="--dl:${0.2 + i * 0.05}s" cx="${x - 22 + i * 11}" cy="${y - 14 - (i % 2) * 14}" r="${14 - (i % 2) * 3}" fill="url(#b${(i + j) % cols.length})"/>`,
                )
                .join(""),
            )
            .join("");
        })()
      : "")
  );
}
function L_rug() {
  if (!S.enf.includes("tapete")) return "";
  const c = colOf(PANC, S.panC);
  return `<ellipse class="pop" cx="400" cy="${FLOOR + 22}" rx="270" ry="36" fill="${mix(c, "#ffffff", 0.3)}" stroke="#c9a04f" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>`;
}
let SLOT = {};
function L_mesa() {
  const c = colOf(CILC, S.cilC);
  if (S.mesa === "cavalete") {
    SLOT = { L: [322, 388], C: [400, 388], R: [478, 388] };
    return `<g class="pop" filter="url(#sh)"><rect x="276" y="402" width="8" height="${FLOOR - 402}" fill="#efe7de"/><rect x="516" y="402" width="8" height="${FLOOR - 402}" fill="#efe7de"/><rect x="270" y="400" width="260" height="112" rx="3" fill="#f8f3ec" stroke="#e3d6c9"/>${[0, 1, 2].map((i) => `<rect x="${284 + i * 80}" y="414" width="72" height="84" rx="3" fill="none" stroke="#e0d1c3" stroke-width="2"/>`).join("")}<rect x="250" y="386" width="300" height="16" rx="4" fill="#fdfaf6" stroke="#e3d6c9"/></g>`;
  }
  if (S.mesa === "dourada") {
    SLOT = { L: [322, 390], C: [400, 390], R: [478, 390] };
    return `<defs><linearGradient id="gd" x1="0" x2="1"><stop offset="0" stop-color="#a77a2c"/><stop offset=".5" stop-color="#f0d68f"/><stop offset="1" stop-color="#a77a2c"/></linearGradient></defs><g class="pop" filter="url(#sh)" stroke="url(#gd)" stroke-width="6" stroke-linecap="round" fill="none"><path d="M280 398L336 ${FLOOR}M520 398L464 ${FLOOR}M280 ${FLOOR}L336 398M520 ${FLOOR}L464 398M300 470H500"/></g><rect class="pop" x="252" y="388" width="296" height="10" rx="3" fill="url(#gd)"/><rect class="pop" x="262" y="382" width="276" height="6" rx="3" fill="#fff" opacity=".7"/>`;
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
  if (S.enf.includes("bolo")) {
    const [x, y] = SLOT.C,
      ck = mix(b1, "#ffffff", 0.55);
    o.push(
      `<g class="pop" style="--dl:.1s"><ellipse cx="${x}" cy="${y - 2}" rx="44" ry="6" fill="#d9b465"/><rect x="${x - 4}" y="${y - 14}" width="8" height="12" fill="#d9b465"/><ellipse cx="${x}" cy="${y - 14}" rx="40" ry="5" fill="#f0d68f"/><rect x="${x - 36}" y="${y - 60}" width="72" height="46" rx="5" fill="${ck}"/><path d="M${x - 36} ${y - 56}q6 12 12 0t12 0t12 0t12 0t12 0t12 0v-4h-72z" fill="#fff"/><rect x="${x - 25}" y="${y - 94}" width="50" height="35" rx="5" fill="${mix(b2, "#ffffff", 0.6)}"/><path d="M${x - 25} ${y - 90}q6 10 12 0t13 0t12 0t13 0v-4h-50z" fill="#fff"/><path d="M${x} ${y - 118}l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#d9b465"/></g>`,
    );
  }
  if (S.enf.includes("doces")) {
    const [x, y] = SLOT.L,
      dc = ["#6b3a2a", "#d9b465", b1, "#fff"];
    o.push(
      `<g class="pop" style="--dl:.18s"><rect x="${x - 2}" y="${y - 58}" width="4" height="56" fill="#d9b465"/><ellipse cx="${x}" cy="${y - 3}" rx="34" ry="6" fill="#e9d29a"/><ellipse cx="${x}" cy="${y - 50}" rx="24" ry="5" fill="#e9d29a"/>${[-24, -14, -4, 6, 16, 26].map((d, i) => `<circle cx="${x + d - 1}" cy="${y - 11}" r="5.5" fill="${dc[i % 4]}"/>`).join("")}${[-14, -4, 6, 16].map((d, i) => `<circle cx="${x + d - 1}" cy="${y - 57}" r="5" fill="${dc[(i + 1) % 4]}"/>`).join("")}</g>`,
    );
  }
  if (S.enf.includes("flores")) {
    const [x, y] = SLOT.R,
      f = ["#ffffff", mix(b1, "#ffffff", 0.4), "#f6e7ea", b2];
    o.push(
      `<g class="pop" style="--dl:.26s"><path d="M${x - 14} ${y}l-4-34h36l-4 34z" fill="#d9b465"/><g>${[
        [-20, -44],
        [-8, -50],
        [6, -48],
        [18, -42],
        [-14, -60],
        [2, -64],
        [14, -58],
        [-4, -38],
      ]
        .map(
          ([dx, dy], i) =>
            `<ellipse cx="${x + dx + 8}" cy="${y + dy + 4}" rx="${i % 2 ? 7 : 5}" ry="3.5" fill="#7fae7a" transform="rotate(${i * 40} ${x + dx + 8} ${y + dy + 4})"/>`,
        )
        .join("")}${[
        [-16, -46, 12],
        [0, -54, 14],
        [16, -46, 12],
        [-8, -66, 10],
        [10, -68, 11],
        [0, -40, 9],
      ]
        .map(
          ([dx, dy, r], i) =>
            `<circle cx="${x + dx}" cy="${y + dy}" r="${r}" fill="${f[i % 4]}" stroke="${mix(f[i % 4], "#000000", 0.08)}"/>`,
        )
        .join("")}</g></g>`,
    );
  }
  if (S.enf.includes("neon")) {
    const n = (S.idade || "1").replace(/\D/g, "").slice(0, 2) || "1",
      c = colOf(BAL, S.bal.find((b) => !["Branco", "Prata", "Preto"].includes(b)) || "Pink");
    o.push(
      `<g class="pop" style="--dl:.34s"><text x="${S.cil ? 236 : 190}" y="${FLOOR + 38}" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="600" font-size="140" fill="none" stroke="${c}" stroke-width="9" filter="url(#glw)" class="glow">${n}</text><text x="${S.cil ? 236 : 190}" y="${FLOOR + 38}" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="600" font-size="140" fill="none" stroke="#fff" stroke-width="3">${n}</text></g>`,
    );
  }
  return o.join("");
}
function L_chao() {
  if (!S.chao) return "";
  const cols = S.bal.length ? S.bal : ["Branco"];
  return [
    [70, FLOOR - 10],
    [730, FLOOR - 10],
  ]
    .map(([x, y], j) =>
      [
        [0, 0, 30],
        [-30, -10, 22],
        [28, -14, 24],
        [-12, -40, 26],
        [16, -46, 20],
        [-4, -72, 22],
        [24, -6, 16],
      ]
        .map(
          ([dx, dy, r], i) =>
            `<circle class="bb" style="--dl:${(0.1 + i * 0.05 + j * 0.1).toFixed(2)}s" cx="${x + dx}" cy="${y + dy - r}" r="${r}" fill="url(#b${(i + j) % cols.length})"/>`,
        )
        .join(""),
    )
    .join("");
}

let cache = "";
export function buildShowSvg(): string {
  if (cache) return cache;
  const parts = [];
  const keep = S;
  const px = (t) =>
    t
      .replace(/id="([^"]+)"/g, 'id="d-$1"')
      .replace(/url\(#([^)]+)\)/g, "url(#d-$1)")
      .replace(/ class="[^"]*"/g, "");
  S = Object.assign(DEF(), {
    pan: "redondo",
    panC: "Azul bebê",
    nome: "Helena",
    arc: "completo",
    bal: ["Azul royal", "Pink", "Branco", "Amarelo"],
    bub: true,
    chao: true,
    mesa: "cavalete",
    cil: 2,
    cilC: "Branco",
    enf: ["tapete"],
    idade: "1",
  });
  parts.push(px(L_wall()));
  parts.push(`<g data-at=".04">${px(L_panel())}</g>`);
  let bal = px(L_bal());
  const nb = (bal.match(/<circle /g) || []).length;
  let k = 0;
  bal = bal.replace(/<circle /g, () => `<circle data-at="${(0.2 + 0.3 * (k++ / nb)).toFixed(3)}" `);
  parts.push(bal);
  parts.push(
    `<g data-at=".56">${px(L_cyl())}</g>`,
    `<g data-at=".6">${px(L_rug())}</g>`,
    `<g data-at=".63">${px(L_mesa())}</g>`,
  );
  [
    ["bolo", 0.7],
    ["doces", 0.75],
    ["flores", 0.8],
    ["neon", 0.86],
  ].forEach(([e, at]) => {
    S.enf = [e];
    parts.push(`<g data-at="${at}">${px(L_items())}</g>`);
  });
  let ch = px(L_chao());
  k = 0;
  ch = ch.replace(/<circle /g, () => `<circle data-at="${(0.9 + 0.006 * k++).toFixed(3)}" `);
  parts.push(ch);
  S = keep;
  L_mesa();
  cache = parts.join("");
  return cache;
}
