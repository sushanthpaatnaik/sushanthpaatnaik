import { j as jsxRuntimeExports, m as motion } from "./vendor-motion-C5d5sAsP.js";
import { L as Link } from "./router-ltOCb1Dv.js";
import { C as CinematicPageShell, E as EditorialSection } from "./CinematicPageShell-CJoN31oN.js";
import { E as EvidenceBadge } from "./cinematic-BIObo3HE.js";
import { b as backdrop, e as evidenceGroups, s as stageMeta, a as stageExplainer } from "./story-03-material-BzfnrlzY.js";
import "./server-BjWEnvhn.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./Nav-C2KEKF3g.js";
import "./AmbientAtmosphere-DvgpoowE.js";
import "./CursorAura-ZaS4LJGX.js";
import "./SignatureMotif-UC3pmOEV.js";
const stageOrder = ["Commercial", "Pilot", "R&D"];
function StageRow({
  stage,
  index
}) {
  const meta = stageMeta[stage];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
    opacity: 0,
    y: 16
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true,
    amount: 0.4
  }, transition: {
    duration: 0.9,
    delay: index * 0.07,
    ease: [0.19, 1, 0.22, 1]
  }, className: "border-t border-foreground/[0.08] py-7 first:border-t-0 md:py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-baseline gap-x-4 gap-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-accent/80", children: meta.tone }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl md:text-2xl tracking-[-0.02em] text-foreground/95", children: stage }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/50", children: [
        meta.label,
        " · ",
        meta.sub
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 max-w-2xl text-[14.5px] md:text-[15px] leading-[1.7] text-foreground/70", children: stageExplainer[stage] })
  ] });
}
function EvidenceGroupBlock({
  index
}) {
  const group = evidenceGroups[index];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
    opacity: 0,
    y: 16
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true,
    amount: 0.35
  }, transition: {
    duration: 0.9,
    delay: index * 0.06,
    ease: [0.19, 1, 0.22, 1]
  }, className: "border-t border-foreground/[0.08] py-7 first:border-t-0 md:py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg md:text-xl tracking-[-0.015em] text-foreground/95", children: group.heading }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex flex-wrap gap-2", children: group.examples.map((ex) => /* @__PURE__ */ jsxRuntimeExports.jsx(EvidenceBadge, { stage: group.stage, label: ex }, ex)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 max-w-2xl text-[14.5px] md:text-[15px] leading-[1.7] text-foreground/70", children: group.explainer })
  ] });
}
function EvidenceStandardsPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(CinematicPageShell, { eyebrow: "Reference · How This Catalogue Is Labelled", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    "Evidence & development-stage",
    /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden md:inline" }),
    " standards."
  ] }), lead: "How every claim across the Innovations catalogue is graded, from bench formulation to field deployment, so a label's confidence level is never left to guesswork.", backdrop, overlay: 0.35, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(EditorialSection, { number: "01 · Development Stage", heading: "Three stages, one honest hierarchy.", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Every technology on the Innovations page carries one of three stage labels. Stage describes how far the work has moved from the lab bench toward the market, and nothing more." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "not-prose mt-2", children: stageOrder.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(StageRow, { stage: s, index: i }, s)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 text-[13.5px] leading-[1.7] text-foreground/55", children: "These three tiers map loosely, low to high, onto the engineering convention of Technology Readiness Level (TRL). No specific numeric TRL is assigned to any individual technology on this site, only the three-tier band above." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(EditorialSection, { number: "02 · Evidence Labels", heading: "What the status text under each stage means.", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Beside its stage, every technology also carries a short status phrase: the founder-authored text shown verbatim on its card. The phrases fall into four groups." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "not-prose mt-2", children: evidenceGroups.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(EvidenceGroupBlock, { index: i }, evidenceGroups[i].heading)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(EditorialSection, { number: "03 · Reading a Claim", heading: "Stage first, status second.", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Every numeric or technical claim on the Innovations page is paired with both labels. Read the stage first, which says how far along the technology is. Read the status second, which says what specifically has been validated, and where. Together they describe the confidence behind a number; neither one alone does." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "For per-technology detail beyond what's shown here, including specific patent-filing stage, write in through Engage." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "not-prose mt-24 mb-4 flex flex-col items-center gap-6 border-t border-foreground/[0.06] pt-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-foreground/40", children: "Continue" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        opacity: 0,
        y: 20
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true,
        amount: 0.5
      }, transition: {
        duration: 1,
        ease: [0.19, 1, 0.22, 1]
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/innovations", className: "group relative inline-flex items-center justify-center gap-3 px-8 py-4 md:px-10 md:py-5 bg-[var(--surface-raised)] border border-foreground/[0.10] rounded-sm transition-all duration-700 hover:border-foreground/25 hover:bg-[var(--surface-high)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative font-mono text-[11px] uppercase tracking-[0.35em] text-foreground/75 group-hover:text-foreground/90 transition-colors duration-700", children: "View the Innovations Catalogue" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative font-mono text-[10px] text-foreground/40 group-hover:text-foreground/60 transition-colors duration-700", children: "→" })
      ] }) })
    ] })
  ] });
}
export {
  EvidenceStandardsPage as component
};