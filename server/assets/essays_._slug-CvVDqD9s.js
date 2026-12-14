import { j as jsxRuntimeExports, m as motion } from "./vendor-motion-C5d5sAsP.js";
import { R as Route, L as Link } from "./router-ltOCb1Dv.js";
import { N as Nav } from "./Nav-C2KEKF3g.js";
import { A as AtmosphericWash } from "./cinematic-BIObo3HE.js";
import "./server-BjWEnvhn.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function EssayPage() {
  const {
    essay
  } = Route.useLoaderData();
  const totalSections = essay.sections.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-screen bg-background text-foreground noise overflow-x-clip", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AtmosphericWash, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Nav, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { id: "main", className: "relative z-10 mx-auto max-w-[40rem] px-6 sm:px-8 pt-40 md:pt-52 pb-28 md:pb-40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 8
      }, animate: {
        opacity: 1,
        y: 0
      }, transition: {
        duration: 1.1,
        ease: [0.19, 1, 0.22, 1]
      }, className: "flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground/55", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/essays", className: "hover:text-foreground/85 transition-colors", children: "← ESSAYS" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground/40", children: [
          "№ ",
          essay.number,
          " · ",
          essay.date,
          " · ",
          essay.readTime
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "mt-24 md:mt-36", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.p, { initial: {
          opacity: 0,
          y: 10
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 1,
          delay: 0.05,
          ease: [0.19, 1, 0.22, 1]
        }, className: "font-mono text-[10px] uppercase tracking-[0.5em] text-accent/75", children: [
          "Essay № ",
          essay.number
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.h1, { initial: {
          opacity: 0,
          y: 28,
          filter: "blur(10px)"
        }, animate: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)"
        }, transition: {
          duration: 1.5,
          delay: 0.15,
          ease: [0.19, 1, 0.22, 1]
        }, className: "mt-8 font-display text-[clamp(2.4rem,7vw,4.25rem)] leading-[1.0] tracking-[-0.04em] text-foreground/95", children: essay.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
          scaleX: 0,
          opacity: 0
        }, animate: {
          scaleX: 1,
          opacity: 1
        }, transition: {
          duration: 1.6,
          delay: 0.38,
          ease: [0.19, 1, 0.22, 1]
        }, className: "mt-14 h-px w-16 origin-left bg-foreground/20" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
          opacity: 0,
          y: 16
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 1.3,
          delay: 0.44,
          ease: [0.19, 1, 0.22, 1]
        }, className: "mt-10 font-display italic text-[22px] md:text-[28px] leading-[1.4] tracking-[-0.01em] text-foreground/75", children: essay.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
          opacity: 0
        }, animate: {
          opacity: 1
        }, transition: {
          duration: 1.2,
          delay: 0.6
        }, className: "mt-14 font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground/50", children: "By Sushanth Paatnaik" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("article", { className: "mt-28 md:mt-36 flex flex-col gap-20 md:gap-28", children: essay.sections.map((section, i) => {
        const sectionNumber = String(i + 1).padStart(2, "0");
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.section, { initial: {
          opacity: 0,
          y: 22
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true,
          amount: 0.2
        }, transition: {
          duration: 1.2,
          delay: i * 0.04,
          ease: [0.19, 1, 0.22, 1]
        }, children: [
          section.heading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-12 flex items-baseline gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] uppercase tracking-[0.5em] text-accent/70", children: [
              sectionNumber,
              " / ",
              String(totalSections).padStart(2, "0")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-foreground/[0.08]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display italic text-[17px] md:text-[19px] tracking-[-0.005em] text-foreground/80", children: section.heading })
          ] }),
          section.paragraphs.map((p, j) => {
            const isLead = i === 0 && j === 0;
            return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `mb-8 text-[17px] leading-[1.85] text-foreground/80 md:text-[19px] md:leading-[1.8] ${isLead ? "first-letter:font-display first-letter:text-[4.2rem] first-letter:md:text-[5rem] first-letter:font-normal first-letter:leading-[0.85] first-letter:float-left first-letter:mr-4 first-letter:mt-2 first-letter:text-foreground/95" : ""}`, children: p }, j);
          }),
          section.bullets && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-10 flex flex-col gap-6", children: section.bullets.map((b, k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "grid grid-cols-[3rem_1fr] items-baseline gap-4 border-t border-foreground/[0.06] pt-5 text-[16px] leading-[1.8] text-foreground/75 md:text-[17px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.4em] text-accent/65", children: String(k + 1).padStart(2, "0") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: b })
          ] }, k)) })
        ] }, i);
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0
      }, whileInView: {
        opacity: 1
      }, viewport: {
        once: true
      }, transition: {
        duration: 1.2,
        ease: [0.19, 1, 0.22, 1]
      }, className: "mt-20 flex items-center justify-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-10 bg-foreground/15" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.45em] text-muted-foreground/50", children: "Fin" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-10 bg-foreground/15" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-20 border-t border-foreground/[0.08] pt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-baseline justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground/45", children: "Filed" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-display italic text-[15px] text-foreground/75", children: "Sushanth Paatnaik · Bhubaneswar" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground/45", children: essay.date })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/essays", className: "font-mono text-[11px] uppercase tracking-[0.4em] text-foreground/65 underline-offset-4 hover:text-accent hover:underline", children: "Return to the archive →" })
      ] }) })
    ] })
  ] });
}
export {
  EssayPage as component
};