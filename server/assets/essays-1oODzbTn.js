import { j as jsxRuntimeExports, m as motion } from "./vendor-motion-C5d5sAsP.js";
import { e as essays, L as Link } from "./router-ltOCb1Dv.js";
import { N as Nav } from "./Nav-C2KEKF3g.js";
import { A as AtmosphericWash } from "./cinematic-BIObo3HE.js";
import "./server-BjWEnvhn.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function EssaysIndex() {
  const [lead, ...rest] = essays;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-screen bg-background text-foreground noise overflow-x-clip", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AtmosphericWash, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Nav, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { id: "main", className: "relative z-10 mx-auto max-w-[44rem] px-6 sm:px-8 pt-40 md:pt-56 pb-32 md:pb-44", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 8
      }, animate: {
        opacity: 1,
        y: 0
      }, transition: {
        duration: 1.2,
        ease: [0.19, 1, 0.22, 1]
      }, className: "flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground/55", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary/80", children: "ESSAYS" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Volume I · MMXXVI" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Essays ",
          String(essays.length).padStart(2, "0")
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "mt-14 md:mt-20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
          opacity: 0,
          y: 10
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 1,
          delay: 0.08,
          ease: [0.19, 1, 0.22, 1]
        }, className: "font-mono text-[10px] uppercase tracking-[0.5em] text-accent/75", children: "Editorial · Long-form" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.h1, { initial: {
          opacity: 0,
          y: 28,
          filter: "blur(10px)"
        }, animate: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)"
        }, transition: {
          duration: 1.5,
          delay: 0.18,
          ease: [0.19, 1, 0.22, 1]
        }, className: "mt-10 font-display text-[clamp(3rem,9vw,6rem)] leading-[0.96] tracking-[-0.045em] text-foreground/95", children: [
          "Notes from",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { className: "not-italic font-display italic text-foreground/70", children: "the workshop." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
          scaleX: 0,
          opacity: 0
        }, animate: {
          scaleX: 1,
          opacity: 1
        }, transition: {
          duration: 1.6,
          delay: 0.4,
          ease: [0.19, 1, 0.22, 1]
        }, className: "mt-16 h-px w-16 origin-left bg-foreground/20" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
          opacity: 0,
          y: 16
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 1.3,
          delay: 0.46,
          ease: [0.19, 1, 0.22, 1]
        }, className: "mt-10 max-w-[34rem] font-display text-[19px] md:text-[22px] leading-[1.55] tracking-[-0.005em] text-foreground/70", children: "Occasional notes on deep-tech, graphene, and building for one specific person at a time." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
          opacity: 0
        }, animate: {
          opacity: 1
        }, transition: {
          duration: 1.4,
          delay: 0.7
        }, className: "mt-8 font-mono text-[10px] uppercase tracking-[0.45em] text-muted-foreground/45", children: "Filed in the order they were written. Read in the order you wish." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.section, { initial: {
        opacity: 0,
        y: 30
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true,
        amount: 0.25
      }, transition: {
        duration: 1.3,
        ease: [0.19, 1, 0.22, 1]
      }, className: "mt-40 md:mt-56", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.5em] text-accent/75", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-8 bg-accent/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "The Lead Essay" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/essays/$slug", params: {
          slug: lead.slug
        }, className: "group mt-12 block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[10px] uppercase tracking-[0.45em] text-muted-foreground/55", children: [
            "№ ",
            lead.number,
            " · ",
            lead.date,
            " · ",
            lead.readTime
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-7 font-display text-4xl md:text-[3.5rem] leading-[1.02] tracking-[-0.035em] text-foreground/95 transition-colors duration-700 group-hover:text-foreground", children: lead.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("figure", { className: "mt-14 md:mt-16", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display italic text-2xl md:text-[2rem] leading-[1.35] tracking-[-0.012em] text-foreground/85", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "mr-2 text-accent/60", children: "“" }),
              lead.pull,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "ml-1 text-accent/60", children: "”" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("figcaption", { className: "mt-7 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.45em] text-muted-foreground/50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-6 bg-foreground/20" }),
              "Sushanth Paatnaik"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-14 max-w-[34rem] text-[15px] leading-[1.8] text-foreground/60 md:text-[16px]", children: lead.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-12 font-mono text-[10px] uppercase tracking-[0.5em] text-foreground/55 transition-colors duration-500 group-hover:text-accent", children: "Read the essay  —→" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-44 md:mt-56", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground/55", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "The Register" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground/40", children: [
            String(rest.length).padStart(2, "0"),
            " entries · chronological"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "mt-14 md:mt-20 flex flex-col", children: [
          rest.map((essay, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.li, { initial: {
            opacity: 0,
            y: 22
          }, whileInView: {
            opacity: 1,
            y: 0
          }, viewport: {
            once: true,
            amount: 0.4
          }, transition: {
            duration: 1.1,
            delay: i * 0.08,
            ease: [0.19, 1, 0.22, 1]
          }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/essays/$slug", params: {
            slug: essay.slug
          }, className: "group grid grid-cols-[3rem_1fr] md:grid-cols-[4.5rem_1fr] gap-8 md:gap-14 border-t border-foreground/[0.08] py-14 md:py-20 transition-colors duration-700 hover:border-foreground/25", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-2 font-display text-3xl md:text-[2.75rem] font-extralight tracking-[-0.02em] text-foreground/25 transition-colors duration-500 group-hover:text-accent/75", children: essay.number }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[10px] uppercase tracking-[0.45em] text-muted-foreground/50", children: [
                essay.date,
                " · ",
                essay.readTime
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 font-display text-2xl md:text-[2rem] leading-[1.1] tracking-[-0.025em] text-foreground/90 transition-colors duration-500 group-hover:text-foreground", children: essay.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-7 font-display italic text-[17px] md:text-[19px] leading-[1.5] tracking-[-0.005em] text-foreground/70", children: [
                "“",
                essay.pull,
                "”"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-[32rem] text-[14px] leading-[1.75] text-foreground/55", children: essay.description })
            ] })
          ] }) }, essay.slug)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "border-t border-foreground/[0.08]" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "mt-32 md:mt-44", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-10 bg-foreground/15" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground/45", children: "End of Volume I" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-10 bg-foreground/15" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-10 text-center font-mono text-[10px] uppercase tracking-[0.45em] text-muted-foreground/40", children: "Set in a display serif & mono · Bhubaneswar · MMXXVI" })
      ] })
    ] })
  ] });
}
export {
  EssaysIndex as component
};