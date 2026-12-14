import { r as reactExports, j as jsxRuntimeExports, m as motion, b as useReducedMotion, c as useScroll, d as useTransform } from "./vendor-motion-C5d5sAsP.js";
import { L as Link } from "./router-ltOCb1Dv.js";
import { N as Nav } from "./Nav-C2KEKF3g.js";
import AmbientAtmosphere from "./AmbientAtmosphere-DvgpoowE.js";
import CursorAura from "./CursorAura-ZaS4LJGX.js";
import { S as SignatureMotif } from "./SignatureMotif-UC3pmOEV.js";
import "./server-BjWEnvhn.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const backdrop = "/assets/scene-early-workshop-BwgJNN89.webp";
const enablerImg = "/assets/enabler-BO8PSkSj.webp";
const powergenImg = "/assets/powergen-BcNp2nar.webp";
const rectofitImg = "/assets/rectofit-CbFtHfx4.webp";
const shewatchImg = "/assets/shewatch-CYFxD-ze.webp";
const solkaImg = "/assets/solka-DKrKpnNB.webp";
const supersenseImg = "/assets/supersense-BF9Bf6k2.webp";
const EASE = [0.19, 1, 0.22, 1];
const innovations = [{
  n: "01",
  year: "2008",
  category: "Mobility Safety",
  name: "Rectofit Kit",
  tagline: "Universal vehicle safety retrofit",
  problem: "Road accidents claimed thousands of lives annually across India. Existing vehicles lacked basic safety mechanisms, and factory-level safety upgrades were cost-prohibitive for most families.",
  solution: "A hardware-first safety system engineered to retrofit onto any existing vehicle, without redesigning the host platform. Field-deployable, low-cost and scalable from a school workshop.",
  impact: "Recognized by the President of India for a school-era invention. Built with school-workshop tools and parts bought locally.",
  image: rectofitImg,
  badges: ["Presidential Award"],
  layout: "split-right"
}, {
  n: "02",
  year: "2009",
  category: "Assistive Technology",
  name: "Enabler",
  tagline: "Breath-operated wheelchair",
  problem: "Individuals with severe paralysis had no affordable means of independent mobility in India. Commercial alternatives, where they existed, were inaccessible to most families.",
  solution: "A wheelchair controlled entirely through breath patterns, a sip-and-puff interface built with hardware a teenager could design, iterate, and test. No imported components. No institutional lab.",
  impact: "Won the National Innovation Award. Recognized by the President of India. The invention that opened every door that followed.",
  image: enablerImg,
  videoUrl: "https://youtu.be/n-JiX6vmwOI",
  badges: ["Presidential Award", "National Innovation Award"],
  patentNote: "International Patent Application · WO2011138794A1 · Filed 2011",
  layout: "feature"
}, {
  n: "03",
  year: "2010",
  category: "Human–Computer Interaction",
  name: "Super Sense",
  tagline: "Gesture-controlled computing",
  problem: "Keyboards and mice excluded individuals with motor disabilities from fully engaging with technology.",
  solution: "A system enabling computers to be operated entirely through hand gestures, built before gesture control reached consumer devices.",
  impact: "Recognized by the President at the Intel IRIS National Science Fair. Explored a way of interacting with computers that mainstream technology would adopt nearly a decade later.",
  image: supersenseImg,
  videoUrl: "https://youtu.be/YuNwD71F3tA",
  badges: ["Presidential Award", "Intel IRIS"],
  layout: "split-left"
}, {
  n: "04",
  year: "2011",
  category: "Off-Grid Energy",
  name: "Powergen",
  tagline: "Off-grid electricity for rural India",
  problem: "Over 400 million Indians had no reliable access to electricity. Grid extension was slow, expensive, and politically complex. The problem was urgent and compounding.",
  solution: "A high-efficiency, low-cost portable power generation kit designed for rural deployment. No grid dependency, no infrastructure prerequisite, built for the real conditions of India's hinterland.",
  impact: "Recognized by the President. Shortlisted by the National Innovation Foundation. Addressed one of India's most pressing humanitarian engineering challenges of the era.",
  image: powergenImg,
  videoUrl: "https://vimeo.com/57665099",
  badges: ["Presidential Award", "National Innovation Foundation"],
  layout: "split-right"
}, {
  n: "05",
  year: "2012",
  category: "Energy Harvesting",
  name: "Sol-Ka",
  tagline: "Ambient-light charging power bank",
  problem: "Devices died at the worst possible moments. Solar chargers required direct sunlight, were bulky for everyday carry, and performed poorly in indoor environments.",
  solution: "A power bank case that harvests ambient indoor light, not direct sunlight, to continuously trickle-charge connected devices. It runs continuously without being plugged in or thought about.",
  impact: "Presidential Award for ambient energy harvesting as a practical portable product, at a time when the concept existed primarily in academic literature.",
  image: solkaImg,
  videoUrl: "https://youtu.be/LDdIsTrE_Uw",
  badges: ["Presidential Award"],
  layout: "split-left"
}, {
  n: "06",
  year: "2013",
  category: "Wearable Safety",
  name: "She Watch",
  tagline: "Women's safety wearable",
  problem: "Women's personal safety in India remained an urgent, unsolved problem. Existing solutions were reactive, visible to the threat, and dependent on network coverage that was often unavailable.",
  solution: "A discreet smart-watch wearable with silent alert and real-time location capabilities, engineered years before the women's safety wearable category reached mainstream product awareness.",
  impact: "Presidential Award for the sixth consecutive year. The sixth and last of the student-years inventions.",
  image: shewatchImg,
  videoUrl: "https://youtu.be/o8nir3oFzXg",
  badges: ["Presidential Award"],
  layout: "feature"
}];
function getEmbedUrl(url) {
  const ytShort = url.match(/youtu\.be\/([^?&/]+)/);
  if (ytShort) return `https://www.youtube.com/embed/${ytShort[1]}?rel=0&modestbranding=1`;
  const ytLong = url.match(/[?&]v=([^&]+)/);
  if (ytLong) return `https://www.youtube.com/embed/${ytLong[1]}?rel=0&modestbranding=1`;
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?title=0&byline=0&portrait=0&dnt=1`;
  return url;
}
function VideoModal({
  videoUrl,
  title,
  onClose
}) {
  const embedUrl = getEmbedUrl(videoUrl);
  const closeRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);
  reactExports.useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);
  return (
    /* Dark island: the scrim is bg-black/80 and the frame is bg-black, so the
       dialog's own chrome — eyebrow, title, close glyph, the "press Esc" line
       — was graphite ink on black on the light theme. A video lightbox is a
       dark room in either theme. */
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "dialog", "aria-modal": "true", "aria-label": `${title} demo`, className: "theme-dark-island fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8 md:p-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "absolute inset-0 bg-black/80 backdrop-blur-md", onClick: onClose }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        scale: 0.96,
        y: 12
      }, animate: {
        opacity: 1,
        scale: 1,
        y: 0
      }, exit: {
        opacity: 0,
        scale: 0.96,
        y: 12
      }, transition: {
        duration: 0.35,
        ease: EASE
      }, className: "relative z-10 w-full max-w-3xl", onClick: (e) => e.stopPropagation(), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.44em] text-foreground/40", children: "Demo" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base md:text-lg tracking-[-0.02em] text-foreground/88 leading-tight", children: title })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { ref: closeRef, type: "button", onClick: onClose, "aria-label": "Close video", className: "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-foreground/[0.18] text-foreground/55 transition-colors duration-300 hover:border-foreground/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "10", height: "10", viewBox: "0 0 10 10", fill: "none", "aria-hidden": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M1 1L9 9M9 1L1 9", stroke: "currentColor", strokeWidth: "1.3", strokeLinecap: "round" }) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video w-full overflow-hidden rounded-sm border border-foreground/[0.10] bg-black shadow-[0_0_60px_oklch(0_0_0/0.5)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { src: embedUrl, title: `${title} demo video`, allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share", allowFullScreen: true, className: "h-full w-full" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-center font-mono text-[10px] uppercase tracking-[0.36em] text-foreground/25", children: "Press Esc or click outside to close" })
      ] })
    ] })
  );
}
function DemoButton({
  onWatch
}) {
  if (!onWatch) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/22 select-none", children: "Demo unavailable" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: onWatch, className: "group/btn flex min-h-6 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-accent/60 transition-colors duration-300 hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/50", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border border-accent/30 transition-all duration-300 group-hover/btn:border-accent/70 group-hover/btn:bg-accent/[0.12]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "5", height: "6", viewBox: "0 0 5 6", fill: "currentColor", "aria-hidden": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M0 0.5v5l5-2.5z" }) }) }),
    "Watch Demo",
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "transition-transform duration-300 group-hover/btn:translate-x-0.5", children: "→" })
  ] });
}
function RecognitionBadge({
  label
}) {
  const icons = {
    "Presidential Award": "✦",
    "National Innovation Award": "◈",
    "Intel IRIS": "◆",
    "National Innovation Foundation": "◇",
    "NASA": "⬡",
    "MIT Tech Review Top 10": "◉",
    "TED@Bangalore": "◎"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 border border-accent/20 rounded-[2px] bg-accent/[0.06] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.32em] text-accent/70", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent/50 text-[10px]", children: icons[label] ?? "✦" }),
    label
  ] });
}
function ParallaxImage({
  src,
  alt,
  className
}) {
  const ref = reactExports.useRef(null);
  const reduced = useReducedMotion();
  const {
    scrollYProgress
  } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-6%", "6%"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: `overflow-hidden ${className ?? ""}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.img, { src, alt, style: {
    y
  }, className: "h-[112%] w-full object-cover archive-grade", loading: "lazy", decoding: "async" }) });
}
function ChapterSplit({
  inv,
  index,
  reversed,
  onWatch
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.article, { initial: {
    opacity: 0,
    y: 40
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true,
    margin: "-80px 0px"
  }, transition: {
    duration: 1.2,
    ease: EASE
  }, className: `grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-0 ${reversed ? "lg:[&>*:first-child]:order-2" : ""}`, "aria-label": `${inv.name}, ${inv.year}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex flex-col justify-center py-12 lg:py-20 ${reversed ? "lg:pl-12 xl:pl-16" : "lg:pr-12 xl:pr-16"}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.5em] text-foreground/30", children: String(index + 1).padStart(2, "0") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-foreground/[0.08]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.4em] text-accent/50", children: inv.year })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.46em] text-accent/60 mb-4", children: inv.category }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-[clamp(1.8rem,4vw,3rem)] leading-[0.96] tracking-[-0.03em] text-foreground/95 mb-3", children: inv.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.24em] text-primary/70 mb-8", children: inv.tagline }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.38em] text-foreground/35 mb-2", children: "The Problem" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[14px] md:text-[15px] leading-relaxed text-foreground/65", children: inv.problem })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-l border-accent/20 pl-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.38em] text-accent/50 mb-2", children: "The Innovation" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[14px] md:text-[15px] leading-relaxed text-foreground/80", children: inv.solution })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.38em] text-foreground/35 mb-2", children: "The Impact" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[14px] md:text-[15px] leading-relaxed text-foreground/65", children: inv.impact })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-3", children: inv.badges.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx(RecognitionBadge, { label: b }, b)) }),
      inv.patentNote && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/35", children: inv.patentNote }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DemoButton, { onWatch }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `archive-lift relative group ${reversed ? "lg:order-first" : ""}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ParallaxImage, { src: inv.image, alt: inv.name, className: "h-[340px] sm:h-[440px] lg:h-full min-h-[400px] lg:min-h-[560px] rounded-sm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "absolute bottom-0 left-0 right-0 h-24 pointer-events-none", style: {
        background: "var(--archive-foot)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-4 right-4 font-mono text-[10px] tracking-[0.32em] text-accent/80 bg-[var(--surface-veil-strong)] ring-1 ring-foreground/10 backdrop-blur-sm px-2 py-1 rounded-[2px]", children: inv.year }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "absolute inset-0 rounded-sm border border-accent/0 transition-all duration-700 group-hover:border-accent/20 pointer-events-none" })
    ] })
  ] });
}
function ChapterFeature({
  inv,
  index,
  onWatch
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.article, { initial: {
    opacity: 0,
    y: 40
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true,
    margin: "-60px 0px"
  }, transition: {
    duration: 1.3,
    ease: EASE
  }, className: "relative", "aria-label": `${inv.name}, ${inv.year}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "archive-lift relative group overflow-hidden rounded-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ParallaxImage, { src: inv.image, alt: inv.name, className: "h-[60vw] max-h-[600px] min-h-[320px] sm:min-h-[420px]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "absolute inset-0 pointer-events-none", style: {
        background: "var(--archive-foot-deep)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-5 left-5 flex items-center gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.5em] text-foreground/70 bg-[var(--surface-veil-strong)] ring-1 ring-foreground/10 backdrop-blur-sm px-2 py-1 rounded-[2px]", children: String(index + 1).padStart(2, "0") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-5 right-5 font-mono text-[10px] tracking-[0.32em] text-accent/85 bg-[var(--surface-veil-strong)] ring-1 ring-foreground/10 backdrop-blur-sm px-2 py-1 rounded-[2px]", children: inv.year }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.46em] text-accent/70 mb-2", children: inv.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-[clamp(2rem,5vw,3.8rem)] leading-[0.94] tracking-[-0.035em] text-gradient", children: inv.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55 mt-2", children: inv.tagline })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "absolute inset-0 rounded-sm border border-accent/0 group-hover:border-accent/15 transition-all duration-700 pointer-events-none" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 pt-8 md:pt-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.38em] text-foreground/35 mb-2", children: "The Problem" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[14px] leading-relaxed text-foreground/65", children: inv.problem })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-l border-accent/15 pl-6 md:pl-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.38em] text-accent/50 mb-2", children: "The Innovation" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[14px] leading-relaxed text-foreground/80", children: inv.solution })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.38em] text-foreground/35 mb-2", children: "The Impact" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[14px] leading-relaxed text-foreground/65", children: inv.impact }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 flex flex-wrap gap-2", children: inv.badges.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx(RecognitionBadge, { label: b }, b)) }),
        inv.patentNote && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/35", children: inv.patentNote }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DemoButton, { onWatch }) })
      ] })
    ] })
  ] });
}
function HeroSection() {
  const reduced = useReducedMotion();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative min-h-[100svh] flex flex-col justify-end px-5 sm:px-8 pt-28 pb-16 md:pb-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto w-full max-w-5xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
      opacity: 0,
      y: 10
    }, animate: {
      opacity: 1,
      y: 0
    }, transition: {
      duration: 1,
      ease: EASE
    }, className: "font-mono text-[10px] sm:text-[10px] uppercase tracking-[0.52em] text-foreground/40 mb-10", children: "Early Works · Origin · 2008–2013" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.h1, { initial: {
      opacity: 0,
      y: 36,
      filter: "blur(14px)"
    }, animate: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)"
    }, transition: {
      duration: 1.5,
      delay: 0.08,
      ease: EASE
    }, className: "font-display leading-[0.91] tracking-[-0.04em] mb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block text-[clamp(2.6rem,8.5vw,6.5rem)] text-gradient", children: [
        "Before Graphene.",
        " "
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block text-[clamp(2.6rem,8.5vw,6.5rem)] text-gradient", children: [
        "Before Deep Tech.",
        " "
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block text-[clamp(2rem,6vw,4.8rem)] text-foreground/55 mt-2", children: [
        "There were ideas that solved",
        " "
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-[clamp(2rem,6vw,4.8rem)] text-foreground/55", children: "real human problems." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0
    }, animate: {
      opacity: 1
    }, transition: {
      duration: 1.2,
      delay: 0.5,
      ease: EASE
    }, className: "flex items-center gap-0 mb-8 overflow-x-auto scrollbar-none", children: [
      ["2008", "2009", "2010", "2011", "2012", "2013"].map((yr, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center shrink-0", children: [
        i > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 sm:w-10 md:w-14 h-px bg-foreground/[0.12]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] sm:text-[10px] tracking-[0.3em] text-accent/60 whitespace-nowrap", children: yr })
      ] }, yr)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-foreground/[0.07] ml-6 min-w-4" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      opacity: 0,
      y: 12
    }, animate: {
      opacity: 1,
      y: 0
    }, transition: {
      duration: 1.1,
      delay: 0.7,
      ease: EASE
    }, className: "flex flex-wrap items-center gap-2 sm:gap-3 mb-14", children: [{
      icon: "✦",
      label: "6× Presidential"
    }, {
      icon: "⬡",
      label: "NASA"
    }, {
      icon: "◈",
      label: "MIT Tech Review Top 10"
    }, {
      icon: "◎",
      label: "TED@Bangalore"
    }, {
      icon: "◆",
      label: "Intel IRIS"
    }].map((badge) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ew-badge flex items-center gap-1.5 border border-foreground/[0.10] rounded-[2px] px-2.5 sm:px-3 py-1.5 font-mono text-[10px] sm:text-[10px] uppercase tracking-[0.3em] text-foreground/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent/55", children: badge.icon }),
      badge.label
    ] }, badge.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0
    }, animate: {
      opacity: 1
    }, transition: {
      duration: 1,
      delay: 1.1
    }, className: "flex flex-col items-start gap-3", "aria-hidden": true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.46em] text-foreground/28", children: "Scroll to explore" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: reduced ? {} : {
        y: [0, 7, 0]
      }, transition: {
        duration: 2.2,
        repeat: Infinity,
        ease: "easeInOut"
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "14", height: "22", viewBox: "0 0 14 22", fill: "none", className: "text-foreground/28", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "1", y: "1", width: "12", height: "20", rx: "6", stroke: "currentColor", strokeWidth: "1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.rect, { x: "5.5", y: "4", width: "3", height: "5", rx: "1.5", fill: "currentColor", animate: reduced ? {} : {
          y: [0, 5, 0],
          opacity: [0.8, 0.2, 0.8]
        }, transition: {
          duration: 2.2,
          repeat: Infinity,
          ease: "easeInOut"
        } })
      ] }) })
    ] })
  ] }) });
}
function ChapterDivider({
  index,
  year,
  category
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
    opacity: 0
  }, whileInView: {
    opacity: 1
  }, viewport: {
    once: true,
    margin: "-60px 0px"
  }, transition: {
    duration: 0.9,
    ease: EASE
  }, className: "flex items-baseline gap-5 py-4 border-t border-foreground/[0.07]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] uppercase tracking-[0.5em] text-foreground/28", children: [
      "Chapter ",
      String(index + 1).padStart(2, "0")
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.38em] text-accent/50", children: year }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-foreground/[0.06]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.36em] text-foreground/28", children: category })
  ] });
}
function TimelineSpine({
  containerRef
}) {
  const reduced = useReducedMotion();
  const {
    scrollYProgress
  } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 15%"]
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  if (reduced) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "aria-hidden": true, className: "absolute left-0 top-0 bottom-0 hidden xl:block", style: {
    width: "1px"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-foreground/[0.06]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "absolute top-0 left-0 right-0 origin-top", style: {
      scaleY,
      background: "linear-gradient(to bottom, oklch(0.63 0.1 75 / 0.6), oklch(0.63 0.1 75 / 0.15) 70%, transparent)",
      height: "100%"
    } })
  ] });
}
function EndingSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.section, { initial: {
    opacity: 0,
    y: 32
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true,
    margin: "-60px 0px"
  }, transition: {
    duration: 1.3,
    ease: EASE
  }, className: "border-t border-foreground/[0.07] pt-16 md:pt-24 pb-24 md:pb-32", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.5em] text-foreground/35 mb-8", children: "2008–2013 · The Foundation" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("blockquote", { className: "font-display text-[clamp(1.5rem,4.5vw,3.2rem)] leading-[1.08] tracking-[-0.025em] text-foreground/88 max-w-3xl mb-10", children: "These six inventions became the foundation for today's work in graphene, advanced materials, energy systems, and industrial deep tech." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-2xl text-[15px] md:text-base leading-relaxed text-foreground/60 mb-14", children: "Six problems. Six hardware solutions. Six Presidential Awards across six years. Recognition from NASA, MIT and TED followed, not for a single invention, but for the consistent belief that real engineering could solve real human problems. That belief became the only constant across every venture that followed." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/innovations", className: "btn-cinematic", children: "Explore Innovations" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/ventures", className: "btn-cinematic-secondary", children: "View Current Ventures" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", className: "inline-flex min-h-6 items-center font-mono text-[10px] uppercase tracking-[0.34em] text-foreground/40 hover:text-foreground/70 transition-colors duration-300", children: "Continue the Journey →" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-foreground/[0.07] pt-10", children: [{
      n: "6",
      label: "Original Devices"
    }, {
      n: "6×",
      label: "Presidential Awards"
    }, {
      n: "2008",
      label: "First Invention"
    }, {
      n: "2013",
      label: "Chapter Closed"
    }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-l border-foreground/[0.10] pl-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl md:text-3xl text-gradient leading-none tracking-tight mb-1.5", children: s.n }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.4em] text-foreground/40", children: s.label })
    ] }, s.label)) })
  ] });
}
function BackdropPanel({
  isTouch
}) {
  const reduced = useReducedMotion();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "aria-hidden": true, className: "pointer-events-none fixed inset-0 z-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
      backgroundImage: `url(${backdrop})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      filter: "var(--plate-filter)",
      transform: "scale(1.10) translateZ(0)",
      willChange: "transform"
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
      backgroundImage: `url(${backdrop})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      filter: "var(--plate-haze-filter)",
      transform: "scale(1.16)",
      WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, #000 85%)",
      maskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, #000 85%)",
      opacity: "var(--plate-haze-opacity)"
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
      background: (
        // Floored by --plate-wash-min exactly as CinematicPageShell is —
        // this page carries its own copy of the plate stack, and leaving
        // it out is how /early-works would end up the one internal page
        // on a different ground.
        "linear-gradient(180deg, color-mix(in oklab, var(--plate-ink-top) max(84%, var(--plate-wash-min)), transparent) 0%, color-mix(in oklab, var(--plate-ink) max(78%, var(--plate-wash-min)), transparent) 45%, color-mix(in oklab, var(--plate-ink) max(82%, var(--plate-wash-min)), transparent) 100%)"
      )
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
      background: "var(--plate-rim)",
      mixBlendMode: "var(--plate-blend)"
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
      background: "var(--plate-depth)",
      mixBlendMode: "var(--plate-blend)"
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "absolute inset-0", style: {
      background: "var(--plate-breath)",
      mixBlendMode: "var(--plate-blend)"
    }, animate: isTouch || reduced ? void 0 : {
      opacity: [0.55, 1, 0.55]
    }, transition: isTouch || reduced ? void 0 : {
      duration: 26,
      repeat: Infinity,
      ease: "easeInOut"
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
      background: "var(--plate-vignette)"
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-[-90px] bottom-[-80px] hidden md:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SignatureMotif, { variant: "watermark" }) })
  ] });
}
function EarlyWorksPage() {
  const [isTouch, setIsTouch] = reactExports.useState(false);
  const [activeVideo, setActiveVideo] = reactExports.useState(null);
  const chaptersRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);
  const openVideo = (url, title) => setActiveVideo({
    url,
    title
  });
  const closeVideo = () => setActiveVideo(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-screen bg-background text-foreground noise overflow-x-clip", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(BackdropPanel, { isTouch }),
      !isTouch && /* @__PURE__ */ jsxRuntimeExports.jsx(AmbientAtmosphere, {}),
      !isTouch && /* @__PURE__ */ jsxRuntimeExports.jsx(CursorAura, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Nav, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { id: "main", className: "relative z-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(HeroSection, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
          opacity: 0
        }, whileInView: {
          opacity: 1
        }, viewport: {
          once: true,
          amount: 0.6
        }, transition: {
          duration: 1,
          ease: EASE
        }, className: "px-5 sm:px-8 py-10 md:py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl flex flex-wrap items-center gap-4 border-y border-foreground/[0.07] py-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.46em] text-foreground/30", children: "Six Inventions" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-foreground/[0.06]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.46em] text-foreground/30", children: "Six Years" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-foreground/[0.06]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.46em] text-foreground/30", children: "Six Presidential Awards" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { ref: chaptersRef, className: "relative px-5 sm:px-8 xl:px-14", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TimelineSpine, { containerRef: chaptersRef }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-5xl xl:pl-10 space-y-0", children: innovations.map((inv, i) => {
            const onWatch = inv.videoUrl ? () => openVideo(inv.videoUrl, inv.name) : void 0;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterDivider, { index: i, year: inv.year, category: inv.category }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-10 md:py-16", children: inv.layout === "feature" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterFeature, { inv, index: i, onWatch }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterSplit, { inv, index: i, reversed: inv.layout === "split-left", onWatch }) })
            ] }, inv.n);
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-5 sm:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-5xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EndingSection, {}) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "relative z-10 border-t border-foreground/[0.06] px-5 sm:px-8 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.4em] text-muted-foreground/50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Sushanth Paatnaik · India → World" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "mailto:info@sushanthpaatnaik.com", className: "inline-flex min-h-6 items-center hover:text-foreground/80 transition-colors", children: "info@sushanthpaatnaik.com" })
        ] }) })
      ] })
    ] }),
    activeVideo && /* @__PURE__ */ jsxRuntimeExports.jsx(VideoModal, { videoUrl: activeVideo.url, title: activeVideo.title, onClose: closeVideo })
  ] });
}
export {
  EarlyWorksPage as component
};