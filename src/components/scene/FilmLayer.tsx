import React, { useEffect, useRef } from "react";
import { getScrollLimit } from "@/lib/scroll-limit";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import filmStill from "@/assets/film-still-origin.webp";

/**
 * The film, held entirely in memory.
 *
 * The previous loader kept a small window of decoded frames and fetched ahead
 * of the reader, so a fast scroll outran it and the film stalled on the
 * nearest resident frame. This layer decodes the WHOLE film once, downsized to
 * a bounded size, nearest-the-reader first, then every scroll position is a
 * memory read. Between two stored frames it cross-fades by the fractional
 * position, so a half-density set still moves like the full one. The scroll
 * target is eased, and the loop sleeps the moment it settles.
 */
const FRAME_COUNT = 481;
const LAST = FRAME_COUNT - 1;

type Props = { onReady?: () => void; onProgress?: (pct: number) => void; lenisRef?: unknown };

export default function FilmLayer({ onReady, onProgress }: Props) {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduce) {
      onProgress?.(100);
      onReady?.();
      return;
    }
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const touch = window.matchMedia("(pointer: coarse)").matches;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const portrait = vh > vw * 1.1;
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const weak = touch || (navigator.hardwareConcurrency || 8) <= 4 || mem <= 4;
    // Source set and stored size per tier. Memory stays near 300 to 900 MB.
    // Sharpness first: the 1920 set is used wherever memory allows.
    let dir = "root";
    let outW = 1920;
    let step = 3;
    if (touch && portrait) {
      dir = "p";
      outW = 500;
      step = 3;
    } else if (touch && vw < 900) {
      dir = "m";
      outW = 854;
      step = 3;
    } else if (touch) {
      outW = 1440; // foldable unfolded or tablet
      step = 3;
    } else if (mem < 8 || (navigator.hardwareConcurrency || 8) <= 4) {
      dir = "hd";
      outW = 1280;
      step = 3;
    }
    const stored: number[] = [];
    for (let i = 0; i < FRAME_COUNT; i += step) stored.push(i);
    if (stored[stored.length - 1] !== LAST) stored.push(LAST);
    const bmp = new Map<number, ImageBitmap>();
    const srcW = dir === "p" ? 500 : dir === "m" ? 854 : dir === "hd" ? 1280 : 1920;
    const srcH = dir === "p" ? 1080 : dir === "m" ? 480 : 1080;
    const outH = Math.round((outW * srcH) / srcW);
    canvas.width = outW;
    canvas.height = outH;

    let destroyed = false;
    let raf = 0;
    let shown = 0; // eased frame position (float)
    let target = 0;
    let lastDraw = "";
    let ready = false;
    const ac = new AbortController();

    const readTarget = () => {
      const lim = getScrollLimit();
      const p = lim > 0 ? Math.min(1, Math.max(0, window.scrollY / lim)) : 0;
      return p * LAST;
    };

    // Nearest stored frame at or below / above a float index.
    const lo = (f: number) => {
      let k = Math.min(stored.length - 1, Math.max(0, Math.floor(f / step)));
      while (k > 0 && stored[k] > f) k--;
      for (let j = k; j >= 0; j--) if (bmp.has(stored[j])) return stored[j];
      return -1;
    };
    const hi = (f: number) => {
      let k = Math.min(stored.length - 1, Math.max(0, Math.ceil(f / step)));
      while (k < stored.length - 1 && stored[k] < f) k++;
      for (let j = k; j < stored.length; j++) if (bmp.has(stored[j])) return stored[j];
      return -1;
    };

    const draw = () => {
      const a = lo(shown);
      const b = hi(shown);
      if (a < 0 && b < 0) return;
      const A = a < 0 ? b : a;
      const B = b < 0 ? a : b;
      const t = A === B ? 0 : Math.min(1, Math.max(0, (shown - A) / (B - A)));
      const key = A + ":" + B + ":" + Math.round(t * 24);
      if (key === lastDraw) return;
      lastDraw = key;
      ctx.globalAlpha = 1;
      ctx.drawImage(bmp.get(A)!, 0, 0, outW, outH);
      if (t > 0.02 && A !== B) {
        ctx.globalAlpha = t;
        ctx.drawImage(bmp.get(B)!, 0, 0, outW, outH);
        ctx.globalAlpha = 1;
      }
      canvas.dataset.target = String(Math.round(shown));
    };

    const loop = () => {
      raf = 0;
      if (destroyed) return;
      target = readTarget();
      const d = target - shown;
      // Ease toward the scroll target; close the gap fast when it is large.
      shown += Math.abs(d) < 0.02 ? d : d * (Math.abs(d) > 40 ? 0.5 : 0.3);
      draw();
      if (Math.abs(target - shown) > 0.02) raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (!raf && !destroyed) raf = requestAnimationFrame(loop);
    };

    // Loader: decode every stored frame, nearest the reader first.
    const pad = (n: number) => String(n + 1).padStart(4, "0");
    let pending = stored.slice();
    let inflight = 0;
    const MAXF = weak ? 4 : 6;
    const pump = () => {
      if (destroyed) return;
      const c = readTarget();
      while (inflight < MAXF && pending.length) {
        // pick the pending frame closest to the reader
        let bi = 0;
        let bd = Infinity;
        for (let i = 0; i < pending.length; i++) {
          const dd = Math.abs(pending[i] - c);
          if (dd < bd) {
            bd = dd;
            bi = i;
          }
          if (pending[i] > c + bd) break;
        }
        const fi = pending.splice(bi, 1)[0];
        inflight++;
        fetch(dir === "root" ? `/sequences/film-sharp-v1/frame_${pad(fi)}.webp` : `/sequences/inventor-story-481/${dir}/frame_${pad(fi)}.webp`, { signal: ac.signal })
          .then((r) => r.blob())
          .then((b) =>
            createImageBitmap(b, { resizeWidth: outW, resizeHeight: outH, resizeQuality: "high" }),
          )
          .then((im) => {
            if (destroyed) {
              im.close();
              return;
            }
            bmp.set(fi, im);
            if (!ready && bmp.size >= 3) {
              ready = true;
              onProgress?.(100);
              onReady?.();
            }
            lastDraw = "";
            wake();
          })
          .catch(() => {})
          .finally(() => {
            inflight--;
            pump();
          });
      }
    };

    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    pump();
    wake();
    return () => {
      destroyed = true;
      ac.abort();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      bmp.forEach((b) => b.close());
      bmp.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[1] overflow-clip pointer-events-none cinematic-stage-overlay"
      style={{ backgroundColor: "oklch(0.03 0.006 260)", contain: "layout paint style", touchAction: "pan-y" }}
    >
      {reduce ? (
        <img src={filmStill} alt="" className="absolute inset-0 h-full w-full object-cover select-none pointer-events-none" style={{ filter: "brightness(0.65) saturate(0.52)" }} />
      ) : (
        <canvas ref={ref} className="absolute inset-0 select-none pointer-events-none" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      )}
    </div>
  );
}
