// Seção "Veja uma decoração ganhando vida" (vinda da prévia aprovada).
// Conforme a pessoa rola a tela, a decoração ilustrada vai sendo montada peça por peça.
import { useEffect, useRef } from "react";
import { buildShowSvg } from "@/components/home/decorScene";

const PASSOS = [
  { t: "O painel", d: "O fundo da festa, com o nome do aniversariante." },
  { t: "O arco de balões", d: "Balões orgânicos nas cores do tema, um a um." },
  { t: "Mesa e cilindros", d: "Onde ficam o bolo e os doces." },
  { t: "Os detalhes", d: "Bolo, doces, flores e o número neon." },
];

const SVG = buildShowSvg();

export function ScrollDecorShow() {
  const secRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const doneRef = useRef<HTMLAnchorElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const sec = secRef.current;
    const svg = svgRef.current;
    if (!sec || !svg) return;
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // guarda o estado de cada peça: só mexe no DOM quando ela muda (antes mexia em todas a cada quadro)
    const pecas = Array.from(svg.querySelectorAll<SVGElement>("[data-at]")).map((el) => ({
      el,
      at: Number(el.getAttribute("data-at")),
      on: false,
    }));
    let passoAtual = -1;
    let ultimoDone = false;
    const itens = Array.from(stepsRef.current?.children ?? []) as HTMLElement[];
    let pedido = 0;
    const atualizar = () => {
      pedido = 0;
      const r = sec.getBoundingClientRect();
      const p = reduz
        ? 1
        : Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - window.innerHeight)));
      for (const pc of pecas) {
        const on = p >= pc.at;
        if (on === pc.on) continue;
        pc.on = on;
        pc.el.classList.toggle("shw", on);
        // o reflexo no piso (<use>) só enxerga atributos: acompanha a peça
        pc.el.setAttribute("opacity", on ? "1" : "0");
      }
      const passo = p < 0.18 ? 0 : p < 0.53 ? 1 : p < 0.68 ? 2 : 3;
      if (passo !== passoAtual) {
        passoAtual = passo;
        itens.forEach((li, i) => {
          li.classList.toggle("on", i === passo);
          li.classList.toggle("done", i < passo);
        });
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      const done = p > 0.95;
      if (done !== ultimoDone) {
        ultimoDone = done;
        doneRef.current?.classList.toggle("on", done);
      }
    };
    const aoRolar = () => {
      if (!pedido) pedido = requestAnimationFrame(atualizar);
    };
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar);
    atualizar();
    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRolar);
      if (pedido) cancelAnimationFrame(pedido);
    };
  }, []);

  return (
    <section
      ref={secRef}
      id="decoracao-montando"
      className="mv-show"
      aria-label="Uma decoração sendo montada"
    >
      <style>{`
        .mv-show{height:340vh;background:linear-gradient(180deg,var(--background),var(--secondary) 50%,var(--background))}
        .mv-show .st{position:sticky;top:96px;height:calc(100vh - 96px);max-width:72rem;margin:0 auto;padding:0 1.25rem;display:grid;grid-template-columns:.8fr 1.2fr;gap:3rem;align-items:center}
        .mv-show ol{list-style:none;display:grid;gap:.4rem;margin:1.4rem 0 0;padding:0}
        .mv-show li{display:flex;gap:1rem;align-items:flex-start;padding:.9rem 1rem;border-radius:1rem;opacity:.4;transition:background .25s,opacity .25s,box-shadow .25s}
        .mv-show li.on{opacity:1;background:var(--card);box-shadow:var(--shadow-soft)}
        .mv-show li.done{opacity:.75}
        .mv-show li i{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:600;font-size:.8rem;background:var(--card);border:1px solid var(--border);color:var(--primary);transition:.25s}
        .mv-show li.on i,.mv-show li.done i{background:var(--primary);color:var(--primary-foreground);border-color:var(--primary)}
        .mv-show .bar{display:block;height:4px;border-radius:2px;background:var(--card);margin-top:1.4rem;overflow:hidden}
        .mv-show .bar span{display:block;height:100%;background:var(--gold);transform-origin:0;transform:scaleX(0)}
        .mv-show .stage{position:relative;border-radius:1.75rem;overflow:hidden;background:#fff;border:8px solid #fff;box-shadow:var(--shadow-soft)}
        .mv-show svg{display:block;width:100%;height:auto}
        .mv-show svg [data-at]{opacity:0;transform:scale(.25) translateY(40px);transform-box:fill-box;transform-origin:50% 100%;transition:opacity .28s,transform .34s cubic-bezier(.25,1.3,.5,1)}
        .mv-show svg [data-b][data-at]{transform-origin:center;transform:scale(0)}
        .mv-show svg [data-at].shw{opacity:1;transform:none}
        .mv-show .done-btn{position:absolute;left:50%;bottom:18px;transform:translate(-50%,20px);opacity:0;pointer-events:none;transition:.3s;white-space:nowrap}
        .mv-show .done-btn.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}
        @media (max-width:980px){
          .mv-show{height:380vh}
          .mv-show .st{grid-template-columns:1fr;gap:1rem;top:84px;height:calc(100vh - 84px);align-content:center}
          .mv-show h2{font-size:1.7rem}
          .mv-show .kicker{display:none}
          .mv-show li{padding:.45rem .6rem}
          .mv-show li:not(.on){display:none}
          .mv-show .stage{order:-1;border-width:5px;border-radius:1.25rem}
        }
        @media (prefers-reduced-motion:reduce){
          .mv-show{height:auto;padding:4rem 0}
          .mv-show .st{position:static;height:auto}
          .mv-show svg [data-at]{opacity:1;transform:none;transition:none}
        }
      `}</style>
      <div className="st">
        <div>
          <p className="kicker text-xs font-semibold uppercase tracking-widest text-primary">
            Role a tela
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Veja uma decoração <span className="italic font-normal text-gold">ganhando vida</span>
          </h2>
          <ol ref={stepsRef}>
            {PASSOS.map((p, i) => (
              <li key={p.t} className={i === 0 ? "on" : ""}>
                <i>{i + 1}</i>
                <div>
                  <b className="block text-sm font-semibold text-foreground">{p.t}</b>
                  <span className="text-xs text-muted-foreground">{p.d}</span>
                </div>
              </li>
            ))}
          </ol>
          <span className="bar">
            <span ref={barRef} />
          </span>
        </div>
        <div className="stage">
          <svg
            ref={svgRef}
            viewBox="0 0 800 600"
            role="img"
            aria-label="Ilustração de uma decoração sendo montada: painel, arco de balões, mesa e enfeites"
            dangerouslySetInnerHTML={{ __html: SVG }}
          />
          <a
            ref={doneRef}
            href="#monte"
            className="done-btn inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold text-primary-foreground shadow-soft"
          >
            Agora monte a sua
          </a>
        </div>
      </div>
    </section>
  );
}
