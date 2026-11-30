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

import appCss from "../styles.css?url";
import logoUrl from "@/assets/logo.png";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#060b26] px-4 text-white">
      <div className="max-w-md border border-white/20 bg-[#1e3fe0]/20 p-10 text-center backdrop-blur-md">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#ffd84a]">ERR // 404</p>
        <h1 className="mt-3 font-display text-7xl font-semibold tracking-tight text-white">404</h1>
        <h2 className="mt-4 font-display text-xl font-medium text-white">Sheet not found</h2>
        <p className="mt-2 text-sm text-white/75">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-[#ffd84a] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#0c1640] transition-colors hover:bg-[#ffe27a]"
          >
            Return Home ↗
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
    <div className="flex min-h-screen items-center justify-center bg-[#f4f4ee] px-4 text-[#111526]">
      <div className="max-w-md border border-[#1e3fe0]/25 bg-white p-10 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#c8332b]">
          FAULT // RENDER
        </p>
        <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#111526]">
          This page didn&apos;t load
        </h1>
        <p className="mt-2 text-sm text-[#0c1640a6]">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex cursor-pointer items-center justify-center bg-[#1e3fe0] px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#2b4cf0]"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center border border-[#1e3fe0]/30 bg-transparent px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#1e3fe0] transition-colors hover:bg-[#eaecf6]"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => {
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: "KDM Labs — Terminal Infrastructure, Drawn to Spec" },
        {
          name: "description",
          content:
            "Kubernetes & Docker monitoring, AI diagnostics, Multi-Agent SRE council, and project-centric DevOps terminal suites.",
        },
        { name: "author", content: "KDM Labs" },
        { property: "og:title", content: "KDM Labs — Terminal Infrastructure, Drawn to Spec" },
        {
          property: "og:description",
          content:
            "Kubernetes & Docker monitoring, AI diagnostics, Multi-Agent SRE council, and project-centric DevOps terminal suites.",
        },
        { property: "og:type", content: "website" },
      ],
      links: [
        {
          rel: "preconnect",
          href: "https://fonts.googleapis.com",
        },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..700&family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=JetBrains+Mono:wght@400;500;600&display=swap",
        },
        {
          rel: "stylesheet",
          href: appCss,
        },
        {
          rel: "icon",
          type: "image/png",
          href: logoUrl,
        },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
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

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
