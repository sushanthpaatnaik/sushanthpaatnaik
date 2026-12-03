import React, { useEffect, useRef } from "react";
import { CHAPTER_BANDS } from "./chapterBands";
import { getScrollLimit } from "@/lib/scroll-limit";

// A continuous timeline that follows scroll: one tick per chapter, real
// years only where the site states them. Updates by scroll event only.
const STOPS: { label: string; year?: string }[] = [
  { label: "Origin" },
  { label: "Early works", year: "2006" },
  { label: "Presidential awards", year: "2008" },
  { label: "Global stage", year: "2010" },
  { label: "Materials" },
  { label: "Industry" },
  { label: "Today", year: "2026" },
];

export default function JourneyTimeline() {
  const fill = useRef<HTMLDivElement>(null);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  useEffect(() => {
    let q = 0;
    const centres = CHAPTER_BANDS.map((b) => (b[0] + b[1]) / 2);
    const update = () => {
      q = 0;
      const lim = getScrollLimit();
      const p = lim > 0 ? Math.min(1, Math.max(0, window.scrollY / lim)) : 0;
      // Map progress to the timeline so each tick sits at its chapter centre.
      let t = 0;
      const n = centres.length - 1;
      for (let i = 0; i < n; i++) {
        if (p >= centres[i] && p <= centres[i + 1]) t = (i + (p - centres[i]) / (centres[i + 1] - centres[i])) / n;
        else if (p > centres[i + 1]) t = (i + 1) / n;
      }
      if (fill.current) fill.current.style.transform = `scaleX(${t})`;
      dots.current.forEach((d, i) => {
        if (!d) return;
        const on = t >= i / n - 1e-6;
        d.dataset.on = on ? "1" : "0";
        d.dataset.cur = Math.abs(t * n - i) < 0.5 ? "1" : "0";
      });
    };
    const onScroll = () => {
      if (!q) q = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(q);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-1/2 z-40 -translate-x-1/2 bottom-[76px] lg:bottom-5 w-[min(760px,86vw)]"
    >
      <style>{`
        .jt-dot{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.22);transition:background .4s,transform .4s,box-shadow .4s}
        .jt-dot[data-on="1"]{background:#69e7de}
        .jt-dot[data-cur="1"]{transform:scale(1.7);box-shadow:0 0 12px #69e7de}
        .jt-lab{font:500 9px/1.2 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.0);transition:color .4s;white-space:nowrap}
        .jt-dot[data-cur="1"]+.jt-lab{color:rgba(255,255,255,.8)}
        @media(min-width:1024px){.jt-lab{color:rgba(255,255,255,.34)}.jt-dot[data-cur="1"]+.jt-lab{color:rgba(255,255,255,.9)}}
      `}</style>
      <div className="relative flex justify-between">
        <div className="absolute left-[3px] right-[3px] top-[3px] h-px bg-white/15" />
        <div
          ref={fill}
          className="absolute left-[3px] right-[3px] top-[3px] h-px origin-left"
          style={{ background: "linear-gradient(90deg,#ffb86b,#69e7de)", transform: "scaleX(0)" }}
        />
        {STOPS.map((s, i) => (
          <div key={s.label} className="relative flex w-0 flex-col items-center gap-2">
            <span ref={(el) => (dots.current[i] = el)} className="jt-dot" data-on="0" data-cur="0" />
            <span className="jt-lab">
              {s.year ? s.year + " " : ""}
              <span className="hidden lg:inline">{s.label}</span>
              {!s.year && <span className="lg:hidden">{s.label}</span>}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
