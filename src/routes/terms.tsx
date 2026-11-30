import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Crosshairs } from "@/components/blueprint/Crosshairs";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Terms of Service — KDM Labs" },
      { name: "description", content: "Terms of Service for KDM Labs." },
    ],
  }),
});

function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f4f4ee] blueprint-grid-paper text-[#111526]">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 sm:px-6 py-16 md:py-24 max-w-3xl">
        <div className="relative border border-[#1e3fe0]/22 bg-white p-8 sm:p-12">
          <Crosshairs tone="paper" corners="all" />
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#1e3fe0] mb-3">
            // Legal
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-8">
            Terms of Service
          </h1>
          <div className="doc-prose text-sm sm:text-base space-y-4">
            <p>
              KDM Labs software is provided &ldquo;as is&rdquo; without warranty of any kind,
              express or implied.
            </p>
            <p>
              You may use, modify, and distribute this software in accordance with the license terms
              included in each repository.
            </p>
            <p>
              The authors and contributors are not liable for any damages arising from the use of
              this software.
            </p>
            <p>By using KDM Labs tools, you accept these terms.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
