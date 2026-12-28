import { useEffect } from 'react';
import Lenis from 'lenis';
import Hero from './components/Hero';
import ProjectsGallery from './components/ProjectsGallery';
import TechCloud from './components/TechCloud';
import Contact from './components/Contact';
import About from './components/About';
import Skills from './components/Skills';
import Flexiapps from './components/Flexiapps';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';

function App() {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    function start() {
      if (!rafId) rafId = requestAnimationFrame(raf);
    }

    function stop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function handleVisibilityChange() {
      if (document.hidden) stop();
      else start();
    }

    start();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <main id="main" className="relative min-h-screen w-full bg-background text-foreground">
        <Hero />
        <ProjectsGallery />
        <About />
        <Skills />
        <Flexiapps />
        <TechCloud />
        <Contact />
      </main>
    </>
  );
}

export default App;
