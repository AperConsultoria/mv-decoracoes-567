import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { MessageCircle, Menu, X } from "lucide-react";
import { fotos } from "@/assets/photos";
import { useSiteContent } from "@/lib/contentStore";
import { PhotoRibbon } from "@/components/home/PhotoRibbon";
import { SplashScreen } from "@/components/home/SplashScreen";
import { HeroSection } from "@/components/home/HeroSection";
import { ScrollDecorShow } from "@/components/home/ScrollDecorShow";
import { DecorBuilder } from "@/components/home/DecorBuilder";
import { PreviaMeio, PreviaFim } from "@/components/home/PreviaFinal";
import previaFinalCss from "@/components/home/previa-final/previa-final.css?url";
import builderCss from "@/components/home/decor-builder/builder.css?url";
import { CustomerReviewsSection } from "@/components/home/CustomerReviewsSection";
import { ClientMomentsSection } from "@/components/home/ClientMomentsSection";
import { formatWhatsappAvailabilityLink, normalizePhoneNumber } from "@/lib/whatsapp";

// ====== DADOS DO NEGÓCIO (Padrões preservados conforme AGENTS.md) ======
const NOME = "MV Decorações";
const CIDADE = "Arapiraca - AL";
const INSTAGRAM = "mv_decoracao1";
const TELEFONE = "(82) 98769-3821";
const WA_DIRECT = "https://wa.me/message/CGSSC2KWYNFTG1"; // link direto da conversa
const SITE_URL = "https://mv-decoracoes-567.pages.dev"; // endereço oficial (usado na prévia do link)
const SITE_IMAGEM = `${SITE_URL}/mv-imagens/og-mv.jpg`; // cartão 1200x630 da prévia no WhatsApp/Instagram

const DESCRICAO = `Decoração de festas e pegue e monte em ${CIDADE}: kits infantis, chá de bebê, times e adulto. Montagem com carinho e pontualidade. Peça seu orçamento pelo WhatsApp.`;

// Dados estruturados (Google): negócio local. Só traz o que já está declarado no site.
const DADOS_ESTRUTURADOS = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: NOME,
  description: DESCRICAO,
  url: SITE_URL,
  image: SITE_IMAGEM,
  telephone: `+55${normalizePhoneNumber(TELEFONE).replace(/^55/, "")}`,
  sameAs: [`https://www.instagram.com/${INSTAGRAM}/`],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Arapiraca",
    addressRegion: "AL",
    addressCountry: "BR",
  },
  areaServed: "Arapiraca - AL e região",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "18:00",
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `Decoração de Festas & Pegue e Monte em ${CIDADE} | ${NOME}` },
      { name: "description", content: DESCRICAO },
      { property: "og:title", content: `Decoração de Festas em ${CIDADE} | ${NOME}` },
      {
        property: "og:description",
        content:
          "Sua festa inesquecível, sem complicação. Temas infantis, adultos, mesversário e esportes em Arapiraca.",
      },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: SITE_IMAGEM },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: `Decoração Rei Leão montada pela ${NOME} em ${CIDADE}`,
      },
      { name: "twitter:title", content: `Decoração de Festas em ${CIDADE} | ${NOME}` },
      { name: "twitter:description", content: DESCRICAO },
      { name: "twitter:image", content: SITE_IMAGEM },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "preload", as: "image", href: "/mv-imagens/hero-festa-b.webp", type: "image/webp" },
      { rel: "stylesheet", href: builderCss },
      { rel: "stylesheet", href: previaFinalCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap",
      },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(DADOS_ESTRUTURADOS) }],
  }),
  component: Index,
});

