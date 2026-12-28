// Abertura da página (hero). O fundo reaproveita a animação da antiga tela de abertura:
// balões e confetes subindo sobre o degradê pastel. O logo e o "Bem-vindo à festa!" ficam
// só na tela de abertura (SplashScreen), por isso não aparecem aqui.
// Variantes: "a" = tudo centralizado sobre a animação; "b" = texto à esquerda e vitrine de
// fotos reais em molduras de arco à direita.
import { useEffect, useRef, useState } from "react";
import type React from "react";
import { CONTORNO } from "@/components/home/ledContorno";

type Props = {
  cidade: string;
  whatsappUrl: string;
  variant?: "a" | "b" | "c" | "d";
  /** Fotos da vitrine (variante "b"): a primeira é a principal. */
  vitrine?: { img: string; alt: string }[];
  /** Variante "d": logo da MV com a bonequinha, contornado por fita de LED. */
  logo?: { src: string; webp?: string; alt: string };
  /** Variante "d": foto da decoração em moldura de arco, contornada por fita de LED (substitui o logo). */
  fotos?: { src: string; webp?: string; alt: string }[];
  /** Título em linhas fixas (a última é o destaque); a fita de LED contorna o bloco todo. */
  linhas?: string[];
  /** Selo redondo com texto girando, sobre o canto da foto. */
  /** Onde fica a fita de LED na variante "d": contornando a foto ou o título. */
  led?: "foto" | "titulo" | "ambos";
  selo?: string;
  /** Etiqueta sobre a foto, dizendo qual decoração é. */
  legenda?: { titulo: string; sub: string };
  titulo?: string;
  destaque?: string;
  /** Família da fonte do título (padrão: a do site). */
  fonteTitulo?: string;
  /** Peso do título (fontes com um peso só, como a DM Serif Display, usam 400). */
  pesoTitulo?: number;
  /** Variáveis de estilo extras do título (fonte do destaque, tamanho, espaçamento). */
  estiloTitulo?: Record<string, string | number>;
};

const CORES = ["#f29bb8", "#F6D36B", "#8fd6c2", "#2F5FD0", "#E2407A", "#e9b7f2", "#ffffff"];

