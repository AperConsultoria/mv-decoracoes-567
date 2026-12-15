import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef } from "react";
import { fotos } from "@/assets/photos";
import { useSiteContent } from "@/lib/contentStore";
import { normalizePhoneNumber } from "@/lib/whatsapp";
import { CustomerReviewsSection } from "@/components/home/CustomerReviewsSection";
import { ClientMomentsSection } from "@/components/home/ClientMomentsSection";
import { MV_TOP, MV_BOTTOM } from "@/components/home/mv-home/markup";
import { initMvHome, type MvItem } from "@/components/home/mv-home/init";
import mvHomeCss from "@/components/home/mv-home/mv-home.css?url";

// ====== DADOS DO NEGÓCIO (Padrões preservados conforme AGENTS.md) ======
const NOME = "MV Decorações";
const CIDADE = "Arapiraca - AL";
const INSTAGRAM = "mv_decoracao1";
const TELEFONE = "(82) 98769-3821";
const WA_DIRECT = "https://wa.me/message/CGSSC2KWYNFTG1"; // link direto da conversa

const CATEGORIAS_PADRAO = ["Infantil", "Bebê & Mesversário", "Esportes", "Adulto"];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `Decoração de Festas & Pegue e Monte em ${CIDADE} | ${NOME}` },
      {
        name: "description",
        content: `Decoração de festas e pegue e monte em ${CIDADE}: kits infantis, chá de bebê, times e adulto. Monte sua decoração pelo site e peça seu orçamento pelo WhatsApp.`,
      },
      { property: "og:title", content: `Decoração de Festas em ${CIDADE} | ${NOME}` },
      {
        property: "og:description",
        content: "Sua festa montada com carinho. Temas infantis, adultos, mesversário e esportes em Arapiraca.",
      },
      { name: "theme-color", content: "#2F5FD0" },
    ],
    links: [
      { rel: "stylesheet", href: mvHomeCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Poppins:wght@300;400;500;600;700&family=Great+Vibes&display=swap",
      },
    ],
  }),
  component: Index,
});

/** Miniatura leve para as fotos do catálogo (public/mv-imagens/t). Fotos novas do painel usam a própria imagem. */
function miniatura(img: string): string {
  const m = /\/mv-imagens\/foto-(\d+)\.jpg$/.exec(img || "");
  return m ? `/mv-imagens/t/foto-${m[1]}.jpg` : img;
}

function Index() {
  const { content } = useSiteContent();
  const rootRef = useRef<HTMLDivElement>(null);

  const telefone = content.business?.telefone || TELEFONE;
  const instagram = content.business?.instagram ?? INSTAGRAM;
  const waDirect = content.business?.waDirect || WA_DIRECT;
  const phone = normalizePhoneNumber(telefone);

  const galeria = content.gallery?.fotos || fotos;
  const items: MvItem[] = useMemo(
    () =>
      galeria
        .filter((f) => f.img)
        .map((f) => ({
          n: Number(f.n),
          nome: f.nome || `Decoração ${f.cat} #${f.n}`,
          cat: f.cat,
          img: f.img,
          t: miniatura(f.img),
        })),
    [galeria],
  );
  const categorias = (content.gallery?.categories || ["Todas", ...CATEGORIAS_PADRAO]).filter((c) => c !== "Todas");
  const chave = items.map((i) => `${i.n}:${i.img}`).join("|") + phone + categorias.join(",");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const html = document.documentElement;
    const antes = html.style.scrollPaddingTop;
    html.style.scrollPaddingTop = "150px";
    const parar = initMvHome(root, { items, categories: categorias, phone });

    // Contatos editáveis no painel: atualiza os links fixos da marcação
    root.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/5582987693821"]').forEach((a) => {
      a.href = a.href.replace("5582987693821", phone);
    });
    root.querySelectorAll<HTMLAnchorElement>('a[href*="instagram.com/mv_decoracao1"]').forEach((a) => {
      if (instagram) a.href = `https://instagram.com/${instagram}`;
    });
    root.querySelectorAll<HTMLElement>("[data-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
    root.dataset.waDirect = waDirect;

    return () => {
      parar();
      html.style.scrollPaddingTop = antes;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave, instagram, waDirect]);

  return (
    <div ref={rootRef} className="mvh">
      <div className="mvx" dangerouslySetInnerHTML={{ __html: MV_TOP }} />
      <CustomerReviewsSection />
      <ClientMomentsSection />
      <div className="mvx" dangerouslySetInnerHTML={{ __html: MV_BOTTOM }} />
    </div>
  );
}
