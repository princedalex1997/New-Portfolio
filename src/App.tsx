import { useEffect } from 'react';
import Lenis from 'lenis';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsGallery from './components/ProjectsGallery';
import TechCloud from './components/TechCloud';
import Contact from './components/Contact';
import About from './components/About';
import Skills from './components/Skills';
import Flexiapps from './components/Flexiapps';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { DEFAULT_TRANSITION } from './lib/motion';
import { registerLenis, scrollToHash } from './lib/smoothScroll';

function App() {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    registerLenis(lenis);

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
      registerLenis(null);
      stop();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      lenis.destroy();
    };
  }, [reducedMotion]);

  // Delegated smooth scrolling for in-page anchors (Hero CTA, links, etc.).
  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const element = event.target instanceof Element ? event.target : null;
      const anchor = element?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || anchor.classList.contains('skip-link')) return;

      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;

      const id = hash.slice(1);
      if (id !== 'top' && !document.getElementById(id)) return;

      event.preventDefault();
      scrollToHash(hash);

      if (window.location.hash !== hash) {
        window.history.replaceState(null, '', hash);
      }
    };

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={DEFAULT_TRANSITION}>
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        <main
          id="main"
          tabIndex={-1}
          className="relative min-h-screen w-full bg-background text-foreground focus:outline-none"
        >
          <Hero />
          <ProjectsGallery />
          <About />
          <Skills />
          <Flexiapps />
          <TechCloud />
          <Contact />
        </main>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
