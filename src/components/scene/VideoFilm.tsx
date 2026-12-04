import { useEffect, useRef, useState } from "react";
import { N_CHAPTERS, getChapterFromProgress } from "./chapterBands";
import { useSharedScroll } from "@/lib/shared-scroll";

/**
 * Touch-device film: one short muted MP4 per chapter, played by the browser on
 * its own clock (hardware decode), not scrubbed by scroll. Scrolling only
 * decides which chapter is active, so nothing is fetched, decoded or painted
 * per scroll step. The colour treatment is baked into the clips.
 */
const BASE = "/film/cut13c-clips";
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

  const ready = () => {
    if (readyRef.current) return;
    readyRef.current = true;
    onProgress?.(100);
    onReady?.();
  };

  useEffect(() => {
    const t = window.setTimeout(ready, 2500);
    onProgress?.(30);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
            src={near ? `${BASE}/${tag}${i}.mp4` : undefined}
            poster={`${BASE}/${tag}${i}.jpg`}
            muted
            playsInline
            preload={near ? "auto" : "none"}
            disablePictureInPicture
            onLoadedData={i === 0 ? ready : undefined}
            // Hold the last frame; the chapter text keeps the scene.
            onEnded={(e) => e.currentTarget.pause()}
          />
        );
      })}
    </>
  );
}