// Sorteio com semente fixa: servidor e navegador desenham os mesmos balões.
function sorteio(semente: number) {
  let t = semente;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
const R = sorteio(4242);
const fmt = (n: number) => n.toFixed(2);
const BALOES = Array.from({ length: 13 }, (_, i) => {
  const grande = i % 4 === 0;
  return {
    left: 3 + R() * 94,
    s: grande ? 110 + R() * 60 : 48 + R() * 50,
    c: CORES[i % CORES.length],
    d: 16 + R() * 12,
    w: -R() * 26,
    x: (R() - 0.5) * 120,
    r: (R() - 0.5) * 30,
    b: grande ? 3.5 : 1.2,
    o: grande ? 0.55 : 0.8,
  };
});
const CONFETES = Array.from({ length: 16 }, (_, i) => ({
  left: R() * 100,
  c: CORES[i % 6],
  d: 14 + R() * 10,
  w: -R() * 22,
  x: (R() - 0.5) * 160,
}));

const CSS = `
@font-face{font-family:"Fredoka";font-weight:700;font-display:swap;src:url(/fonts/fredoka-700.woff2) format("woff2")}
@font-face{font-family:"Pacifico";font-weight:400;font-display:swap;src:url(/fonts/pacifico-400.woff2) format("woff2")}
.mvh{--h-blue:var(--primary,#2f5fd0);--h-ink:var(--foreground,#1b2a4a);--h-mute:var(--muted-foreground,#5b6785);--h-pink:var(--gold,#e2407a);position:relative;overflow:hidden;isolation:isolate;background:radial-gradient(ellipse 80% 70% at 50% 38%,#fff 0,#f1f5ff 48%,#dde8ff 100%);padding:7.5rem 1.25rem 4.5rem;font-family:var(--font-sans,Poppins,system-ui,sans-serif)}
@media(min-width:1024px){.mvh{padding:9.5rem 1.25rem 6rem}}
.mvh .fx{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden;container-type:size}
.mvh .bl{position:absolute;bottom:-220px;left:var(--l);width:var(--s);aspect-ratio:.84;border-radius:50% 50% 47% 47%/56% 56% 44% 44%;opacity:var(--o);filter:blur(var(--b));will-change:transform;background:radial-gradient(ellipse 20% 13% at 31% 24%,rgba(255,255,255,.95),rgba(255,255,255,0) 100%),radial-gradient(ellipse 6% 4% at 47% 16%,rgba(255,255,255,.75),rgba(255,255,255,0) 100%),radial-gradient(circle at 36% 30%,color-mix(in srgb,var(--c) 45%,#fff) 0%,var(--c) 42%,color-mix(in srgb,var(--c) 70%,#1f2a44) 100%);box-shadow:inset calc(var(--s)*-.08) calc(var(--s)*-.12) calc(var(--s)*.22) rgba(20,30,70,.2);animation:mvhUp calc(var(--d)*.38) linear var(--w) infinite}
.mvh .bl::before{content:"";position:absolute;left:50%;top:97%;width:calc(var(--s)*.16);height:calc(var(--s)*.1);transform:translateX(-50%);background:color-mix(in srgb,var(--c) 78%,#1f2a44);clip-path:polygon(50% 0,100% 100%,0 100%)}
@keyframes mvhUp{from{transform:translate3d(0,0,0) rotate(0)}to{transform:translate3d(var(--x),-135vh,0) rotate(var(--r))}}
@supports (height:1cqh){@keyframes mvhUp{from{transform:translate3d(0,0,0) rotate(0)}to{transform:translate3d(var(--x),-125cqh,0) rotate(var(--r))}}}
.mvh .cf{position:absolute;top:-20px;left:var(--l);width:7px;height:12px;border-radius:2px;background:var(--c);opacity:.8;will-change:transform;animation:mvhFall calc(var(--d)*.3) linear var(--w) infinite}
@keyframes mvhFall{from{transform:translate3d(0,0,0) rotate(0)}to{transform:translate3d(var(--x),110vh,0) rotate(720deg)}}
@supports (height:1cqh){@keyframes mvhFall{from{transform:translate3d(0,0,0) rotate(0)}to{transform:translate3d(var(--x),108cqh,0) rotate(720deg)}}}
.mvh.pausa .bl,.mvh.pausa .cf{animation-play-state:paused}
.mvh .in{position:relative;margin:0 auto;max-width:72rem}
.mvh .txt{position:relative}
.mvh .txt::before{content:"";position:absolute;inset:-2rem -1.5rem;z-index:-1;border-radius:3rem;background:radial-gradient(ellipse at center,rgba(255,255,255,.9) 0,rgba(255,255,255,.72) 50%,rgba(255,255,255,0) 78%);filter:blur(6px);pointer-events:none}
@media(max-width:700px){.mvh .btn{font-size:.84rem;padding:0 1.1rem;width:100%}.mvh .bl{width:calc(var(--s)*.72);opacity:calc(var(--o)*.7)}}
.mvh .ey{display:inline-flex;align-items:center;gap:.7rem;font-size:.72rem;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--h-blue)}
.mvh .ey::before,.mvh .ey::after{content:"";width:2rem;height:1px;background:currentColor;opacity:.45}
.mvh.va .ey::before,.mvh.va .ey::after{display:block}
.mvh.vb .ey::after{display:none}
.mvh h1{font-family:var(--hf,var(--font-display,"Playfair Display",Georgia,serif));font-weight:var(--hw,700);color:var(--h-ink);letter-spacing:var(--hls,-.015em);line-height:var(--hlh,1.08);font-size:clamp(2.4rem,7.2vw,4.4rem);margin:1.1rem 0 0;text-wrap:balance;font-kerning:normal;font-feature-settings:"kern","liga";-webkit-font-smoothing:antialiased}
.mvh h1 .nw{display:inline-block;max-width:100%}
.mvh h1 em{font-family:var(--hfe,inherit);font-style:var(--hst,italic);font-weight:var(--hwe,600);color:var(--h-blue)}
.mvh .lead{color:var(--h-mute);font-size:clamp(.95rem,2.4vw,1.08rem);line-height:1.7;max-width:34rem;margin:1.4rem 0 0}
.mvh .pts{display:flex;flex-wrap:wrap;gap:.6rem 1.6rem;margin:1.6rem 0 0;padding:0;list-style:none;font-size:.82rem;font-weight:500;color:var(--h-ink)}
.mvh .pts li{display:inline-flex;align-items:center;gap:.5rem}
.mvh .pts svg{width:1.05rem;height:1.05rem;color:var(--h-blue);flex:none}
.mvh .ctas{display:flex;flex-wrap:wrap;align-items:center;gap:.9rem 1.4rem;margin-top:2.1rem}
.mvh .btn{display:inline-flex;align-items:center;justify-content:center;gap:.6rem;min-height:3.2rem;padding:0 1.9rem;border-radius:999px;background:var(--h-blue);color:#fff;font-weight:600;font-size:.9rem;text-decoration:none;box-shadow:0 10px 24px -10px color-mix(in srgb,var(--h-blue) 70%,transparent),inset 0 1px 0 rgba(255,255,255,.25);transition:transform .22s cubic-bezier(.4,0,.2,1),box-shadow .22s cubic-bezier(.4,0,.2,1)}
.mvh .btn:hover{transform:translateY(-1px);box-shadow:0 14px 28px -10px color-mix(in srgb,var(--h-blue) 75%,transparent),inset 0 1px 0 rgba(255,255,255,.25)}
.mvh .btn:active{transform:scale(.97)}
.mvh .btn svg{width:1.2rem;height:1.2rem}
.mvh .lnk{display:inline-flex;align-items:center;gap:.4rem;min-height:3.2rem;color:var(--h-ink);font-weight:600;font-size:.9rem;text-decoration:none;border-bottom:1px solid transparent}
.mvh .lnk:hover{color:var(--h-blue)}
.mvh .lnk svg{width:1rem;height:1rem;transition:transform .22s}
.mvh .lnk:hover svg{transform:translateX(3px)}
.mvh .btn:focus-visible,.mvh .lnk:focus-visible{outline:3px solid color-mix(in srgb,var(--h-blue) 60%,#fff);outline-offset:3px}
/* A: centrado */
.mvh.va .in{text-align:center;display:flex;flex-direction:column;align-items:center;min-height:min(34rem,calc(100svh - 14rem));justify-content:center}
.mvh.va .lead{margin-left:auto;margin-right:auto}
.mvh.va .pts,.mvh.va .ctas{justify-content:center}
.mvh.va h1{max-width:15ch}
/* B: vitrine */
.mvh.vb .in{display:grid;gap:3rem;align-items:center}
.mvh.vb h1{font-size:var(--hsz,clamp(2.3rem,5.6vw,3.7rem))}
@media(min-width:900px){.mvh.vb .in{grid-template-columns:1.05fr .95fr;gap:4rem}}
.mvh .vit{position:relative;display:grid;grid-template-columns:1fr 1.18fr 1fr;gap:.7rem;align-items:end;max-width:38rem;margin:0 auto;width:100%}
.mvh .arc{position:relative;--led:#ff4f93;color:var(--led);border-radius:999px 999px 1.1rem 1.1rem;background:#fff;padding:.32rem;box-shadow:0 22px 40px -22px rgba(27,42,74,.45),0 0 0 1px rgba(255,255,255,.7)}
.mvh .arc img{display:block;width:100%;height:100%;object-fit:cover;border-radius:999px 999px .8rem .8rem}
.mvh .arc.m{aspect-ratio:3/4.5}
.mvh .arc.s{aspect-ratio:3/3.9}
.mvh .vit .arc:first-child{margin-bottom:2.2rem}
.mvh .vit .arc:last-child{margin-bottom:.4rem}

/* C: tela cheia, como a abertura antiga: balões grandes desfocados e brilho rosa e azul */
.mvh.vc{min-height:100svh;display:flex;align-items:center;padding-top:6rem;padding-bottom:4rem;background:radial-gradient(circle at 50% 42%,#fff 0,#eef3ff 45%,#d6e3ff 100%)}
.mvh.vc .in{width:100%;text-align:center;display:flex;flex-direction:column;align-items:center}
.mvh.vc .lead{margin-left:auto;margin-right:auto}
.mvh.vc .pts,.mvh.vc .ctas{justify-content:center}
.mvh.vc h1{max-width:14ch;font-size:clamp(2.6rem,8vw,5rem)}
.mvh.vc .bl{filter:blur(calc(var(--b)*2.2));opacity:calc(var(--o)*.9)}
.mvh.vc .bl:nth-child(3n){width:calc(var(--s)*1.7)}
.mvh .gl{position:absolute;z-index:-1;left:50%;top:46%;width:min(46rem,120vw);aspect-ratio:1.5;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side,var(--g,#ff4f93) 0,transparent 70%);opacity:.28;filter:blur(30px);animation:mvhGl 7s ease-in-out infinite;pointer-events:none}
@keyframes mvhGl{0%,100%{--g:#ff4f93}33%{--g:#8b6bff}66%{--g:#4f7df0}}
@property --g{syntax:"<color>";inherits:true;initial-value:#ff4f93}
.mvh.vc .txt::before{display:block;inset:-1rem -.5rem;background:radial-gradient(ellipse at center,rgba(255,255,255,.8) 0,rgba(255,255,255,.55) 55%,rgba(255,255,255,0) 80%)}
.mvh.pausa .gl{animation-play-state:paused}
@media(prefers-reduced-motion:reduce){.mvh .gl{animation:none}}

/* LED: fita acesa em volta das molduras, como na fachada da abertura antiga (acende piscando e muda de cor) */
.mvh .arc::before,.mvh .arc::after{content:"";position:absolute;pointer-events:none;border-radius:999px 999px 1.5rem 1.5rem;opacity:0;animation:mvhLiga 1.1s steps(1) var(--ld,.5s) forwards}
.mvh .arc::before{inset:-9px;border:4px solid currentColor;filter:drop-shadow(0 0 3px currentColor) drop-shadow(0 0 10px currentColor) drop-shadow(0 0 22px currentColor)}
.mvh .arc::after{inset:-8px;border:1.6px solid #fff;animation-name:mvhLiga}
.mvh .vit .arc:nth-child(1)::before,.mvh .vit .arc:nth-child(1)::after{--ld:.7s}
.mvh .vit .arc:nth-child(2)::before,.mvh .vit .arc:nth-child(2)::after{--ld:.5s}
.mvh .vit .arc:nth-child(3)::before,.mvh .vit .arc:nth-child(3)::after{--ld:.9s}
.mvh .vit .arc:nth-child(1){animation:mvhCorBase 8s linear -2.7s infinite}
.mvh .vit .arc:nth-child(2){animation:mvhCorBase 8s linear 0s infinite}
.mvh .vit .arc:nth-child(3){animation:mvhCorBase 8s linear -5.3s infinite}
@keyframes mvhCorBase{0%,100%{color:#ff4f93}25%{color:#4f7df0}50%{color:#27cfa6}75%{color:#ffc93c}}
@keyframes mvhLiga{0%{opacity:0}12%{opacity:1}20%{opacity:.15}30%{opacity:1}38%{opacity:.4}46%,100%{opacity:1}}
.mvh.pausa .arc,.mvh.pausa .arc::before,.mvh.pausa .arc::after{animation-play-state:paused}
@media(prefers-reduced-motion:reduce){.mvh .arc,.mvh .arc::before,.mvh .arc::after{animation:none}.mvh .arc::before,.mvh .arc::after{opacity:1}}

/* D: logo da MV (com a bonequinha) contornado por fita de LED, como na abertura antiga */
.mvh .lg{position:relative;width:min(30rem,88%);margin:0 auto;color:#ff4f93;animation:mvhCorBase 8s linear 1.4s infinite}
.mvh .lg img{position:relative;display:block;width:100%;height:auto;filter:drop-shadow(0 18px 28px rgba(47,95,208,.22));animation:mvhPop .9s cubic-bezier(.3,1.5,.5,1) .2s both}
.mvh .lg svg{position:absolute;left:-3.636%;top:-4.269%;width:107.27%;height:108.54%;overflow:visible;pointer-events:none;opacity:0;filter:drop-shadow(0 0 2px currentColor) drop-shadow(0 0 7px currentColor) drop-shadow(0 0 16px currentColor) drop-shadow(0 0 30px currentColor);animation:mvhLiga 1s steps(1) .7s forwards}
.mvh .lg .tubo{fill:none;stroke:currentColor;stroke-width:18;stroke-linejoin:round}
.mvh .lg .nucleo{fill:none;stroke:#fff;stroke-width:6;stroke-linejoin:round}
@media(max-width:899px){.mvh .lg{order:-1;width:min(21rem,80%);margin-bottom:.5rem}.mvh.vb .in{gap:2.2rem}}
@keyframes mvhPop{from{transform:scale(.6);opacity:0}}
.mvh.pausa .lg{animation-play-state:paused}
@media(prefers-reduced-motion:reduce){.mvh .lg,.mvh .lg img,.mvh .lg svg{animation:none}.mvh .lg svg{opacity:1}}

/* D2: carrossel de fotos das decorações em arco (sem LED: o LED agora contorna o título) */
.mvh .lg.ft{width:min(25rem,86%);padding-bottom:1.6rem}
.mvh .ft .fto{position:relative;display:block;aspect-ratio:4/5;overflow:hidden;border-radius:50% 50% 1.5rem 1.5rem/40% 40% 1.5rem 1.5rem;background:#f3e7ef;box-shadow:0 0 0 5px #fff,0 28px 54px -18px rgba(47,95,208,.38);animation:mvhPop .9s cubic-bezier(.3,1.5,.5,1) .2s both}
.mvh .ft .sl{position:absolute;inset:0;display:block;opacity:0;transition:opacity 1.1s ease}
.mvh .ft .sl.on{opacity:1}
.mvh .ft .sl img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 24%;filter:none;animation:none;transform:scale(1.06);transition:transform 6.5s ease-out}
.mvh .ft .sl.on img{transform:scale(1)}
.mvh .ft .pts{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:center;gap:.4rem}
.mvh .ft .pts button{all:unset;box-sizing:border-box;width:.5rem;height:.5rem;border-radius:999px;background:color-mix(in srgb,var(--h-blue) 28%,transparent);cursor:pointer;transition:width .35s ease,background .35s ease;position:relative}
.mvh .ft .pts button::after{content:"";position:absolute;inset:-.6rem -.2rem}
.mvh .ft .pts button.on{width:1.5rem;background:var(--h-blue)}
.mvh .ft .pts button:focus-visible{outline:2px solid var(--h-blue);outline-offset:3px}
@media(max-width:899px){.mvh .lg.ft{width:min(15.5rem,66%);margin-bottom:.4rem}}
@media(prefers-reduced-motion:reduce){.mvh .ft .fto{animation:none}.mvh .ft .sl,.mvh .ft .sl img{transition:none;transform:none}}
.mvh .ft .selo{position:absolute;top:3%;right:-11%;width:5.9rem;height:5.9rem;border-radius:50%;background:#fff;box-shadow:0 0 0 3px color-mix(in srgb,var(--h-blue) 14%,transparent),0 14px 30px -10px rgba(47,95,208,.45);display:grid;place-items:center;color:var(--h-blue);animation:mvhPop .8s cubic-bezier(.3,1.5,.5,1) .9s both}
.mvh .ft .selo svg{position:absolute;inset:0;left:0;top:0;width:100%;height:100%;opacity:1;filter:none;animation:mvhGira 18s linear infinite}
.mvh .ft .selo i svg{position:static;width:100%;height:100%;animation:none}
.mvh .ft .selo text{font:600 9px Poppins,sans-serif;letter-spacing:.26em;fill:currentColor;text-transform:uppercase}
.mvh .ft .selo i{width:1.5rem;height:1.5rem;display:block;color:#ff4f93}
.mvh .ft .leg{position:absolute;left:-10%;bottom:1.5%;max-width:70%;padding:.36rem .7rem .4rem;border-radius:.8rem;background:rgba(255,255,255,.8);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.95);box-shadow:0 16px 34px -14px rgba(27,42,74,.45);animation:mvhPop .8s cubic-bezier(.3,1.5,.5,1) 1.1s both}
.mvh .ft .leg b{display:block;font-family:var(--hf,Georgia,serif);font-weight:400;font-size:.88rem;line-height:1.1;color:var(--h-ink)}
.mvh .ft .leg span{display:block;margin-top:.12rem;font:500 .5rem Poppins,sans-serif;letter-spacing:.09em;text-transform:uppercase;color:color-mix(in srgb,var(--h-ink) 62%,transparent)}
@keyframes mvhGira{to{transform:rotate(360deg)}}
@media(max-width:899px){.mvh .ft .selo{width:4.3rem;height:4.3rem;right:-9%}.mvh .ft .selo i{width:1.1rem;height:1.1rem}.mvh .ft .selo text{font-size:9px}.mvh .ft .leg{left:-13%;bottom:.5%;padding:.3rem .55rem .34rem}.mvh .ft .leg b{font-size:.74rem}.mvh .ft .leg span{font-size:.44rem}}
@media(prefers-reduced-motion:reduce){.mvh .ft .selo,.mvh .ft .leg{animation:none}.mvh .ft .selo svg{animation:none}}
.mvh .ft .fw{position:relative}
.mvh .ft.lf{padding-bottom:0}
.mvh .ft.lf .fto{box-shadow:0 26px 50px -18px rgba(47,95,208,.35)}
.mvh .ft .led{position:absolute;inset:-9px;border-radius:50% 50% 2.1rem 2.1rem/40% 40% 2.1rem 2.1rem;border:4px solid currentColor;opacity:0;pointer-events:none;filter:drop-shadow(0 0 2px currentColor) drop-shadow(0 0 6px currentColor) drop-shadow(0 0 14px currentColor);animation:mvhLiga 1s steps(1) .7s forwards}
.mvh .ft .led::after{content:"";position:absolute;inset:1px;border-radius:inherit;border:2px solid #fff}
@media(prefers-reduced-motion:reduce){.mvh .ft .led{animation:none;opacity:1}}
@media(max-width:700px){.mvh{padding:6.3rem 1.25rem 1.6rem}.mvh.vb .in{gap:1.2rem}.mvh .lg.ft{width:min(12.4rem,56%);margin-bottom:0}.mvh .ft .led{inset:-7px;border-width:3px}.mvh .ft .leg{left:-16%;bottom:.5%;max-width:none;white-space:nowrap;padding:.24rem .45rem .28rem}.mvh .ft .leg b{font-size:.64rem}.mvh .ft .leg span{font-size:.38rem}.mvh .ey{font-size:.64rem;letter-spacing:.17em}.mvh h1{margin-top:.7rem;font-size:clamp(1.95rem,8.2vw,2.3rem)!important}.mvh .lead{font-size:.9rem;line-height:1.5;margin-top:.7rem}.mvh .pts{margin-top:.65rem;gap:.4rem 1.1rem;font-size:.76rem}.mvh .ctas{margin-top:.8rem;gap:.2rem 1rem}.mvh .btn{min-height:2.9rem}.mvh .lnk{min-height:2.4rem;font-size:.84rem;margin:0 auto}.mvh .txt::before{inset:-1rem -1rem}.mvh .txt{text-align:center}.mvh .ey{justify-content:center}.mvh .ey::after{display:block}.mvh h1 .lns{margin-left:0}.mvh .lead{margin-left:auto;margin-right:auto}.mvh .pts{justify-content:center}.mvh .ctas{justify-content:center}}
@media(min-width:900px){.mvh.vb .in{grid-template-columns:1.12fr .88fr;gap:2.25rem;max-width:67rem}.mvh h1{margin-top:.85rem}.mvh .lead{margin-top:1.05rem;max-width:36rem}.mvh .pts{margin-top:1.1rem}.mvh .ctas{margin-top:1.5rem}}
@media(min-width:1024px){.mvh{padding:7.6rem 1.25rem 4.5rem}}
/* Título em letreiro de neon: fita de LED contorna o bloco do título e troca de cor (ciclo de 8 s) */
.mvh h1 .lns{position:relative;display:inline-block;max-width:100%;padding:.2em .42em .24em;margin-left:-.42em}
.mvh h1 .ln{display:block}
.mvh h1 .lns::before,.mvh h1 .lns::after{content:"";position:absolute;pointer-events:none;border-radius:.62em}
.mvh h1 .lns::before{inset:0;border:3px solid currentColor;opacity:0;filter:drop-shadow(0 0 2px currentColor) drop-shadow(0 0 7px currentColor) drop-shadow(0 0 16px currentColor);animation:mvhCorBase 8s linear 1.4s infinite,mvhLiga 1.1s steps(1) .7s forwards}
.mvh h1 .lns::after{inset:1.5px;border:1.5px solid #fff;opacity:.9;animation:mvhLiga 1.1s steps(1) .7s both}
.mvh.pausa h1 .lns::before{animation-play-state:paused}
.mvh h1 .lns.sem::before,.mvh h1 .lns.sem::after{display:none}
.mvh.vd h1 .lns.sem em{animation:none;text-shadow:none;color:var(--h-blue)}
@media(max-width:899px){.mvh h1 .lns{padding:.16em .34em .2em;margin-left:-.2em}.mvh h1 .lns::before{border-width:2.5px}}
@media(prefers-reduced-motion:reduce){.mvh h1 .lns::before{animation:none;opacity:1;color:#4f7df0}.mvh h1 .lns::after{animation:none}}
/* Destaque do título aceso como LED, trocando de cor junto com o contorno do logo (mesmo ciclo de 8 s) */
.mvh.vd h1 em{animation:mvhEmLed 8s linear 1.4s infinite,mvhEmLiga 1.1s steps(1) .7s both;text-shadow:0 0 10px color-mix(in srgb,currentColor 40%,transparent),0 0 24px color-mix(in srgb,currentColor 30%,transparent)}
@keyframes mvhEmLed{0%,100%{color:#e2407a}25%{color:#2f5fd0}50%{color:#0fa585}75%{color:#d99200}}
@keyframes mvhEmLiga{0%{opacity:0}12%{opacity:1}20%{opacity:.2}30%{opacity:1}38%{opacity:.45}46%,100%{opacity:1}}
.mvh.pausa.vd h1 em{animation-play-state:paused}
@media(prefers-reduced-motion:reduce){.mvh.vd h1 em{animation:none;text-shadow:none}}

/* Surpresa: os balões do fundo estouram com um toque e soltam confete */
.mvh .in{pointer-events:none}
.mvh .txt,.mvh .lg,.mvh .vit{pointer-events:auto}
.mvh .bl{pointer-events:auto;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:scale .14s ease-out,opacity .14s ease-out}
.mvh .bl.pop{scale:1.3;opacity:0}
.mvh .bl[data-p]{visibility:hidden;pointer-events:none}
.mvh .pc{position:absolute;left:var(--px);top:var(--py);width:var(--w,8px);height:var(--h,12px);margin:-6px 0 0 -4px;border-radius:2px;background:var(--c);pointer-events:none;animation:mvhBurst .85s cubic-bezier(.2,.7,.3,1) forwards}
@keyframes mvhBurst{0%{transform:translate(0,0) rotate(0) scale(1);opacity:1}100%{transform:translate(var(--dx),var(--dy)) rotate(var(--rot)) scale(.6);opacity:0}}
@media(prefers-reduced-motion:reduce){.mvh .pc{display:none}}
@media(prefers-reduced-motion:reduce){.mvh .bl,.mvh .cf{animation:none}.mvh .bl{bottom:auto;top:calc(100% - 220px - var(--s)*.4)}}
`;

const Zap = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.5A8.4 8.4 0 1 1 21 11.5Z" />
  </svg>
);
const Check = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9.5" />
    <path d="m8 12.3 2.8 2.8L16.3 9.6" />
  </svg>
);
const Seta = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export function HeroSection({
  cidade,
  whatsappUrl,
  variant = "a",
  vitrine = [],
  logo,
  fotos,
  linhas,
  selo,
  led = "titulo",
  legenda,
  titulo = "Sua festa dos sonhos,",
  destaque = "sem complicação",
  fonteTitulo,
  pesoTitulo,
  estiloTitulo,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const lista = fotos ?? [];
  const [idx, setIdx] = useState(0);

  // Troca a foto a cada 5,5 s (não troca com a aba escondida, o topo fora da tela ou animações desligadas).
  useEffect(() => {
    if (lista.length < 2) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden || ref.current?.classList.contains("pausa")) return;
      setIdx((i) => (i + 1) % lista.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [idx, lista.length]);

  // Pausa a animação quando o topo sai da tela (poupa bateria no celular).
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((es) => {
      const e = es[es.length - 1];
      if (e) el.classList.toggle("pausa", !e.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Estoura o balão tocado: some por alguns segundos e solta um punhado de confete.
  const estourar = (e: React.PointerEvent<HTMLDivElement>) => {
    const bl = (e.target as HTMLElement).closest<HTMLElement>(".bl");
    const fx = e.currentTarget;
    if (!bl || bl.hasAttribute("data-p")) return;
    const cor = bl.style.getPropertyValue("--c") || "#f29bb8";
    const br = bl.getBoundingClientRect();
    const fr = fx.getBoundingClientRect();
    const cx = br.left + br.width / 2 - fr.left;
    const cy = br.top + br.height / 2 - fr.top;
    bl.classList.add("pop");
    window.setTimeout(() => {
      bl.classList.remove("pop");
      bl.setAttribute("data-p", "1");
    }, 140);
    window.setTimeout(() => bl.removeAttribute("data-p"), 7000);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (let i = 0; i < 14; i++) {
      const a = (Math.PI * 2 * i) / 14 + Math.random() * 0.5;
      const d = 50 + Math.random() * 90;
      const p = document.createElement("i");
      p.className = "pc";
      p.style.cssText = `--px:${cx}px;--py:${cy}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d + 30}px;--rot:${Math.round(Math.random() * 540 - 270)}deg;--c:${i % 3 === 0 ? cor : CORES[i % CORES.length]}`;
      p.addEventListener("animationend", () => p.remove(), { once: true });
      fx.appendChild(p);
    }
  };

  const [p, s1, s2] = vitrine;

  return (
    <section
      ref={ref}
      id="inicio"
      className={`mvh v${variant === "d" ? "b vd" : variant}`}
      style={
        (fonteTitulo || estiloTitulo
          ? {
              ...(fonteTitulo
                ? { "--hf": fonteTitulo, "--hw": pesoTitulo ?? 700, "--hwe": pesoTitulo ?? 600 }
                : {}),
              ...estiloTitulo,
            }
          : undefined) as React.CSSProperties | undefined
      }
    >
      <style>{CSS}</style>
      <div className="fx" aria-hidden="true" onPointerDown={estourar}>
        {BALOES.map((b, i) => (
          <i
            key={`b${i}`}
            className="bl"
            style={
              {
                "--l": `${fmt(b.left)}%`,
                "--s": `${fmt(b.s)}px`,
                "--c": b.c,
                "--d": `${fmt(b.d)}s`,
                "--w": `${fmt(b.w)}s`,
                "--x": `${fmt(b.x)}px`,
                "--r": `${fmt(b.r)}deg`,
                "--b": `${b.b}px`,
                "--o": b.o,
              } as React.CSSProperties
            }
          />
        ))}
        {CONFETES.map((c, i) => (
          <i
            key={`c${i}`}
            className="cf"
            style={
              {
                "--l": `${fmt(c.left)}%`,
                "--c": c.c,
                "--d": `${fmt(c.d)}s`,
                "--w": `${fmt(c.w)}s`,
                "--x": `${fmt(c.x)}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {variant === "c" && <div className="gl" aria-hidden="true" />}
      <div className="in">
        <div className="txt">
          <span className="ey">Decorações em {cidade}</span>
          <h1>
            {linhas ? (
              <span className={`lns${led === "foto" ? " sem" : ""}`}>
                {linhas.map((l) => (
                  <span key={l} className="ln">
                    {l}
                  </span>
                ))}
                <span className="ln">
                  <span className="nw">
                    <em>{destaque}</em>.
                  </span>
                </span>
              </span>
            ) : (
              <>
                {titulo}{" "}
                <span className="nw">
                  <em>{destaque}</em>.
                </span>
              </>
            )}
          </h1>
          <p className="lead">
            Você escolhe o tema e nós cuidamos de cada detalhe com amor e bom gosto. <span className="lx">
              {" "}A entrega e a retirada são combinadas diretamente com você por mensagem, para
              organizarmos tudo conforme as necessidades do seu evento.
            </span>
          </p>
          <ul className="pts">
            <li>
              {Check}
              Entrega combinada
            </li>
            <li>
              {Check}
              Peças higienizadas
            </li>
          </ul>
          <div className="ctas">
            <a className="btn" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              {Zap}
              Solicitar orçamento no WhatsApp
            </a>
            <a className="lnk" href="#galeria">
              Ver decorações
              {Seta}
            </a>
          </div>
        </div>

        {variant === "d" && lista.length > 0 && (
          <div className={`lg ft${led === "foto" || led === "ambos" ? " lf" : ""}`}>
            <div className="fw">
              {(led === "foto" || led === "ambos") && <span className="led" aria-hidden="true" />}
              <div className="fto">
                {lista.map((f, i) => (
                  <picture key={f.src} className={`sl${i === idx ? " on" : ""}`}>
                    {f.webp && <source srcSet={f.webp} type="image/webp" />}
                    <img
                      src={f.src}
                      alt={f.alt}
                      width={900}
                      height={1125}
                      fetchPriority={i === 0 ? "high" : "auto"}
                      loading={i === 0 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </picture>
                ))}
              </div>
            </div>
            {selo && (
              <div className="selo" aria-hidden="true">
                <svg viewBox="0 0 100 100">
                  <defs>
                    <path id="mvh-selo" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
                  </defs>
                  <text>
                    <textPath href="#mvh-selo" startOffset="0">
                      {selo}
                    </textPath>
                  </text>
                </svg>
                <i>
                  <svg viewBox="0 0 24 24" fill="currentColor" style={{ animation: "none" }}>
                    <path d="M12 21s-7.5-4.6-9.4-9.2C1.2 8.2 3.6 5 6.8 5c2 0 3.5 1 5.2 3 1.7-2 3.2-3 5.2-3 3.2 0 5.6 3.2 4.2 6.8C19.5 16.4 12 21 12 21z" />
                  </svg>
                </i>
              </div>
            )}
            {legenda && (
              <div className="leg">
                <b>{legenda.titulo}</b>
                <span>{legenda.sub}</span>
              </div>
            )}
            {lista.length > 1 && (
              <div className="pts">
                {lista.map((f, i) => (
                  <button
                    key={f.src}
                    type="button"
                    className={i === idx ? "on" : ""}
                    aria-label={`Ver decoração ${i + 1} de ${lista.length}`}
                    aria-current={i === idx}
                    onClick={() => setIdx(i)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
        {variant === "d" && lista.length === 0 && logo && (
          <div className="lg">
            <svg viewBox="-40 -40 1180 1017" aria-hidden="true">
              <path className="tubo" d={CONTORNO} />
              <path className="nucleo" d={CONTORNO} />
            </svg>
            <picture>
              {logo.webp && <source srcSet={logo.webp} type="image/webp" />}
              <img src={logo.src} alt={logo.alt} width={1100} height={937} />
            </picture>
          </div>
        )}
        {variant === "b" && p && (
          <div className="vit">
            {s1 && (
              <div className="arc s">
                <img src={s1.img} alt={s1.alt} width={417} height={520} loading="eager" />
              </div>
            )}
            <div className="arc m">
              <img src={p.img} alt={p.alt} width={417} height={520} loading="eager" />
            </div>
            {s2 && (
              <div className="arc s">
                <img src={s2.img} alt={s2.alt} width={417} height={520} loading="eager" />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
