import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Crosshairs } from "@/components/blueprint/Crosshairs";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy Policy — KDM Labs" },
      { name: "description", content: "Privacy Policy for KDM CLI and KDC CLI." },
    ],
  }),
});

function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <div className="doc-prose text-sm sm:text-base space-y-4">
            <p>KDM Labs CLIs do not collect, store, or transmit telemetry or analytics data.</p>
            <p>
              The tools run directly in your terminal and communicate with your local Docker daemon
              and Kubernetes API server, plus any AI provider or alert endpoint you explicitly
              configure.
            </p>
            <p>
              If you install KDM or KDC via a package manager (npm, Homebrew, etc.), your download
              is governed by that package manager&apos;s privacy policy.
            </p>
            <p>For questions, open an issue on GitHub.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