function Index() {
  const { content } = useSiteContent();

  const [menuMobileOpen, setMenuMobileOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ img: string; nome: string } | null>(null);
  // No celular, o botão flutuante do WhatsApp some enquanto o botão do topo está na tela (evita um cobrir o outro)
  const [ctaTopoVisivel, setCtaTopoVisivel] = useState(false);
  useEffect(() => {
    const alvo = document.querySelector(".mvh .btn");
    if (!alvo || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver((entradas) => setCtaTopoVisivel(!!entradas[0]?.isIntersecting), {
      threshold: 0.2,
    });
    obs.observe(alvo);
    return () => obs.disconnect();
  }, []);

  // Valores reativos com fallback para as constantes declaradas no topo
  const activeNome = content.business?.nome || NOME;
  const activeCidade = content.business?.cidade || CIDADE;
  const activeInstagram = content.business?.instagram ?? INSTAGRAM;
  const activeTelefone = content.business?.telefone || TELEFONE;
  const activeWa = content.business?.waDirect || WA_DIRECT;

  // Galeria de fotos reais
  const galeriaFotos = content.gallery?.fotos || fotos;

  // Itens de navegação da página
  const navLinks = [
    { label: "Início", href: "#inicio" },
    { label: "Temas", href: "#galeria" },
    { label: "Serviços", href: "#servicos" },
    { label: "Avaliações", href: "#avaliacoes" },
    { label: "Momentos", href: "#momentos" },
    { label: "Dúvidas", href: "#faq" },
    { label: "Contato", href: "#contato" },
  ];

  // Tecla Esc fecha a foto ampliada
  useEffect(() => {
    if (!lightbox) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [lightbox]);

  const [logoFailed, setLogoFailed] = useState(false);
  const logoSize = content.globalStyles?.logoSizePx || 40;

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-gold/30 selection:text-foreground">
      <SplashScreen cidade={activeCidade} />
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>
      {/* ──────────────────────────────────────────────────────────── */}
      {/* 1. CABEÇALHO COM LOGOTIPO, NAVEGAÇÃO E BOTÃO DE ORÇAMENTO   */}
      {/* ──────────────────────────────────────────────────────────── */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md transition-all">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5">
          {/* Logo e Nome Comercial */}
          <a
            href="#inicio"
            className="flex min-w-0 items-center gap-3 transition hover:opacity-90"
            aria-label={`Ir para o início de ${activeNome}`}
          >
            {logoFailed ? (
              <span
                style={{ width: `${logoSize}px`, height: `${logoSize}px` }}
                className="flex shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary ring-2 ring-gold/40"
                aria-label="MV Decorações"
              >
                MV
              </span>
            ) : (
              <img
                src={"/mv-imagens/logo-160.webp"}
                width={logoSize}
                height={logoSize}
                alt={`Logotipo da ${activeNome}`}
                onError={() => setLogoFailed(true)}
                style={{ width: `${logoSize}px`, height: `${logoSize}px` }}
                className="shrink-0 rounded-full object-cover shadow-sm ring-2 ring-gold/40"
              />
            )}
            <div className="min-w-0">
              <span className="truncate font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
                {activeNome}
              </span>
              <p className="hidden text-[10px] font-medium uppercase tracking-wider text-gold sm:block">
                Festas & Pegue e Monte • {activeCidade}
              </p>
            </div>
          </a>

          {/* Navegação Desktop */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegação principal">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium uppercase tracking-wider text-muted-foreground transition hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Botão de Orçamento no Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={activeWa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95 hover:shadow-lg active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Orçamento no WhatsApp</span>
            </a>
          </div>

          {/* Botão Hambúrguer Mobile */}
          <button
            type="button"
            aria-label={menuMobileOpen ? "Fechar menu" : "Abrir menu"}
            className="rounded-xl border border-border p-2 text-foreground lg:hidden hover:bg-secondary transition"
            onClick={() => setMenuMobileOpen(!menuMobileOpen)}
          >
            {menuMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Menu Mobile */}
        {menuMobileOpen && (
          <div className="border-t border-border bg-background px-6 py-5 shadow-2xl lg:hidden animate-in slide-in-from-top-2">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary transition"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 pt-4 border-t border-border">
              <a
                href={activeWa}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 text-xs font-bold text-primary-foreground shadow-soft"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Pedir Orçamento pelo WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ──────────────────────────────────────────────────────────── */}
      {/* 2. SEÇÃO INICIAL (HERO): MENSAGEM, FOTO E CHAMADA            */}
      {/* ──────────────────────────────────────────────────────────── */}
      <main id="conteudo">
        <HeroSection
          cidade={activeCidade}
          whatsappUrl={activeWa}
          variant="d"
          fotos={[
            {
              src: "/mv-imagens/hero-festa-b.jpg",
              webp: "/mv-imagens/hero-festa-b.webp",
              alt: `Decoração Rei Leão da ${activeNome} em ${activeCidade}`,
            },
          ]}
          led="foto"
          linhas={["Sua festa merece", "uma decoração"]}
          legenda={{ titulo: "Tema Rei Leão", sub: `Pegue e Monte · ${activeCidade}` }}
          titulo="Sua festa merece uma decoração"
          destaque="de encher os olhos"
          fonteTitulo={'"DM Serif Display", "Playfair Display", Georgia, serif'}
          pesoTitulo={400}
          estiloTitulo={{
            "--hsz": "clamp(2.6rem, 5.4vw + 0.4rem, 4.25rem)",
            "--hlh": 1.03,
            "--hls": "-0.018em",
          }}
        />

        {/* ──────────────────────────────────────────────────────────── */}
        {/* 3. CARROSSEL DE FOTOS EM ARCO (vindo da prévia aprovada)     */}
        {/* ──────────────────────────────────────────────────────────── */}
        <section
          id="galeria"
          aria-label="Decorações montadas pela MV"
          className="relative scroll-mt-20 bg-gallery"
        >
          <PhotoRibbon fotos={galeriaFotos} onOpen={(img, nome) => setLightbox({ img, nome })} />
        </section>

        {/* Lightbox / Modal de Foto Ampliada */}
        {lightbox && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-in fade-in"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="relative max-h-[92vh] max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-slate-950 p-3 shadow-2xl text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                autoFocus
                aria-label="Fechar visualização ampliada"
                className="absolute right-5 top-5 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black/90 transition"
              >
                <X className="h-5 w-5" />
              </button>

              <img
                src={lightbox.img}
                alt={lightbox.nome}
                className="max-h-[75vh] w-full rounded-2xl object-contain"
              />

              <div className="mt-3 flex flex-col sm:flex-row items-center justify-between gap-3 px-3 py-2">
                <div>
                  <h3 className="font-display font-bold text-base text-white">{lightbox.nome}</h3>
                  <p className="text-xs text-slate-300">MV Decorações • Arapiraca - AL</p>
                </div>

                <a
                  href={formatWhatsappAvailabilityLink(lightbox.nome, activeTelefone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow transition hover:bg-emerald-500 active:scale-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Consultar esta decoração no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* ──────────────────────────────────────────────────────────── */}
        {/* 4b. DECORAÇÃO SENDO MONTADA AO ROLAR (vinda da prévia)       */}
        {/* ──────────────────────────────────────────────────────────── */}
        <ScrollDecorShow />

        {/* ──────────────────────────────────────────────────────────── */}
        {/* 4c. MONTE A SUA DECORAÇÃO (vindo da prévia)                  */}
        {/* ──────────────────────────────────────────────────────────── */}
        <DecorBuilder fotos={galeriaFotos} phone={normalizePhoneNumber(activeTelefone)} />

        {/* 4d. SERVIÇOS, FAIXA E COMO FUNCIONA (vindos da prévia) */}
        <PreviaMeio phone={normalizePhoneNumber(activeTelefone)} instagram={activeInstagram} />

        {/* ──────────────────────────────────────────────────────────── */}
        {/* 5. SEÇÃO DE AVALIAÇÕES REAIS DOS CLIENTES COM ATÉ 5 ESTRELAS */}
        {/* ──────────────────────────────────────────────────────────── */}
        <CustomerReviewsSection />

        {/* ──────────────────────────────────────────────────────────── */}
        {/* 6. SEÇÃO MOMENTOS DOS NOSSOS CLIENTES (FOTOS E VÍDEOS REAIS) */}
        {/* ──────────────────────────────────────────────────────────── */}
        <ClientMomentsSection />
      </main>

      {/* 7. DÚVIDAS, CHAMADA FINAL E RODAPÉ (vindos da prévia) */}
      <PreviaFim phone={normalizePhoneNumber(activeTelefone)} instagram={activeInstagram} />

      {/* WhatsApp Flutuante com Toque Direto */}
      <aside aria-label="Atalho para o WhatsApp">
        <a
          href={activeWa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp com a MV Decorações"
          className={`fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-2xl transition hover:scale-110 active:scale-95 ${ctaTopoVisivel ? "max-sm:invisible max-sm:scale-75 max-sm:opacity-0" : ""}`}
        >
          <MessageCircle className="h-7 w-7" />
        </a>
      </aside>
    </div>
  );
}
