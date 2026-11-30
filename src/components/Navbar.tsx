import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useOptionalProduct } from "@/context/ProductContext";
import type { ProductConfig } from "@/config/products/types";
import { RollOverButton } from "@/components/blueprint/RollOverButton";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetTrigger, SheetContent, SheetClose } from "@/components/ui/sheet";

function BrandMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="16"
        height="16"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <circle cx="10" cy="10" r="3" fill="#ffd84a" />
      <path d="M10 0V5M10 15V20M0 10H5M15 10H20" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function ProductMobileMenu({ product, isKdm }: { product: ProductConfig; isKdm: boolean }) {
  const productRoute = isKdm ? "/kdm" : "/kdc";
  const docsRoute = isKdm ? "/kdm/docs" : "/kdc/docs";

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          className="md:hidden p-2 text-white hover:text-[#ffd84a] transition-colors cursor-pointer"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-[290px] sm:w-[340px] bg-[#060b26] border-l border-white/15 text-white"
      >
        <nav className="flex flex-col gap-5 mt-12">
          <div className="flex flex-col gap-2 pb-4 border-b border-white/15">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
              Products
            </span>
            <SheetClose asChild>
              <Link
                to="/kdm"
                className="flex items-center justify-between px-3 py-2 font-mono text-xs uppercase tracking-[0.1em] text-white hover:bg-white/10"
              >
                KDM Monitor
                {isKdm && <span className="h-2 w-2 bg-[#ffd84a]" />}
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <Link
                to="/kdc"
                className="flex items-center justify-between px-3 py-2 font-mono text-xs uppercase tracking-[0.1em] text-white hover:bg-white/10"
              >
                KDC Commander
                {!isKdm && <span className="h-2 w-2 bg-[#ffd84a]" />}
              </Link>
            </SheetClose>
          </div>

          <SheetClose asChild>
            <Link
              to="/"
              className="font-mono text-xs uppercase tracking-[0.12em] text-white/80 hover:text-white"
            >
              00 // Hub Overview
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link
              to={productRoute}
              hash="features"
              className="font-mono text-xs uppercase tracking-[0.12em] text-white/80 hover:text-white"
            >
              02 // Specs &amp; Features
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link
              to={productRoute}
              hash="anatomy"
              className="font-mono text-xs uppercase tracking-[0.12em] text-white/80 hover:text-white"
            >
              03 // Architecture
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link
              to={productRoute}
              hash="commands"
              className="font-mono text-xs uppercase tracking-[0.12em] text-white/80 hover:text-white"
            >
              04 // Commands
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link
              to={docsRoute}
              className="font-mono text-xs uppercase tracking-[0.12em] text-[#ffd84a] hover:text-[#ffe27a]"
            >
              Docs ↗
            </Link>
          </SheetClose>

          <div className="pt-4 border-t border-white/15">
            <SheetClose asChild>
              <RollOverButton
                label="View on GitHub"
                href={product.githubUrl}
                variant="signal"
                className="w-full"
              />
            </SheetClose>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

function ProductNavbar({ product }: { product: ProductConfig }) {
  const isKdm = product.slug === "kdm";
  const productRoute = isKdm ? "/kdm" : "/kdc";
  const docsRoute = isKdm ? "/kdm/docs" : "/kdc/docs";

  return (
    <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
      <div className="flex items-center gap-6">
        <Link
          to={productRoute}
          className="inline-flex items-center gap-2.5 font-display text-base font-semibold tracking-tight text-white hover:opacity-90 transition-opacity"
        >
          <BrandMark />
          <span>{product.displayName}</span>
        </Link>
      </div>

      <div className="hidden md:flex items-center gap-7 text-sm font-sans text-white/85">
        <Link to="/" className="hover:text-white transition-colors">
          Hub
        </Link>
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-1 text-white/85 hover:text-white transition-colors cursor-pointer outline-none select-none">
            Products
            <ChevronDown className="h-3.5 w-3.5 opacity-75" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="center"
            className="bg-[#060b26] border border-white/20 text-white mt-2 min-w-[175px] p-1"
          >
            <DropdownMenuItem asChild>
              <Link
                to="/kdm"
                className="flex items-center justify-between gap-4 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-white hover:bg-[#1e3fe0]/40 focus:bg-[#1e3fe0]/40 cursor-pointer"
              >
                KDM Monitor
                {isKdm && <span className="h-1.5 w-1.5 bg-[#ffd84a]" />}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                to="/kdc"
                className="flex items-center justify-between gap-4 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-white hover:bg-[#1e3fe0]/40 focus:bg-[#1e3fe0]/40 cursor-pointer"
              >
                KDC Commander
                {!isKdm && <span className="h-1.5 w-1.5 bg-[#ffd84a]" />}
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Link to={productRoute} hash="features" className="hover:text-white transition-colors">
          Specs
        </Link>
        <Link to={productRoute} hash="anatomy" className="hover:text-white transition-colors">
          Anatomy
        </Link>
        <Link to={productRoute} hash="commands" className="hover:text-white transition-colors">
          Commands
        </Link>
        <Link to={productRoute} hash="modes" className="hover:text-white transition-colors">
          Modes
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <ProductMobileMenu product={product} isKdm={isKdm} />
        <div className="hidden md:block">
          <RollOverButton label="Read Docs" to={docsRoute} variant="signal" className="py-2 px-4" />
        </div>
      </div>
    </div>
  );
}

function NeutralNavbar() {
  return (
    <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2.5 font-display text-base font-semibold tracking-tight text-white hover:opacity-90 transition-opacity"
      >
        <BrandMark />
        <span>KDM Labs</span>
      </Link>

      <div className="hidden md:flex items-center gap-7 text-sm font-sans text-white/85">
        <Link to="/kdm" className="hover:text-white transition-colors">
          KDM Monitor
        </Link>
        <Link to="/kdc" className="hover:text-white transition-colors">
          KDC Commander
        </Link>
        <Link to="/kdm/docs" className="hover:text-white transition-colors">
          KDM Docs
        </Link>
        <Link to="/kdc/docs" className="hover:text-white transition-colors">
          KDC Docs
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <Sheet>
          <SheetTrigger asChild>
            <button
              className="md:hidden p-2 text-white hover:text-[#ffd84a] transition-colors cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[290px] sm:w-[340px] bg-[#060b26] border-l border-white/15 text-white"
          >
            <nav className="flex flex-col gap-5 mt-12">
              <SheetClose asChild>
                <Link
                  to="/kdm"
                  className="font-mono text-xs uppercase tracking-[0.12em] text-white hover:text-[#ffd84a]"
                >
                  01 // KDM Monitor
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link
                  to="/kdm/docs"
                  className="font-mono text-xs uppercase tracking-[0.12em] text-white/80 hover:text-white"
                >
                  KDM Docs
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link
                  to="/kdc"
                  className="font-mono text-xs uppercase tracking-[0.12em] text-white hover:text-[#ffd84a]"
                >
                  02 // KDC Commander
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link
                  to="/kdc/docs"
                  className="font-mono text-xs uppercase tracking-[0.12em] text-white/80 hover:text-white"
                >
                  KDC Docs
                </Link>
              </SheetClose>
              <div className="pt-4 border-t border-white/15">
                <SheetClose asChild>
                  <RollOverButton
                    label="Explore KDM"
                    to="/kdm"
                    variant="signal"
                    className="w-full"
                  />
                </SheetClose>
              </div>
            </nav>
          </SheetContent>
        </Sheet>

        <div className="hidden md:block">
          <RollOverButton label="Explore KDM" to="/kdm" variant="signal" className="py-2 px-4" />
        </div>
      </div>
    </div>
  );
}

export const Navbar = () => {
  const product = useOptionalProduct();
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const hasHeroHeader = pathname === "/" || pathname === "/kdm" || pathname === "/kdc";

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 36);
    if (latest > 140 && latest > prev) {
      setHidden(true);
    } else if (latest < prev || latest <= 80) {
      setHidden(false);
    }
  });

  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      className={`${hasHeroHeader ? "fixed top-0 inset-x-0" : "sticky top-0"} z-50 border-b border-white/15 transition-colors duration-300 ${
        hasHeroHeader && !scrolled ? "bg-transparent" : "bg-[#0c1640]/88 backdrop-blur-xl"
      }`}
    >
      {product ? <ProductNavbar product={product} /> : <NeutralNavbar />}
    </motion.header>
  );
};
