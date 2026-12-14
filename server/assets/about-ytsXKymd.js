import { j as jsxRuntimeExports, m as motion } from "./vendor-motion-C5d5sAsP.js";
import { L as Link } from "./router-ltOCb1Dv.js";
import { C as CinematicPageShell, E as EditorialSection } from "./CinematicPageShell-CJoN31oN.js";
import { H as HeroVideo, F as FounderPortrait } from "./Product3DView-BFoE-rf4.js";
import { S as StatsStrip } from "./cinematic-BIObo3HE.js";
import "./server-BjWEnvhn.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./Nav-C2KEKF3g.js";
import "./AmbientAtmosphere-DvgpoowE.js";
import "./CursorAura-ZaS4LJGX.js";
import "./SignatureMotif-UC3pmOEV.js";
const backdrop = "/assets/scene-about-graphite-DJUgJCT8.webp";
const dossierStats = [{
  v: "27",
  l: "Recognitions of record · National + International"
}, {
  v: "18+",
  l: "Featured by news & media outlets"
}, {
  v: "2",
  l: "Academic degrees · IISER & OCT, Bhopal"
}, {
  v: "TED",
  l: "Global platform · among the youngest at the time"
}];
function ManifestoBlock({
  label,
  lines
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
    opacity: 0,
    y: 20
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true,
    amount: 0.6
  }, transition: {
    duration: 1.1,
    ease: [0.19, 1, 0.22, 1]
  }, className: "not-prose my-24 md:my-32 flex flex-col items-center text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-6 bg-foreground/[0.08]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-muted-foreground/40", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-6 bg-foreground/[0.08]" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 space-y-3 md:space-y-4", children: lines.map((line) => /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-[clamp(1.35rem,3.2vw,2rem)] leading-[1.25] tracking-[-0.02em] text-foreground/85", children: line }, line)) })
  ] });
}
function NarrativePassage({
  children,
  indent = false
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-[15px] md:text-base leading-[1.72] text-foreground/65 ${indent ? "md:ml-[8%] md:max-w-[84%]" : ""}`, children });
}
function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(CinematicPageShell, { eyebrow: "About · Founder", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    "An inventor working on materials",
    /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden md:inline" }),
    " and industrial systems."
  ] }), lead: "Born in Cuttack, Odisha. The work began with a vehicle safety retrofit as a teenager, and it has not really paused since.", backdrop, overlay: 0.35, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      opacity: 0,
      y: 12
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true
    }, transition: {
      duration: 0.9,
      ease: [0.19, 1, 0.22, 1]
    }, className: "not-prose mx-auto mt-12 max-w-2xl border-l border-foreground/15 pl-6 text-[14px] leading-[1.9] text-foreground/70", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Sushanth Paatnaik is an Indian inventor and deep-tech founder working on graphene and nanomaterials. Also written in older press as Susant Pattnaik and Sushant Pattnaik. He founded Monoatom Labs, Grafillium, SPI Industries, InThinks and Starunico Capital, and received six Indian Presidential Awards between 2008 and 2013." }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.figure, { initial: {
      opacity: 0,
      y: 18
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true,
      amount: 0.25
    }, transition: {
      duration: 1.3,
      ease: [0.19, 1, 0.22, 1]
    }, className: "not-prose relative mx-auto mt-12 md:mt-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-foreground/[0.08]", style: {
        background: "var(--photo-plate)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(HeroVideo, { src: "/videos/identity-film.mp4", className: "absolute inset-0 h-full w-full object-cover", style: {
          filter: "var(--photo-tone-film) var(--photo-filter)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0 mix-blend-multiply", style: {
          background: "var(--photo-grade)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0", style: {
          background: "var(--photo-dissolve)"
        } })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("figcaption", { className: "mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.32em] text-muted-foreground/55", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Identity film" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Inventor · Deep-tech founder" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.section, { initial: {
      opacity: 0,
      y: 24
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true,
      amount: 0.25
    }, transition: {
      duration: 1.3,
      ease: [0.19, 1, 0.22, 1]
    }, className: "not-prose mx-auto mt-16 md:mt-24 max-w-[640px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-8 bg-accent/45" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.55em] text-accent/80", children: "02 · Founder" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 space-y-3 md:space-y-4", children: ["Industrial systems builder.", "Deep-tech founder.", "Materials strategist.", "Building from India for the world."].map((line) => /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-[clamp(1.5rem,3.4vw,2.2rem)] leading-[1.18] tracking-[-0.025em] text-foreground/90", children: line }, line)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 h-px w-12 bg-foreground/20" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-10 text-[16px] md:text-[17px] leading-[1.85] text-foreground/70", children: "Eighteen years of this has taught me one thing: the science only matters once it reaches a factory. Publishing it is not the hard part, and neither is a prototype. The hard part is carrying it through funding, through manufacturing, and through the years before any of it reaches volume." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-7 font-display italic text-[18px] md:text-[20px] leading-[1.55] tracking-[-0.005em] text-foreground/80", children: "In practice that means three things at once: the material, the money to develop it, and a company that can make it at volume. Most of the difficulty is holding all three together for long enough." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-7 text-[15px] md:text-[16px] leading-[1.8] text-foreground/60", children: "The focus now is narrower: graphene and advanced materials, funding that can wait out a long development cycle, and companies that cover research, production and sale rather than just one of them." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FounderPortrait, { variant: "editorial", plate: true, margin: "my-20 md:my-24", caption: "Inventor, deep-tech founder, and six-time Indian Presidential awardee.", meta: "Portrait · Bhubaneswar, India" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "01 · Origin", heading: "A workshop, a wheelchair, and a question.", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(NarrativePassage, { indent: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "At sixteen, in a workshop borrowed for a weekend, I built a breath-powered wheelchair for a man with locked-in syndrome who could no longer ask for water. That afternoon rewrote what engineering meant to me. Not getting more out of less, but giving someone back the ability to act." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5", children: "Every venture since has begun with the same question. Who is this for, and what does dignity look like for them at scale?" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "02 · Academia", heading: "IISER Bhopal · OCT Bhopal.", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(NarrativePassage, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/90", children: "BSc." }),
        " from",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/90", children: "IISER Bhopal" }),
        ", admitted under the ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/90", children: "KVPY-SP" }),
        " ",
        "scholarship. That gave me the foundation in chemistry, physics, and the discipline of asking questions matter cannot easily answer."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/90", children: "B.E." }),
        " in ETE from",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/90", children: "OCT, Bhopal" }),
        ", under the Special Achiever category, on a quiet conviction: an inventor who cannot teach has not really finished the invention."
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ManifestoBlock, { label: "03 · Philosophy", lines: ["Engineer matter.", "Engineer capital.", "Engineer scale."] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "", heading: "", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(NarrativePassage, { indent: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Three disciplines have to be held together for any of it to work: invention, capital architecture, and operating systems. Eighteen years in, I am still learning to keep all three moving at the same speed." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5", children: "Recognition arrives late. What I actually watch is whether the next prototype shipped, whether the next venture is solvent, and whether the work eventually outlives the inventor." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-20 md:mt-28", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatsStrip, { eyebrow: "04 · Dossier", items: dossierStats }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "05 · Mission", heading: "Why this has to happen in India.", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(NarrativePassage, { indent: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "India has the researchers and the domestic demand for this. What it does not yet have is funding structured for work that takes a decade to reach a plant." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5", children: "The six companies are my attempt at that: research, materials, industrial products, technology transfer, funding, and one applied business, so a result does not stall for want of the next step." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "06 · Evolution", heading: "From inventor to system-builder.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(NarrativePassage, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "The first decade was about inventions: ten-plus working prototypes shipped from a borrowed workshop. The second is about systems, companies, capital, and the talent that compounds across them. The third, I suspect, will be about handing the work to the next generation of Indian builders who never had to ask permission." }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "07 · Questions", heading: "Frequently asked.", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(NarrativePassage, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground/90", children: "Who is Sushanth Paatnaik?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2", children: "Sushanth Paatnaik is an Indian inventor and deep-tech founder working on graphene and nanomaterials. He is a six-time Indian Presidential awardee (2008-2013), was featured in MIT Technology Review's Top 10 (2010), and is a TED@Bangalore speaker and the founder of Monoatom Labs, Grafillium, SPI Industries, InThinks and Starunico Capital." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 font-medium text-foreground/90", children: "Is Sushanth Paatnaik the same person as Susant Pattnaik / Sushant Pattnaik?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2", children: "Yes. Older press coverage (2008-2013) often spelled the name Susant Pattnaik or Sushant Pattnaik; both refer to the same inventor." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 font-medium text-foreground/90", children: "What does Sushanth Paatnaik work on today?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2", children: "Graphene and advanced nanomaterials across concrete, solar, batteries, ceramics, polymers, water and energy storage, developed with the Monoatom Labs R&D team and carried to industry through six ventures." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ManifestoBlock, { label: "", lines: ["The work continues."] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "not-prose mt-24 mb-4 flex flex-col items-center gap-10 border-t border-foreground/[0.06] pt-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-foreground/40", children: "Continue" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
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
      }, className: "flex flex-col sm:flex-row items-center gap-4 sm:gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/early-works", className: "group relative inline-flex items-center justify-center gap-3 px-8 py-4 md:px-10 md:py-5 bg-[var(--surface-raised)] border border-foreground/[0.10] rounded-sm transition-all duration-700 hover:border-foreground/25 hover:bg-[var(--surface-high)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000", style: {
            background: "radial-gradient(120% 100% at 50% 0%, color-mix(in oklab, var(--foreground) 3%, transparent) 0%, transparent 55%)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative font-mono text-[11px] uppercase tracking-[0.35em] text-foreground/75 group-hover:text-foreground/90 transition-colors duration-700", children: "View the Origin Story" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative font-mono text-[10px] text-foreground/40 group-hover:text-foreground/60 transition-colors duration-700", children: "→" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/innovations", className: "group relative inline-flex items-center justify-center gap-3 px-8 py-4 md:px-10 md:py-5 border border-transparent rounded-sm transition-all duration-700 hover:border-foreground/[0.08] hover:bg-[var(--surface-level)]/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] uppercase tracking-[0.35em] text-foreground/50 group-hover:text-foreground/75 transition-colors duration-700", children: "View Current Innovations" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-foreground/30 group-hover:text-foreground/50 transition-colors duration-700", children: "→" })
        ] })
      ] })
    ] })
  ] });
}
export {
  AboutPage as component
};