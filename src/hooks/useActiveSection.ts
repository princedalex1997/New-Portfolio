import { useEffect, useState } from "react";

/**
 * Tracks which section is currently crossing the reading band (middle of the viewport).
 * Uses a single IntersectionObserver (no scroll listener). When the hero is in the band
 * no nav item is active; while scrolling through unlisted sections (e.g. Tech Arsenal)
 * the previous section stays active.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
      .sort((a, b) => {
        const position = a.compareDocumentPosition(b);
        if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
        if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1;
        return 0;
      });

    if (sections.length === 0) return;

    // Hero sentinel: when the top section crosses the reading band, no nav item is active.
    const hero = document.getElementById("top");
    const observed = hero ? [...sections, hero] : sections;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }

        if (hero && visible.has("top")) {
          setActive((previous) => (previous === "" ? previous : ""));
          return;
        }

        const next = sections.find((el) => visible.has(el.id))?.id;
        if (next) {
          setActive((previous) => (previous === next ? previous : next));
        }
      },
      // Thin horizontal band around 35%–45% of the viewport height.
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    observed.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
