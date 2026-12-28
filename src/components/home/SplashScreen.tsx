// Tela de abertura: a bonequinha da MV chega, monta a decoração peça por peça (painel, arco de
// balões, mesa e doces) e, no fim, aparece "MV Decorações — Bem-vindo à festa!".
// A cena é a mesma ilustração aprovada da seção "ganhando vida", agora guiada pelo tempo.
// Aparece uma vez por carregamento da página; um toque (ou "Pular") fecha na hora.
// Se o JavaScript falhar, o CSS a esconde sozinho.
import { useEffect, useRef, useState } from "react";
import type React from "react";
import { buildShowSvg } from "@/components/home/decorScene";

let jaMostrou = false;

// Cena com "MV / DECORAÇÕES" no painel. Sem o granulado de tela cheia (filtro pesado no celular)
// e com a fonte arredondada da marca no lugar da cursiva.
const CENA = buildShowSvg({
  logo: "/mv-imagens/logo-mv-painel.webp",
  nome: "MV",
  tema: "Decorações",
  prefix: "sp",
  enfeites: ["bolo", "doces", "flores"],
})
  .replace(/<rect width="800" height="600" filter="url\(#sp-gr\)"[^>]*\/>/, "")
  .replace(
    /font-family="Great Vibes,cursive"/g,
    'font-family="MVFredoka,Poppins,sans-serif" font-weight="700"',
  );

// Momentos da animação (ms). A montagem usa o mesmo mapa de "pontos" (0 a 1) da seção ao rolar.
const T = { chega: 300, anda: 950, monta: 1350, dur: 2600, fim: 4050, sai: 6300 };
// Passos da legenda e pulinhos da bonequinha, em "pontos" da montagem
const PASSOS = [0.04, 0.2, 0.52, 0.74];
const PULOS = [0.03, 0.2, 0.55, 0.7, 0.9];

