import { m } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT, type MotionTag } from "../../lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: MotionTag;
  delay?: number;
  y?: number;
  duration?: number;
  amount?: number;
  once?: boolean;
};

/**
 * Viewport-triggered fade-up reveal built on `m` (LazyMotion, domAnimation).
 * Only `opacity` and `transform` are animated, and the reveal runs once by default.
 */
export function Reveal({
  children,
  className,
  as = "div",
  delay = 0,
  y = 24,
  duration = 0.65,
  amount = 0.2,
  once = true,
}: RevealProps) {
  const Component = m[as] as typeof m.div;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, ease: EASE_OUT, delay }}
    >
      {children}
    </Component>
  );
}
