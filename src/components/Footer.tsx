import { Link } from "@tanstack/react-router";
import { useOptionalProduct } from "@/context/ProductContext";

export const Footer = () => {
  const product = useOptionalProduct();

  return (
    <footer className="bg-[#060b26] text-white border-t border-white/15 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#ffd84a] mb-2">
              Suite
            </div>
            <div className="font-display text-2xl font-medium tracking-tight text-white">
              {product ? product.displayName : "KDM Labs"}
            </div>
            <p className="mt-3 text-sm text-white/65 leading-relaxed max-w-xs">
              {product
                ? product.tagline
                : "Terminal monitoring, AI cluster diagnostics, and repository deployments."}
            </p>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50 mb-3">
              Sheets
            </div>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link to="/" className="hover:text-[#ffd84a] transition-colors">
                  Hub Overview
                </Link>
              </li>
              <li>
                <Link to="/kdm" className="hover:text-[#ffd84a] transition-colors">
                  KDM Monitor
                </Link>
              </li>
              <li>
                <Link to="/kdc" className="hover:text-[#ffd84a] transition-colors">
                  KDC Commander
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50 mb-3">
              Documentation
            </div>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link to="/kdm/docs" className="hover:text-[#ffd84a] transition-colors">
                  KDM Documentation
                </Link>
              </li>
              <li>
                <Link
                  to="/kdm/docs/$slug"
                  params={{ slug: "commands" }}
                  className="hover:text-[#ffd84a] transition-colors"
                >
                  KDM CLI Reference
                </Link>
              </li>
              <li>
                <Link
                  to="/kdm/docs/$slug"
                  params={{ slug: "architecture" }}
                  className="hover:text-[#ffd84a] transition-colors"
                >
                  Architecture &amp; Internals
                </Link>
              </li>
              <li>
                <Link to="/kdc/docs" className="hover:text-[#ffd84a] transition-colors">
                  KDC Documentation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50 mb-3">
              Project
            </div>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <a
                  href={product ? product.githubUrl : "https://github.com/KDM-cli/kdm-cli"}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#ffd84a] transition-colors"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#ffd84a] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#ffd84a] transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Operand-style Blueprint Drawing Title Block */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.1em] text-white/55">
          <span>Drawn by KDM Labs</span>
          <div className="flex flex-wrap items-center gap-6">
            <span>Scale 1 : 1</span>
            <span>Rev. 2026-06</span>
            <span className="text-[#ffd84a]">Sheet 10 / 10</span>
            <span>© 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
