import { Link } from "@tanstack/react-router";
import type { FileRoutesByTo } from "@/routeTree.gen";

type InternalRoute = keyof FileRoutesByTo;

export type RollOverVariant = "signal" | "outline-cobalt" | "cobalt" | "outline-paper";

interface RollOverButtonProps {
  label: string;
  arrow?: string;
  variant?: RollOverVariant;
  to?: InternalRoute;
  params?: { slug: string };
  hash?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

const VARIANT_CLASSES: Record<RollOverVariant, string> = {
  signal: "bg-[#ffd84a] text-[#0c1640] hover:bg-[#ffe27a] border border-[#ffd84a]",
  "outline-cobalt":
    "bg-white/5 text-white border border-white/35 hover:border-white/75 hover:bg-white/10 backdrop-blur-sm",
  cobalt: "bg-[#1e3fe0] text-white border border-[#1e3fe0] hover:bg-[#2b4cf0]",
  "outline-paper":
    "bg-transparent text-[#1e3fe0] border border-[#1e3fe0]/35 hover:border-[#1e3fe0] hover:bg-[#eaecf6]",
};

function RollOverInner({ label, arrow = "↗" }: { label: string; arrow?: string }) {
  return (
    <span className="relative inline-flex items-center gap-2 overflow-hidden leading-none">
      <span className="relative inline-block overflow-hidden h-[1.15em]">
        <span className="block transition-transform duration-350 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-y-full transition-transform duration-350 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-y-0"
        >
          {label}
        </span>
      </span>
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        {arrow}
      </span>
    </span>
  );
}

export function RollOverButton({
  label,
  arrow = "↗",
  variant = "signal",
  to,
  params,
  hash,
  href,
  onClick,
  className = "",
}: RollOverButtonProps) {
  const baseClass = `group inline-flex items-center justify-center rounded-[4px] px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.09em] transition-colors cursor-pointer ${VARIANT_CLASSES[variant]} ${className}`;

  if (to === "/kdm/docs/$slug" || to === "/kdc/docs/$slug") {
    return (
      <Link to={to} params={params ?? { slug: "installation" }} hash={hash} className={baseClass}>
        <RollOverInner label={label} arrow={arrow} />
      </Link>
    );
  }

  if (to) {
    return (
      <Link to={to} hash={hash} className={baseClass}>
        <RollOverInner label={label} arrow={arrow} />
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={baseClass}>
        <RollOverInner label={label} arrow={arrow} />
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      <RollOverInner label={label} arrow={arrow} />
    </button>
  );
}
