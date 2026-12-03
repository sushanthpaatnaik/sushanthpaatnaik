/**
 * Max scrollTop of the page, cached.
 *
 * `document.documentElement.scrollHeight` forces a synchronous style + layout
 * pass whenever the DOM is dirty. It was being read on every animation frame
 * (the film's draw loop on touch) and on every scroll event, i.e. one forced
 * layout per frame at exactly the moment the page is busiest. The value only
 * changes when the document is resized, so it is measured once and refreshed
 * by a ResizeObserver (plus window resize / load as a backstop).
 */
let cached = -1;
let dirty = true;
let wired = false;

function wire() {
  if (wired || typeof window === "undefined") return;
  wired = true;
  const mark = () => {
    dirty = true;
  };
  window.addEventListener("resize", mark, { passive: true });
  window.addEventListener("load", mark, { passive: true });
  window.addEventListener("orientationchange", mark, { passive: true });
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(mark);
    ro.observe(document.documentElement);
    if (document.body) ro.observe(document.body);
  }
}

export function getScrollLimit(): number {
  if (typeof window === "undefined") return 0;
  wire();
  if (dirty || cached < 0) {
    cached = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    dirty = false;
  }
  return cached;
}
