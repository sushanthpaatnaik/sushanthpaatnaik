import { c as useScroll, j as jsxRuntimeExports, d as useTransform, m as motion, b as useReducedMotion } from "./vendor-motion-C5d5sAsP.js";
import { C as CHAPTER_BANDS, N as N_CHAPTERS } from "./index-DoV7u0CN.js";
import "./router-ltOCb1Dv.js";
import "./server-BjWEnvhn.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./award-pratibha-patil-BS9Zx7ox.js";
import "./Nav-C2KEKF3g.js";
const OV_A_IN = 0.065;
const OV_A_OUT = 0.049;
const c01A = (v) => Math.max(0, Math.min(1, v));
const eooA = (t) => 1 - Math.pow(1 - c01A(t), 5);
function atmoOp(sp, n) {
  const [bIn, bOut] = CHAPTER_BANDS[n];
  const W = bOut - bIn;
  const fadeIn = OV_A_IN * W;
  const fadeOut = OV_A_OUT * W;
  const fiStart = bIn - fadeIn;
  const foStart = bOut - fadeOut;
  if (n === 0) {
    if (sp <= foStart) return 1;
    if (sp <= bOut) return eooA(1 - (sp - foStart) / fadeOut);
    return 0;
  }
  if (n === N_CHAPTERS - 1) {
    if (sp <= fiStart) return 0;
    if (sp <= bIn) return eooA((sp - fiStart) / fadeIn);
    return 1;
  }
  if (sp <= fiStart) return 0;
  if (sp <= bIn) return eooA((sp - fiStart) / fadeIn);
  if (sp <= foStart) return 1;
  if (sp <= bOut) return eooA(1 - (sp - foStart) / fadeOut);
  return 0;
}
function ChapterLayer({
  scrollYProgress,
  idx,
  children
}) {
  const opacity = useTransform(scrollYProgress, (sp) => atmoOp(sp, idx));
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      "aria-hidden": true,
      style: { opacity },
      className: "absolute inset-0 will-change-[opacity]",
      children
    }
  );
}
function HexLattice({ opacity = 0.05 }) {
  const svg = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='28' height='32' viewBox='0 0 28 32'><g fill='none' stroke='%237fb3d5' stroke-width='0.6' stroke-opacity='0.55'><path d='M14 1 L27 8 L27 24 L14 31 L1 24 L1 8 Z'/></g></svg>";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "absolute inset-0 mix-blend-screen",
      style: {
        opacity,
        backgroundImage: `url("${svg}")`,
        backgroundSize: "28px 32px",
        maskImage: "radial-gradient(ellipse 60% 55% at 50% 50%, #000 25%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse 60% 55% at 50% 50%, #000 25%, transparent 80%)"
      }
    }
  );
}
function MeasurementRail({ side = "right" }) {
  const isRight = side === "right";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      className: "absolute inset-y-0 h-full opacity-40",
      style: { [isRight ? "right" : "left"]: 0, width: 36 },
      viewBox: "0 0 36 1000",
      preserveAspectRatio: "none",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "g",
        {
          stroke: "oklch(0.74 0.015 232 / 0.18)",
          strokeWidth: "0.6",
          fill: "none",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: isRight ? 24 : 12, y1: 0, x2: isRight ? 24 : 12, y2: 1e3 }),
            Array.from({ length: 40 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "line",
              {
                x1: isRight ? 20 : 8,
                x2: isRight ? 30 : 18,
                y1: i * 25,
                y2: i * 25,
                strokeOpacity: i % 4 === 0 ? 0.35 : 0.12
              },
              i
            ))
          ]
        }
      )
    }
  );
}
function OriginAtmosphere() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0",
        style: {
          background: "radial-gradient(ellipse 90% 70% at 50% 50%, oklch(0.06 0.012 232 / 0.30), transparent 80%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(HexLattice, { opacity: 0.03 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 mix-blend-screen",
        style: {
          background: "radial-gradient(ellipse 40% 80% at 22% 50%, oklch(0.52 0.04 232 / 0.05), transparent 70%), radial-gradient(ellipse 30% 70% at 78% 50%, oklch(0.50 0.05 50 / 0.04), transparent 75%)"
        }
      }
    )
  ] });
}
function MaterialAtmosphere() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(HexLattice, { opacity: 0.08 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 mix-blend-screen",
        style: {
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.55 0.05 200 / 0.05), transparent 70%)"
        }
      }
    )
  ] });
}
function IndustrialAtmosphere() {
  const reduce = useReducedMotion();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(MeasurementRail, { side: "right" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 mix-blend-screen",
        style: {
          background: "linear-gradient(180deg, transparent 44%, oklch(0.48 0.06 50 / 0.065) 76%, oklch(0.42 0.05 50 / 0.040) 100%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 mix-blend-screen",
        style: {
          background: "radial-gradient(ellipse 65% 55% at 54% 48%, oklch(0.62 0.018 220 / 0.055), transparent 72%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0",
        style: {
          background: "radial-gradient(ellipse 55% 38% at 38% 62%, oklch(0.18 0.010 232 / 0.08), transparent 68%)",
          filter: "blur(32px)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "absolute mix-blend-screen",
        style: {
          right: "8%",
          top: "22%",
          width: "44%",
          height: "42%",
          background: "radial-gradient(ellipse 80% 70% at 60% 45%, oklch(0.76 0.010 215 / 0.09), transparent 72%)"
        },
        animate: reduce ? void 0 : { opacity: [0.6, 0.86, 0.68, 0.94, 0.6] },
        transition: { duration: 18, repeat: Infinity, ease: "easeInOut" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "absolute mix-blend-screen",
        style: {
          left: 0,
          top: 0,
          width: "40%",
          height: "38%",
          background: "radial-gradient(ellipse 70% 60% at 28% 32%, oklch(0.60 0.018 220 / 0.072), transparent 78%)"
        },
        animate: reduce ? void 0 : { opacity: [0.5, 0.82, 0.5] },
        transition: { duration: 13, repeat: Infinity, ease: "easeInOut" }
      }
    )
  ] });
}
function PresidentialAtmosphere() {
  const reduce = useReducedMotion();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "absolute inset-0 mix-blend-screen",
        style: {
          background: "radial-gradient(ellipse 58% 50% at 65% 52%, oklch(0.28 0.018 232 / 0.07), transparent 72%), radial-gradient(ellipse 36% 56% at 80% 36%, oklch(0.22 0.012 240 / 0.05), transparent 68%)"
        },
        animate: reduce ? void 0 : { opacity: [0.68, 1, 0.68] },
        transition: { duration: 12, repeat: Infinity, ease: "easeInOut" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0",
        style: {
          background: "radial-gradient(ellipse 42% 34% at 70% 56%, oklch(0.18 0.014 236 / 0.06), transparent 70%)",
          filter: "blur(42px)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0",
        style: {
          background: "radial-gradient(ellipse 68% 58% at 50% 54%, transparent 0%, oklch(0.008 0.002 252 / 0.20) 100%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 mix-blend-screen",
        style: {
          background: "radial-gradient(ellipse 44% 38% at 50% 52%, oklch(0.52 0.018 45 / 0.045), transparent 70%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 opacity-[0.038] mix-blend-overlay",
        style: {
          backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='p'><feTurbulence type='fractalNoise' baseFrequency='0.62' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.60  0 0 0 0 0.66  0 0 0 0 0.78  0 0 0 0 0.9 0'/></filter><rect width='100%' height='100%' filter='url(%23p)'/></svg>")`
        }
      }
    )
  ] });
}
function GlobalAtmosphere() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0",
        style: {
          background: "radial-gradient(ellipse 90% 70% at 50% 50%, oklch(0.06 0.012 232 / 0.30), transparent 80%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 mix-blend-screen",
        style: {
          background: "radial-gradient(ellipse 46% 60% at 32% 48%, oklch(0.50 0.04 232 / 0.045), transparent 72%)"
        }
      }
    )
  ] });
}
function FutureAtmosphere() {
  const reduce = useReducedMotion();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-x-0 top-0 h-[55%]",
        style: {
          background: "linear-gradient(180deg, oklch(0.06 0.014 250 / 0.42) 0%, oklch(0.06 0.012 246 / 0.16) 60%, transparent 100%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 mix-blend-screen",
        style: {
          background: "linear-gradient(180deg, transparent 26%, oklch(0.62 0.030 232 / 0.09) 44%, oklch(0.58 0.026 228 / 0.05) 56%, transparent 72%)",
          filter: "blur(28px)"
        }
      }
    ),
    !reduce && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "absolute inset-0 mix-blend-screen",
        style: {
          background: "radial-gradient(ellipse 70% 40% at 50% 46%, oklch(0.60 0.028 226 / 0.06), transparent 74%)"
        },
        animate: { opacity: [0.55, 1, 0.55] },
        transition: { duration: 17, repeat: Infinity, ease: "easeInOut" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 pointer-events-none",
        style: {
          background: "radial-gradient(ellipse 88% 82% at 50% 44%, transparent 46%, oklch(0.02 0.008 258 / 0.30) 100%)"
        }
      }
    )
  ] });
}
function ContinuityFloor() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 mix-blend-screen",
        style: {
          background: "radial-gradient(ellipse 70% 50% at 20% 30%, oklch(0.40 0.025 232 / 0.035), transparent 70%), radial-gradient(ellipse 60% 45% at 80% 70%, oklch(0.38 0.025 232 / 0.028), transparent 75%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-x-0 bottom-0 h-[34%]",
        style: {
          background: "linear-gradient(180deg, transparent, oklch(0.06 0.012 232 / 0.18) 60%, oklch(0.05 0.010 232 / 0.10) 100%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-x-0 bottom-[18%] h-px",
        style: {
          background: "linear-gradient(90deg, transparent, oklch(0.78 0.02 232 / 0.08) 50%, transparent)"
        }
      }
    )
  ] });
}
function ChapterAtmosphere() {
  const { scrollYProgress } = useScroll();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "aria-hidden": true,
      className: "pointer-events-none fixed inset-0 z-[2] overflow-clip",
      style: { contain: "layout paint style" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ContinuityFloor, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterLayer, { scrollYProgress, idx: 0, children: /* @__PURE__ */ jsxRuntimeExports.jsx(OriginAtmosphere, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterLayer, { scrollYProgress, idx: 1, children: /* @__PURE__ */ jsxRuntimeExports.jsx(OriginAtmosphere, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterLayer, { scrollYProgress, idx: 2, children: /* @__PURE__ */ jsxRuntimeExports.jsx(PresidentialAtmosphere, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterLayer, { scrollYProgress, idx: 3, children: /* @__PURE__ */ jsxRuntimeExports.jsx(GlobalAtmosphere, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterLayer, { scrollYProgress, idx: 4, children: /* @__PURE__ */ jsxRuntimeExports.jsx(MaterialAtmosphere, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterLayer, { scrollYProgress, idx: 5, children: /* @__PURE__ */ jsxRuntimeExports.jsx(IndustrialAtmosphere, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterLayer, { scrollYProgress, idx: 6, children: /* @__PURE__ */ jsxRuntimeExports.jsx(FutureAtmosphere, {}) })
      ]
    }
  );
}
export {
  ChapterAtmosphere as default
};