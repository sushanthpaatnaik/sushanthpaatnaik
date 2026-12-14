import { r as reactExports, d as useTransform, j as jsxRuntimeExports, m as motion, c as useScroll } from "./vendor-motion-C5d5sAsP.js";
import { u as useChapterPhase, H as HOME_CHAPTER_IDS } from "./index-DoV7u0CN.js";
import "./router-ltOCb1Dv.js";
import "./server-BjWEnvhn.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./award-pratibha-patil-BS9Zx7ox.js";
import "./Nav-C2KEKF3g.js";
const PHASE_INDICES = [0, 1, 2, 3, 4, 5, 6];
const HUE_BY_PHASE = [0, 0, 38, 8, -18, -8, 22];
const SAT_BY_PHASE = [1, 1, 0.6, 0.85, 1.05, 1, 1.05];
const SAFE_ZONE = { left: 22, right: 78, top: 22, bottom: 78 };
function randomOutsideSafeZone() {
  for (let attempt = 0; attempt < 12; attempt++) {
    const left2 = Math.random() * 100;
    const top = Math.random() * 100;
    const inSafeZone = left2 > SAFE_ZONE.left && left2 < SAFE_ZONE.right && top > SAFE_ZONE.top && top < SAFE_ZONE.bottom;
    if (!inSafeZone) return { left: left2, top };
  }
  const left = Math.random() < 0.5 ? Math.random() * SAFE_ZONE.left : SAFE_ZONE.right + Math.random() * (100 - SAFE_ZONE.right);
  return { left, top: Math.random() * 100 };
}
function ParticleField({
  progress,
  phase,
  opacityStops = [0.36, 0.31, 0.28, 0.24, 0.21, 0.17, 0.1],
  count = 13,
  primaryColor = "oklch(0.81 0.1 235)",
  accentColor = "oklch(0.63 0.1 75)"
}) {
  const [isMobile, setIsMobile] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 768px)");
    const apply = () => setIsMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  const effectiveCount = isMobile ? Math.max(8, Math.round(count * 0.55)) : count;
  const particles = reactExports.useMemo(
    () => Array.from({ length: effectiveCount }, (_, index) => {
      const { left, top } = randomOutsideSafeZone();
      return {
        id: index,
        left,
        top,
        size: 1 + Math.random() * 2,
        blur: 1 + Math.random() * 2.5,
        delay: Math.random() * 14,
        duration: (isMobile ? 36 : 24) + Math.random() * (isMobile ? 28 : 30),
        accent: index % 3 === 0
      };
    }),
    [effectiveCount, isMobile]
  );
  const stops = reactExports.useMemo(
    () => Array.from({ length: opacityStops.length }, (_, i) => i / (opacityStops.length - 1)),
    [opacityStops.length]
  );
  const y = useTransform(progress, [0, 1], [0, -80]);
  const opacity = useTransform(progress, stops, opacityStops);
  const phaseHue = useTransform(phase ?? progress, PHASE_INDICES, HUE_BY_PHASE);
  const phaseSat = useTransform(phase ?? progress, PHASE_INDICES, SAT_BY_PHASE);
  const filter = useTransform(
    [phaseHue, phaseSat],
    ([h, s]) => `hue-rotate(${h}deg) saturate(${s})`
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "absolute inset-0 will-change-transform",
      style: { y, opacity, filter: phase ? filter : void 0 },
      children: [
        particles.map((particle) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "absolute rounded-full",
            style: {
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: 0.32,
              filter: `blur(${particle.blur}px)`,
              background: particle.accent ? accentColor : primaryColor,
              boxShadow: particle.accent ? "0 0 10px oklch(0.63 0.1 75 / 0.35)" : "0 0 10px oklch(0.71 0.13 240 / 0.32)",
              animation: `atmosDrift ${particle.duration}s ease-in-out ${particle.delay}s infinite alternate`
            }
          },
          particle.id
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @keyframes atmosDrift {
          0% { transform: translate3d(0, 0, 1px); opacity: 0.16; }
          50% { transform: translate3d(8px, -14px, 1px); opacity: 0.36; }
          100% { transform: translate3d(-6px, -22px, 1px); opacity: 0.2; }
        }
      ` })
      ]
    }
  );
}
function SceneDecorations() {
  const { scrollYProgress } = useScroll();
  const phase = useChapterPhase(HOME_CHAPTER_IDS);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "aria-hidden": true,
      className: "fixed inset-0 z-[2] overflow-clip pointer-events-none",
      style: { contain: "layout paint style", touchAction: "pan-y" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ParticleField, { progress: scrollYProgress, phase })
    }
  );
}
export {
  SceneDecorations as default
};