import type Lenis from "lenis";

/** Height reserved for the fixed navbar when scrolling to a section. */
export const NAV_OFFSET = 80;

let lenisInstance: Lenis | null = null;
let scrollLocked = false;

/** Registers the active Lenis instance so nav helpers can drive it. */
export function registerLenis(instance: Lenis | null) {
  lenisInstance = instance;
  if (instance && scrollLocked) instance.stop();
}

/**
 * Smoothly scrolls to an in-page hash ("#projects", "#top", ...).
 * Uses Lenis when available and falls back to native scrolling
 * (auto under prefers-reduced-motion).
 */
export function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  const target = id && id !== "top" ? document.getElementById(id) : null;
  if (id && id !== "top" && !target) return false;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = target
    ? Math.max(0, target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET)
    : 0;

  if (lenisInstance) {
    lenisInstance.scrollTo(top, {
      duration: prefersReduced ? 0 : 1.05,
      immediate: prefersReduced,
      force: true,
    });
  } else {
    window.scrollTo({ top, behavior: prefersReduced ? "auto" : "smooth" });
  }

  return true;
}

/** Locks/unlocks page scrolling while the mobile navigation is open. */
export function setScrollLocked(locked: boolean) {
  scrollLocked = locked;
  const root = document.documentElement;

  if (locked) {
    lenisInstance?.stop();
    root.classList.add("scroll-locked");
  } else {
    lenisInstance?.start();
    root.classList.remove("scroll-locked");
  }
}
