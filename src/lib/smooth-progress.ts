import { useEffect, useRef, useState } from "react";

/**
 * Display value for a loader: follows real progress (bytes/frames loaded) but
 * never sits still and never jumps. It eases up to the real value, and while
 * waiting for the next real milestone it creeps forward at a slowing pace,
 * capped just below where real progress could plausibly be next (real + 7,
 * never above 99 until the real value says 100). Monotonic.
 */
export function useSmoothProgress(real: number): number {
  const [shown, setShown] = useState(0);
  const realRef = useRef(real);
  realRef.current = real;
  const val = useRef(0);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const r = Math.max(0, Math.min(100, realRef.current));
      let v = val.current;
      if (r >= 100) {
        v += Math.max((100 - v) * Math.min(1, dt * 7), 40 * dt);
        if (v > 99.6) v = 100;
      } else if (v < r) {
        v += Math.max((r - v) * Math.min(1, dt * 6), 18 * dt);
        if (v > r) v = r;
      } else {
        const cap = Math.min(99, r + 7);
        if (v < cap) v += 5 * dt * Math.max(0.05, 1 - (v - r) / 7);
      }
      if (v !== val.current) { val.current = v; setShown(v); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return shown;
}
