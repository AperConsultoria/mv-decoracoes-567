// Parte final da página inicial (vinda da prévia aprovada):
// PreviaMeio = Serviços, faixa com o nome da MV e Como funciona.
// PreviaFim = Dúvidas, chamada final e rodapé.
// Estilos em previa-final/previa-final.css (carregado no head da página inicial).
import { useEffect, useRef } from "react";
import { PREVIA_MEIO, PREVIA_FIM } from "@/components/home/previa-final/markup";

function usePrevia(html: string, phone: string, instagram: string) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    // Contatos editáveis no painel
    root.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/5582987693821"]').forEach((a) => {
      a.href = a.href.replace("5582987693821", phone);
    });
    if (instagram) {
      root
        .querySelectorAll<HTMLAnchorElement>('a[href*="instagram.com/mv_decoracao1"]')
        .forEach((a) => {
          a.href = `https://instagram.com/${instagram}`;
        });
    }
    root.querySelectorAll<HTMLElement>("[data-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
    // Animação ao rolar
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    root.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    // Botões "Montar" dos serviços escolhem o formato no "Monte a sua"
    const aoClicar = (e: Event) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>("[data-fmt]");
      if (b) window.dispatchEvent(new CustomEvent("mv:fmt", { detail: b.dataset["fmt"] }));
    };
    root.addEventListener("click", aoClicar);
    return () => {
      io.disconnect();
      root.removeEventListener("click", aoClicar);
    };
  }, [html, phone, instagram]);
  return ref;
}

export function PreviaMeio({ phone, instagram }: { phone: string; instagram: string }) {
  const ref = usePrevia(PREVIA_MEIO, phone, instagram);
  return <div ref={ref} className="mvp" dangerouslySetInnerHTML={{ __html: PREVIA_MEIO }} />;
}

export function PreviaFim({ phone, instagram }: { phone: string; instagram: string }) {
  const ref = usePrevia(PREVIA_FIM, phone, instagram);
  return <div ref={ref} className="mvp" dangerouslySetInnerHTML={{ __html: PREVIA_FIM }} />;
}
