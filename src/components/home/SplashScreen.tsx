// Tela de abertura (vinda da prévia aprovada): balões e confetes subindo, o logo da MV
// num aro colorido e "Bem-vindo à festa!". Some sozinha em ~3 s ou com um toque.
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
        .mv-splash .bl{position:absolute;bottom:-160px;width:var(--s);aspect-ratio:.82;border-radius:50% 50% 48% 48%/55% 55% 45% 45%;background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.85) 0 9%,transparent 10%),radial-gradient(circle at 40% 35%,var(--c),color-mix(in srgb,var(--c) 70%,#000) 100%);animation:mvUp var(--d) cubic-bezier(.3,.1,.3,1) var(--w) forwards;opacity:.95}
        .mv-splash .bl::after{content:"";position:absolute;left:50%;top:100%;width:1px;height:90px;background:rgba(60,70,110,.3)}
        @keyframes mvUp{to{transform:translate(var(--x),-135vh) rotate(var(--r))}}
        .mv-splash .conf{position:absolute;width:8px;height:14px;border-radius:2px;top:-20px;animation:mvFall var(--d) linear var(--w) forwards}
        @keyframes mvFall{to{transform:translate(var(--x),110vh) rotate(720deg)}}
        .mv-splash .c{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:1rem;text-align:center}
        .mv-splash .ring{width:min(270px,62vw);aspect-ratio:1;border-radius:50%;padding:7px;background:conic-gradient(#f29bb8,#F6D36B,#8fd6c2,#2F5FD0,#E2407A,#f29bb8);animation:mvPop 1s cubic-bezier(.3,1.6,.5,1) .5s both,mvSpin 9s linear 1.5s infinite;box-shadow:0 30px 60px -30px rgba(47,95,208,.6)}
        .mv-splash .ring img{width:100%;height:100%;border-radius:50%;background:#fff;object-fit:cover;animation:mvSpin 9s linear 1.5s infinite reverse}
        @keyframes mvPop{from{transform:scale(0) rotate(-40deg)}}
        @keyframes mvSpin{to{transform:rotate(360deg)}}
        .mv-splash .hi{font-family:var(--font-display);font-size:clamp(1.9rem,6vw,2.6rem);font-weight:700;color:var(--primary);opacity:0;animation:mvFd .8s 1.2s forwards}
        .mv-splash .hi span{display:block;font-family:var(--font-sans);font-size:.9rem;letter-spacing:.04em;color:var(--muted-foreground);font-weight:500}
        @keyframes mvFd{to{opacity:1}}
        @media (prefers-reduced-motion:reduce){.mv-splash *{animation:none!important}.mv-splash .hi{opacity:1}}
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
      <div className="c">
        <div className="ring">
          <img src="/mv-imagens/logo.png" alt="" />
        </div>
        <p className="hi">
          Bem-vindo à festa!
          <span>Decoração de festas em {cidade.replace(" - ", "-")}</span>
        </p>
      </div>
    </div>
  );
}
