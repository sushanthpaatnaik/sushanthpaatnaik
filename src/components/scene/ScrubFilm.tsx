import { useEffect, useRef, useState } from "react";
import { useSharedScroll } from "@/lib/shared-scroll";

/**
 * Touch film, scroll-scrubbed, HD (720p), in 5 segments. Segment 0 is the only
 * thing the loader waits for; segments 1..4 are fetched in order straight
 * after, ahead of the scroll. currentTime follows the scroll through the same
 * progress -> film-time map the desktop frames were cut with. If the visitor
 * gets ahead of what has arrived, the last loaded frame holds (no stall, no
 * jump) and the film catches up when the segment lands.
 */
const BASE = "/film/cut13t-seg";
const B = [0, 0.285, 0.5207, 0.6192, 0.899, 1]; // segment edges as film fractions
const N = 5;
const P = [0, 0.119, 0.247, 0.425, 0.619, 0.743, 0.84, 1];
const F = [0, 0.1374, 0.285, 0.3978, 0.521, 0.619, 0.899, 1];
const GATE_CAP_MS = 6000;
const toFilm = (s: number) => {
  const x = Math.max(0, Math.min(1, s));
  for (let i = 1; i < P.length; i++) if (x <= P[i]) return F[i - 1] + ((x - P[i - 1]) / (P[i] - P[i - 1])) * (F[i] - F[i - 1]);
  return 1;
};
const segOf = (f: number) => { for (let i = 0; i < N; i++) if (f < B[i + 1]) return i; return N - 1; };

interface Props { onReady?: () => void; onProgress?: (pct: number) => void; onFail?: () => void; tag: "p" | "h" }

export default function ScrubFilm({ onReady, onProgress, onFail, tag }: Props) {
  const { scrollYProgress } = useSharedScroll();
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const [srcs, setSrcs] = useState<(string | undefined)[]>(() => new Array(N).fill(undefined));
  const loadedRef = useRef<boolean[]>(new Array(N).fill(false));
  const shownRef = useRef(0);
  const readyRef = useRef(false);
  const [shown, setShown] = useState(0);

  const ready = () => { if (readyRef.current) return; readyRef.current = true; onProgress?.(100); onReady?.(); };

  useEffect(() => {
    const ctl = new AbortController();
    const urls: string[] = [];
    let dead = false;
    const cap = window.setTimeout(() => { ready(); }, GATE_CAP_MS);
    (async () => {
      for (let i = 0; i < N; i++) {
        try {
          const r = await fetch(`${BASE}/${tag}${i}.mp4`, { signal: ctl.signal });
          const total = Number(r.headers.get("content-length")) || 2_100_000;
          const rd = r.body!.getReader();
          const chunks: Uint8Array[] = [];
          let got = 0;
          for (;;) {
            const { done, value } = await rd.read();
            if (done) break;
            chunks.push(value); got += value.length;
            if (i === 0) onProgress?.(Math.min(99, Math.round((got / total) * 100)));
          }
          if (dead) return;
          const u = URL.createObjectURL(new Blob(chunks as BlobPart[], { type: "video/mp4" }));
          urls.push(u);
          loadedRef.current[i] = true;
          setSrcs((s) => { const n = s.slice(); n[i] = u; return n; });
          if (i === 0) window.clearTimeout(cap);
        } catch { return; }
      }
    })();
    return () => { dead = true; ctl.abort(); window.clearTimeout(cap); urls.forEach((u) => URL.revokeObjectURL(u)); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tag]);

  // Gate opens once segment 0 has decoded its first frame.
  useEffect(() => {
    const v = vids.current[0];
    if (!v || !srcs[0]) return;
    if (v.readyState >= 2) ready(); else v.addEventListener("loadeddata", ready, { once: true });
    const t = window.setTimeout(() => { if (v.readyState < 2) onFail?.(); else ready(); }, 3000);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [srcs[0]]);

  useEffect(() => {
    let raf = 0;
    const cur: number[] = new Array(N).fill(-1);
    let pending = 0, pendingSeg = -1, stuck = 0; void pendingSeg;
    const stats = ((window as any).__scrub = { seeks: 0, skipped: 0, holds: 0 });
    const tick = () => {
      const f = toFilm(scrollYProgress.get());
      let want = segOf(f);
      let show = want;
      while (show > 0 && !loadedRef.current[show]) show--; // hold last loaded
      if (show !== want) stats.holds++;
      if (show !== shownRef.current) { shownRef.current = show; setShown(show); }
      const v = vids.current[show];
      if (v && loadedRef.current[show]) {
        const local = Math.max(0, Math.min(v.duration || 1e9, (Math.min(f, B[show + 1]) - B[show]) * (v.duration / (B[show + 1] - B[show]) || 0)));
        const target = show === want ? local : (v.duration || 0) - 0.04;
        if (!v.seeking && Math.abs(target - cur[show]) > 0.01) {
          cur[show] = cur[show] < 0 ? target : cur[show] + (target - cur[show]) * 0.5;
          v.currentTime = cur[show]; stats.seeks++;
          if (!pending) { pending = performance.now(); pendingSeg = show; }
        } else if (v.seeking) stats.skipped++;
        // Fail-safe: a seek that never completes, or a video that does not
        // follow the playhead, means this device cannot scrub. Hand over to clips.
        if (v.seeking && pending && performance.now() - pending > 1500) { onFail?.(); return; }
        if (!v.seeking) pending = 0;
        if (!v.seeking && cur[show] >= 0 && Math.abs(v.currentTime - cur[show]) > 0.5 && ++stuck > 90) { onFail?.(); return; }
        if (Math.abs(v.currentTime - cur[show]) <= 0.5) stuck = 0;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [scrollYProgress]);

  return (
    <>
      {Array.from({ length: N }, (_, i) => (
        <video
          key={i}
          ref={(el) => { vids.current[i] = el; }}
          className="absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
          style={{ opacity: i === shown ? 1 : 0 }}
          src={srcs[i]}
          poster={`${BASE}/${tag}${i}.jpg`}
          muted playsInline preload="auto" disablePictureInPicture
        />
      ))}
    </>
  );
}
