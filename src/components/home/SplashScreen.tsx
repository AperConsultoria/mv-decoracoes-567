// Tela de abertura (vinda da prévia aprovada): balões e confetes subindo, o logo da MV
// em PNG transparente num anel de lâmpadas de LED, letreiro de LED "Bem-vindo à festa!" e fundo desfocado. Some sozinha em ~3 s ou com um toque.
// Aparece uma vez por carregamento da página. Se o JavaScript falhar, o CSS a esconde sozinho.
import { useEffect, useState } from "react";
import type React from "react";

let jaMostrou = false;

const CORES = ["#f29bb8", "#F6D36B", "#8fd6c2", "#2F5FD0", "#E2407A", "#e9b7f2", "#ffffff"];

// Posições sorteadas com semente fixa: iguais no servidor e no navegador, então os balões
// já vêm na primeira pintura da página e a animação começa na hora.
function sorteio(semente: number) {
  let t = semente;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
const R = sorteio(2026);
const BALOES = Array.from({ length: 22 }, (_, i) => ({
  left: R() * 100,
  s: 40 + R() * 60,
  c: CORES[i % CORES.length],
  d: 3 + R() * 2.5,
  w: R() * 1.2,
  x: (R() - 0.5) * 160,
  r: (R() - 0.5) * 40,
}));
const CONFETES = Array.from({ length: 40 }, (_, i) => ({
  left: R() * 100,
  c: CORES[i % 6],
  d: 2.5 + R() * 2,
  w: 1.2 + R() * 1.5,
  x: (R() - 0.5) * 200,
}));
const fmt = (n: number) => n.toFixed(2);

// "Bem-vindo à festa!" em pontos de LED (gerado a partir da fonte Poppins Bold).
const LETREIRO_W = 2028;
const LETREIRO_H = 208;
const LETREIRO =
  "M753 27h0M764 27h0M1281 27h0M742 38h0M753 38h0M764 38h0M775 38h0M1281 38h0M1292 38h0M1303 38h0M1435 38h0M1446 38h0M1457 38h0M1468 38h0M38 49h0M49 49h0M60 49h0M71 49h0M82 49h0M93 49h0M104 49h0M115 49h0M742 49h0M753 49h0M764 49h0M775 49h0M1017 49h0M1028 49h0M1039 49h0M1281 49h0M1292 49h0M1303 49h0M1314 49h0M1435 49h0M1446 49h0M1457 49h0M1468 49h0M1732 49h0M1743 49h0M1754 49h0M1952 49h0M1963 49h0M1974 49h0M1985 49h0M38 60h0M49 60h0M60 60h0M71 60h0M82 60h0M93 60h0M104 60h0M115 60h0M126 60h0M753 60h0M764 60h0M1017 60h0M1028 60h0M1039 60h0M1303 60h0M1314 60h0M1424 60h0M1435 60h0M1446 60h0M1457 60h0M1732 60h0M1743 60h0M1754 60h0M1952 60h0M1963 60h0M1974 60h0M1985 60h0M38 71h0M49 71h0M60 71h0M71 71h0M82 71h0M93 71h0M104 71h0M115 71h0M126 71h0M137 71h0M1017 71h0M1028 71h0M1039 71h0M1424 71h0M1435 71h0M1446 71h0M1732 71h0M1743 71h0M1754 71h0M1952 71h0M1963 71h0M1974 71h0M1985 71h0M38 82h0M49 82h0M60 82h0M115 82h0M126 82h0M137 82h0M192 82h0M203 82h0M214 82h0M225 82h0M236 82h0M291 82h0M302 82h0M313 82h0M335 82h0M346 82h0M357 82h0M368 82h0M379 82h0M412 82h0M423 82h0M434 82h0M445 82h0M456 82h0M610 82h0M621 82h0M632 82h0M643 82h0M687 82h0M698 82h0M709 82h0M720 82h0M742 82h0M753 82h0M764 82h0M808 82h0M819 82h0M830 82h0M841 82h0M852 82h0M863 82h0M874 82h0M885 82h0M951 82h0M962 82h0M973 82h0M984 82h0M995 82h0M1017 82h0M1028 82h0M1039 82h0M1094 82h0M1105 82h0M1116 82h0M1127 82h0M1138 82h0M1149 82h0M1259 82h0M1270 82h0M1281 82h0M1292 82h0M1303 82h0M1325 82h0M1336 82h0M1347 82h0M1413 82h0M1424 82h0M1435 82h0M1446 82h0M1457 82h0M1468 82h0M1512 82h0M1523 82h0M1534 82h0M1545 82h0M1556 82h0M1567 82h0M1633 82h0M1644 82h0M1655 82h0M1666 82h0M1677 82h0M1721 82h0M1732 82h0M1743 82h0M1754 82h0M1765 82h0M1776 82h0M1831 82h0M1842 82h0M1853 82h0M1864 82h0M1875 82h0M1886 82h0M1897 82h0M1908 82h0M1952 82h0M1963 82h0M1974 82h0M38 93h0M49 93h0M60 93h0M115 93h0M126 93h0M137 93h0M170 93h0M181 93h0M192 93h0M203 93h0M214 93h0M225 93h0M236 93h0M247 93h0M258 93h0M291 93h0M302 93h0M313 93h0M324 93h0M335 93h0M346 93h0M357 93h0M368 93h0M379 93h0M390 93h0M401 93h0M412 93h0M423 93h0M434 93h0M445 93h0M456 93h0M467 93h0M621 93h0M632 93h0M643 93h0M687 93h0M698 93h0M709 93h0M742 93h0M753 93h0M764 93h0M808 93h0M819 93h0M830 93h0M841 93h0M852 93h0M863 93h0M874 93h0M885 93h0M896 93h0M940 93h0M951 93h0M962 93h0M973 93h0M984 93h0M995 93h0M1006 93h0M1017 93h0M1028 93h0M1039 93h0M1083 93h0M1094 93h0M1105 93h0M1116 93h0M1127 93h0M1138 93h0M1149 93h0M1160 93h0M1248 93h0M1259 93h0M1270 93h0M1281 93h0M1292 93h0M1303 93h0M1314 93h0M1325 93h0M1336 93h0M1347 93h0M1413 93h0M1424 93h0M1435 93h0M1446 93h0M1457 93h0M1468 93h0M1501 93h0M1512 93h0M1523 93h0M1534 93h0M1545 93h0M1556 93h0M1567 93h0M1578 93h0M1622 93h0M1633 93h0M1644 93h0M1655 93h0M1666 93h0M1677 93h0M1688 93h0M1721 93h0M1732 93h0M1743 93h0M1754 93h0M1765 93h0M1776 93h0M1820 93h0M1831 93h0M1842 93h0M1853 93h0M1864 93h0M1875 93h0M1886 93h0M1897 93h0M1908 93h0M1952 93h0M1963 93h0M1974 93h0M38 104h0M49 104h0M60 104h0M71 104h0M82 104h0M93 104h0M104 104h0M115 104h0M126 104h0M170 104h0M181 104h0M192 104h0M236 104h0M247 104h0M258 104h0M291 104h0M302 104h0M313 104h0M324 104h0M357 104h0M368 104h0M379 104h0M390 104h0M401 104h0M434 104h0M445 104h0M456 104h0M467 104h0M500 104h0M511 104h0M522 104h0M533 104h0M544 104h0M555 104h0M566 104h0M577 104h0M621 104h0M632 104h0M643 104h0M687 104h0M698 104h0M709 104h0M742 104h0M753 104h0M764 104h0M808 104h0M819 104h0M830 104h0M841 104h0M874 104h0M885 104h0M896 104h0M907 104h0M940 104h0M951 104h0M962 104h0M973 104h0M995 104h0M1006 104h0M1017 104h0M1028 104h0M1039 104h0M1072 104h0M1083 104h0M1094 104h0M1105 104h0M1138 104h0M1149 104h0M1160 104h0M1171 104h0M1237 104h0M1248 104h0M1259 104h0M1270 104h0M1281 104h0M1303 104h0M1314 104h0M1325 104h0M1336 104h0M1347 104h0M1424 104h0M1435 104h0M1446 104h0M1457 104h0M1490 104h0M1501 104h0M1512 104h0M1523 104h0M1556 104h0M1567 104h0M1578 104h0M1589 104h0M1611 104h0M1622 104h0M1633 104h0M1677 104h0M1688 104h0M1699 104h0M1732 104h0M1743 104h0M1754 104h0M1765 104h0M1809 104h0M1820 104h0M1831 104h0M1842 104h0M1875 104h0M1886 104h0M1897 104h0M1908 104h0M1952 104h0M1963 104h0M1974 104h0M38 115h0M49 115h0M60 115h0M71 115h0M82 115h0M93 115h0M104 115h0M115 115h0M159 115h0M170 115h0M181 115h0M192 115h0M236 115h0M247 115h0M258 115h0M291 115h0M302 115h0M313 115h0M368 115h0M379 115h0M390 115h0M445 115h0M456 115h0M467 115h0M500 115h0M511 115h0M522 115h0M533 115h0M544 115h0M555 115h0M566 115h0M577 115h0M621 115h0M632 115h0M643 115h0M687 115h0M698 115h0M709 115h0M742 115h0M753 115h0M764 115h0M808 115h0M819 115h0M830 115h0M874 115h0M885 115h0M896 115h0M907 115h0M929 115h0M940 115h0M951 115h0M962 115h0M1017 115h0M1028 115h0M1039 115h0M1072 115h0M1083 115h0M1094 115h0M1149 115h0M1160 115h0M1171 115h0M1237 115h0M1248 115h0M1259 115h0M1270 115h0M1314 115h0M1325 115h0M1336 115h0M1347 115h0M1424 115h0M1435 115h0M1446 115h0M1490 115h0M1501 115h0M1512 115h0M1567 115h0M1578 115h0M1589 115h0M1611 115h0M1622 115h0M1633 115h0M1644 115h0M1732 115h0M1743 115h0M1754 115h0M1809 115h0M1820 115h0M1831 115h0M1886 115h0M1897 115h0M1908 115h0M1952 115h0M1963 115h0M1974 115h0M38 126h0M49 126h0M60 126h0M71 126h0M82 126h0M93 126h0M104 126h0M115 126h0M126 126h0M159 126h0M170 126h0M181 126h0M192 126h0M203 126h0M214 126h0M225 126h0M236 126h0M247 126h0M258 126h0M269 126h0M291 126h0M302 126h0M313 126h0M368 126h0M379 126h0M390 126h0M445 126h0M456 126h0M467 126h0M500 126h0M511 126h0M522 126h0M533 126h0M544 126h0M555 126h0M566 126h0M577 126h0M632 126h0M643 126h0M654 126h0M676 126h0M687 126h0M698 126h0M742 126h0M753 126h0M764 126h0M808 126h0M819 126h0M830 126h0M885 126h0M896 126h0M907 126h0M929 126h0M940 126h0M951 126h0M962 126h0M1017 126h0M1028 126h0M1039 126h0M1072 126h0M1083 126h0M1094 126h0M1149 126h0M1160 126h0M1171 126h0M1237 126h0M1248 126h0M1259 126h0M1325 126h0M1336 126h0M1347 126h0M1424 126h0M1435 126h0M1446 126h0M1490 126h0M1501 126h0M1512 126h0M1523 126h0M1534 126h0M1545 126h0M1556 126h0M1567 126h0M1578 126h0M1589 126h0M1622 126h0M1633 126h0M1644 126h0M1655 126h0M1666 126h0M1677 126h0M1732 126h0M1743 126h0M1754 126h0M1809 126h0M1820 126h0M1831 126h0M1886 126h0M1897 126h0M1908 126h0M1963 126h0M1974 126h0M38 137h0M49 137h0M60 137h0M115 137h0M126 137h0M137 137h0M159 137h0M170 137h0M181 137h0M192 137h0M203 137h0M214 137h0M225 137h0M236 137h0M247 137h0M258 137h0M291 137h0M302 137h0M313 137h0M368 137h0M379 137h0M390 137h0M445 137h0M456 137h0M467 137h0M632 137h0M643 137h0M654 137h0M676 137h0M687 137h0M698 137h0M742 137h0M753 137h0M764 137h0M808 137h0M819 137h0M830 137h0M885 137h0M896 137h0M907 137h0M929 137h0M940 137h0M951 137h0M962 137h0M1017 137h0M1028 137h0M1039 137h0M1072 137h0M1083 137h0M1094 137h0M1149 137h0M1160 137h0M1171 137h0M1237 137h0M1248 137h0M1259 137h0M1325 137h0M1336 137h0M1347 137h0M1424 137h0M1435 137h0M1446 137h0M1490 137h0M1501 137h0M1512 137h0M1523 137h0M1534 137h0M1545 137h0M1556 137h0M1567 137h0M1578 137h0M1589 137h0M1644 137h0M1655 137h0M1666 137h0M1677 137h0M1688 137h0M1699 137h0M1732 137h0M1743 137h0M1754 137h0M1809 137h0M1820 137h0M1831 137h0M1886 137h0M1897 137h0M1908 137h0M38 148h0M49 148h0M60 148h0M115 148h0M126 148h0M137 148h0M170 148h0M181 148h0M192 148h0M291 148h0M302 148h0M313 148h0M368 148h0M379 148h0M390 148h0M445 148h0M456 148h0M467 148h0M632 148h0M643 148h0M654 148h0M665 148h0M676 148h0M687 148h0M698 148h0M742 148h0M753 148h0M764 148h0M808 148h0M819 148h0M830 148h0M885 148h0M896 148h0M907 148h0M940 148h0M951 148h0M962 148h0M1006 148h0M1017 148h0M1028 148h0M1039 148h0M1072 148h0M1083 148h0M1094 148h0M1149 148h0M1160 148h0M1171 148h0M1237 148h0M1248 148h0M1259 148h0M1270 148h0M1314 148h0M1325 148h0M1336 148h0M1347 148h0M1424 148h0M1435 148h0M1446 148h0M1490 148h0M1501 148h0M1512 148h0M1677 148h0M1688 148h0M1699 148h0M1732 148h0M1743 148h0M1754 148h0M1809 148h0M1820 148h0M1831 148h0M1886 148h0M1897 148h0M1908 148h0M38 159h0M49 159h0M60 159h0M71 159h0M82 159h0M93 159h0M104 159h0M115 159h0M126 159h0M137 159h0M170 159h0M181 159h0M192 159h0M203 159h0M225 159h0M236 159h0M247 159h0M258 159h0M291 159h0M302 159h0M313 159h0M368 159h0M379 159h0M390 159h0M445 159h0M456 159h0M467 159h0M643 159h0M654 159h0M665 159h0M676 159h0M687 159h0M742 159h0M753 159h0M764 159h0M808 159h0M819 159h0M830 159h0M885 159h0M896 159h0M907 159h0M940 159h0M951 159h0M962 159h0M973 159h0M984 159h0M995 159h0M1006 159h0M1017 159h0M1028 159h0M1039 159h0M1072 159h0M1083 159h0M1094 159h0M1105 159h0M1116 159h0M1127 159h0M1138 159h0M1149 159h0M1160 159h0M1171 159h0M1248 159h0M1259 159h0M1270 159h0M1281 159h0M1292 159h0M1303 159h0M1314 159h0M1325 159h0M1336 159h0M1347 159h0M1424 159h0M1435 159h0M1446 159h0M1490 159h0M1501 159h0M1512 159h0M1523 159h0M1534 159h0M1545 159h0M1556 159h0M1567 159h0M1578 159h0M1589 159h0M1611 159h0M1622 159h0M1633 159h0M1644 159h0M1677 159h0M1688 159h0M1699 159h0M1732 159h0M1743 159h0M1754 159h0M1765 159h0M1776 159h0M1809 159h0M1820 159h0M1831 159h0M1842 159h0M1853 159h0M1864 159h0M1875 159h0M1886 159h0M1897 159h0M1908 159h0M1952 159h0M1963 159h0M1974 159h0M1985 159h0M38 170h0M49 170h0M60 170h0M71 170h0M82 170h0M93 170h0M104 170h0M115 170h0M126 170h0M181 170h0M192 170h0M203 170h0M214 170h0M225 170h0M236 170h0M247 170h0M291 170h0M302 170h0M313 170h0M368 170h0M379 170h0M390 170h0M445 170h0M456 170h0M467 170h0M643 170h0M654 170h0M665 170h0M676 170h0M687 170h0M742 170h0M753 170h0M764 170h0M808 170h0M819 170h0M830 170h0M885 170h0M896 170h0M907 170h0M940 170h0M951 170h0M962 170h0M973 170h0M984 170h0M995 170h0M1006 170h0M1017 170h0M1028 170h0M1039 170h0M1083 170h0M1094 170h0M1105 170h0M1116 170h0M1127 170h0M1138 170h0M1149 170h0M1160 170h0M1248 170h0M1259 170h0M1270 170h0M1281 170h0M1292 170h0M1303 170h0M1314 170h0M1325 170h0M1336 170h0M1347 170h0M1424 170h0M1435 170h0M1446 170h0M1501 170h0M1512 170h0M1523 170h0M1534 170h0M1545 170h0M1556 170h0M1567 170h0M1578 170h0M1622 170h0M1633 170h0M1644 170h0M1655 170h0M1666 170h0M1677 170h0M1688 170h0M1743 170h0M1754 170h0M1765 170h0M1776 170h0M1820 170h0M1831 170h0M1842 170h0M1853 170h0M1864 170h0M1875 170h0M1886 170h0M1897 170h0M1908 170h0M1952 170h0M1963 170h0M1974 170h0M1985 170h0M38 181h0M49 181h0M60 181h0M71 181h0M82 181h0M93 181h0M104 181h0M115 181h0M192 181h0M203 181h0M214 181h0M225 181h0M236 181h0M291 181h0M302 181h0M313 181h0M368 181h0M379 181h0M390 181h0M445 181h0M456 181h0M467 181h0M643 181h0M654 181h0M665 181h0M676 181h0M687 181h0M742 181h0M753 181h0M764 181h0M808 181h0M819 181h0M830 181h0M885 181h0M896 181h0M907 181h0M962 181h0M973 181h0M984 181h0M995 181h0M1017 181h0M1028 181h0M1039 181h0M1094 181h0M1105 181h0M1116 181h0M1127 181h0M1138 181h0M1149 181h0M1259 181h0M1270 181h0M1281 181h0M1292 181h0M1303 181h0M1325 181h0M1336 181h0M1347 181h0M1424 181h0M1435 181h0M1446 181h0M1512 181h0M1523 181h0M1534 181h0M1545 181h0M1556 181h0M1567 181h0M1633 181h0M1644 181h0M1655 181h0M1666 181h0M1677 181h0M1754 181h0M1765 181h0M1776 181h0M1831 181h0M1842 181h0M1853 181h0M1864 181h0M1886 181h0M1897 181h0M1908 181h0M1952 181h0M1963 181h0M1974 181h0";

export function SplashScreen({ cidade }: { cidade: string }) {
  const [visivel, setVisivel] = useState(() => !jaMostrou);
  const [saindo, setSaindo] = useState(false);

  useEffect(() => {
    if (!visivel) return;
    jaMostrou = true;
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fechar = window.setTimeout(() => setSaindo(true), reduz ? 600 : 3400);
    return () => window.clearTimeout(fechar);
  }, [visivel]);

  useEffect(() => {
    if (!saindo) return;
    const t = window.setTimeout(() => setVisivel(false), 800);
    return () => window.clearTimeout(t);
  }, [saindo]);

  if (!visivel) return null;

  return (
    <div
      className={`mv-splash${saindo ? " out" : ""}`}
      aria-hidden="true"
      onClick={() => setSaindo(true)}
    >
      <style>{`
        .mv-splash{position:fixed;inset:0;z-index:300;background:radial-gradient(circle at 50% 42%,#fff 0,#eef3ff 45%,#d6e3ff 100%);display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:pointer;transition:opacity .5s .15s,visibility .5s .15s;animation:mvSpSafe .5s 5s forwards}
        .mv-splash.out{opacity:0;visibility:hidden}
        .mv-splash.out>*{animation:none!important;opacity:0!important;transition:opacity .25s}
        @keyframes mvSpSafe{to{opacity:0;visibility:hidden}}
        .mv-splash .bl{position:absolute;bottom:-200px;width:var(--s);aspect-ratio:.84;border-radius:50% 50% 47% 47%/56% 56% 44% 44%;background:radial-gradient(ellipse 20% 13% at 31% 24%,rgba(255,255,255,.95),rgba(255,255,255,0) 100%),radial-gradient(ellipse 6% 4% at 47% 16%,rgba(255,255,255,.75),rgba(255,255,255,0) 100%),radial-gradient(ellipse 30% 18% at 62% 86%,rgba(255,255,255,.22),rgba(255,255,255,0) 100%),radial-gradient(circle at 36% 30%,color-mix(in srgb,var(--c) 45%,#fff) 0%,var(--c) 42%,color-mix(in srgb,var(--c) 70%,#1f2a44) 100%);box-shadow:inset calc(var(--s)*-.08) calc(var(--s)*-.12) calc(var(--s)*.22) rgba(20,30,70,.22),0 calc(var(--s)*.12) calc(var(--s)*.25) calc(var(--s)*-.1) rgba(20,30,70,.15);animation:mvUp var(--d) cubic-bezier(.3,.1,.3,1) var(--w) forwards}
        .mv-splash .bl::before{content:"";position:absolute;left:50%;top:97%;width:calc(var(--s)*.16);height:calc(var(--s)*.1);transform:translateX(-50%);background:color-mix(in srgb,var(--c) 78%,#1f2a44);clip-path:polygon(50% 0,100% 100%,0 100%);border-radius:2px}
        .mv-splash .bl::after{content:"";position:absolute;left:50%;top:calc(97% + var(--s)*.1);width:20px;height:calc(var(--s)*1.3);transform:translateX(-50%);background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 120' preserveAspectRatio='none'%3E%3Cpath d='M10 0c-8 10 8 20 0 30s8 20 0 30-8 20 0 30 8 20 0 30' fill='none' stroke='%23d4ac4e' stroke-width='1.6' stroke-linecap='round'/%3E%3C/svg%3E") center/100% 100% no-repeat;opacity:.9}
        @keyframes mvUp{to{transform:translate(var(--x),-135vh) rotate(var(--r))}}
        .mv-splash .conf{position:absolute;width:8px;height:14px;border-radius:2px;top:-20px;animation:mvFall var(--d) linear var(--w) forwards}
        @keyframes mvFall{to{transform:translate(var(--x),110vh) rotate(720deg)}}
        .mv-splash .c{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:1rem;text-align:center}
        .mv-splash .sp-logo{position:relative;width:min(420px,78vw,52vh);animation:mvPop .9s cubic-bezier(.3,1.5,.5,1) .4s both}
        .mv-splash .sp-logo img{position:relative;display:block;width:100%;height:auto;filter:drop-shadow(0 18px 30px rgba(47,95,208,.25))}
        .mv-splash .sp-anel{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none}
        .mv-splash .sp-anel .base{fill:none;stroke:#1f2a44;stroke-width:28;opacity:.9}
        .mv-splash .sp-anel .fio{fill:none;stroke:rgba(255,255,255,.25);stroke-width:2}
        .mv-splash .sp-anel .lamp{fill:none;stroke-width:21;stroke-linecap:round;stroke-dasharray:0 40;animation:mvChase 1.6s steps(4) infinite}
        .mv-splash .sp-anel .a2{animation-delay:-.4s}.mv-splash .sp-anel .a3{animation-delay:-.8s}.mv-splash .sp-anel .a4{animation-delay:-1.2s}
        .mv-splash .sp-anel .nucleo{fill:none;stroke:#fff;stroke-width:7;stroke-linecap:round;stroke-dasharray:0 10;opacity:.9}
        @keyframes mvChase{from{stroke-dashoffset:0}to{stroke-dashoffset:-40}}
        .mv-splash .sp-placa{width:min(560px,88vw);padding:clamp(10px,1.6vw,16px) clamp(12px,2vw,20px);border-radius:16px;background:#141c33;box-shadow:0 0 0 4px #1f2a44,0 0 0 6px rgba(255,255,255,.5),0 24px 40px -18px rgba(20,28,51,.6);opacity:0;animation:mvFd .5s .9s forwards}
        .mv-splash .sp-placa svg{display:block;width:100%;height:auto;overflow:visible}
        .mv-splash .sp-blur{position:absolute;inset:0;z-index:1;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);background:rgba(238,243,255,.12);pointer-events:none}
        @keyframes mvPop{from{transform:scale(.6);opacity:0}}
        @keyframes mvFd{to{opacity:1}}
        .mv-splash .sp-by{position:absolute;left:50%;bottom:max(4.5vh,22px);z-index:3;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:.35rem;opacity:0;animation:mvFd .9s ease .9s forwards;pointer-events:none}
        .mv-splash .sp-by span{font-family:var(--font-sans,Poppins,sans-serif);font-size:.72rem;letter-spacing:.08em;color:#111}
        .mv-splash .sp-by img{width:min(120px,32vw);height:auto}
        @media (prefers-reduced-motion:reduce){.mv-splash *{animation:none!important}.mv-splash .sp-by,.mv-splash .sp-placa{opacity:1}}
      `}</style>
      {BALOES.map((b, i) => (
        <i
          key={`b${i}`}
          className="bl"
          style={
            {
              left: `${fmt(b.left)}%`,
              "--s": `${fmt(b.s)}px`,
              "--c": b.c,
              "--d": `${fmt(b.d)}s`,
              "--w": `${fmt(b.w)}s`,
              "--x": `${fmt(b.x)}px`,
              "--r": `${fmt(b.r)}deg`,
            } as React.CSSProperties
          }
        />
      ))}
      {CONFETES.map((c, i) => (
        <i
          key={`c${i}`}
          className="conf"
          style={
            {
              left: `${fmt(c.left)}%`,
              background: c.c,
              "--d": `${fmt(c.d)}s`,
              "--w": `${fmt(c.w)}s`,
              "--x": `${fmt(c.x)}px`,
            } as React.CSSProperties
          }
        />
      ))}
      <div className="sp-blur" />
      <div className="c">
        <div className="sp-logo">
          <svg className="sp-anel" viewBox="0 0 1100 937" aria-hidden="true">
            <defs>
              <filter id="mvBrilho" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <g transform="rotate(-90 458 478)">
              <circle className="base" cx="458" cy="478" r="432" />
              <circle className="fio" cx="458" cy="478" r="444" />
              <g filter="url(#mvBrilho)">
                <circle
                  className="lamp"
                  stroke="#E2407A"
                  cx="458"
                  cy="478"
                  r="432"
                  pathLength={960}
                />
                <circle
                  className="lamp a2"
                  stroke="#F6D36B"
                  cx="458"
                  cy="478"
                  r="432"
                  pathLength={960}
                />
                <circle
                  className="lamp a3"
                  stroke="#8FD6C2"
                  cx="458"
                  cy="478"
                  r="432"
                  pathLength={960}
                />
                <circle
                  className="lamp a4"
                  stroke="#4F7DF0"
                  cx="458"
                  cy="478"
                  r="432"
                  pathLength={960}
                />
              </g>
              <circle className="nucleo" cx="458" cy="478" r="432" pathLength={960} />
            </g>
          </svg>
          <picture>
            <source srcSet="/mv-imagens/logo-mv.webp" type="image/webp" />
            <img
              src="/mv-imagens/logo-mv.png"
              alt={`MV Decorações - ${cidade}`}
              width={1100}
              height={937}
            />
          </picture>
        </div>
        <div className="sp-placa">
          <svg
            viewBox={`0 0 ${LETREIRO_W} ${LETREIRO_H}`}
            role="img"
            aria-label="Bem-vindo à festa!"
          >
            <defs>
              <pattern
                id="mvApagado"
                width="11"
                height="11"
                patternUnits="userSpaceOnUse"
                x="0.5"
                y="0.5"
              >
                <circle cx="5" cy="5" r="3.2" fill="rgba(255,255,255,.1)" />
              </pattern>
              <linearGradient
                id="mvArcoIris"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="1000"
                y2="0"
                spreadMethod="reflect"
              >
                <stop offset="0" stopColor="#FF6FA5" />
                <stop offset=".35" stopColor="#FFD76B" />
                <stop offset=".65" stopColor="#8FF0D2" />
                <stop offset="1" stopColor="#6F9BFF" />
                <animateTransform
                  attributeName="gradientTransform"
                  type="translate"
                  from="0 0"
                  to="2000 0"
                  dur="5s"
                  repeatCount="indefinite"
                />
              </linearGradient>
              <filter id="mvBrilhoTxt" x="-5%" y="-30%" width="110%" height="160%">
                <feGaussianBlur stdDeviation="5" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <clipPath id="mvAcende">
                <rect x="0" y="0" width="0" height={LETREIRO_H}>
                  <animate
                    attributeName="width"
                    from="0"
                    to={LETREIRO_W}
                    begin="1.1s"
                    dur="0.9s"
                    fill="freeze"
                  />
                </rect>
              </clipPath>
            </defs>
            <rect width={LETREIRO_W} height={LETREIRO_H} fill="url(#mvApagado)" />
            <g clipPath="url(#mvAcende)" filter="url(#mvBrilhoTxt)">
              <path
                d={LETREIRO}
                fill="none"
                stroke="url(#mvArcoIris)"
                strokeWidth="8.5"
                strokeLinecap="round"
              />
              <path
                d={LETREIRO}
                fill="none"
                stroke="#fff"
                strokeWidth="3"
                strokeLinecap="round"
                opacity=".75"
              />
            </g>
          </svg>
        </div>
      </div>
      <div className="sp-by">
        <span>Por</span>
        <img
          src="/mv-imagens/aper-consultoria-preto.png"
          alt="APER Consultoria"
          width={600}
          height={321}
        />
      </div>
    </div>
  );
}
