import { motion } from "motion/react";

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];

interface HeroBlurHeadlineProps {
  text: string;
  className?: string;
  as?: "h1" | "h2";
  trigger?: "mount" | "inView";
}

/**
 * Renders a multi-line display headline matching Operand's `Gn` line-by-line blur-slide reveal
 * (`filter: blur(12px), opacity: 0.001, y: 40` -> crisp) with a Signal Yellow trailing period.
 */
export function HeroBlurHeadline({
  text,
  className = "",
  as = "h1",
  trigger = "mount",
}: HeroBlurHeadlineProps) {
  const lines = text.split("\n");
  const Tag = as;

  return (
    <Tag className={className}>
      {lines.map((line, index) => {
        const isLast = index === lines.length - 1;
        const hasPeriod = isLast && line.endsWith(".");
        const body = hasPeriod ? line.slice(0, -1) : line;
        const target = { filter: "blur(0px)", opacity: 1, y: 0 };

        return (
          <motion.span
            key={index}
            className="block"
            initial={{ filter: "blur(12px)", opacity: 0.001, y: 40 }}
            {...(trigger === "inView"
              ? { whileInView: target, viewport: { once: true, amount: 0.25 } }
              : { animate: target })}
            transition={{ duration: 1.05, delay: 0.04 + index * 0.08, ease: EASE_OUT }}
          >
            {body}
            {hasPeriod && <span className="text-[#ffd84a]">.</span>}
          </motion.span>
        );
      })}
    </Tag>
  );
}
