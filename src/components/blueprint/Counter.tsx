import { useEffect, useMemo, useRef, useState } from "react";
import { animate, useInView } from "motion/react";

interface CounterProps {
  value: string;
  duration?: number;
  delay?: number;
  className?: string;
}

interface ParsedMetric {
  prefix: string;
  target: number;
  suffix: string;
  decimals: number;
  grouped: boolean;
}

function parseMetric(raw: string): ParsedMetric | null {
  const match = /^(.*?)(\d[\d,]*(?:\.\d+)?)(.*)$/s.exec(raw);
  if (!match) return null;
  const numStr = match[2];
  return {
    prefix: match[1],
    target: parseFloat(numStr.replace(/,/g, "")),
    suffix: match[3],
    decimals: numStr.includes(".") ? numStr.split(".")[1].length : 0,
    grouped: numStr.includes(","),
  };
}

export function Counter({ value, duration = 1.5, delay = 0, className = "" }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const parsed = useMemo(() => parseMetric(value), [value]);
  const [displayNum, setDisplayNum] = useState<number | null>(null);

  useEffect(() => {
    if (!parsed || !isInView) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplayNum(parsed.target);
      return;
    }

    const controls = animate(0, parsed.target, {
      duration,
      delay,
      ease: [0.4, 0, 0.2, 1],
      onUpdate: (latest) => setDisplayNum(latest),
    });

    return () => controls.stop();
  }, [parsed, isInView, duration, delay]);

  if (!parsed) {
    return (
      <span ref={ref} className={`tabular-nums ${className}`}>
        {value}
      </span>
    );
  }

  const formatted = (displayNum ?? 0).toLocaleString("en-US", {
    minimumFractionDigits: parsed.decimals,
    maximumFractionDigits: parsed.decimals,
    useGrouping: parsed.grouped,
  });

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {parsed.prefix}
      {formatted}
      {parsed.suffix}
    </span>
  );
}