// Sorteio com semente fixa: igual no servidor e no navegador
function sorteio(semente: number) {
  let t = semente;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
const R = sorteio(2027);
const CORES = ["#F6D36B", "#E2407A", "#2F5FD0", "#8fd6c2", "#f29bb8", "#ffffff"];
const fmt = (n: number) => n.toFixed(2);
const BRILHOS = [
  [14, 20],
  [30, 9],
  [52, 6],
  [74, 12],
  [90, 24],
  [8, 46],
  [26, 40],
  [66, 33],
  [88, 52],
  [38, 70],
  [58, 62],
  [18, 78],
  [78, 76],
  [50, 28],
].map(([x, y], i) => ({ x, y, s: 14 + R() * 14, d: 0.05 + i * 0.045, c: CORES[i % 4] }));
const CONFETES = Array.from({ length: 34 }, (_, i) => ({
  left: R() * 100,
  c: CORES[i % CORES.length],
  d: 2.4 + R() * 1.8,
  w: R() * 0.9,
  x: (R() - 0.5) * 160,
}));

export function SplashScreen({ cidade }: { cidade: string }) {
  const [visivel, setVisivel] = useState(() => !jaMostrou);
  const [saindo, setSaindo] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const bonecaRef = useRef<HTMLDivElement>(null);
  const barraRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!visivel) return;
    jaMostrou = true;
    const el = raiz.current;
    const svg = svgRef.current;
    const boneca = bonecaRef.current;
    if (!el || !svg || !boneca) return;

    // cada peça guarda o seu estado: só mexe no DOM quando ela muda
    const pecas = Array.from(svg.querySelectorAll<SVGElement>("[data-at]")).map((p) => ({
      el: p,
      at: Number(p.getAttribute("data-at")),
      on: false,
    }));
    const montar = (p: number) => {
      for (const pc of pecas) {
        const on = p >= pc.at;
        if (on === pc.on) continue;
        pc.on = on;
        pc.el.classList.toggle("shw", on);
        // o reflexo no piso (<use>) só enxerga atributos: acompanha a peça
        pc.el.setAttribute("opacity", on ? "1" : "0");
      }
    };

    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduz) {
      montar(1);
      el.classList.add("in", "fim");
      el.setAttribute("data-step", "5");
      const t = window.setTimeout(() => setSaindo(true), 1800);
      return () => window.clearTimeout(t);
    }

    const timers: number[] = [];
    const em = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    const pular = () => {
      boneca.classList.remove("pulo");
      void boneca.offsetWidth; // reinicia a animação
      boneca.classList.add("pulo");
    };

    em(T.chega, () => el.classList.add("in", "anda"));
    em(T.chega + T.anda, () => el.classList.remove("anda"));
    em(T.monta - 120, () => el.setAttribute("data-step", "1"));
    PASSOS.forEach((p, i) =>
      em(T.monta + p * T.dur, () => el.setAttribute("data-step", String(i + 1))),
    );
    PULOS.forEach((p) => em(T.monta + p * T.dur - 60, pular));
    em(T.fim, () => {
      el.setAttribute("data-step", "5");
      el.classList.add("fim");
      pular();
    });
    em(T.fim + 520, pular);
    em(T.sai, () => setSaindo(true));

    // a montagem corre com o relógio (como a rolagem faz na seção "ganhando vida")
    let quadro = 0;
    const t0 = performance.now();
    const passo = (agora: number) => {
      const p = Math.max(0, Math.min(1, (agora - t0 - T.monta) / T.dur));
      montar(p);
      if (barraRef.current) barraRef.current.style.transform = `scaleX(${p})`;
      if (p < 1) quadro = requestAnimationFrame(passo);
    };
    quadro = requestAnimationFrame(passo);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      cancelAnimationFrame(quadro);
    };
  }, [visivel]);

  useEffect(() => {
    if (!saindo) return;
    const t = window.setTimeout(() => setVisivel(false), 800);
    return () => window.clearTimeout(t);
  }, [saindo]);

  if (!visivel) return null;

  return (
    <div
      ref={raiz}
      className={`mv-splash${saindo ? " out" : ""}`}
      data-step="0"
      aria-hidden="true"
      title={`MV Decorações - ${cidade}`}
      onClick={() => setSaindo(true)}
    >
      <style>{`
        @font-face{font-family:MVFredoka;font-weight:700;font-display:swap;src:url(/fonts/fredoka-700.woff2) format("woff2")}
        @font-face{font-family:MVPacifico;font-weight:400;font-display:swap;src:url(/fonts/pacifico-400.woff2) format("woff2")}
        .mv-splash{position:fixed;inset:0;z-index:300;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(.5rem,2vh,1.25rem);padding:1rem 1rem 4.75rem;overflow:hidden;cursor:pointer;background:radial-gradient(circle at 50% 26%,#fff 0,#eef3ff 46%,#d6e3ff 100%);transition:opacity .5s .1s,visibility .5s .1s;animation:mvSpSafe .5s 8s forwards}
        .mv-splash.out{opacity:0;visibility:hidden}
        .mv-splash.out>*{transition:opacity .25s;opacity:0!important}
        @keyframes mvSpSafe{to{opacity:0;visibility:hidden}}

        /* palco: a cena da decoração num cartão, como na seção "ganhando vida" */
        .mv-splash .sp-stage{position:relative;flex:none;width:min(92vw,620px,calc((100svh - 22rem)*var(--arn,1.3333)));aspect-ratio:var(--ar,4/3);opacity:0;transform:scale(.96);transition:opacity .45s,transform .6s cubic-bezier(.2,.9,.3,1.1)}
        .mv-splash.in .sp-stage,.mv-splash .sp-stage{opacity:1;transform:none}
        .mv-splash .sp-scene{position:absolute;inset:0;border-radius:1.5rem;overflow:hidden;background:#fff;border:6px solid #fff;box-shadow:0 26px 60px -20px rgba(47,95,208,.4),0 4px 14px rgba(47,95,208,.12)}
        .mv-splash .sp-scene svg{display:block;width:100%;height:100%}
        .mv-splash .sp-scene svg [data-at]{opacity:0;transform:scale(.25) translateY(40px);transform-box:fill-box;transform-origin:50% 100%;transition:opacity .28s,transform .34s cubic-bezier(.25,1.3,.5,1)}
        .mv-splash .sp-scene svg [data-b][data-at]{transform-origin:center;transform:scale(0)}
        .mv-splash .sp-scene svg [data-at].shw{opacity:1;transform:none}

        /* a bonequinha: entra andando pela direita e pula a cada peça montada */
        .mv-splash .sp-doll{position:absolute;right:1.5%;bottom:1%;height:64%;aspect-ratio:290/767;z-index:3;pointer-events:none;transform:translateX(75vw)}
        .mv-splash.in .sp-doll{transform:none;transition:transform ${T.anda}ms cubic-bezier(.3,.7,.35,1)}
        .mv-splash .sp-doll::after{content:"";position:absolute;left:4%;right:-6%;bottom:-1.5%;height:5%;border-radius:50%;background:radial-gradient(closest-side,rgba(40,30,70,.34),rgba(40,30,70,0));z-index:-1}
        .mv-splash .sp-bob{width:100%;height:100%;transform-origin:50% 100%}
        .mv-splash .sp-bob img{display:block;width:100%;height:100%;filter:drop-shadow(0 6px 8px rgba(30,40,90,.22))}
        .mv-splash.anda .sp-bob{animation:mvPasso .24s ease-in-out infinite alternate}
        @keyframes mvPasso{from{transform:translateY(0) rotate(-2.6deg)}to{transform:translateY(-3.2%) rotate(2.6deg)}}
        .mv-splash .sp-bob.pulo{animation:mvPulo .55s cubic-bezier(.3,.7,.4,1)}
        @keyframes mvPulo{0%{transform:scale(1,1)}16%{transform:scale(1.06,.93)}46%{transform:translateY(-9%) scale(.97,1.04)}76%{transform:scale(1.05,.95)}100%{transform:none}}

        /* brilhos e confete na hora do "pronto!" */
        .mv-splash .spk{position:absolute;left:calc(var(--x)*1%);top:calc(var(--y)*1%);width:calc(var(--s)*1px);height:calc(var(--s)*1px);margin:calc(var(--s)*-.5px) 0 0 calc(var(--s)*-.5px);background:var(--c);clip-path:polygon(50% 0,60% 38%,100% 50%,60% 62%,50% 100%,40% 62%,0 50%,40% 38%);opacity:0;z-index:4;pointer-events:none}
        .mv-splash.fim .spk{animation:mvBrilho .9s ease-out var(--d) both}
        @keyframes mvBrilho{0%{opacity:0;transform:scale(0) rotate(-40deg)}45%{opacity:1;transform:scale(1.15) rotate(10deg)}100%{opacity:0;transform:scale(.4) rotate(50deg)}}
        .mv-splash .conf{position:absolute;top:-20px;width:8px;height:14px;border-radius:2px;opacity:0;pointer-events:none}
        .mv-splash.fim .conf{animation:mvQueda var(--d) linear var(--w) both}
        @keyframes mvQueda{0%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:1;transform:translate(var(--x),108vh) rotate(720deg)}}

        /* legenda dos passos e, no fim, o título */
        .mv-splash .sp-txt{position:relative;flex:none;width:min(92vw,620px);height:clamp(5.4rem,15vh,7rem);text-align:center}
        .mv-splash .sp-cap span{position:absolute;left:0;right:0;top:.35rem;opacity:0;transform:translateY(6px);transition:opacity .25s,transform .25s;font:600 .78rem/1.3 var(--font-sans,Poppins,sans-serif);letter-spacing:.16em;text-transform:uppercase;color:#2F5FD0}
        .mv-splash[data-step="0"] .c0,.mv-splash[data-step="1"] .c1,.mv-splash[data-step="2"] .c2,.mv-splash[data-step="3"] .c3,.mv-splash[data-step="4"] .c4{opacity:1;transform:none}
        .mv-splash .sp-bar{position:absolute;left:18%;right:18%;top:2rem;height:4px;border-radius:2px;background:rgba(47,95,208,.14);overflow:hidden;transition:opacity .25s}
        .mv-splash .sp-bar i{display:block;height:100%;border-radius:2px;background:linear-gradient(90deg,#2F5FD0,#E2407A);transform-origin:0;transform:scaleX(0)}
        .mv-splash.fim .sp-cap,.mv-splash.fim .sp-bar{opacity:0}
        .mv-splash .sp-tit{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:.25rem;pointer-events:none}
        .mv-splash .sp-tit>*{opacity:0;transform:translateY(14px)}
        .mv-splash.fim .sp-tit>*{animation:mvTit .55s cubic-bezier(.2,.9,.3,1.15) both}
        .mv-splash.fim .sp-tit>:nth-child(2){animation-delay:.16s}
        .mv-splash.fim .sp-tit>:nth-child(3){animation-delay:.32s}
        @keyframes mvTit{to{opacity:1;transform:none}}
        .mv-splash .t1{font-family:MVFredoka,var(--font-sans,Poppins,sans-serif);font-weight:700;font-size:clamp(2rem,8.4vw,3.3rem);line-height:1.05;color:#2F5FD0;letter-spacing:-.01em;text-shadow:0 2px 0 #fff,0 8px 20px rgba(47,95,208,.28)}
        .mv-splash .t2{font-family:MVPacifico,cursive;font-size:clamp(1.3rem,5.4vw,2.1rem);line-height:1.25;color:#E2407A;text-shadow:0 2px 0 #fff}
        .mv-splash .t3{font:600 .68rem/1.3 var(--font-sans,Poppins,sans-serif);letter-spacing:.2em;text-transform:uppercase;color:rgba(27,58,138,.82);margin-top:.5rem}

        .mv-splash .sp-skip{position:absolute;top:max(.9rem,env(safe-area-inset-top));right:1rem;z-index:5;border:0;border-radius:999px;padding:.45rem .95rem;font:600 .72rem var(--font-sans,Poppins,sans-serif);letter-spacing:.06em;color:#2F5FD0;background:rgba(255,255,255,.75);box-shadow:0 2px 10px rgba(47,95,208,.15);cursor:pointer}
        .mv-splash .sp-by{position:absolute;left:50%;bottom:max(3.2vh,18px);z-index:3;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:.3rem;opacity:0;animation:mvFd .9s ease .9s forwards;pointer-events:none}
        @keyframes mvFd{to{opacity:1}}
        .mv-splash .sp-by span{font-family:var(--font-sans,Poppins,sans-serif);font-size:.7rem;letter-spacing:.08em;color:#111}
        .mv-splash .sp-by img{width:min(110px,30vw);height:auto}

        @media (max-aspect-ratio:4/5){.mv-splash{--ar:1/1;--arn:1}}
        @media (max-height:520px){
          .mv-splash{flex-direction:row;gap:1.6rem;padding:.8rem 1.2rem}
          .mv-splash .sp-stage{width:min(52vw,calc((100svh - 3rem)*1.3333))}
          .mv-splash .sp-txt{width:min(38vw,340px);height:9rem}
          .mv-splash .sp-by{display:none}
        }
        @media (prefers-reduced-motion:reduce){
          .mv-splash *{animation:none!important;transition:none!important}
          .mv-splash .sp-doll{transform:none}
          .mv-splash .sp-by,.mv-splash .sp-tit>*{opacity:1;transform:none}
          .mv-splash .sp-scene svg [data-at]{opacity:1;transform:none}
        }
      `}</style>

      <button
        type="button"
        className="sp-skip"
        tabIndex={-1}
        onClick={(e) => {
          e.stopPropagation();
          setSaindo(true);
        }}
      >
        Pular
      </button>

      <div className="sp-stage">
        <div className="sp-scene">
          <svg
            ref={svgRef}
            viewBox="0 0 800 600"
            preserveAspectRatio="xMidYMid slice"
            dangerouslySetInnerHTML={{ __html: CENA }}
          />
        </div>
        {BRILHOS.map((b, i) => (
          <i
            key={i}
            className="spk"
            style={
              {
                "--x": b.x,
                "--y": b.y,
                "--s": fmt(b.s),
                "--d": `${fmt(b.d)}s`,
                "--c": b.c,
              } as React.CSSProperties
            }
          />
        ))}
        <div className="sp-doll" ref={bonecaRef}>
          <div className="sp-bob">
            <img
              src="/mv-imagens/boneca-mv.webp"
              alt=""
              width={290}
              height={767}
              decoding="async"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>

      <div className="sp-txt">
        <span className="sp-bar">
          <i ref={barraRef as React.RefObject<HTMLElement>} />
        </span>
        <p className="sp-cap">
          <span className="c0">Chegando para montar a sua festa…</span>
          <span className="c1">Montando o painel</span>
          <span className="c2">Enchendo os balões</span>
          <span className="c3">Arrumando a mesa</span>
          <span className="c4">Os últimos detalhes</span>
        </p>
        <div className="sp-tit">
          <span className="t1">MV Decorações</span>
          <span className="t2">Bem-vindo à festa!</span>
          <span className="t3">Pegue e Monte · Festa na mesa</span>
        </div>
      </div>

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
