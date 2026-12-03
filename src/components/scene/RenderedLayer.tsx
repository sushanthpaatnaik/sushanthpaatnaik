import React, { useEffect, useRef } from "react";
import { getScrollLimit } from "@/lib/scroll-limit";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import filmStill from "@/assets/film-still-origin.webp";
import { CHAPTER_BANDS, N_CHAPTERS } from "./chapterBands";

/**
 * Seven pre-rendered chapters, scrubbed by native scroll. Each chapter is a
 * short frame sequence; the last stretch of a chapter dissolves into the
 * first frame of the next, so the story reads as one continuous move.
 * Draws only on scroll or resize. Chapters load one ahead of the reader.
 */
const FRAMES = 80;
const W = 1280;
const H = 720;
const url = (c: number, i: number) => `/rendered/c${c}/f${String(i).padStart(4, "0")}.jpg`;

type Props = { onReady?: () => void; onProgress?: (pct: number) => void; lenisRef?: unknown };

export default function RenderedLayer({ onReady, onProgress }: Props) {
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
    canvas.width = W;
    canvas.height = H;
    const weak =
      window.matchMedia("(pointer: coarse)").matches ||
      (navigator.hardwareConcurrency || 8) <= 4;
    // Weak devices keep every second frame: half the memory, same motion.
    const step = weak ? 2 : 1;
    const imgs: (HTMLImageElement | null)[][] = Array.from({ length: N_CHAPTERS }, () =>
      new Array(FRAMES).fill(null),
    );
    const requested = new Array(N_CHAPTERS).fill(false);
    let destroyed = false;
    let queued = 0;
    let lastKey = "";
    let ready = false;

    const load = (c: number) => {
      if (c < 0 || c >= N_CHAPTERS || requested[c]) return;
      requested[c] = true;
      for (let i = 0; i < FRAMES; i += step) {
        const im = new Image();
        im.decoding = "async";
        im.onload = () => {
          imgs[c][i] = im;
          lastKey = "";
          if (!ready && c === 0 && i === 0) {
            ready = true;
            onProgress?.(100);
            onReady?.();
          }
          schedule();
        };
        im.src = url(c, i);
      }
    };

    const frameOf = (c: number, u: number) => {
      let i = Math.round(Math.min(1, Math.max(0, u)) * (FRAMES - 1));
      // Nearest loaded frame at or before i, else after.
      for (let k = i; k >= 0; k--) if (imgs[c][k]) return imgs[c][k];
      for (let k = i; k < FRAMES; k++) if (imgs[c][k]) return imgs[c][k];
      return null;
    };

    const render = () => {
      queued = 0;
      if (destroyed) return;
      const lim = getScrollLimit();
      const p = lim > 0 ? Math.min(1, Math.max(0, window.scrollY / lim)) : 0;
      const key = p.toFixed(5);
      if (key === lastKey) return;
      lastKey = key;
      let c = N_CHAPTERS - 1;
      for (let k = 0; k < N_CHAPTERS; k++) if (p < CHAPTER_BANDS[k][1]) { c = k; break; }
      const [a, b] = CHAPTER_BANDS[c];
      const u = (p - a) / (b - a);
      load(c);
      load(c + 1);
      load(c - 1);
      const cur = frameOf(c, u);
      if (cur) ctx.drawImage(cur, 0, 0, W, H);
      // Handoff: the last 18% of a chapter dissolves into the next one.
      const t = (u - 0.82) / 0.18;
      if (t > 0 && c < N_CHAPTERS - 1) {
        const nx = frameOf(c + 1, 0);
        if (nx) {
          ctx.globalAlpha = t * t * (3 - 2 * t);
          ctx.drawImage(nx, 0, 0, W, H);
          ctx.globalAlpha = 1;
        }
      }
      canvas.dataset.target = String(Math.round(p * 480));
    };
    const schedule = () => {
      if (!queued && !destroyed) queued = requestAnimationFrame(render);
    };
    load(0);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      destroyed = true;
      cancelAnimationFrame(queued);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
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
