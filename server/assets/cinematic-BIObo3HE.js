import { j as jsxRuntimeExports, m as motion } from "./vendor-motion-C5d5sAsP.js";
const EASE_CINEMATIC = [0.19, 1, 0.22, 1];
const DUR_REVEAL = 1.15;
function AtmosphericWash() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "aria-hidden": true,
      className: "atmosphere-wash pointer-events-none fixed inset-0 z-0"
    }
  );
}
function StatsStrip({
  items,
  eyebrow,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `not-prose ${className}`, children: [
    eyebrow && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.p,
      {
        initial: { opacity: 0, y: 10 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.5 },
        transition: { duration: DUR_REVEAL, ease: EASE_CINEMATIC },
        className: "mb-5 font-mono text-[10px] uppercase tracking-[0.4em] text-accent/80",
        children: eyebrow
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-2 gap-px overflow-hidden rounded-md hairline md:grid-cols-4 shadow-[0_1px_2px_rgb(0_0_0/0.05),0_12px_32px_-16px_rgb(0_0_0/0.12)]",
        style: { background: "var(--surface-hairline)" },
        children: items.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 14 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.4 },
            transition: {
              duration: DUR_REVEAL,
              delay: i * 0.06,
              ease: EASE_CINEMATIC
            },
            className: "surface-plate px-5 py-7 md:px-7 md:py-9 transition-colors duration-500 hover:bg-[var(--surface-plate)]",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl md:text-2xl tracking-[-0.02em] text-foreground/95", children: s.v }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 font-mono text-[10px] uppercase tracking-[0.34em] text-muted-foreground/60", children: s.l })
            ]
          },
          `${i}-${s.l}`
        ))
      }
    )
  ] });
}
const EVIDENCE_TIER = {
  Commercial: { icon: "◆", cls: "border-accent/20 bg-accent/[0.06] text-accent/75" },
  Pilot: { icon: "◈", cls: "border-foreground/[0.14] bg-transparent text-foreground/60" },
  "R&D": { icon: "◇", cls: "border-foreground/[0.08] bg-transparent text-foreground/40" }
};
function EvidenceBadge({
  stage,
  label,
  className = ""
}) {
  const tier = EVIDENCE_TIER[stage];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: `inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.28em] ${tier.cls} ${className}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-70", children: tier.icon }),
        label
      ]
    }
  );
}
export {
  AtmosphericWash as A,
  EvidenceBadge as E,
  StatsStrip as S
};