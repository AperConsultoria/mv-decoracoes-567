// Tela de abertura (vinda da prévia aprovada): balões e confetes subindo, o logo da MV
// em PNG transparente (sem girar) e "Bem-vindo à festa!". Some sozinha em ~3 s ou com um toque.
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
        .mv-splash .bl{position:absolute;bottom:-200px;width:var(--s);aspect-ratio:.84;border-radius:50% 50% 47% 47%/56% 56% 44% 44%;background:radial-gradient(ellipse 20% 13% at 31% 24%,rgba(255,255,255,.95),rgba(255,255,255,0) 100%),radial-gradient(ellipse 6% 4% at 47% 16%,rgba(255,255,255,.75),rgba(255,255,255,0) 100%),radial-gradient(ellipse 30% 18% at 62% 86%,rgba(255,255,255,.22),rgba(255,255,255,0) 100%),radial-gradient(circle at 36% 30%,color-mix(in srgb,var(--c) 45%,#fff) 0%,var(--c) 42%,color-mix(in srgb,var(--c) 70%,#1f2a44) 100%);box-shadow:inset calc(var(--s)*-.08) calc(var(--s)*-.12) calc(var(--s)*.22) rgba(20,30,70,.22),0 calc(var(--s)*.12) calc(var(--s)*.25) calc(var(--s)*-.1) rgba(20,30,70,.15);animation:mvUp var(--d) cubic-bezier(.3,.1,.3,1) var(--w) forwards}
        .mv-splash .bl::before{content:"";position:absolute;left:50%;top:97%;width:calc(var(--s)*.16);height:calc(var(--s)*.1);transform:translateX(-50%);background:color-mix(in srgb,var(--c) 78%,#1f2a44);clip-path:polygon(50% 0,100% 100%,0 100%);border-radius:2px}
        .mv-splash .bl::after{content:"";position:absolute;left:50%;top:calc(97% + var(--s)*.1);width:20px;height:calc(var(--s)*1.3);transform:translateX(-50%);background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 120' preserveAspectRatio='none'%3E%3Cpath d='M10 0c-8 10 8 20 0 30s8 20 0 30-8 20 0 30 8 20 0 30' fill='none' stroke='%23d4ac4e' stroke-width='1.6' stroke-linecap='round'/%3E%3C/svg%3E") center/100% 100% no-repeat;opacity:.9}
        @keyframes mvUp{to{transform:translate(var(--x),-135vh) rotate(var(--r))}}
        .mv-splash .conf{position:absolute;width:8px;height:14px;border-radius:2px;top:-20px;animation:mvFall var(--d) linear var(--w) forwards}
        @keyframes mvFall{to{transform:translate(var(--x),110vh) rotate(720deg)}}
        .mv-splash .c{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:1rem;text-align:center}
        .mv-splash .sp-logo{width:min(440px,84vw);animation:mvPop .9s cubic-bezier(.3,1.5,.5,1) .4s both}
        .mv-splash .sp-logo img{display:block;width:100%;height:auto;filter:drop-shadow(0 22px 34px rgba(47,95,208,.28))}
        @keyframes mvPop{from{transform:scale(.6);opacity:0}}
                .mv-splash .hi{font-family:var(--font-display);font-size:clamp(1.9rem,6vw,2.6rem);font-weight:700;color:var(--primary);opacity:0;animation:mvFd .8s 1.2s forwards}
        .mv-splash .hi span{display:block;font-family:var(--font-sans);font-size:.9rem;letter-spacing:.04em;color:var(--muted-foreground);font-weight:500}
        @keyframes mvFd{to{opacity:1}}
        .mv-splash .sp-by{position:absolute;left:50%;bottom:max(4.5vh,22px);z-index:3;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:.35rem;opacity:0;animation:mvFd .9s ease .9s forwards;pointer-events:none}
        .mv-splash .sp-by span{font-family:var(--font-sans,Poppins,sans-serif);font-size:.72rem;letter-spacing:.08em;color:rgba(31,42,68,.55)}
        .mv-splash .sp-by img{width:min(96px,26vw);height:auto;opacity:.5}
        @media (prefers-reduced-motion:reduce){.mv-splash *{animation:none!important}.mv-splash .hi,.mv-splash .sp-by{opacity:1}}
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
        <div className="sp-logo">
          <picture>
            <source srcSet="/mv-imagens/logo-mv.webp" type="image/webp" />
            <img src="/mv-imagens/logo-mv.png" alt="MV Decorações" width={1100} height={937} />
          </picture>
        </div>
        <p className="hi">
          Bem-vindo à festa!
          <span>Decoração de festas em {cidade.replace(" - ", "-")}</span>
        </p>
      </div>
      <div className="sp-by">
        <span>Por</span>
        <img
          src="/mv-imagens/aper-consultoria-escura.png"
          alt="APER Consultoria"
          width={354}
          height={190}
        />
      </div>
    </div>
  );
}
