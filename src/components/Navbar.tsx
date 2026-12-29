import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";
import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { useActiveSection } from "../hooks/useActiveSection";
import { RESUME_LINK } from "../lib/links";
import { EASE_OUT } from "../lib/motion";
import { scrollToHash, setScrollLocked } from "../lib/smoothScroll";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const reducedMotion = useReducedMotion();

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const indicatorAnimationRef = useRef<Animation | null>(null);
  const previousIndicatorRef = useRef<{ x: number; width: number } | null>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    mass: 0.4,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  // Sliding active indicator: updated imperatively (transform only) to avoid re-renders.
  useLayoutEffect(() => {
    const list = listRef.current;
    const indicator = indicatorRef.current;
    if (!list || !indicator) return;

    const measure = () => {
      const current = list.querySelector<HTMLElement>('a[aria-current="location"]');

      if (!current || current.offsetParent === null) {
        indicator.style.opacity = "0";
        previousIndicatorRef.current = null;
        return;
      }

      const x = current.offsetLeft;
      const width = current.offsetWidth;
      const transform = `translate3d(${x}px, 0, 0) scaleX(${width})`;
      const previous = previousIndicatorRef.current;

      indicator.style.opacity = "1";
      indicator.style.transform = transform;

      if (
        previous &&
        !reducedMotion &&
        (previous.x !== x || previous.width !== width)
      ) {
        indicatorAnimationRef.current?.cancel();
        indicatorAnimationRef.current = indicator.animate(
          [
            {
              transform: `translate3d(${previous.x}px, 0, 0) scaleX(${previous.width})`,
            },
            { transform },
          ],
          { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
      }

      previousIndicatorRef.current = { x, width };
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(list);

    let cancelled = false;
    document.fonts?.ready
      .then(() => {
        if (!cancelled) measure();
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      indicatorAnimationRef.current?.cancel();
    };
  }, [active, reducedMotion]);

  // Mobile menu: lock page scroll, close on Escape or when resizing to desktop.
  useEffect(() => {
    if (!open) return;

    setScrollLocked(true);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const handleBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleBreakpoint);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleBreakpoint);
      setScrollLocked(false);
    };
  }, [open]);

  const handleNavClick = (hash: string) => (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();

    if (open) {
      // Release the scroll lock before starting the programmatic scroll.
      setScrollLocked(false);
      setOpen(false);
    }

    scrollToHash(hash);

    if (window.location.hash !== hash) {
      window.history.replaceState(null, "", hash);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
          open
            ? "border-b border-line bg-background"
            : scrolled
              ? "border-b border-line bg-background/85 backdrop-blur-md"
              : "border-b border-transparent bg-transparent"
        }`}
      >
        {!reducedMotion && (
          <m.div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px origin-left bg-accent"
            style={{ scaleX: progress }}
          />
        )}

        <nav
          aria-label="Primary"
          className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 md:h-20 md:px-12 lg:px-20"
        >
          <a
            href="#top"
            onClick={handleNavClick("#top")}
            className="group flex shrink-0 items-center gap-2.5"
            aria-label="Prince D Alex — back to top"
          >
            <span
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center bg-accent font-display text-[11px] leading-none text-slate-950 transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
            >
              P
            </span>
            <span className="font-display text-xs text-foreground transition-colors duration-300 group-hover:text-accent md:text-[13px]">
              Prince D Alex
            </span>
          </a>

          <div className="hidden items-center gap-7 md:flex lg:gap-8">
            <ul ref={listRef} className="relative flex items-center gap-6 lg:gap-8">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={handleNavClick(`#${item.id}`)}
                      aria-current={isActive ? "location" : undefined}
                      className="nav-link"
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <span
                ref={indicatorRef}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-px w-px origin-left bg-accent opacity-0"
              />
            </ul>

            <span className="h-5 w-px bg-line" aria-hidden="true" />

            <a
              href={RESUME_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors duration-200 hover:text-accent"
            >
              Resume
              <Download
                size={13}
                aria-hidden="true"
                className="transition-transform duration-300 ease-out group-hover:translate-y-0.5"
              />
            </a>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-line bg-background/60 text-foreground transition-colors duration-200 hover:border-accent hover:text-accent md:hidden"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            key="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-background md:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
          >
            <nav
              aria-label="Mobile"
              className="mx-auto flex min-h-full max-w-7xl flex-col px-6 pb-10 pt-4"
            >
              <ul className="divide-y divide-line border-b border-line">
                {NAV_ITEMS.map((item, index) => {
                  const isActive = active === item.id;
                  return (
                    <m.li
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        ease: EASE_OUT,
                        delay: 0.05 + index * 0.04,
                      }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={handleNavClick(`#${item.id}`)}
                        aria-current={isActive ? "location" : undefined}
                        className={`group flex items-center justify-between py-4 transition-colors duration-200 ${
                          isActive ? "text-accent" : "text-foreground"
                        }`}
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
                            0{index + 1}
                          </span>
                          <span className="font-display text-lg">{item.label}</span>
                        </span>
                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className="text-muted transition-[transform,color] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        />
                      </a>
                    </m.li>
                  );
                })}
              </ul>

              <m.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE_OUT, delay: 0.28 }}
                className="mt-8"
              >
                <a
                  href={RESUME_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline group w-full"
                >
                  <Download
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-out group-hover:translate-y-0.5"
                  />
                  Download Resume
                </a>
              </m.div>

              <m.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.32 }}
                className="mt-auto pt-10 font-mono text-[10px] uppercase tracking-[0.25em] text-muted"
              >
                Frontend / MERN Stack Developer
              </m.p>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
