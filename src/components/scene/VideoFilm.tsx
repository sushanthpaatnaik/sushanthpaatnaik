import { useEffect, useRef, useState } from "react";
import { N_CHAPTERS, getChapterFromProgress } from "./chapterBands";
import { useSharedScroll } from "@/lib/shared-scroll";

/**
 * Touch-device film: one short muted MP4 per chapter, played by the browser on
 * its own clock (hardware decode), not scrubbed by scroll. Scrolling only
 * decides which chapter is active, so nothing is fetched, decoded or painted
 * per scroll step. The colour treatment is baked into the clips.
 */
const BASE = "/film/cut13g-clips";
// Page chapter (CHAPTER_BANDS index) -> film clip. Two page chapters can share
// a clip; the clip then keeps playing across the hand-over instead of restarting.
const CLIP_OF_CHAPTER = [0, 0, 1, 1, 2, 3, 4] as const;
const N_CLIPS = 5;

interface Props {
  onReady?: () => void;
  onProgress?: (pct: number) => void;
  tag: "p" | "h";
}

export default function VideoFilm({ onReady, onProgress, tag }: Props) {
  const { scrollYProgress } = useSharedScroll();
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const activeRef = useRef(-1);
  const readyRef = useRef(false);
  // Blob URLs once a clip is fully downloaded: playback then never waits on
  // the network. Until (or unless) a clip is in, its plain URL is the fallback.
  const [blobs, setBlobs] = useState<Record<number, string>>({});
  // Plain network URLs are only used after the preload gave up (cap), so the
  // preload never competes with a second download of the same clip.
  const [capped, setCapped] = useState(false);

  const ready = () => {
    if (readyRef.current) return;
    readyRef.current = true;
    onProgress?.(100);
    onReady?.();
  };

  // Preload every clip before the loader lets go of scroll. Progress is real
  // bytes. Hard cap: after CAP_MS the page opens anyway and any clip that is
  // not in yet streams from the network like a normal video.
  useEffect(() => {
    const CAP_MS = 12_000;
    const EST = 1_000_000;
    const loaded = new Array(N_CLIPS).fill(0);
    const total = new Array(N_CLIPS).fill(EST);
    const made: string[] = [];
    let dead = false;
    const ctl = new AbortController();
    const report = () => {
      const l = loaded.reduce((a, b) => a + b, 0);
      const t = total.reduce((a, b) => a + b, 0);
      onProgress?.(Math.min(99, Math.round((l / t) * 100)));
    };
    const cap = window.setTimeout(() => { ctl.abort(); setCapped(true); ready(); }, CAP_MS);
    const one = async (i: number) => {
      try {
        const r = await fetch(`${BASE}/${tag}${i}.mp4`, { signal: ctl.signal });
        const len = Number(r.headers.get("content-length")) || 0;
        if (len) total[i] = len;
        const chunks: Uint8Array[] = [];
        const rd = r.body!.getReader();
        for (;;) {
          const { done, value } = await rd.read();
          if (done) break;
          chunks.push(value);
          loaded[i] += value.length;
          report();
        }
        if (dead) return;
        const url = URL.createObjectURL(new Blob(chunks as BlobPart[], { type: "video/mp4" }));
        made.push(url);
        total[i] = loaded[i];
        setBlobs((b) => ({ ...b, [i]: url }));
      } catch { /* aborted or failed: network src stays as the fallback */ }
    };
    onProgress?.(1);
    Promise.all(Array.from({ length: N_CLIPS }, (_, i) => one(i))).then(() => {
      window.clearTimeout(cap);
      // let the first clip decode its first frame before the page opens
      const v = vids.current[0];
      if (!v || v.readyState >= 2) { ready(); return; }
      v.addEventListener("loadeddata", ready, { once: true });
      window.setTimeout(ready, 1500);
    });
    return () => {
      dead = true; ctl.abort(); window.clearTimeout(cap);
      made.forEach((u) => URL.revokeObjectURL(u));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tag]);

  useEffect(() => {
    const pick = () => {
      const ch = Math.min(N_CHAPTERS - 1, Math.max(0, getChapterFromProgress(scrollYProgress.get())));
      const c = CLIP_OF_CHAPTER[ch];
      if (c !== activeRef.current) { activeRef.current = c; setActive(c); }
    };
    pick();
    return scrollYProgress.on("change", pick);
  }, [scrollYProgress]);

  // Play the active clip from its start; pause the rest once faded out.
  useEffect(() => {
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === active) {
        try { v.currentTime = 0; } catch { /* not seekable yet */ }
        const p = v.play();
        if (p && p.catch) p.catch(() => { /* autoplay blocked: poster stays */ });
      } else {
        window.setTimeout(() => { if (activeRef.current !== i) v.pause(); }, 700);
      }
    });
  }, [active]);

  return (
    <>
      {Array.from({ length: N_CLIPS }, (_, i) => {
        const near = Math.abs(i - active) <= 1;
        return (
          <video
            key={i}
            ref={(el) => { vids.current[i] = el; }}
            className="absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
            style={{
              opacity: i === active ? 1 : 0,
              transition: "opacity 600ms ease",
              willChange: "opacity",
            }}
            src={near ? (blobs[i] ?? (capped ? `${BASE}/${tag}${i}.mp4` : undefined)) : undefined}
            poster={`${BASE}/${tag}${i}.jpg`}
            muted
            playsInline
            preload={near ? "auto" : "none"}
            disablePictureInPicture
            // Hold the last frame; the chapter text keeps the scene.
            onEnded={(e) => e.currentTarget.pause()}
          />
        );
      })}
    </>
  );
}
