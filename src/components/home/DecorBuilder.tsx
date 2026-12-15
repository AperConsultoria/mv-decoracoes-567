// "Monte a sua decoração" (vindo da prévia aprovada): cenário ilustrado que muda a cada
// escolha (formato, painel, balões, mesa, enfeites) e envia o pedido pronto pelo WhatsApp.
// Os estilos ficam em decor-builder/builder.css, carregado no head da página inicial.
import { useEffect, useMemo, useRef } from "react";
import { BUILDER_HTML } from "@/components/home/decor-builder/markup";
import { initDecorBuilder, type BuilderItem } from "@/components/home/decor-builder/init";

type Foto = { n?: number | string; img: string; nome?: string; cat: string };

function miniatura(img: string): string {
  const m = /\/mv-imagens\/foto-(\d+)\.jpg$/.exec(img || "");
  return m ? `/mv-imagens/t/foto-${m[1]}.jpg` : img;
}

export function DecorBuilder({ fotos, phone }: { fotos: Foto[]; phone: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const items: BuilderItem[] = useMemo(
    () =>
      fotos
        .filter((f) => f.img)
        .map((f) => ({
          n: Number(f.n),
          nome: f.nome || `Decoração ${f.cat} #${f.n}`,
          cat: f.cat,
          img: f.img,
          t: miniatura(f.img),
        })),
    [fotos],
  );
  const chave = items.map((i) => `${i.n}:${i.img}`).join("|") + phone;

  useEffect(() => {
    if (!ref.current) return;
    return initDecorBuilder(ref.current, { items, phone });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave]);

  return (
    <section id="monte" className="mvb relative scroll-mt-20 bg-secondary/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Novidade</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Monte a sua <span className="italic font-normal text-gold">decoração</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Escolha o painel, os balões, a mesa e os enfeites. A cena muda a cada escolha e, no
            final, o pedido vai pronto para a MV pelo WhatsApp.
          </p>
        </div>
        <div ref={ref} dangerouslySetInnerHTML={{ __html: BUILDER_HTML }} />
      </div>
    </section>
  );
}
