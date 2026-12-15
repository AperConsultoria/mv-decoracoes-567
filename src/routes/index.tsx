import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MessageCircle, Truck, Sparkles, Menu, X, ChevronRight, ShieldCheck } from "lucide-react";
import { fotos, heroFoto } from "@/assets/photos";
import { useSiteContent } from "@/lib/contentStore";
import { PhotoRibbon } from "@/components/home/PhotoRibbon";
import { SplashScreen } from "@/components/home/SplashScreen";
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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `Decoração de Festas & Pegue e Monte em ${CIDADE} | ${NOME}` },
      {
        name: "description",
        content: `Decoração de festas e pegue e monte em ${CIDADE}: kits infantis, chá de bebê, times e adulto. Montagem com carinho e pontualidade. Peça seu orçamento pelo WhatsApp.`,
      },
      { property: "og:title", content: `Decoração de Festas em ${CIDADE} | ${NOME}` },
      {
        property: "og:description",
        content:
          "Sua festa inesquecível, sem complicação. Temas infantis, adultos, mesversário e esportes em Arapiraca.",
      },
    ],
    links: [
      { rel: "stylesheet", href: builderCss },
      { rel: "stylesheet", href: previaFinalCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { content } = useSiteContent();

  const [menuMobileOpen, setMenuMobileOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ img: string; nome: string } | null>(null);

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

  const [logoFailed, setLogoFailed] = useState(false);
  const [heroFailed, setHeroFailed] = useState(false);
  const logoSize = content.globalStyles?.logoSizePx || 40;

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-gold/30 selection:text-foreground">
      <SplashScreen cidade={activeCidade} />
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
                src={"/mv-imagens/logo.png"}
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
      <section
        id="inicio"
        className="relative overflow-hidden bg-hero pt-24 lg:pt-32 pb-16 lg:pb-24"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          {/* Texto de Apresentação */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-card px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Decorações em {activeCidade}</span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl text-foreground">
              Sua festa dos sonhos,{" "}
              <span className="italic text-gold font-normal">sem complicação</span>.
            </h1>

            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-muted-foreground">
              Você escolhe o tema e nós cuidamos de cada detalhe com amor e bom gosto. A entrega e a
              retirada são combinadas diretamente com você por mensagem, para organizarmos tudo
              conforme as necessidades do seu evento.
            </p>

            {/* Badges de Destaque */}
            <div className="grid grid-cols-2 gap-3 pt-2 sm:max-w-md">
              <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-card p-3 shadow-xs">
                <Truck className="h-4 w-4 text-primary shrink-0" />
                <span className="text-xs font-medium text-foreground">Entrega & Montagem</span>
              </div>
              <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-card p-3 shadow-xs">
                <ShieldCheck className="h-4 w-4 text-gold shrink-0" />
                <span className="text-xs font-medium text-foreground">Peças Higienizadas</span>
              </div>
            </div>

            {/* Chamadas para Ação */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href={activeWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95 hover:shadow-lg active:scale-95"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Solicitar Orçamento no WhatsApp</span>
              </a>

              <a
                href="#galeria"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-6 py-3.5 text-xs font-semibold text-foreground transition hover:border-gold hover:bg-secondary active:scale-95"
              >
                <span>Ver Decorações</span>
                <ChevronRight className="h-3.5 w-3.5 text-gold" />
              </a>
            </div>
          </div>

          {/* Fotografia Principal de Destaque */}
          <div className="relative flex justify-center">
            <div
              className="absolute -inset-4 rounded-[2.5rem] bg-gold/15 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[2.2rem] border border-border/80 bg-card p-2 shadow-2xl transition hover:scale-[1.01]">
              {heroFailed ? (
                <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-5 rounded-[1.8rem] bg-gradient-to-br from-rose-100 via-amber-50 to-rose-200 p-8 text-center text-rose-900">
                  <Sparkles className="h-14 w-14 text-amber-600" />
                  <span className="font-display text-3xl font-bold">
                    Momentos únicos começam aqui
                  </span>
                  <span className="text-sm">
                    Conheça nossos temas e solicite seu orçamento pelo WhatsApp.
                  </span>
                </div>
              ) : (
                <img
                  src={heroFoto}
                  alt="Decoração de festa da MV Decorações"
                  width={700}
                  height={850}
                  onError={() => setHeroFailed(true)}
                  className="aspect-[4/5] w-full rounded-[1.8rem] object-cover"
                />
              )}
              <div className="absolute bottom-5 inset-x-5 rounded-2xl bg-black/60 p-3.5 backdrop-blur-md text-white shadow-lg">
                <p className="text-xs font-bold font-display">
                  Acabamento Impecável & Balões Orgânicos
                </p>
                <p className="text-[11px] text-slate-200">
                  Kits personalizados para cada comemoração
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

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

      {/* 7. DÚVIDAS, CHAMADA FINAL E RODAPÉ (vindos da prévia) */}
      <PreviaFim phone={normalizePhoneNumber(activeTelefone)} instagram={activeInstagram} />

      {/* WhatsApp Flutuante com Toque Direto */}
      <a
        href={activeWa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp com a MV Decorações"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-2xl transition hover:scale-110 active:scale-95"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  );
}
