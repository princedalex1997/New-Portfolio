import { lazy, Suspense } from 'react';
import { m } from 'motion/react';
import { useInViewport } from '../hooks/useInViewport';
import { usePageVisible } from '../hooks/usePageVisible';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { EASE_OUT } from '../lib/motion';
import { TECH_CLOUD_SKILLS } from '../lib/skills';
import { SectionHeading } from './SectionHeading';

const TechCloudScene = lazy(() => import('./TechCloudScene'));

export default function TechCloud() {
  const { ref, inView, seen } = useInViewport<HTMLDivElement>('400px');
  const pageVisible = usePageVisible();
  const reducedMotion = usePrefersReducedMotion();
  const active = inView && pageVisible && !reducedMotion;

  return (
    <section id="tech" className="border-b border-line bg-surface/30 py-section">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <SectionHeading
          align="center"
          eyebrow="Toolkit"
          title="Tech Arsenal"
          description="Tools I use to build digital experiences"
        />

        <ul className="sr-only">
          {TECH_CLOUD_SKILLS.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        <div ref={ref} className="relative mt-8 h-[420px] w-full md:h-[520px]">
          {seen && (
            <m.div
              className="h-full w-full"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, ease: EASE_OUT }}
            >
              <Suspense fallback={<div className="h-full w-full" aria-hidden="true" />}>
                <TechCloudScene active={active} reducedMotion={reducedMotion} />
              </Suspense>
            </m.div>
          )}
        </div>
      </div>
    </section>
  );
}
