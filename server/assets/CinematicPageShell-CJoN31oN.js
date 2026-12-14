import { r as reactExports, j as jsxRuntimeExports, m as motion } from "./vendor-motion-C5d5sAsP.js";
import { N as Nav } from "./Nav-C2KEKF3g.js";
import AmbientAtmosphere from "./AmbientAtmosphere-DvgpoowE.js";
import CursorAura from "./CursorAura-ZaS4LJGX.js";
import { S as SignatureMotif } from "./SignatureMotif-UC3pmOEV.js";
function CinematicPageShell({
  eyebrow,
  title,
  lead,
  backdrop,
  backdropLight,
  overlay = 0.78,
  contentPb = "pb-32 md:pb-40",
  children
}) {
  const [isTouch, setIsTouch] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);
  const [isLight, setIsLight] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const el = document.documentElement;
    const update = () => setIsLight(el.dataset.theme === "light");
    update();
    const mo = new MutationObserver(update);
    mo.observe(el, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  const wash = isLight ? Math.min(overlay, 0.32) : overlay;
  const lightPlate = isLight && backdropLight ? backdropLight : void 0;
  const plateSrc = lightPlate ?? backdrop;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-screen bg-background text-foreground noise overflow-x-clip", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "aria-hidden": true, className: "pointer-events-none fixed inset-0 z-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0",
          style: {
            backgroundImage: `url("${plateSrc}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: lightPlate ? "none" : "var(--plate-filter)",
            transform: "scale(1.10) translateZ(0)",
            willChange: "transform"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0",
          style: {
            backgroundImage: `url("${plateSrc}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: lightPlate ? "blur(30px)" : "var(--plate-haze-filter)",
            transform: "scale(1.16)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, #000 85%)",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, #000 85%)",
            opacity: "var(--plate-haze-opacity)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0",
          style: {
            background: `linear-gradient(180deg, color-mix(in oklab, var(--plate-ink-top) max(${(wash + 0.06) * 100}%, var(--plate-wash-min)) , transparent) 0%, color-mix(in oklab, var(--plate-ink) max(${wash * 100}%, var(--plate-wash-min)), transparent) 45%, color-mix(in oklab, var(--plate-ink) max(${(wash + 0.04) * 100}%, var(--plate-wash-min)), transparent) 100%)`
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0",
          style: { background: "var(--plate-rim)", mixBlendMode: "var(--plate-blend)" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0",
          style: { background: "var(--plate-depth)", mixBlendMode: "var(--plate-blend)" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "absolute inset-0",
          style: { background: "var(--plate-breath)", mixBlendMode: "var(--plate-blend)" },
          animate: isTouch ? void 0 : { opacity: [0.55, 1, 0.55] },
          transition: isTouch ? void 0 : { duration: 26, repeat: Infinity, ease: "easeInOut" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: { background: "var(--plate-vignette)" } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-[-90px] bottom-[-80px] hidden md:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SignatureMotif, { variant: "watermark" }) })
    ] }),
    !isTouch && /* @__PURE__ */ jsxRuntimeExports.jsx(AmbientAtmosphere, {}),
    !isTouch && /* @__PURE__ */ jsxRuntimeExports.jsx(CursorAura, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Nav, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { id: "main", className: "relative z-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-5 sm:px-6 pt-36 md:pt-44 pb-14 md:pb-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-4xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 1.1, ease: [0.19, 1, 0.22, 1] },
            className: "shell-eyebrow text-[10px] uppercase tracking-[0.45em] text-foreground/55",
            children: eyebrow
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.h1,
          {
            initial: { opacity: 0, y: 28, filter: "blur(12px)" },
            animate: { opacity: 1, y: 0, filter: "blur(0px)" },
            transition: { duration: 1.3, delay: 0.1, ease: [0.19, 1, 0.22, 1] },
            className: "mt-6 font-display text-[clamp(2.4rem,8vw,5.5rem)] leading-[0.98] tracking-[-0.04em] text-gradient",
            children: title
          }
        ),
        lead && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 1.2, delay: 0.28, ease: [0.19, 1, 0.22, 1] },
            className: "mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-foreground/75",
            children: lead
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `px-5 sm:px-6 ${contentPb}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-4xl", children }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "relative z-10 border-t border-foreground/[0.06] px-5 sm:px-6 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-4xl flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.4em] text-muted-foreground/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Sushanth Paatnaik · India → World" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "mailto:info@sushanthpaatnaik.com",
            className: "inline-flex min-h-6 items-center hover:text-foreground/80 transition-colors",
            children: "info@sushanthpaatnaik.com"
          }
        )
      ] }) })
    ] })
  ] });
}
function EditorialSection({
  number,
  heading,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.section,
    {
      initial: { opacity: 0, y: 28 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-80px 0px -80px 0px" },
      transition: { duration: 1.1, ease: [0.19, 1, 0.22, 1] },
      className: "border-t border-foreground/[0.07] pt-7 md:pt-10 mt-10 md:mt-14 first:mt-0 first:border-t-0 first:pt-0",
      children: [
        number && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground/55", children: number }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 font-display text-2xl md:text-3xl tracking-[-0.02em] text-foreground/95", children: heading }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 space-y-5 text-[15px] md:text-base leading-relaxed text-foreground/75", children })
      ]
    }
  );
}
export {
  CinematicPageShell as C,
  EditorialSection as E
};