import type Lenis from "lenis";

/**
 * Tiny bridge so any component can trigger a smooth scroll,
 * whether Lenis is running or the visitor prefers reduced motion.
 */
let lenis: Lenis | null = null;

export const registerLenis = (instance: Lenis | null) => {
  lenis = instance;
};

const NAV_OFFSET = -76;

export function scrollToId(id: string) {
  const el = document.getElementById(id.replace(/^#/, ""));
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: NAV_OFFSET, duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
}
