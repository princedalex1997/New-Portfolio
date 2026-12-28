import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether an element is near/in the viewport.
 * `seen` stays true once the element has first entered the expanded viewport
 * (used to trigger one-time lazy loading); `inView` toggles with visibility
 * (used to pause animations when off-screen).
 */
export function useInViewport<T extends Element>(rootMargin = "300px") {
  const unsupported =
    typeof IntersectionObserver === "undefined";
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(unsupported);
  const [seen, setSeen] = useState(unsupported);

  useEffect(() => {
    const el = ref.current;
    if (!el || unsupported) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, unsupported]);

  return { ref, inView, seen };
}
