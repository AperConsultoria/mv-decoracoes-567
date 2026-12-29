import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Toaster } from "../components/ui/sonner";
import { GoogleAnalytics } from "../components/GoogleAnalytics";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5">
      <div className="max-w-md text-center">
        <p className="font-display text-7xl font-bold text-primary">404</p>
        <h1 className="mt-3 font-display text-2xl font-bold text-foreground">
          Esta página não foi encontrada
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          O endereço pode ter mudado ou não existe mais. Volte para o início e escolha a decoração
          da sua festa, ou chame a MV Decorações no WhatsApp.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95 active:scale-95"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
          Esta página não carregou
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Algo deu errado do nosso lado. Tente carregar de novo ou volte para o início.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-xs font-bold text-primary-foreground shadow-soft transition hover:opacity-95 active:scale-95"
          >
            Tentar de novo
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-border bg-card px-6 py-3 text-xs font-semibold text-foreground transition hover:border-primary active:scale-95"
          >
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#2f5fd0" },
      { name: "apple-mobile-web-app-title", content: "MV Decorações" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "MV Decorações" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Playfair+Display:wght@500;600;700&family=Poppins:wght@300;400;500;600&display=swap",
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function DevAuditoriaFloatingButton() {
  return (
    <div className="fixed bottom-4 left-4 z-50">
      <Link
        to="/auditoria"
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-900/90 text-amber-300 border border-amber-500/40 text-xs font-semibold shadow-lg backdrop-blur-sm hover:bg-gray-800 hover:border-amber-400 transition"
        title="Página temporária de auditoria visual de temas [DEV]"
      >
        <span>🔍 Auditoria de Fotos</span>
        <span className="bg-amber-400 text-black px-1.5 py-0.2 rounded text-[10px] font-mono font-bold">
          DEV
        </span>
      </Link>
    </div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <GoogleAnalytics />
      <Toaster position="top-right" richColors />
      {import.meta.env.DEV && <DevAuditoriaFloatingButton />}
    </QueryClientProvider>
  );
}
