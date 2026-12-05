import { useEffect, useRef, useState } from "react";
import { useSharedScroll } from "@/lib/shared-scroll";

/**
 * Touch film, scroll-scrubbed: one all-intra MP4 (every frame a keyframe, so a
 * seek is exact and cheap), fully fetched as a blob before scroll unlocks,
 * then currentTime follows the scroll position through the same
 * progress -> film-time map the desktop frame set was cut with.
 */
const BASE = "/film/cut13s-scrub";
const DUR = 38.6;
const P = [0, 0.119, 0.247, 0.425, 0.619, 0.743, 0.84, 1];
const F = [0, 0.1374, 0.285, 0.3978, 0.521, 0.619, 0.899, 1];
const toFilm = (s: number) => {
  const x = Math.max(0, Math.min(1, s));
  for (let i = 1; i < P.length; i++) if (x <= P[i]) return F[i - 1] + ((x - P[i - 1]) / (P[i] - P[i - 1])) * (F[i] - F[i - 1]);
  return 1;
};

interface Props { onReady?: () => void; onProgress?: (pct: number) => void; tag: "p" | "h" }

export default function ScrubFilm({ onReady, onProgress, tag }: Props) {
  const { scrollYProgress } = useSharedScroll();
  const vid = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | undefined>();
  const readyRef = useRef(false);

  useEffect(() => {
    const ready = () => { if (readyRef.current) return; readyRef.current = true; onProgress?.(100); onReady?.(); };
    const ctl = new AbortController();
    let url = "";
    let dead = false;
    const cap = window.setTimeout(() => { ctl.abort(); setSrc(`${BASE}/${tag}.mp4`); ready(); }, 15000);
    (async () => {
      try {
        const r = await fetch(`${BASE}/${tag}.mp4`, { signal: ctl.signal });
        const total = Number(r.headers.get("content-length")) || 12_000_000;
        const rd = r.body!.getReader();
        const chunks: Uint8Array[] = [];
        let got = 0;
        for (;;) {
          const { done, value } = await rd.read();
          if (done) break;
          chunks.push(value); got += value.length;
          onProgress?.(Math.min(99, Math.round((got / total) * 100)));
        }
        if (dead) return;
        url = URL.createObjectURL(new Blob(chunks as BlobPart[], { type: "video/mp4" }));
        window.clearTimeout(cap);
        setSrc(url);
      } catch { /* cap fallback handles it */ }
    })();
    return () => { dead = true; ctl.abort(); window.clearTimeout(cap); if (url) URL.revokeObjectURL(url); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tag]);

  useEffect(() => {
    const v = vid.current;
    if (!v || !src) return;
    let raf = 0;
    let cur = -1;
    const stats = ((window as any).__scrub = { seeks: 0, skipped: 0, lastT: 0 });
    const tick = () => {
      const target = toFilm(scrollYProgress.get()) * (v.duration || DUR);
      if (!v.seeking && Math.abs(target - cur) > 0.01) {
        // ease toward the target so a fast flick does not jump a whole scene
        cur = cur < 0 ? target : cur + (target - cur) * 0.5;
        v.currentTime = cur; stats.seeks++; stats.lastT = cur;
      } else if (v.seeking) stats.skipped++;
      raf = requestAnimationFrame(tick);
    };
    const first = () => { if (!readyRef.current) { readyRef.current = true; onProgress?.(100); onReady?.(); } };
    if (v.readyState >= 2) first(); else v.addEventListener("loadeddata", first, { once: true });
    window.setTimeout(first, 2500);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, scrollYProgress]);

  return (
    <video
      ref={vid}
      className="absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
      src={src}
      poster={`${BASE}/${tag}.jpg`}
      muted playsInline preload="auto" disablePictureInPicture
    />
  );
}
