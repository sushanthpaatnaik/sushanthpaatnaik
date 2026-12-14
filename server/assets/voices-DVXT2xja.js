import { j as jsxRuntimeExports, m as motion } from "./vendor-motion-C5d5sAsP.js";
import { L as Link } from "./router-ltOCb1Dv.js";
import { C as CinematicPageShell, E as EditorialSection } from "./CinematicPageShell-CJoN31oN.js";
import { S as StatsStrip } from "./cinematic-BIObo3HE.js";
import { b as backdrop, n as nifLogoLight, a as nifLogo, m as mitTrLogo, y as yourStoryLogo } from "./yourstory-color-DOrvEA3s.js";
import "./server-BjWEnvhn.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./Nav-C2KEKF3g.js";
import "./AmbientAtmosphere-DvgpoowE.js";
import "./CursorAura-ZaS4LJGX.js";
import "./SignatureMotif-UC3pmOEV.js";
const ioclLogo = "/assets/iocl-dark-Bt6zI4O7.webp";
const ioclLogoLight = "/assets/iocl-Cs6DLNsy.webp";
const deloitteLogo = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMjAgODAiIHJvbGU9ImltZyIgYXJpYS1sYWJlbD0iRGVsb2l0dGUiPgogIDx0ZXh0IHg9IjAiIHk9IjY0IiBmb250LWZhbWlseT0iSGVsdmV0aWNhLCBBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjcwMCIgZm9udC1zaXplPSI3MiIgZmlsbD0iIzBhMjU0MCIgbGV0dGVyLXNwYWNpbmc9Ii0yIj5EZWxvaXR0ZTwvdGV4dD4KICA8Y2lyY2xlIGN4PSIyOTYiIGN5PSI2MiIgcj0iMTAiIGZpbGw9IiM4NmJjMjUiLz4KPC9zdmc+Cg==";
const voices = [{
  category: "Innovation Foundation · India",
  quote: "Sushant is an amazing innovator and always innovates with high social impact.",
  personName: "Anil K. Gupta",
  personTitle: "Professor, IIM-Ahmedabad · Vice-Chair",
  organization: "National Innovation Foundation — India",
  logo: nifLogo,
  logoLight: nifLogoLight,
  logoScale: 1.3
}, {
  category: "Press · Technology",
  quote: "A life-changing innovation 'Enabler' for the disabled — highly appreciable.",
  personName: "Mr. Srinivas",
  personTitle: "Senior Journalist",
  organization: "MIT Technology Review Magazine",
  logo: mitTrLogo,
  logoInvert: true,
  logoScale: 0.95
}, {
  category: "Professional Services · Innovation",
  quote: "The best AI live demo ever seen so far. This demo really made my day.",
  personName: "P. R. Ramesh",
  personTitle: "Chairman",
  organization: "Deloitte India",
  logo: deloitteLogo,
  logoInvert: true,
  logoScale: 0.9
}, {
  category: "Energy Sector · Industrial",
  quote: "Very effective and innovative solution for underground pipelines.",
  personName: "Mr. Joseph",
  personTitle: "Eastern Zone",
  organization: "Indian Oil Corporation (IOCL)",
  logo: ioclLogo,
  logoLight: ioclLogoLight,
  // 1.6, not 1.0. Every other mark here is a wide wordmark bound by
  // maxWidth; this one is taller than it is wide, so maxHeight bound first
  // and it rendered 43x52 in a 108px plate — visibly the smallest thing on
  // the page, with the Devanagari band collapsing into a smudge. At 1.6 it
  // renders 69x83 and the band resolves.
  logoScale: 1.6
}, {
  category: "Media · Entrepreneurship",
  quote: "A very inspiring entrepreneur and great social-revolutionary products.",
  personName: "Shraddha Sharma",
  personTitle: "Founder & CEO",
  organization: "YourStory",
  logoScale: 1,
  logo: yourStoryLogo
}];
function VoicesStrip() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StatsStrip, { className: "mt-4", items: [{
    v: "06",
    l: "Presidential cycles"
  }, {
    v: "20+",
    l: "Institutional voices"
  }, {
    v: "40+",
    l: "Editorial features"
  }, {
    v: "Global",
    l: "Stages & outlets"
  }] });
}
function LogoPlate({
  v
}) {
  const scale = v.logoScale ?? 1;
  const containerCls = "rounded-[4px] border border-[var(--voice-plate-border)] bg-[image:var(--voice-plate)] shadow-[var(--voice-plate-shadow)]";
  const imgStyle = {
    maxWidth: `${Math.round(76 * scale)}%`,
    maxHeight: `${Math.round(52 * scale)}px`,
    objectFit: "contain"
  };
  const imgCls = v.logoInvert ? "opacity-[0.92] group-hover:opacity-100 transition-all duration-700" : "opacity-[0.88] group-hover:opacity-100 transition-all duration-700";
  imgStyle.filter = v.logoInvert ? "var(--mark-flip)" : "var(--mark-colour-soft)";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `flex shrink-0 items-center justify-center w-[88px] h-[88px] md:w-[108px] md:h-[108px] ${containerCls}`, children: v.logo ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: v.logo, alt: `${v.organization} logo`, loading: "lazy", style: imgStyle, className: `w-auto h-auto ${imgCls} ${v.logoLight ? "mark-on-graphite" : ""}` }),
    v.logoLight && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: v.logoLight, alt: "", "aria-hidden": true, loading: "lazy", style: {
      ...imgStyle,
      filter: void 0
    }, className: "mark-on-paper w-auto h-auto opacity-100" })
  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] tracking-[0.3em] text-muted-foreground/60", children: v.organization.slice(0, 2).toUpperCase() }) });
}
function VoiceCard({
  v,
  i
}) {
  const Wrap = v.href ? "a" : "div";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(motion.li, { initial: {
    opacity: 0,
    y: 24
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true,
    amount: 0.2
  }, transition: {
    duration: 1.1,
    delay: i * 0.06,
    ease: [0.19, 1, 0.22, 1]
  }, className: "border-t border-foreground/[0.07]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wrap, { ...v.href ? {
    href: v.href,
    target: "_blank",
    rel: "noopener noreferrer"
  } : {}, className: "group block py-10 md:py-14 lg:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-[120px_1fr] lg:grid-cols-[140px_1fr] gap-6 md:gap-10 lg:gap-16 items-start", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex md:flex-col items-center md:items-start gap-4 md:gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(LogoPlate, { v }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hidden md:block w-[108px] font-mono text-[10px] uppercase tracking-[0.32em] text-muted-foreground/45 leading-relaxed mt-1", children: v.organization })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.48em] text-primary/70 mb-5 md:mb-6", children: v.category }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "font-display text-[clamp(1.2rem,2.6vw,1.75rem)] leading-[1.45] tracking-[-0.02em] text-foreground/92 italic mb-8 md:mb-10", children: [
        "“",
        v.quote,
        "”"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-6 bg-accent/50 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-[14px] md:text-[15px] tracking-[-0.01em] text-foreground/88 leading-snug", children: v.personName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 font-mono text-[10px] uppercase tracking-[0.32em] text-muted-foreground/50 leading-snug", children: v.personTitle }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "md:hidden mt-0.5 font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground/38 leading-snug", children: v.organization })
        ] })
      ] })
    ] })
  ] }) }) });
}
function VoicesList({
  items
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "not-prose mt-10 md:mt-14 flex flex-col", children: [
    items.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(VoiceCard, { v, i }, `${v.personName}-${v.organization}`)),
    /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "border-t border-foreground/[0.07]" })
  ] });
}
function VoicesPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(CinematicPageShell, { eyebrow: "Voices · Endorsements & Testimonials", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    "What people say",
    /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden md:inline" }),
    " about the work."
  ] }), lead: "On-record testimonials from innovation foundations, global press, industry leaders, and international stages, spanning eighteen years of invention.", backdrop, overlay: 0.35, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(VoicesStrip, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "01 · Voices", heading: "Direct, on the record.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Comments, endorsements, and testimonials from the people and institutions who have engaged the work, in their own words." }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(VoicesList, { items: voices }),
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
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/recognitions", className: "group relative inline-flex items-center justify-center gap-3 px-8 py-4 md:px-10 md:py-5 bg-[var(--surface-raised)] border border-foreground/[0.10] rounded-sm transition-all duration-700 hover:border-foreground/25 hover:bg-[var(--surface-high)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000", style: {
            background: "radial-gradient(120% 100% at 50% 0%, color-mix(in oklab, var(--foreground) 3%, transparent) 0%, transparent 55%)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative font-mono text-[11px] uppercase tracking-[0.35em] text-foreground/75 group-hover:text-foreground/90 transition-colors duration-700", children: "View Media Archive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative font-mono text-[10px] text-foreground/40 group-hover:text-foreground/60 transition-colors duration-700", children: "→" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/engage", className: "group relative inline-flex items-center justify-center gap-3 px-8 py-4 md:px-10 md:py-5 border border-transparent rounded-sm transition-all duration-700 hover:border-foreground/[0.08] hover:bg-[var(--surface-level)]/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] uppercase tracking-[0.35em] text-foreground/50 group-hover:text-foreground/75 transition-colors duration-700", children: "Begin a Conversation" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-foreground/30 group-hover:text-foreground/50 transition-colors duration-700", children: "→" })
        ] })
      ] })
    ] })
  ] });
}
export {
  VoicesPage as component
};