import { lazy, Suspense } from 'react';
import { useInViewport } from '../hooks/useInViewport';
import { usePageVisible } from '../hooks/usePageVisible';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { TECH_CLOUD_SKILLS } from '../lib/skills';

const TechCloudScene = lazy(() => import('./TechCloudScene'));

export default function TechCloud() {
  const { ref, inView, seen } = useInViewport<HTMLDivElement>('400px');
  const pageVisible = usePageVisible();
  const reducedMotion = usePrefersReducedMotion();
  const active = inView && pageVisible && !reducedMotion;

  return (
    <section id="tech" className="border-b border-line bg-surface/30 py-section">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <header className="text-center">
          <h2 className="font-display text-display text-foreground">Tech Arsenal</h2>
          <p className="mt-4 text-muted">Tools I use to build digital experiences</p>
        </header>

        <ul className="sr-only">
          {TECH_CLOUD_SKILLS.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        <div ref={ref} className="relative mt-8 h-[420px] w-full md:h-[520px]">
          {seen && (
            <Suspense fallback={<div className="h-full w-full" aria-hidden="true" />}>
              <TechCloudScene active={active} reducedMotion={reducedMotion} />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  );
}
