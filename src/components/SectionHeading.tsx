import { m } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "../lib/motion";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  size?: "display" | "compact";
  className?: string;
};

/**
 * Shared section header: eyebrow, title and optional description reveal in sequence.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  size = "display",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <m.header
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={staggerContainer(0.08)}
      className={`${centered ? "mx-auto text-center" : ""} ${className}`.trim()}
    >
      <m.p variants={fadeUp(12, 0.5)} className="eyebrow">
        {eyebrow}
      </m.p>
      <m.h2
        variants={fadeUp(20)}
        className={`mt-3 font-display text-foreground ${
          size === "display" ? "text-display" : "text-2xl leading-snug md:text-3xl"
        }`}
      >
        {title}
      </m.h2>
      {description ? (
        <m.p
          variants={fadeUp(16)}
          className={`mt-4 text-base leading-relaxed text-muted ${
            centered ? "mx-auto max-w-xl" : "max-w-2xl"
          }`}
        >
          {description}
        </m.p>
      ) : null}
    </m.header>
  );
}
