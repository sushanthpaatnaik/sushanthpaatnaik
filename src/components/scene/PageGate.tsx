import { useEffect, useState } from "react";
import { useSmoothProgress } from "../../lib/smooth-progress";

const CAP_MS = 3000; // hard cap: never hold an inner page longer than this
const FADE_MS = 250;
const MIN_MS = 150;

/**
 * Light preload gate for inner pages. Locks scroll until the page's images
 * and fonts are fetched (real progress), then fades out. Hard-capped.
 * Mount keyed by pathname so each page gets its own gate.
 */
export default function PageGate() {
  const [pct, setPct] = useState(0);
  const shown = useSmoothProgress(pct);
  const [phase, setPhase] = useState<"on" | "fade" | "off">("on");

  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const t0 = performance.now();
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      const wait = Math.max(0, MIN_MS - (performance.now() - t0));
      setPct(100);
      setTimeout(() => {
        html.style.overflow = prev;
        setPhase("fade");
        setTimeout(() => setPhase("off"), FADE_MS);
      }, wait);
    };
    const cap = setTimeout(finish, CAP_MS);
    const raf = requestAnimationFrame(() => {
      const imgs = Array.from(document.images).filter(
        (i) => i.getAttribute("src") && i.loading !== "lazy" && !i.complete,
      );
      let done = 0;
      const total = imgs.length + 1;
      const step = () => {
        done++;
        setPct(Math.round((done / total) * 100));
        if (done >= total) finish();
      };
      imgs.forEach((i) => {
        const f = () => step();
        (i.decode ? i.decode() : Promise.reject()).then(f, () => {
          if (i.complete) f();
          else { i.addEventListener("load", f, { once: true }); i.addEventListener("error", f, { once: true }); }
        });
      });
      ((document as any).fonts?.ready ?? Promise.resolve()).then(step, step);
    });
    return () => {
      clearTimeout(cap);
      cancelAnimationFrame(raf);
      html.style.overflow = prev;
    };
  }, []);

  if (phase === "off") return null;
  return (
    <div
      aria-hidden="true"
      className="sp-pagegate"
      style={{ opacity: phase === "fade" ? 0 : 1, transition: `opacity ${FADE_MS}ms ease` }}
    >
      <style>{`.sp-pagegate{position:fixed;inset:0;z-index:9999;pointer-events:all;background:#f6f4ef}
html[data-theme="dark"] .sp-pagegate{background:#070708}
.sp-pagegate i{position:absolute;left:0;top:0;height:2px;background:#8a7a55;transition:width .15s linear}`}</style>
      <i style={{ width: `${shown}%` }} />
    </div>
  );
}
