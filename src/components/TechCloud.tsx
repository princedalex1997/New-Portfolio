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
    <section className="w-full h-[80vh] py-20 relative flex flex-col items-center">
      <div className="absolute top-10 left-1/2 -translate-x-1/2 z-10 text-center pointer-events-none">
        <h2 className="text-4xl md:text-5xl font-bold text-white">Tech Arsenal</h2>
        <p className="text-gray-400 mt-4">Tools I use to build digital experiences</p>
      </div>

      <ul className="sr-only">
        {TECH_CLOUD_SKILLS.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <div ref={ref} className="w-full h-full">
        {seen && (
          <Suspense fallback={<div className="h-full w-full" aria-hidden="true" />}>
            <TechCloudScene active={active} reducedMotion={reducedMotion} />
          </Suspense>
        )}
      </div>
    </section>
  );
}
