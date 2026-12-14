import { b as useReducedMotion, j as jsxRuntimeExports, m as motion } from "./vendor-motion-C5d5sAsP.js";
function SignatureMotif({
  variant = "watermark",
  className = ""
}) {
  const reduce = useReducedMotion();
  const size = variant === "watermark" ? 360 : 22;
  const baseOpacity = variant === "watermark" ? 0.07 : 0.55;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.svg,
    {
      "aria-hidden": true,
      width: size,
      height: size,
      viewBox: "-50 -50 100 100",
      className,
      style: { opacity: baseOpacity },
      animate: reduce ? void 0 : { rotate: 360 },
      transition: reduce ? void 0 : { duration: variant === "watermark" ? 240 : 90, repeat: Infinity, ease: "linear" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("radialGradient", { id: `sig-fade-${variant}`, cx: "50%", cy: "50%", r: "50%", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "white", stopOpacity: "1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "70%", stopColor: "white", stopOpacity: "0.6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "white", stopOpacity: "0" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("mask", { id: `sig-mask-${variant}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "-50", y: "-50", width: "100", height: "100", fill: `url(#sig-fade-${variant})` }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "g",
          {
            mask: `url(#sig-mask-${variant})`,
            fill: "none",
            stroke: "oklch(0.82 0.03 232 / 0.55)",
            strokeWidth: variant === "watermark" ? 0.16 : 0.6,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "0", cy: "0", rx: "44", ry: "18" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("g", { transform: "rotate(60)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "0", cy: "0", rx: "44", ry: "18" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("g", { transform: "rotate(-60)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "0", cy: "0", rx: "44", ry: "18" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "0", cy: "0", r: "2.2", fill: "oklch(0.86 0.02 232 / 0.55)", stroke: "none" })
            ]
          }
        )
      ]
    }
  );
}
export {
  SignatureMotif as S
};