import { m } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp, staggerContainer, type MotionTag } from "../../lib/motion";

type StaggerProps = {
  children: ReactNode;
  className?: string;
  as?: MotionTag;
  stagger?: number;
  delay?: number;
  amount?: number;
  once?: boolean;
};

/**
 * Container that reveals its direct `StaggerItem` children one after another
 * the first time it enters the viewport.
 */
export function Stagger({
  children,
  className,
  as = "div",
  stagger = 0.08,
  delay = 0,
  amount = 0.15,
  once = true,
}: StaggerProps) {
  const Component = m[as] as typeof m.div;

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={staggerContainer(stagger, delay)}
    >
      {children}
    </Component>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  as?: MotionTag;
  y?: number;
  duration?: number;
};

/** Direct child of `Stagger`; inherits the `hidden` / `visible` variant state. */
export function StaggerItem({
  children,
  className,
  as = "div",
  y = 24,
  duration = 0.65,
}: StaggerItemProps) {
  const Component = m[as] as typeof m.div;

  return (
    <Component className={className} variants={fadeUp(y, duration)}>
      {children}
    </Component>
  );
}
