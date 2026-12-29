import type { Transition, Variants } from "motion/react";

/** Signature easing curve used for every entrance reveal. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];

/** Default viewport config: animate once, slightly before the element is fully visible. */
export const VIEWPORT_ONCE = { once: true, amount: 0.2 } as const;

export const DEFAULT_TRANSITION: Transition = { duration: 0.6, ease: EASE_OUT };

export type MotionTag =
  | "div"
  | "section"
  | "article"
  | "aside"
  | "header"
  | "footer"
  | "nav"
  | "h1"
  | "h2"
  | "h3"
  | "p"
  | "span"
  | "ul"
  | "ol"
  | "li"
  | "dl"
  | "figure";

export const fadeIn = (duration = 0.6, delay = 0): Variants => ({
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration, ease: EASE_OUT, delay } },
});

export const fadeUp = (y = 24, duration = 0.65, delay = 0): Variants => ({
  hidden: { opacity: 0, y },
  visible: { opacity: 1, y: 0, transition: { duration, ease: EASE_OUT, delay } },
});

/** Masked line/word reveal: slides up from behind an overflow-hidden parent. */
export const maskUp: Variants = {
  hidden: { y: "115%" },
  visible: { y: "0%", transition: { duration: 0.85, ease: EASE_OUT } },
};

/** Orchestrates direct motion children that use a `hidden` / `visible` variant. */
export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/** Hero load orchestration: quick, confident, slightly delayed after first paint. */
export const heroStagger = staggerContainer(0.085, 0.08);
