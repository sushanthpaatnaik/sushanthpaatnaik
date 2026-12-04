import { motionValue, type MotionValue } from "framer-motion";
import { getScrollLimit } from "./scroll-limit";

/**
 * One window-scroll progress value for the whole page.
 *
 * Each `useScroll()` with no target registers its own tracker, and every
 * tracker re-measures the document (scrollHeight, clientHeight, clientWidth)
 * on each scroll frame. Six of them meant about four forced style/layout
 * reads per frame. This keeps one passive listener, divides by the cached
 * scroll limit, and hands the same MotionValue to everyone.
 */
const progress: MotionValue<number> = motionValue(0);
let wired = false;

function update() {
  const limit = getScrollLimit();
  const y = window.scrollY || window.pageYOffset || 0;
  progress.set(limit > 0 ? Math.min(1, Math.max(0, y / limit)) : 0);
}

function wire() {
  if (wired || typeof window === "undefined") return;
  wired = true;
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
}

export function useSharedScroll(): { scrollYProgress: MotionValue<number> } {
  wire();
  return { scrollYProgress: progress };
}
