// Carrossel de fotos em arco (vindo da prévia aprovada).
// As fotos deslizam sozinhas; ao passar o mouse a faixa pausa e, ao tocar, a foto abre ampliada.

type Foto = { n?: number | string; img: string; nome?: string; cat?: string };

/** Miniatura leve (public/mv-imagens/t). Fotos novas do painel usam a própria imagem. */
function miniatura(img: string): string {
  const m = /\/mv-imagens\/foto-(\d+)\.jpg$/.exec(img || "");
  return m ? `/mv-imagens/t/foto-${m[1]}.jpg` : img;
}

export function PhotoRibbon({
  fotos,
  onOpen,
}: {
  fotos: Foto[];
  onOpen: (img: string, nome: string) => void;
}) {
  const lista = fotos.filter((f) => f.img);
  if (!lista.length) return null;
  const loop = [...lista, ...lista];

  return (
    <div className="mv-ribbon" aria-label="Fotos de decorações montadas pela MV">
      <style>{`
        .mv-ribbon{position:relative;overflow:hidden;padding:2.2rem 0 3rem;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
        .mv-ribbon .tr{display:flex;gap:14px;width:max-content;animation:mvRib 140s linear infinite}
        .mv-ribbon:hover .tr,.mv-ribbon:focus-within .tr{animation-play-state:paused}
        .mv-ribbon button{flex:none;padding:0;border:0;background:none;cursor:zoom-in;border-radius:110px 110px 18px 18px;transition:transform .35s}
        .mv-ribbon button:nth-child(odd){margin-top:28px}
        .mv-ribbon button:hover{transform:translateY(-6px)}
        .mv-ribbon button:focus-visible{outline:3px solid var(--primary);outline-offset:3px}
        .mv-ribbon img{display:block;width:200px;height:260px;object-fit:cover;border-radius:110px 110px 18px 18px;border:4px solid #fff;box-shadow:0 18px 36px -22px color-mix(in oklch,var(--primary) 60%,transparent)}
        @keyframes mvRib{to{transform:translateX(-50%)}}
        @media (max-width:600px){.mv-ribbon img{width:140px;height:182px}.mv-ribbon .tr{animation-duration:110s}}
        @media (prefers-reduced-motion:reduce){.mv-ribbon{overflow-x:auto}.mv-ribbon .tr{animation:none}}
      `}</style>
      <div className="tr">
        {loop.map((f, i) => {
          const nome = f.nome || `Decoração ${f.cat ?? ""}`.trim();
          const copia = i >= lista.length;
          return (
            <button
              key={`${f.n ?? i}-${i}`}
              type="button"
              onClick={() => onOpen(f.img, nome)}
              aria-label={`Ampliar foto: ${nome}`}
              aria-hidden={copia || undefined}
              tabIndex={copia ? -1 : 0}
            >
              <img
                src={miniatura(f.img)}
                alt={copia ? "" : nome}
                loading="lazy"
                width={200}
                height={260}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
