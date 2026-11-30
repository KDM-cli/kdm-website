import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { createDocsLoader } from "@/lib/docs";
import { kdcConfig } from "@/config/products/kdc";

export const Route = createFileRoute("/kdc/docs")({
  component: KdcDocsLayout,
  head: () => ({
    meta: [
      { title: `Docs — ${kdcConfig.displayName}` },
      {
        name: "description",
        content: `Documentation for ${kdcConfig.displayName}, the Kubernetes Docker Commander CLI.`,
      },
    ],
  }),
});

const kdcDocsLoader = createDocsLoader("kdc");

function KdcDocsLayout() {
  const loader = kdcDocsLoader;

  return (
    <div className="min-h-full bg-[#f4f4ee] blueprint-grid-paper text-[#111526]">
      <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-10 lg:gap-12">
        <aside className="md:sticky md:top-24 self-start border border-[#1e3fe0]/22 bg-white p-5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1e3fe0] pb-3 mb-4 border-b border-[#1e3fe0]/16">
            KDC Documentation
          </p>
          <nav className="flex flex-col gap-1.5 text-sm">
            {loader.docList.map((d) => {
              const to = d.slug ? `/kdc/docs/${d.slug}` : "/kdc/docs";
              return (
                <Link
                  key={to}
                  to={to}
                  activeOptions={{ exact: true }}
                  activeProps={{
                    className: "border-l-2 border-[#ffd84a] bg-[#1e3fe0] text-white px-3 py-1.5",
                  }}
                  inactiveProps={{
                    className:
                      "border-l-2 border-transparent text-[#0c1640a6] hover:text-[#1e3fe0] hover:bg-[#eaecf6] px-3 py-1.5",
                  }}
                  className="font-mono uppercase tracking-[0.1em] text-[11px] transition-colors"
                >
                  {d.title}
                </Link>
              );
            })}
          </nav>
        </aside>
        <main className="max-w-3xl min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
