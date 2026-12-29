import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

type CountUpProps = {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Counts up from 0 to `to` once the number scrolls into view.
 * Writes directly to the DOM node via rAF (no React re-renders per frame) and
 * renders the final value immediately for reduced-motion users.
 */
export function CountUp({ to, suffix = "", duration = 1200, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reducedMotion = useReducedMotion();
  const [startReduced] = useState(prefersReducedMotion);
  const showFinal = reducedMotion ?? startReduced;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reducedMotion) {
      el.textContent = `${to}${suffix}`;
      return;
    }
    if (!inView) return;

    let rafId = 0;
    let startTime = 0;

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease-out cubic: fast start, calm landing.
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(eased * to)}${suffix}`;
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, reducedMotion, to, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {showFinal ? `${to}${suffix}` : `0${suffix}`}
    </span>
  );
}
