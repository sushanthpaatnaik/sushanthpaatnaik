import { useEffect, useRef } from "react";
import { useSharedScroll } from "@/lib/shared-scroll";

/**
 * Touch film for iOS Safari (and any device where video scrubbing is unsafe):
 * the laptop's approach, a frame sequence painted on a canvas by scroll
 * position. 481 WebP frames at 720 wide (portrait). The loader waits for the
 * first GATE frames only; the rest are fetched ahead of the playhead in a
 * sliding window and dropped behind it, so memory stays low. Plain Image
 * elements, 2D canvas, no OffscreenCanvas, no blobs, no ImageBitmap.
 */
const BASE = "/sequences/inventor-story-cut13s";
const N = 481;
const GATE = 90;            // frames the loader waits for (~1.8 MB)
const GATE_CAP_MS = 6000;
const AHEAD = 70;           // keep this many frames ahead of the playhead
const BEHIND = 16;
const CONC = 10;

interface Props { onReady?: () => void; onProgress?: (pct: number) => void; onFail?: () => void }

export default function FrameFilm({ onReady, onProgress, onFail }: Props) {
  const { scrollYProgress } = useSharedScroll();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) { onFail?.(); return; }
    const imgs: (HTMLImageElement | undefined)[] = new Array(N);
    const ok: boolean[] = new Array(N).fill(false);
    const busy: boolean[] = new Array(N).fill(false);
    let inflight = 0;
    let play = 0;
    let gateDone = false;
    let gateLoaded = 0;
    let lastDrawn = -1;
    let dead = false;
    let raf = 0;
    let errors = 0;

    const done = () => { if (gateDone) return; gateDone = true; onProgress?.(100); onReady?.(); };
    const cap = window.setTimeout(done, GATE_CAP_MS);

    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; lastDrawn = -1; }
    };

    const draw = (i: number) => {
      const im = imgs[i];
      if (!im || !ok[i]) return false;
      const cw = canvas.width, ch = canvas.height;
      const s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight);
      const dw = im.naturalWidth * s, dh = im.naturalHeight * s;
      ctx.drawImage(im, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      return true;
    };

    const load = (i: number) => {
      if (ok[i] || busy[i] || i < 0 || i >= N) return;
      busy[i] = true; inflight++;
      const im = new Image();
      im.onload = () => {
        busy[i] = false; inflight--;
        if (dead) return;
        imgs[i] = im; ok[i] = true;
        if (i < GATE) { gateLoaded++; onProgress?.(Math.min(99, Math.round((gateLoaded / GATE) * 100))); if (gateLoaded >= GATE) { window.clearTimeout(cap); done(); } }
        pump();
      };
      im.onerror = () => {
        busy[i] = false; inflight--; errors++;
        if (errors > 20 && !gateDone) onFail?.();
        if (!dead) window.setTimeout(pump, 300);
      };
      im.decoding = "async";
      im.src = `${BASE}/f_${String(i).padStart(4, "0")}.webp`;
    };

    const pump = () => {
      if (dead) return;
      // gate frames first, then window around the playhead
      if (!gateDone) for (let i = 0; i < GATE && inflight < CONC; i++) load(i);
      const lo = Math.max(0, play - BEHIND), hi = Math.min(N - 1, play + AHEAD);
      // nearest-first so the frame under the playhead wins
      for (let d = 0; d <= AHEAD && inflight < CONC; d++) {
        if (play + d <= hi) load(play + d);
        if (inflight < CONC && d <= BEHIND && play - d >= lo) load(play - d);
      }
      // drop frames outside the window (never the gate set until the page is open)
      for (let i = 0; i < N; i++) if (ok[i] && (i < lo || i > hi) && gateDone) { ok[i] = false; imgs[i] = undefined; }
    };

    const tick = () => {
      fit();
      const idx = Math.max(0, Math.min(N - 1, Math.round(scrollYProgress.get() * (N - 1))));
      if (idx !== play) { play = idx; pump(); }
      // nearest loaded frame, preferring the one at the playhead
      let use = -1;
      for (let d = 0; d < N && use < 0; d++) {
        if (ok[idx - d]) use = idx - d; else if (ok[idx + d]) use = idx + d;
      }
      if (use >= 0 && use !== lastDrawn && draw(use)) lastDrawn = use;
      raf = requestAnimationFrame(tick);
    };

    pump();
    raf = requestAnimationFrame(tick);
    return () => { dead = true; window.clearTimeout(cap); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollYProgress]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full select-none pointer-events-none"
      style={{ display: "block" }}
    />
  );
}
