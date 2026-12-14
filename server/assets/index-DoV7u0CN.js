import { f as useMotionValue, r as reactExports, b as useReducedMotion, c as useScroll, d as useTransform, j as jsxRuntimeExports, m as motion, h as useMotionValueEvent } from "./vendor-motion-C5d5sAsP.js";
import { L as Link } from "./router-ltOCb1Dv.js";
import { a as awardKalam, c as awardPatil, b as awardPranab } from "./award-pratibha-patil-BS9Zx7ox.js";
import { N as Nav } from "./Nav-C2KEKF3g.js";
const N_CHAPTERS = 7;
const CHAPTER_BANDS = [
  [0, 0.161],
  [0.161, 0.287],
  [0.287, 0.514],
  [0.514, 0.643],
  [0.643, 0.769],
  [0.769, 0.895],
  [0.895, 1]
];
const CONTENT_FADE = 0.06;
function getChapterFromProgress(sp) {
  for (let i = CHAPTER_BANDS.length - 1; i >= 0; i--) {
    const [bIn] = CHAPTER_BANDS[i];
    const threshold = i === 0 ? 0 : bIn - CONTENT_FADE / 2;
    if (sp >= threshold) return i;
  }
  return 0;
}
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (t) => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};
const HANDOVER_OUT = 0.5;
const HANDOVER_IN = 0.5;
const fadeOutAt = (t) => smoothstep(1 - clamp01(t / HANDOVER_OUT));
const fadeInAt = (t) => smoothstep(clamp01((t - HANDOVER_IN) / (1 - HANDOVER_IN)));
const GRADE_FADE = 0.1;
function gradeOpacityAt(sp, n) {
  const [bIn, bOut] = CHAPTER_BANDS[n];
  const half = GRADE_FADE / 2;
  const arrive = n === 0 ? 1 : fadeInAt((sp - (bIn - half)) / GRADE_FADE);
  const leave = n === N_CHAPTERS - 1 ? 1 : fadeOutAt((sp - (bOut - half)) / GRADE_FADE);
  return Math.min(arrive, leave);
}
function useChapterPhase(ids) {
  const phase = useMotionValue(0);
  const key = reactExports.useMemo(() => ids.join("|"), [ids]);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    const idList = key.split("|");
    let raf = 0;
    let centers = [];
    const measure = () => {
      centers = idList.map((id) => {
        const el = document.getElementById(id);
        if (!el) return Number.NaN;
        const rect = el.getBoundingClientRect();
        return window.scrollY + rect.top + rect.height * 0.5;
      });
    };
    const compute = () => {
      if (!centers.length || centers.some(Number.isNaN)) measure();
      if (!centers.length) return;
      const focal = window.scrollY + window.innerHeight * 0.5;
      const last = centers.length - 1;
      let raw = 0;
      if (focal <= centers[0]) raw = 0;
      else if (focal >= centers[last]) raw = last;
      else {
        for (let i = 0; i < last; i++) {
          const a = centers[i];
          const b = centers[i + 1];
          if (focal >= a && focal <= b) {
            raw = i + (focal - a) / Math.max(1, b - a);
            break;
          }
        }
      }
      const base = Math.floor(raw);
      const f = raw - base;
      const sharp = (() => {
        const k = 1.3;
        const x = (f - 0.5) * k;
        const s = 1 / (1 + Math.exp(-x));
        const s0 = 1 / (1 + Math.exp(k * 0.5));
        const s1 = 1 / (1 + Math.exp(-k * 0.5));
        return (s - s0) / (s1 - s0);
      })();
      phase.set(base + sharp);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(compute);
    };
    const onResize = () => {
      measure();
      compute();
    };
    measure();
    compute();
    const t1 = window.setTimeout(onResize, 120);
    const t2 = window.setTimeout(onResize, 600);
    const t3 = window.setTimeout(onResize, 1600);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    window.addEventListener("load", onResize);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      window.removeEventListener("load", onResize);
    };
  }, [key, phase]);
  return phase;
}
const HOME_CHAPTER_IDS = [
  "spark",
  "early-works",
  "presidential",
  "recognition",
  "carbon-intelligence",
  "industrial",
  "future"
];
function useReducedMotionSafe() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = reactExports.useState(false);
  reactExports.useEffect(() => setMounted(true), []);
  return mounted && Boolean(reduce);
}
function useIsMobileStage() {
  const [mobile, setMobile] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px) and (orientation: portrait)");
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return mobile;
}
const TOTAL_VH = 1100;
const INDEX = [
  { to: "/early-works", label: "Early Works" },
  { to: "/innovations", label: "Innovations" },
  { to: "/ventures", label: "Ventures" },
  { to: "/recognitions", label: "Recognitions" },
  { to: "/voices", label: "Voices" },
  { to: "/essays", label: "Essays" },
  { to: "/news", label: "News" },
  { to: "/engage", label: "Engage" }
];
function ContentShield({
  align = "left",
  strength = 0.72,
  className = ""
}) {
  const s = strength;
  const o = (v) => (s * v).toFixed(2);
  let bg;
  if (align === "left") {
    bg = `linear-gradient(90deg,
      rgba(0,0,0,${o(1)})  0%,
      rgba(0,0,0,${o(0.97)})  8%,
      rgba(0,0,0,${o(0.88)}) 20%,
      rgba(0,0,0,${o(0.72)}) 34%,
      rgba(0,0,0,${o(0.5)}) 48%,
      rgba(0,0,0,${o(0.28)}) 60%,
      rgba(0,0,0,${o(0.1)}) 72%,
      transparent            82%)`;
  } else if (align === "right") {
    bg = `linear-gradient(270deg,
      rgba(0,0,0,${o(1)})  0%,
      rgba(0,0,0,${o(0.97)})  8%,
      rgba(0,0,0,${o(0.88)}) 20%,
      rgba(0,0,0,${o(0.72)}) 34%,
      rgba(0,0,0,${o(0.5)}) 48%,
      rgba(0,0,0,${o(0.28)}) 60%,
      rgba(0,0,0,${o(0.1)}) 72%,
      transparent            82%)`;
  } else {
    bg = [
      `radial-gradient(ellipse 78% 68% at 50% 46%,
        rgba(0,0,0,${o(0.82)})  0%,
        rgba(0,0,0,${o(0.62)}) 22%,
        rgba(0,0,0,${o(0.36)}) 50%,
        rgba(0,0,0,${o(0.1)}) 70%,
        transparent            82%)`,
      `linear-gradient(180deg,
        transparent            15%,
        rgba(0,0,0,${o(0.18)}) 45%,
        rgba(0,0,0,${o(0.34)}) 72%,
        rgba(0,0,0,${o(0.44)}) 100%)`
    ].join(", ");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "aria-hidden": true,
      className: `pointer-events-none absolute inset-0 ${className}`,
      style: { background: bg }
    }
  );
}
function ScrollProgressBar({ progress }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed left-0 right-0 top-0 z-[55] h-px bg-foreground/[0.04]",
      style: { willChange: "transform" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "h-full origin-left",
          style: {
            scaleX: progress,
            willChange: "transform",
            background: "linear-gradient(90deg, transparent, oklch(0.78 0.02 232 / 0.55) 35%, oklch(0.86 0.02 232 / 0.72) 65%, transparent)"
          }
        }
      )
    }
  );
}
function Eyebrow({
  n,
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: `text-[10px] uppercase tracking-[0.42em] md:tracking-[0.5em] [@media(max-width:340px)]:tracking-[0.3em] text-primary ${className}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/85", children: n }),
    " · ",
    children
  ] });
}
const CHAPTER_LINK = "inline-flex items-center gap-3 py-2 -my-2 text-[11px] uppercase tracking-[0.4em] [@media(max-width:340px)]:tracking-[0.28em] text-foreground/85 hover:text-foreground transition-colors";
function OriginHero() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full h-full flex items-center justify-center px-5 sm:px-6 [@media(max-height:560px)]:pt-14", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ContentShield, { align: "center", strength: 0.56 }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "film-copy relative z-10 max-w-4xl text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 md:mb-12 [@media(max-height:560px)]:mb-5 flex items-center justify-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-8 bg-foreground/20" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.42em] md:tracking-[0.5em] text-foreground/70", children: "01 · Origin" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-8 bg-foreground/20" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-[clamp(1.85rem,min(6.4vw,11.5vh),4.75rem)] [@media(max-width:340px)]:text-[1.6rem] leading-[1.04] md:leading-[1.0] tracking-[-0.035em] md:tracking-[-0.04em] font-medium", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block py-1 text-gradient", children: "Engineering" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block py-1 text-gradient", children: "what comes" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block py-1 text-foreground/95", children: "next." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mx-auto mt-10 md:mt-14 [@media(max-height:560px)]:mt-5 max-w-xl font-display text-[14.5px] md:text-[16px] leading-[1.6] tracking-[-0.005em] text-foreground/80 [text-wrap:balance]", children: [
        "A young inventor. A workbench.",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        "The beginning of a journey."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-6 max-w-md text-[12px] leading-[1.8] text-foreground/60 [text-wrap:balance] [@media(max-height:560px)]:hidden", children: "Engineering the future of industry. Graphene, nanomaterials and industrial systems, built in India." }),jsxRuntimeExports.jsx(Link,{to:"/contact",className:"btn-cinematic btn-cinematic-atmospheric",children:"Discuss an industrial challenge"}),jsxRuntimeExports.jsx(Link,{to:"/innovations",className:"btn-cinematic-ghost",children:"Explore the work"})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-[3px]",
        style: { paddingBottom: "env(safe-area-inset-bottom, 0px)" },
        "aria-hidden": true,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-12 sm:h-16 bg-gradient-to-b from-foreground/18 via-foreground/10 to-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute top-0 w-[3px] h-[3px] rounded-full",
                style: {
                  background: "oklch(0.88 0.04 232 / 0.85)",
                  boxShadow: "0 0 6px 1px oklch(0.78 0.06 232 / 0.55)",
                  left: "50%",
                  marginLeft: -1.5,
                  opacity: 0,
                  animation: "scroll-dot 2.2s linear infinite"
                }
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center gap-[3px]", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "svg",
            {
              width: "10",
              height: "6",
              viewBox: "0 0 10 6",
              fill: "none",
              style: { opacity: 0.15, animation: `scroll-chev 1.4s ease-in-out ${i * 0.22}s infinite` },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: "M1 1L5 5L9 1",
                  stroke: "currentColor",
                  strokeWidth: "1.2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  className: "text-foreground/60"
                }
              )
            },
            i
          )) })
        ]
      }
    )
  ] });
}
function EarlyWorksContent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full h-full flex items-end pb-[17vh] md:items-center md:pb-0 stage-ls:items-center stage-ls:pb-0 px-5 sm:px-6 lg:pl-32 xl:pl-36 stage-ls:pt-14", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ContentShield, { align: "right", strength: 0.8, className: "hidden md:block" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": true,
        className: "md:hidden pointer-events-none absolute inset-0",
        style: {
          background: "linear-gradient(180deg, transparent 36%, rgba(0,0,0,0.52) 50%, rgba(0,0,0,0.82) 68%, rgba(0,0,0,0.90) 100%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 mx-auto grid w-full max-w-6xl md:grid-cols-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "film-copy md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Eyebrow, { n: "02", className: "mb-4 md:mb-6 stage-ls:mb-3", children: "Early Works" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-[clamp(1.9rem,min(4.4vw,9.5vh),3.5rem)] leading-[1.06] tracking-[-0.03em] font-medium text-gradient", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: "Six years." }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: "Six inventions." }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: "One purpose." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 md:mt-7 stage-ls:mt-4 font-mono text-[10.5px] uppercase tracking-[0.3em] text-foreground/75", children: "2008–2013" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2.5 max-w-[26rem] text-[14.5px] md:text-base leading-relaxed text-foreground/80 [text-wrap:balance]", children: "From vehicle safety and assistive technology to energy and wearable safety." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/early-works", className: `mt-6 md:mt-9 stage-ls:mt-5 ${CHAPTER_LINK}`, children: "Explore Early Works →" })
    ] }) })
  ] });
}
const PRESIDENTIAL_PLATES = [
  {
    src: awardKalam,
    w: 1195,
    h: 896,
    caption: "With Dr. A.P.J. Abdul Kalam",
    meta: "Presidential Award · NIF · 2009",
    focus: "center 30%"
  },
  {
    src: awardPatil,
    w: 1172,
    h: 912,
    caption: "With President Pratibha Patil",
    meta: "Presidential Award · 2010",
    focus: "center"
  },
  {
    src: awardPranab,
    w: 1183,
    h: 896,
    caption: "With President Pranab Mukherjee",
    meta: "Presidential Award · 2013",
    focus: "left top"
  }
];
const PRES_ENTER_SPAN = CONTENT_FADE * (1 - HANDOVER_IN);
const PRES_ENTER_FROM = CHAPTER_BANDS[2][0] - PRES_ENTER_SPAN;
const PRES_NOTE = [0.05, 0.5];
const PRES_PLATES = [
  [0.1, 0.55],
  [0.3, 0.75],
  [0.5, 0.95]
];
const PRES_FOOT = [0.55, 0.95];
const PRES_RISE = 12;
function useReveal(sp, [from, to], rise) {
  const opacity = useTransform(sp, (v) => {
    const t = (v - PRES_ENTER_FROM) / PRES_ENTER_SPAN;
    return smoothstep(clamp01((t - from) / (to - from)));
  });
  const y = useTransform(opacity, (o) => (1 - o) * rise);
  return { opacity, y };
}
const HALL_VEIL = {
  laptop: "linear-gradient(180deg, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.78) 8%, rgba(0,0,0,0.62) 13%, rgba(0,0,0,0.62) 30%, rgba(0,0,0,0.76) 46%, rgba(0,0,0,0.80) 100%)",
  phone: "linear-gradient(180deg, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.72) 30%, rgba(0,0,0,0.76) 56%, rgba(0,0,0,0.80) 100%)"
};
function HallVeil({ variant }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "aria-hidden": true,
      className: "pointer-events-none absolute inset-0",
      style: { background: HALL_VEIL[variant] }
    }
  );
}
function HeadScrim() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "aria-hidden": true,
      className: "pointer-events-none absolute -z-10 left-[-50vw] right-[-50vw] -top-9 -bottom-8",
      style: {
        background: "linear-gradient(180deg, transparent 0, rgba(0,0,0,0.27) 2.25rem, rgba(0,0,0,0.27) calc(100% - 2rem), transparent 100%)"
      }
    }
  );
}
function ArchivePlate({ plate, armed }) {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!armed) return;
    ref.current?.decode?.().catch(() => {
    });
  }, [armed]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("figure", { className: "min-w-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "archive-grade-wrap relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[oklch(0.08_0.006_250)] ring-1 ring-foreground/[0.16] shadow-[0_28px_64px_-30px_oklch(0_0_0/0.95)]", children: armed && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        ref,
        src: plate.src,
        alt: `${plate.caption}. ${plate.meta}.`,
        width: plate.w,
        height: plate.h,
        decoding: "async",
        draggable: false,
        className: "archive-grade absolute inset-0 h-full w-full object-cover",
        style: { objectPosition: plate.focus }
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("figcaption", { className: "mt-2.5 md:mt-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block font-display text-[13.5px] md:text-[15px] leading-snug tracking-[-0.01em] text-foreground/95", children: plate.caption }),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 block font-mono text-[9.5px] md:text-[10px] xl:text-[10.5px] uppercase tracking-[0.2em] text-foreground/95 [@media(orientation:landscape)_and_(max-height:340px)]:hidden", children: plate.meta })
    ] })
  ] });
}
function PresidentialContent({
  armed,
  sp,
  rise,
  wc
}) {
  const note = useReveal(sp, PRES_NOTE, rise);
  const plate0 = useReveal(sp, PRES_PLATES[0], rise);
  const plate1 = useReveal(sp, PRES_PLATES[1], rise);
  const plate2 = useReveal(sp, PRES_PLATES[2], rise);
  const foot = useReveal(sp, PRES_FOOT, rise);
  const plates = [plate0, plate1, plate2];
  return (
    /* Symmetric gutters sized to the chapter rail (68px backing panel), and
       pt matching the fixed header, so the block centres in the frame below
       the chrome rather than in the raw viewport. This is the tallest
       composition on the page. */
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full h-full flex items-center justify-center px-5 sm:px-6 lg:px-24 xl:px-28 md:pt-[68px] max-md:stage-ls:pt-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(HallVeil, { variant: "laptop" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 mx-auto w-full max-w-6xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "film-copy relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(HeadScrim, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Eyebrow, { n: "03", className: "mb-4 md:mb-5 [@media(max-height:560px)]:mb-2.5", children: "Presidential Recognition" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end justify-between gap-x-14 gap-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-[clamp(1.5rem,min(4.1vw,7.6vh),3.4rem)] leading-[1.05] tracking-[-0.03em] font-medium text-gradient", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: "Six Presidential Awards." }),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: "Three Presidents of India." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                className: "max-w-[23rem] pb-1 [@media(max-height:560px)]:hidden",
                style: { opacity: note.opacity, y: note.y, willChange: wc },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10.5px] uppercase tracking-[0.3em] text-foreground/75", children: "2008–2013" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-[15px] leading-relaxed text-foreground/85", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: "Six national recognitions." }),
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: "A journey of invention that continues today." })
                  ] })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { maxWidth: "clamp(15rem, max(calc(400vh - 1552px), 92vh), 100%)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-7 lg:mt-9 [@media(max-height:560px)]:mt-3 grid grid-cols-3 gap-4 lg:gap-5", children: PRESIDENTIAL_PLATES.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "min-w-0",
              style: { opacity: plates[i].opacity, y: plates[i].y, willChange: wc },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArchivePlate, { plate: p, armed })
            },
            p.caption
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "mt-6 lg:mt-7 [@media(max-height:560px)]:mt-2 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3",
              style: { opacity: foot.opacity, y: foot.y, willChange: wc },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12.5px] lg:text-[13px] leading-snug text-foreground/85 [@media(max-height:560px)]:hidden", children: "Selected moments from the Presidential recognition archive · 2008–2013" }),
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/recognitions", className: CHAPTER_LINK, children: "View Presidential Archive →" })
              ]
            }
          )
        ] })
      ] })
    ] })
  );
}
function PresidentialMobile({
  lp,
  armed
}) {
  const [bIn, bOut] = CHAPTER_BANDS[2];
  const HOLD = (bOut - bIn - CONTENT_FADE) / (bOut - bIn);
  const span = (HOLD - 2 * STAGE_FADE) / 3;
  const from = (i) => i * (span + STAGE_FADE);
  const op0 = useTransform(lp, (v) => stageOp(v, 0, span));
  const op1 = useTransform(lp, (v) => stageOp(v, from(1), from(1) + span));
  const op2 = useTransform(lp, (v) => stageOp(v, from(2), 1, true));
  const plateOps = [op0, op1, op2];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full h-full overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(HallVeil, { variant: "phone" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "film-copy absolute inset-x-6 top-[13.5%] z-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Eyebrow, { n: "03", className: "mb-3.5", children: "Presidential Recognition" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-[clamp(1.35rem,6.4vw,1.6rem)] leading-[1.12] tracking-[-0.03em] font-medium text-gradient", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: "Six Presidential Awards." }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: "Three Presidents of India." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "film-copy film-copy-bleed absolute inset-x-6 top-[27.5%] stage-ps:top-[30%] z-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "invisible", "aria-hidden": true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/3]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2.5 h-[2.6rem]" })
      ] }),
      PRESIDENTIAL_PLATES.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "absolute inset-0",
          style: { opacity: plateOps[i] },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArchivePlate, { plate: p, armed })
        },
        p.caption
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-[36ch] text-[14.5px] leading-[1.55] text-foreground/80 [text-wrap:balance] [@media(max-height:700px)]:hidden", children: "Six national recognitions. A journey of invention that continues today." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2.5 max-w-[40ch] text-[12px] leading-[1.5] text-foreground/85 [@media(max-height:700px)]:hidden", children: "Selected moments from the Presidential recognition archive · 2008–2013" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/recognitions", className: `mt-5 ${CHAPTER_LINK}`, children: "View Presidential Archive →" })
    ] })
  ] });
}
const HONOURS = [
  { year: "2010", title: "MIT Technology Review", note: "Top 10 feature" },
  { year: "2010", title: "Intel IRIS", note: "Best Popular Invention" },
  { year: "2010", title: "INK Talks", note: "Fellow" },
  { year: "2011", title: "NASA recognition", note: "Huntsville, Alabama" },
  { year: "2012", title: "TED@Bangalore", note: "Speaker" },
  { year: "2013–14", title: "MIT Fab-10 & Fab-11", note: "Awardee" }
];
function GlobalContent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full h-full flex items-center px-5 sm:px-6 lg:pl-32 xl:pl-36 stage-ls:pt-14 md:stage-ls:pt-[72px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ContentShield, { align: "right", strength: 0.82, className: "hidden md:block" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ContentShield, { align: "center", strength: 0.8, className: "md:hidden" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 mx-auto grid w-full max-w-6xl md:grid-cols-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "film-copy md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Eyebrow, { n: "04", className: "mb-4 md:mb-6 stage-ls:mb-3 [@media(orientation:landscape)_and_(max-height:340px)]:hidden", children: "Global Recognition" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-[clamp(1.75rem,min(4.4vw,8vh),3.5rem)] leading-[1.06] tracking-[-0.03em] font-medium text-gradient", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: "From India to" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: "the global stage." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-7 md:mt-9 stage-ps:mt-4 stage-ls:mt-2 max-w-[27rem]", children: HONOURS.map((h) => (
        /* A baseline flex row, so the year, the name and the note are
           three flex items and their text would otherwise run together
           for anything that does not execute CSS. The explicit spaces
           are dropped from layout and kept in the text stream. */
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "li",
          {
            className: "flex items-baseline gap-4 [@media(max-width:340px)]:gap-3 border-t border-foreground/[0.12] py-2.5 md:py-3 stage-ps:py-1.5 stage-ls:py-0.5",
            style: { textShadow: "0 1px 8px oklch(0.02 0.006 260 / 0.75)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-[4.1rem] [@media(max-width:340px)]:w-[3.4rem] shrink-0 font-mono text-[10px] md:text-[10.5px] tracking-[0.16em] text-foreground/95", children: h.year }),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-[14.5px] md:text-[16px] tracking-[-0.01em] text-foreground/95", children: h.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/35", children: " · " }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12.5px] md:text-[14px] text-foreground/85", children: h.note })
              ] })
            ]
          },
          h.title
        )
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/recognitions", className: `mt-6 md:mt-8 stage-ps:mt-4 stage-ls:mt-3 ${CHAPTER_LINK}`, children: "Explore Recognitions →" })
    ] }) })
  ] });
}
function MaterialContent() {
  return (
    /* The lattice has one labelled atom, a "C" sitting dead centre of the
       frame, and both first layouts ran type through it. On a laptop the
       headline was two long lines and "materials." ended on the atom; on a
       phone the frame is a centre crop, the block was centred, and the "C"
       showed through the middle of the word. So the headline is three short
       lines, which end well left of centre, and on a phone the block is a
       lower third with the atom clear above it. */
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full h-full flex items-end pb-[15vh] md:items-center md:pb-0 stage-ls:items-center stage-ls:pb-0 px-5 sm:px-6 lg:pl-32 lg:pr-16 xl:pl-36 xl:pr-20 stage-ls:pt-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ContentShield, { align: "left", strength: 0.82, className: "hidden md:block" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "aria-hidden": true,
          className: "md:hidden pointer-events-none absolute inset-0",
          style: {
            background: "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.50) 54%, rgba(0,0,0,0.80) 70%, rgba(0,0,0,0.90) 100%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "film-copy relative z-10 mr-auto text-left max-w-2xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px w-20 md:w-24 mb-6 md:mb-7 stage-ls:mb-3 bg-gradient-to-r from-primary via-accent to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Eyebrow, { n: "05", className: "mb-4 md:mb-6 stage-ls:mb-3", children: "Advanced Materials" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-[clamp(1.9rem,min(5.2vw,10vh),4rem)] leading-[1.04] tracking-[-0.025em] font-medium text-gradient mb-5 md:mb-7 stage-ls:mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: "From inventions" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: "to intelligent" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: "materials." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[15px] md:text-lg text-foreground/80 leading-relaxed max-w-md", children: "Graphene and advanced materials became the next chapter of the work." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hidden md:block stage-ls:hidden mt-3 text-base text-foreground/70 leading-relaxed max-w-md", children: "A single sheet of carbon, made cleanly and at scale, changes what concrete, batteries, coatings and composites can do." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/innovations", className: `mt-6 md:mt-10 stage-ls:mt-4 ${CHAPTER_LINK}`, children: "Explore Innovations →" })
      ] })
    ] })
  );
}
const PRODUCTS = [
  { name: "Graphacrete", what: "Concrete admixture" },
  { name: "Graffisol", what: "Solar coating" },
  { name: "Graphenode", what: "Battery electrode materials" },
  { name: "Thermene", what: "Thermal interface compound" }
];
function IndustrialContent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full h-full flex items-center px-5 sm:px-6 lg:pl-32 lg:pr-16 xl:pl-36 xl:pr-20 stage-ls:pt-14", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ContentShield, { align: "right", strength: 0.88 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ContentShield, { align: "left", strength: 0.7, className: "md:hidden" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "film-copy relative z-10 ml-auto md:text-right max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px w-20 md:w-24 mb-7 stage-ls:mb-3 md:ml-auto bg-gradient-to-r md:bg-gradient-to-l from-primary via-accent to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Eyebrow, { n: "06", className: "mb-6 stage-ls:mb-3", children: "Industrial Impact" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-[clamp(1.75rem,min(4.6vw,9.5vh),3.6rem)] [@media(max-width:340px)]:text-[1.55rem] leading-[1.05] tracking-[-0.025em] font-medium text-gradient mb-7 stage-ls:mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: "One material platform." }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: "Many industries." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-[15px] md:text-base text-foreground/85 leading-relaxed max-w-[26rem] stage-ls:max-w-none ml-auto [@media(orientation:landscape)_and_(max-height:340px)]:hidden",
          style: { textShadow: "0 1px 10px oklch(0.02 0.006 260 / 0.8)" },
          children: "Concrete. Solar. Batteries. Thermal management. Advanced composites."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "ul",
        {
          className: "mt-4 stage-ls:mt-2 max-w-[26rem] ml-auto",
          style: { textShadow: "0 1px 8px oklch(0.02 0.006 260 / 0.85)" },
          children: PRODUCTS.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              className: "text-[13px] md:text-[13.5px] leading-[1.7] stage-ls:leading-[1.5]",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10.5px] uppercase tracking-[0.22em] text-foreground/85", children: p.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/35", children: " · " }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/80", children: p.what })
              ]
            },
            p.name
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "mt-6 stage-ls:mt-2 text-sm md:text-[15px] text-foreground/70 leading-relaxed max-w-[26rem] ml-auto",
          style: { textShadow: "0 1px 10px oklch(0.02 0.006 260 / 0.8)" },
          children: "Six operating companies carry that platform into industry."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-9 stage-ls:mt-4 flex flex-wrap items-center justify-start md:justify-end gap-x-8 gap-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/innovations", className: CHAPTER_LINK, children: "See the Work →" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/ventures", className: CHAPTER_LINK, children: "View Ventures →" })
      ] })
    ] })
  ] });
}
const ROLES = ["Inventor", "Entrepreneur", "Speaker", "Advisor", "Mentor"];
function RoleLine({
  className = "",
  rows = false
}) {
  const dot = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-2.5 text-foreground/30", children: " · " });
  if (rows) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: `font-mono uppercase ${className}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block", children: [
        ROLES[0],
        dot,
        ROLES[1]
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: " · " }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mt-1.5 block", children: [
        ROLES[2],
        dot,
        ROLES[3],
        dot,
        ROLES[4]
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `flex flex-wrap items-center justify-center gap-y-1.5 font-mono uppercase ${className}`, children: ROLES.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center whitespace-nowrap", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: r }),
    i < ROLES.length - 1 && dot
  ] }, r)) });
}
const NAME_CLASS = "font-light uppercase tracking-[0.44em] pl-[0.44em] text-foreground/90";
const LAST_LINE_SHADOW = "0 2px 22px oklch(0.04 0.010 240 / 0.7), 0 1px 8px oklch(0.04 0.010 240 / 0.5)";
function FutureContent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full h-full flex flex-col items-center justify-center text-center overflow-hidden md:pt-[68px] max-md:stage-ls:pt-14", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ContentShield, { align: "center", strength: 0.84 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        "aria-hidden": true,
        className: "pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[120%] h-[44%] mix-blend-screen",
        style: {
          background: "radial-gradient(ellipse 60% 55% at 50% 50%, oklch(0.50 0.022 232 / 0.10), transparent 72%)",
          filter: "blur(40px)",
          willChange: "opacity"
        },
        animate: { opacity: [0.45, 0.62, 0.45] },
        transition: { duration: 13, repeat: Infinity, ease: "easeInOut" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": true,
        className: "pointer-events-none absolute inset-x-0 bottom-0 h-[30%]",
        style: {
          background: "linear-gradient(180deg, transparent 0%, oklch(0.018 0.005 250 / 0.10) 60%, oklch(0.014 0.004 250 / 0.18) 100%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "film-copy relative z-10 w-full max-w-3xl px-5 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-[clamp(0.6rem,3vh,1.75rem)] text-[10px] uppercase tracking-[0.42em] md:tracking-[0.5em] text-foreground/95", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "07" }),
        " · ",
        "The Work Continues"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mb-[clamp(1.5rem,5vh,2.75rem)] max-w-xl font-display italic text-[14px] md:text-[15px] leading-[1.65] text-foreground/75 [@media(max-height:560px)]:hidden", children: "The future is not imagined. It is engineered quietly." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `mb-[clamp(0.75rem,2.2vh,1.4rem)] text-[clamp(14px,1.55vw,21px)] leading-none ${NAME_CLASS}`, children: "Sushanth Paatnaik" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mx-auto font-display text-[clamp(1.9rem,min(5.6vw,8.4vh),4.5rem)] leading-[1.0] tracking-[-0.035em] font-medium", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block py-1 max-md:stage-ls:py-0 text-gradient", children: "I build" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block py-1 max-md:stage-ls:py-0 text-gradient", children: "what does not" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block py-1 max-md:stage-ls:py-0 text-foreground/95", style: { textShadow: LAST_LINE_SHADOW }, children: "yet exist." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(RoleLine, { className: "mt-[clamp(1.25rem,4vh,2.25rem)] text-[10.5px] md:text-[11px] tracking-[0.3em] text-foreground/90" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2.5 font-mono text-[10.5px] md:text-[11px] uppercase tracking-[0.3em] text-foreground/70 [@media(orientation:landscape)_and_(max-height:340px)]:hidden", children: "25 Innovations · 6 Ventures" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-[clamp(1.5rem,4.6vh,2.75rem)] flex flex-col items-center justify-center gap-4 sm:flex-row sm:items-center sm:gap-5 stage-ls:flex-row stage-ls:gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "btn-cinematic btn-cinematic-atmospheric", children: "Begin a conversation" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", className: "btn-cinematic-ghost", children: "Explore my journey →" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "nav",
        {
          "aria-label": "Sections",
          className: "mt-[clamp(1.5rem,4.6vh,2.75rem)] -mx-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 [@media(max-height:560px)]:hidden",
          children: INDEX.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: s.to,
                className: "inline-block py-2 -my-2 font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/85 hover:text-foreground transition-colors",
                children: s.label
              }
            ),
            " "
          ] }, s.to))
        }
      )
    ] })
  ] });
}
function FutureMobile({ lp }) {
  const opA = useTransform(lp, (v) => stageOp(v, 0, 0.34));
  const opB = useTransform(lp, (v) => stageOp(v, 0.395, 1, true));
  const peB = useTransform(opB, (v) => v > 0.5 ? "auto" : "none");
  const band = "absolute inset-x-0 top-[24%] px-6 text-center";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full h-full overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "future-mobile-scrim pointer-events-none absolute inset-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "absolute inset-x-0 top-[16%] z-10 text-center text-[10px] uppercase tracking-[0.32em] text-foreground/95", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "07" }),
      " · ",
      "The Work Continues"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.p,
      {
        className: `${band} z-10 font-display italic text-[17px] leading-[1.6] text-foreground/85`,
        style: { opacity: opA, textShadow: "0 1px 12px oklch(0.03 0.008 250 / 0.7)" },
        children: [
          "The future is not imagined.",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "It is engineered quietly."
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        className: "absolute inset-0 z-10",
        style: { opacity: opB, pointerEvents: peB },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: band, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `mb-4 text-[13px] leading-none ${NAME_CLASS}`, children: "Sushanth Paatnaik" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-[clamp(2.2rem,10.6vw,2.9rem)] leading-[1.02] tracking-[-0.035em] font-medium", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block py-0.5 text-gradient", children: "I build" }),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block py-0.5 text-gradient", children: "what does not" }),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block py-0.5 text-foreground/95", style: { textShadow: LAST_LINE_SHADOW }, children: "yet exist." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(RoleLine, { rows: true, className: "mt-6 text-[10px] tracking-[0.24em] text-foreground/80" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/75", children: "25 Innovations · 6 Ventures" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "aria-hidden": true,
              className: "pointer-events-none absolute inset-x-0 bottom-0 h-[38%]",
              style: {
                background: "linear-gradient(180deg, transparent 0%, oklch(0.02 0.006 260 / 0.40) 30%, oklch(0.02 0.006 260 / 0.78) 68%, oklch(0.02 0.006 260 / 0.90) 100%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 px-6",
              style: { paddingBottom: "max(1.5rem, calc(env(safe-area-inset-bottom, 0px) + 1.1rem))" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: "/contact",
                    className: "group inline-flex items-center gap-3 border-b border-foreground/35 pb-2 text-[13px] uppercase tracking-[0.34em] text-foreground/95 transition-colors hover:border-foreground/70 active:border-foreground/70",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Begin a conversation" }),
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "transition-transform duration-300 group-active:translate-x-1", "aria-hidden": true, children: "→" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/about",
                    className: "inline-flex min-h-6 items-center text-[11px] uppercase tracking-[0.3em] text-foreground/75 transition-colors hover:text-foreground active:text-foreground",
                    children: "Explore my journey →"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/65", children: "© 2026 Sushanth Paatnaik" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/65", children: "Intelligent matter. Precision engineering. Industrial scale." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
                    className: "inline-flex min-h-6 items-center font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/85 transition-colors hover:text-foreground",
                    children: "Back to top ↑"
                  }
                )
              ]
            }
          )
        ]
      }
    )
  ] });
}
const OV = CONTENT_FADE;
const STAGE_FADE = 0.055;
function stageOp(v, from, to, hold = false) {
  const arrive = from <= 0 ? 1 : fadeInAt((v - from + STAGE_FADE) / STAGE_FADE);
  if (hold) return arrive;
  return Math.min(arrive, fadeOutAt((v - to) / STAGE_FADE));
}
function chapOp(sp, n) {
  const [bIn, bOut] = CHAPTER_BANDS[n];
  const fadeW = OV;
  const fiStart = bIn - fadeW;
  const foStart = bOut - fadeW;
  const tOut = (sp - foStart) / fadeW;
  const tIn = (sp - fiStart) / fadeW;
  if (n === 0) {
    if (sp <= foStart) return 1;
    if (sp <= bOut) return fadeOutAt(tOut);
    return 0;
  }
  if (n === N_CHAPTERS - 1) {
    if (sp <= fiStart) return 0;
    if (sp <= bIn) return fadeInAt(tIn);
    return 1;
  }
  if (sp <= fiStart) return 0;
  if (sp <= bIn) return fadeInAt(tIn);
  if (sp <= foStart) return 1;
  if (sp <= bOut) return fadeOutAt(tOut);
  return 0;
}
function chapY(sp, n, yIn, yOut) {
  const [bIn, bOut] = CHAPTER_BANDS[n];
  const fadeW = OV;
  const fiStart = bIn - fadeW;
  const foStart = bOut - fadeW;
  const tOut = (sp - foStart) / fadeW;
  const tIn = (sp - fiStart) / fadeW;
  if (n === 0) {
    if (sp <= foStart) return 0;
    if (sp <= bOut) return (1 - fadeOutAt(tOut)) * yOut;
    return yOut;
  }
  if (n === N_CHAPTERS - 1) {
    if (sp <= fiStart) return yIn;
    if (sp <= bIn) return yIn * (1 - fadeInAt(tIn));
    return 0;
  }
  if (sp <= fiStart) return yIn;
  if (sp <= bIn) return yIn * (1 - fadeInAt(tIn));
  if (sp <= foStart) return 0;
  if (sp <= bOut) return (1 - fadeOutAt(tOut)) * yOut;
  return yOut;
}
const ARM_PLATES_AT = 1;
function ScrollSections() {
  const reduce = useReducedMotionSafe();
  const mobile = useIsMobileStage();
  const { scrollYProgress } = useScroll();
  const isTouch = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches;
  const wc = reduce || isTouch ? "auto" : "opacity, transform";
  const yIn = reduce ? 0 : 6;
  const yOut = reduce ? 0 : -4;
  const op0 = useTransform(scrollYProgress, (sp) => chapOp(sp, 0));
  const op1 = useTransform(scrollYProgress, (sp) => chapOp(sp, 1));
  const op2 = useTransform(scrollYProgress, (sp) => chapOp(sp, 2));
  const op3 = useTransform(scrollYProgress, (sp) => chapOp(sp, 3));
  const op4 = useTransform(scrollYProgress, (sp) => chapOp(sp, 4));
  const op5 = useTransform(scrollYProgress, (sp) => chapOp(sp, 5));
  const op6 = useTransform(scrollYProgress, (sp) => chapOp(sp, 6));
  const dominant = useTransform(scrollYProgress, getChapterFromProgress);
  const pe0 = useTransform(dominant, (d) => d === 0 ? "auto" : "none");
  const pe1 = useTransform(dominant, (d) => d === 1 ? "auto" : "none");
  const pe2 = useTransform(dominant, (d) => d === 2 ? "auto" : "none");
  const pe3 = useTransform(dominant, (d) => d === 3 ? "auto" : "none");
  const pe4 = useTransform(dominant, (d) => d === 4 ? "auto" : "none");
  const pe5 = useTransform(dominant, (d) => d === 5 ? "auto" : "none");
  const pe6 = useTransform(dominant, (d) => d === 6 ? "auto" : "none");
  const [activeChapter, setActiveChapter] = reactExports.useState(0);
  const [armed, setArmed] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const apply = (d) => {
      setActiveChapter(d);
      if (d >= ARM_PLATES_AT) setArmed(true);
    };
    apply(dominant.get());
    return dominant.on("change", apply);
  }, [dominant]);
  const y0 = useTransform(scrollYProgress, (sp) => chapY(sp, 0, yIn, yOut));
  const y1 = useTransform(scrollYProgress, (sp) => chapY(sp, 1, yIn, yOut));
  const y2 = useTransform(scrollYProgress, (sp) => chapY(sp, 2, yIn, yOut));
  const y3 = useTransform(scrollYProgress, (sp) => chapY(sp, 3, yIn, yOut));
  const y4 = useTransform(scrollYProgress, (sp) => chapY(sp, 4, yIn, yOut));
  const y5 = useTransform(scrollYProgress, (sp) => chapY(sp, 5, yIn, yOut));
  const y6 = useTransform(scrollYProgress, (sp) => chapY(sp, 6, yIn, yOut));
  const lp2 = useTransform(scrollYProgress, (sp) => {
    const [bIn, bOut] = CHAPTER_BANDS[2];
    return clamp01((sp - bIn) / (bOut - bIn));
  });
  const lp6 = useTransform(scrollYProgress, (sp) => {
    const [bIn, bOut] = CHAPTER_BANDS[6];
    return clamp01((sp - bIn) / (bOut - bIn));
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", style: { height: `${TOTAL_VH}vh` }, children: HOME_CHAPTER_IDS.map((id, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        id,
        "aria-hidden": true,
        style: {
          position: "absolute",
          top: `${(CHAPTER_BANDS[i][0] + CHAPTER_BANDS[i][1]) / 2 * (TOTAL_VH - 100)}vh`,
          height: 0,
          width: "100%"
        }
      },
      id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "fixed inset-0 overflow-clip cinematic-stage-overlay",
        style: { pointerEvents: "none" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollProgressBar, { progress: scrollYProgress }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute inset-0",
              style: { opacity: op0, y: y0, pointerEvents: pe0, willChange: wc },
              "aria-hidden": activeChapter !== 0,
              inert: activeChapter !== 0,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(OriginHero, {})
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute inset-0 flex items-center",
              style: { opacity: op1, y: y1, pointerEvents: pe1, willChange: wc },
              "aria-hidden": activeChapter !== 1,
              inert: activeChapter !== 1,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(EarlyWorksContent, {})
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute inset-0 flex items-center",
              style: { opacity: op2, y: y2, pointerEvents: pe2, willChange: wc },
              "aria-hidden": activeChapter !== 2,
              inert: activeChapter !== 2,
              children: mobile ? /* @__PURE__ */ jsxRuntimeExports.jsx(PresidentialMobile, { lp: lp2, armed }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                PresidentialContent,
                {
                  armed,
                  sp: scrollYProgress,
                  rise: reduce ? 0 : PRES_RISE,
                  wc
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute inset-0 flex items-center",
              style: { opacity: op3, y: y3, pointerEvents: pe3, willChange: wc },
              "aria-hidden": activeChapter !== 3,
              inert: activeChapter !== 3,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(GlobalContent, {})
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute inset-0 flex items-center",
              style: { opacity: op4, y: y4, pointerEvents: pe4, willChange: wc },
              "aria-hidden": activeChapter !== 4,
              inert: activeChapter !== 4,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(MaterialContent, {})
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute inset-0 flex items-center",
              style: { opacity: op5, y: y5, pointerEvents: pe5, willChange: wc },
              "aria-hidden": activeChapter !== 5,
              inert: activeChapter !== 5,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(IndustrialContent, {})
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute inset-0 flex flex-col items-center justify-center",
              style: { opacity: op6, y: y6, pointerEvents: pe6, willChange: wc },
              "aria-hidden": activeChapter !== 6,
              inert: activeChapter !== 6,
              children: mobile ? /* @__PURE__ */ jsxRuntimeExports.jsx(FutureMobile, { lp: lp6 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(FutureContent, {})
            }
          )
        ]
      }
    )
  ] });
}
const LOADER_SESSION_KEY = "sp_preloader_seen";
const MIN_SHOW_MS = 1400;
const FAILSAFE_MS = 8e3;
const PAUSE_MS = 200;
const FADE_OUT_MS = 400;
function Loader({
  progress,
  onDone
}) {
  const [entering, setEntering] = reactExports.useState(false);
  const [exiting, setExiting] = reactExports.useState(false);
  const [done, setDone] = reactExports.useState(() => {
    if (typeof window === "undefined") return false;
    const navType = performance.getEntriesByType?.("navigation")[0]?.type;
    const isReload = navType === "reload";
    return sessionStorage.getItem(LOADER_SESSION_KEY) === "1" && !isReload;
  });
  const [failsafe, setFailsafe] = reactExports.useState(false);
  const startRef = reactExports.useRef(0);
  const exitedRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    const navType = performance.getEntriesByType?.("navigation")[0]?.type;
    const isReload = navType === "reload";
    if (sessionStorage.getItem(LOADER_SESSION_KEY) === "1" && !isReload) {
      onDone?.();
      return;
    }
    sessionStorage.setItem(LOADER_SESSION_KEY, "1");
    startRef.current = Date.now();
    const raf = requestAnimationFrame(() => setEntering(true));
    return () => cancelAnimationFrame(raf);
  }, []);
  reactExports.useEffect(() => {
    if (done) return;
    const prev = document.body.style.overflow;
    const prevTA = document.body.style.touchAction;
    document.body.style.overflow = "hidden";
    document.body.style.touchAction = "none";
    return () => {
      document.body.style.overflow = prev;
      document.body.style.touchAction = prevTA;
    };
  }, [done]);
  reactExports.useEffect(() => {
    if (done) return;
    const stopWheel = (e) => e.preventDefault();
    const stopTouch = (e) => e.preventDefault();
    const stopKeys = (e) => {
      if ([" ", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(e.key))
        e.preventDefault();
    };
    window.addEventListener("wheel", stopWheel, { passive: false });
    window.addEventListener("touchmove", stopTouch, { passive: false });
    window.addEventListener("keydown", stopKeys);
    return () => {
      window.removeEventListener("wheel", stopWheel);
      window.removeEventListener("touchmove", stopTouch);
      window.removeEventListener("keydown", stopKeys);
    };
  }, [done]);
  reactExports.useEffect(() => {
    const t = setTimeout(() => setFailsafe(true), FAILSAFE_MS);
    return () => clearTimeout(t);
  }, []);
  reactExports.useEffect(() => {
    if (progress < 100 || done || exiting || exitedRef.current) return;
    const elapsed = Date.now() - startRef.current;
    const remaining = Math.max(0, MIN_SHOW_MS - elapsed);
    const t = setTimeout(() => {
      if (exitedRef.current) return;
      exitedRef.current = true;
      const t2 = setTimeout(() => {
        setExiting(true);
        setTimeout(() => {
          setDone(true);
          onDone?.();
        }, FADE_OUT_MS);
      }, PAUSE_MS);
      return () => clearTimeout(t2);
    }, remaining);
    return () => clearTimeout(t);
  }, [progress, done, exiting, onDone]);
  if (done) return null;
  const pct = Math.min(100, Math.max(0, Math.round(progress)));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none",
      style: {
        backgroundColor: "#050816",
        opacity: exiting ? 0 : 1,
        transition: exiting ? `opacity ${FADE_OUT_MS}ms cubic-bezier(0.19, 1, 0.22, 1)` : "none",
        willChange: "opacity",
        transform: "translateZ(0)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "aria-hidden": true,
            className: "pointer-events-none absolute inset-0",
            style: {
              background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,255,255,0.028) 0%, transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative flex flex-col items-center",
            style: {
              opacity: entering ? 1 : 0,
              transform: entering ? "translateY(0)" : "translateY(14px)",
              transition: entering ? "opacity 900ms cubic-bezier(0.19, 1, 0.22, 1), transform 1000ms cubic-bezier(0.19, 1, 0.22, 1)" : "none",
              willChange: "opacity, transform"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  style: {
                    fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
                    fontSize: "clamp(13px, 1.9vw, 20px)",
                    letterSpacing: "0.44em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.90)",
                    fontWeight: 300,
                    lineHeight: 1,
                    paddingRight: "0.44em"
                    // compensate letter-spacing on the last glyph
                  },
                  children: "Sushanth Paatnaik"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  style: {
                    marginTop: "10px",
                    fontFamily: "ui-monospace, 'SF Mono', monospace",
                    fontSize: "clamp(7.5px, 0.9vw, 10px)",
                    letterSpacing: "0.30em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.26)",
                    fontWeight: 400,
                    paddingRight: "0.30em"
                  },
                  children: "Engineering Intelligent Matter"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    marginTop: "52px",
                    width: "min(260px, 58vw)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 0
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        style: {
                          height: "1px",
                          background: "rgba(255,255,255,0.10)",
                          overflow: "hidden",
                          position: "relative"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            style: {
                              position: "absolute",
                              inset: 0,
                              transformOrigin: "left",
                              transform: `scaleX(${pct / 100})`,
                              background: "rgba(255,255,255,0.70)",
                              transition: pct >= 100 ? `transform 200ms cubic-bezier(0.19, 1, 0.22, 1)` : `transform 400ms cubic-bezier(0.25, 0, 0.1, 1)`,
                              willChange: "transform"
                            }
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        style: {
                          marginTop: "11px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              style: {
                                fontFamily: "ui-monospace, 'SF Mono', monospace",
                                fontSize: "8.5px",
                                letterSpacing: "0.52em",
                                textTransform: "uppercase",
                                color: failsafe && pct < 100 ? "rgba(255,255,255,0.42)" : pct >= 100 ? "rgba(255,255,255,0.36)" : "rgba(255,255,255,0.18)",
                                transition: "color 500ms ease",
                                paddingRight: "0.52em"
                              },
                              children: failsafe && pct < 100 ? "Optimizing Experience…" : pct >= 100 ? "Ready" : "Loading"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "span",
                            {
                              style: {
                                fontFamily: "ui-monospace, 'SF Mono', monospace",
                                fontSize: "10px",
                                letterSpacing: "0.04em",
                                fontVariantNumeric: "tabular-nums",
                                color: pct >= 100 ? "rgba(255,255,255,0.46)" : "rgba(255,255,255,0.28)",
                                transition: "color 300ms ease",
                                minWidth: "3ch",
                                textAlign: "right"
                              },
                              children: [
                                pct,
                                "%"
                              ]
                            }
                          )
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
const chapters = [
  { id: "spark", label: "Origin" },
  { id: "early-works", label: "Early Works" },
  { id: "presidential", label: "Presidential Recognition" },
  { id: "recognition", label: "Global Recognition" },
  { id: "carbon-intelligence", label: "Advanced Materials" },
  { id: "industrial", label: "Industrial Impact" },
  { id: "future", label: "The Work Continues" }
];
function HUD({
  scrollProgress: _scrollProgress,
  lenisRef
}) {
  const [idx, setIdx] = reactExports.useState(0);
  const lastIdx = reactExports.useRef(0);
  const { scrollYProgress } = useScroll();
  useMotionValueEvent(scrollYProgress, "change", (sp) => {
    const next = getChapterFromProgress(sp);
    if (next !== lastIdx.current) {
      lastIdx.current = next;
      setIdx(next);
    }
  });
  const goToChapter = (i) => {
    if (typeof window === "undefined") return;
    const limit = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const target = i === 0 ? 0 : Math.round(CHAPTER_BANDS[i][0] * limit);
    const lenis = lenisRef?.current;
    if (lenis) lenis.scrollTo(target, { duration: 1.1 });
    else window.scrollTo({ top: target, behavior: "smooth" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed left-0 top-0 z-40 hidden h-full lg:flex flex-col justify-center pointer-events-none", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": true,
        className: "absolute left-0 top-1/2 -translate-y-1/2 w-[68px] h-[min(400px,60vh)]",
        style: {
          background: "linear-gradient(90deg, oklch(0.018 0.006 245 / 0.75) 0%, oklch(0.022 0.006 245 / 0.38) 55%, transparent 100%)",
          maskImage: "linear-gradient(180deg, transparent 0%, #000 14%, #000 86%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 14%, #000 86%, transparent 100%)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "relative z-10 flex flex-col items-start gap-[18px] pl-5", children: [
      chapters.map((chapter, i) => {
        const active = i === idx;
        const distance = Math.abs(i - idx);
        const isNear = distance <= 1;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          ChapterMarker,
          {
            chapter,
            active,
            distance,
            visible: isNear,
            onSelect: () => goToChapter(i)
          },
          chapter.id
        );
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "aria-hidden": true,
          className: "absolute left-[9px] top-[10px] bottom-[10px] w-px",
          style: {
            background: "linear-gradient(180deg, transparent 0%, oklch(0.967 0 0 / 0.11) 15%, oklch(0.967 0 0 / 0.13) 85%, transparent 100%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "aria-hidden": true,
          className: "absolute left-[8.5px] w-[2px] rounded-full pointer-events-none",
          style: {
            top: 0,
            height: 26,
            opacity: 0,
            animation: "hud-scan 10s ease-in-out infinite",
            willChange: "transform, opacity",
            background: "linear-gradient(180deg, transparent 0%, oklch(0.78 0.06 232 / 0.55) 50%, transparent 100%)",
            mixBlendMode: "screen"
          }
        }
      )
    ] })
  ] }) });
}
function ChapterMarker({
  chapter,
  active,
  visible,
  onSelect
}) {
  const [hovered, setHovered] = reactExports.useState(false);
  const [focused, setFocused] = reactExports.useState(false);
  const showLabel = hovered || focused;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      "aria-label": `Go to ${chapter.label}`,
      "aria-current": active ? "true" : void 0,
      onClick: onSelect,
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      onFocus: () => setFocused(true),
      onBlur: () => setFocused(false),
      className: "relative flex min-h-6 items-center gap-3 pointer-events-auto cursor-pointer bg-transparent border-0 p-0 text-left rounded-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/40 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute -inset-x-4 -inset-y-3 rounded-md pointer-events-none",
            style: {
              background: "radial-gradient(ellipse 70% 80% at 28% 50%, oklch(0.71 0.06 232 / 0.12), transparent 78%)",
              filter: "blur(2px)",
              opacity: active ? 0.85 : 0,
              transition: "opacity 0.8s cubic-bezier(0.19,1,0.22,1)",
              animation: active ? "hud-breathe 5.5s ease-in-out infinite" : void 0
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex items-center justify-center w-[23px] h-[23px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute inset-1 rounded-full",
              style: {
                background: "oklch(0.74 0.06 232 / 0.18)",
                boxShadow: "0 0 10px oklch(0.74 0.06 232 / 0.22), 0 0 22px oklch(0.74 0.06 232 / 0.09)"
              },
              initial: false,
              animate: {
                opacity: active ? 1 : 0,
                scale: active ? 1 : 1.5
              },
              transition: { duration: 0.72, ease: [0.19, 1, 0.22, 1] }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "relative z-10 rounded-full",
              style: {
                background: active ? "oklch(0.97 0.0 0)" : "oklch(0.55 0.0 0 / 0.38)",
                boxShadow: active ? "0 1px 4px rgba(0,0,0,0.55), 1px 2px 3px rgba(0,0,0,0.38)" : "none"
              },
              initial: false,
              animate: {
                width: active ? 7 : 4,
                height: active ? 7 : 4,
                background: active ? "oklch(0.97 0.0 0)" : "oklch(0.55 0.0 0 / 0.38)"
              },
              transition: { duration: 0.72, ease: [0.19, 1, 0.22, 1] }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "relative z-10 flex items-baseline gap-2",
            initial: false,
            animate: {
              opacity: active ? 0.98 : visible ? hovered ? 0.9 : 0.62 : 0.36,
              x: active ? 1 : 0
            },
            transition: { duration: 0.76, ease: [0.19, 1, 0.22, 1] },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.span,
              {
                className: "text-[10px] uppercase tracking-[0.32em] font-light select-none whitespace-nowrap",
                style: {
                  color: active ? "oklch(0.967 0.0 0 / 0.96)" : "oklch(0.62 0.0 0 / 0.48)"
                },
                initial: false,
                animate: {
                  opacity: showLabel ? 1 : 0,
                  x: showLabel ? 0 : -6
                },
                transition: { duration: 0.63, ease: [0.19, 1, 0.22, 1] },
                children: chapter.label
              }
            )
          }
        )
      ]
    }
  );
}
let cached = -1;
let dirty = true;
let wired = false;
function wire() {
  if (wired || typeof window === "undefined") return;
  wired = true;
  const mark = () => {
    dirty = true;
  };
  window.addEventListener("resize", mark, { passive: true });
  window.addEventListener("load", mark, { passive: true });
  window.addEventListener("orientationchange", mark, { passive: true });
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(mark);
    ro.observe(document.documentElement);
    if (document.body) ro.observe(document.body);
  }
}
function getScrollLimit() {
  if (typeof window === "undefined") return 0;
  wire();
  if (dirty || cached < 0) {
    cached = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    dirty = false;
  }
  return cached;
}
function MobileCTABar() {
  const [visible, setVisible] = reactExports.useState(false);
  const [isMobile, setIsMobile] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px), (pointer: coarse)");
    setIsMobile(mq.matches);
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  reactExports.useEffect(() => {
    if (!isMobile) return;
    const SHOW_THRESHOLD = 1500;
    const onScroll = () => {
      const scrollY = window.scrollY;
      const travel = getScrollLimit();
      const progress = travel > 0 ? scrollY / travel : 0;
      const inFinalChapter = progress >= CHAPTER_BANDS[N_CHAPTERS - 1][0];
      setVisible(scrollY > SHOW_THRESHOLD && !inFinalChapter);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [isMobile]);
  if (!isMobile) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "aria-hidden": !visible,
      className: `fixed bottom-0 left-0 right-0 z-[60] transition-all duration-500 ease-out lg:hidden [@media(max-height:480px)]:hidden ${visible ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-full opacity-0 pointer-events-none"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "mobile-cta-fade pointer-events-none h-10 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mobile-cta-bar", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/contact",
            className: "flex w-full items-center justify-center gap-3 text-[11px] uppercase tracking-[0.4em] text-foreground/85 hover:text-foreground active:text-foreground transition-colors",
            style: { height: "calc(44px + env(safe-area-inset-bottom, 0px))", paddingBottom: "env(safe-area-inset-bottom, 0px)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Begin a conversation" }),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary/80 text-[13px]", children: "→" })
            ]
          }
        ) })
      ]
    }
  );
}
function useLenis(onScroll) {
  const lenisRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    window.matchMedia("(pointer: coarse)").matches;
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    {
      const onNativeScroll = () => {
        const limit = getScrollLimit();
        const progress = limit > 0 ? Math.min(Math.max(window.scrollY / limit, 0), 1) : 0;
        onScroll?.(progress);
      };
      let scrollTimer = 0;
      const root = document.documentElement;
      const markScrolling = () => {
        root.classList.add("is-scrolling");
        window.clearTimeout(scrollTimer);
        scrollTimer = window.setTimeout(() => root.classList.remove("is-scrolling"), 180);
      };
      window.addEventListener("scroll", markScrolling, { passive: true });
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      onNativeScroll();
      return () => {
        window.removeEventListener("scroll", onNativeScroll);
        window.removeEventListener("scroll", markScrolling);
        window.clearTimeout(scrollTimer);
        root.classList.remove("is-scrolling");
        lenisRef.current = null;
      };
    }
  }, [onScroll]);
  return lenisRef;
}
let supported = null;
function webglSupported() {
  if (supported !== null) return supported;
  if (typeof document === "undefined") return false;
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") ?? probe.getContext("webgl");
    supported = gl !== null;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    supported = false;
  }
  return supported;
}
class WebGLBoundary extends reactExports.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error, info) {
    console.warn("WebGL layer disabled:", error.message, info.componentStack);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
const filmStill = "/assets/film-still-origin-RU--AhK6.webp";
const SEQUENCE_PATH = "inventor-story-481-lite";
const FRAME_COUNT = 481;
const LAST_FRAME = FRAME_COUNT - 1;
function getFrameIndex(sp) {
  const s = Math.max(0, Math.min(sp, 1));
  return Math.round(s * LAST_FRAME);
}
const CHAPTER_GRADES = [
  // Origin — cold blue atmosphere, warm gold horizon, over the workbench.
  { stops: [[0.5, "#004c9b"], [1, "#c18100"]], angle: 155, opacity: 0.075 },
  // Early Works — the same grade as Origin. It is the same room and the same
  // lamp; a second tint would change the colour of one continuous place.
  { stops: [[0.5, "#004c9b"], [1, "#c18100"]], angle: 155, opacity: 0.075 },
  // Presidential Recognition — prestige white-gold, over the hall
  { stops: [[0.3, "#e2d7ba"], [1, "#d1ab64"]], angle: 160, opacity: 0.07 },
  // Global Recognition — deep orbital blue, over Earth
  { stops: [[0, "#003f8a"]], angle: 0, opacity: 0.07 },
  // Advanced Materials — graphene blue: deep, cool, metallic
  { stops: [[0, "#004a6d"]], angle: 0, opacity: 0.09 },
  // Industrial Impact — warm industrial amber
  { stops: [[0, "#be5a0a"]], angle: 0, opacity: 0.085 },
  // The Work Continues — electric blue-cyan
  { stops: [[0, "#005dd6"]], angle: 0, opacity: 0.105 }
];
const GRADE_STEPS = 20;
const FALLBACK_RADIUS = 14;
function CanvasLayer({ onReady, onProgress, lenisRef }) {
  const canvasRef = reactExports.useRef(null);
  const lastGradeIdxRef = reactExports.useRef(-1);
  const lastGradeAlphaRef = reactExports.useRef(-1);
  const lastBlendToRef = reactExports.useRef(-1);
  const lastBlendAlphaRef = reactExports.useRef(-1);
  const playheadRef = reactExports.useRef(-1);
  const reduce = useReducedMotionSafe();
  const rafRef = reactExports.useRef(0);
  const notifiedRef = reactExports.useRef(false);
  const lastFrameRef = reactExports.useRef(-1);
  const lastChapterRef = reactExports.useRef(-1);
  const lastEvictAtRef = reactExports.useRef(-1);
  const bitmapsRef = reactExports.useRef(Array(FRAME_COUNT).fill(null));
  const loadingRef = reactExports.useRef(Array(FRAME_COUNT).fill(false));
  const abortControllersRef = reactExports.useRef(/* @__PURE__ */ new Map());
  const genRef = reactExports.useRef(0);
  reactExports.useEffect(() => {
    if (!reduce) return;
    if (!notifiedRef.current) {
      notifiedRef.current = true;
      onProgress?.(100);
      onReady?.();
    }
  }, [reduce, onReady, onProgress]);
  reactExports.useEffect(() => {
    if (reduce) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    let destroyed = false;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const isPortrait = window.innerHeight >= window.innerWidth;
    const weakDevice = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory ?? 8) <= 4;
    const compactDesktop = !isTouch && (window.innerWidth <= 1600 || weakDevice);
    const framesPath = (path) => isTouch ? `${path}/${isPortrait ? "p" : "m"}` : compactDesktop ? `${path}/hd` : path;
    const SOURCE_W = isTouch ? isPortrait ? 500 : 854 : compactDesktop ? 1280 : 1920;
    const SOURCE_H = isTouch ? isPortrait ? 1080 : 480 : compactDesktop ? 720 : 1080;
    const makeBitmap = (blob) => createImageBitmap(blob);
    const frameStep = isTouch ? 2 : 1;
    const canon = (fi) => frameStep === 1 || fi % 2 === 0 ? fi : fi - 1;
    const RETAIN_RADIUS = isTouch ? 55 : 16;
    const criticalCount = isTouch ? 2 : 4;
    let criticalLoaded = 0;
    const evictExcept = (lo, hi) => {
      for (let f = 0; f < FRAME_COUNT; f++) {
        if (f >= lo && f <= hi) continue;
        pending.delete(f);
        if (loadingRef.current[f] && !bitmapsRef.current[f]) {
          abortControllersRef.current.get(f)?.abort();
          abortControllersRef.current.delete(f);
          loadingRef.current[f] = false;
        }
        if (bitmapsRef.current[f]) {
          bitmapsRef.current[f].close();
          bitmapsRef.current[f] = null;
          loadingRef.current[f] = false;
        }
      }
    };
    const notifyReady = () => {
      if (notifiedRef.current) return;
      notifiedRef.current = true;
      onProgress?.(100);
      onReady?.();
      lastChapterRef.current = -1;
    };
    const fallbackMs = isTouch ? 3e3 : 4e3;
    const fallback = window.setTimeout(notifyReady, fallbackMs);
    let squeezeX = 1;
    let squeezeY = 1;
    let sizedH = window.innerHeight;
    const syncBox = () => {
      const boxH = canvas.clientHeight;
      const nextSqueeze = isTouch && boxH > 0 ? Math.min(1.25, Math.max(0.8, sizedH / boxH)) : 1;
      if (nextSqueeze !== squeezeY) {
        squeezeY = nextSqueeze;
        lastFrameRef.current = -1;
      }
    };
    const syncSize = () => {
      const rawDpr = window.devicePixelRatio || 1;
      const fit = Math.min(
        SOURCE_W / Math.max(1, window.innerWidth),
        SOURCE_H / Math.max(1, window.innerHeight)
      );
      const dpr = Math.max(0.5, isTouch ? Math.min(rawDpr, 1.5, fit) : Math.min(rawDpr, 2, fit));
      const nW = Math.round(window.innerWidth * dpr);
      const nH = Math.round(window.innerHeight * dpr);
      if (canvas.width !== nW || canvas.height !== nH) {
        canvas.width = nW;
        canvas.height = nH;
        lastFrameRef.current = -1;
      }
      sizedH = window.innerHeight;
      const boxW = document.documentElement.clientWidth;
      const nextSqueeze = !isTouch && boxW > 0 ? Math.min(1.05, Math.max(1, window.innerWidth / boxW)) : 1;
      if (nextSqueeze !== squeezeX) {
        squeezeX = nextSqueeze;
        lastFrameRef.current = -1;
      }
      syncBox();
    };
    syncSize();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncSize) : null;
    if (ro) ro.observe(document.documentElement);
    const boxRo = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncBox) : null;
    if (boxRo) boxRo.observe(canvas);
    const gradeStyleCache = new Array(N_CHAPTERS).fill(null);
    let gradeStyleFor = 0;
    const gradeStyle = (i) => {
      const cW = canvas.width, cH = canvas.height;
      if (gradeStyleFor !== cW) {
        gradeStyleCache.fill(null);
        gradeStyleFor = cW;
      }
      const cached2 = gradeStyleCache[i];
      if (cached2) return cached2;
      const g = CHAPTER_GRADES[i];
      let style;
      if (g.stops.length === 1) {
        style = g.stops[0][1];
      } else {
        const rad = g.angle * Math.PI / 180;
        const dx = Math.sin(rad), dy = -Math.cos(rad);
        const len = Math.abs(cW * dx) + Math.abs(cH * dy);
        const grad = ctx.createLinearGradient(
          cW / 2 - dx * len / 2,
          cH / 2 - dy * len / 2,
          cW / 2 + dx * len / 2,
          cH / 2 + dy * len / 2
        );
        for (const [off, col] of g.stops) grad.addColorStop(off, col);
        style = grad;
      }
      gradeStyleCache[i] = style;
      return style;
    };
    const cover = (bmp, cW, cH, alpha) => {
      const scale = Math.max(cW / (bmp.width * squeezeX), cH / (bmp.height * squeezeY));
      const dW = bmp.width * scale * squeezeX;
      const dH = bmp.height * scale * squeezeY;
      ctx.globalAlpha = alpha;
      ctx.drawImage(bmp, (cW - dW) / 2, (cH - dH) / 2, dW, dH);
    };
    const drawBitmap = (bmp, gradeIdx, gradeAlpha, blendBmp = null, blendAlpha = 0) => {
      const cW = canvas.width;
      const cH = canvas.height;
      ctx.globalCompositeOperation = "source-over";
      cover(bmp, cW, cH, 1);
      if (blendBmp && blendAlpha > 0) cover(blendBmp, cW, cH, blendAlpha);
      ctx.globalAlpha = 1;
      if (isTouch && gradeIdx >= 0 && gradeAlpha > 0) {
        ctx.globalCompositeOperation = "color";
        ctx.globalAlpha = gradeAlpha;
        ctx.fillStyle = gradeStyle(gradeIdx);
        ctx.fillRect(0, 0, cW, cH);
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
      }
    };
    const MAX_INFLIGHT = isTouch ? 6 : 3;
    const START_INFLIGHT = isTouch ? 3 : 3;
    let kbps = 0;
    const noteThroughput = (bytes, ms) => {
      if (ms <= 0 || bytes <= 0) return;
      const sample = bytes / 1024 / (ms / 1e3);
      kbps = kbps === 0 ? sample : kbps * 0.7 + sample * 0.3;
    };
    const capNow = () => kbps === 0 ? START_INFLIGHT : kbps < 350 ? 2 : kbps < 900 ? 4 : MAX_INFLIGHT;
    const pending = /* @__PURE__ */ new Set();
    let inFlight = 0;
    const enqueue = (fi) => {
      if (fi < 0 || fi >= FRAME_COUNT) return;
      if (fi >= criticalCount) fi = canon(fi);
      if (bitmapsRef.current[fi] || loadingRef.current[fi]) return;
      pending.add(fi);
    };
    const pump = () => {
      while (inFlight < capNow() && pending.size > 0) {
        const head = playheadRef.current >= 0 ? playheadRef.current : 0;
        let best = -1, bestD = Infinity;
        for (const f of pending) {
          const d = Math.abs(f - head);
          if (d < bestD) {
            bestD = d;
            best = f;
          }
        }
        if (best < 0) return;
        pending.delete(best);
        if (bitmapsRef.current[best] || loadingRef.current[best]) continue;
        inFlight++;
        loadFrame(best).finally(() => {
          inFlight--;
          pump();
        });
      }
    };
    const frameExt = Promise.resolve("webp");
    const loadFrame = (fi) => {
      if (fi < 0 || fi >= FRAME_COUNT) return Promise.resolve();
      if (loadingRef.current[fi] || bitmapsRef.current[fi]) return Promise.resolve();
      loadingRef.current[fi] = true;
      const gen = genRef.current;
      const pad = String(fi + 1).padStart(4, "0");
      const isCritical = fi < criticalCount;
      const controller = new AbortController();
      if (controller) abortControllersRef.current.set(fi, controller);
      const opts = {
        ...fi === 0 || isCritical ? { priority: "high" } : {},
        ...controller ? { signal: controller.signal } : {}
      };
      const startedAt = performance.now();
      return frameExt.then((ext) => fetch(`/sequences/${framesPath(SEQUENCE_PATH)}/frame_${pad}.${ext}`, opts).then((r) => r.blob()).then((b) => {
        noteThroughput(b.size, performance.now() - startedAt);
        return makeBitmap(b);
      }).then((bmp) => {
        abortControllersRef.current.delete(fi);
        if (destroyed || genRef.current !== gen) {
          bmp.close();
          return;
        }
        const centre = playheadRef.current >= 0 ? playheadRef.current : lastFrameRef.current;
        if (centre >= 0) {
          if (fi < centre - RETAIN_RADIUS || fi > centre + RETAIN_RADIUS) {
            bmp.close();
            loadingRef.current[fi] = false;
            return;
          }
        }
        bitmapsRef.current[fi] = bmp;
        if (fi < criticalCount && criticalLoaded < criticalCount) {
          criticalLoaded++;
          onProgress?.(Math.round(criticalLoaded / criticalCount * 100));
          if (criticalLoaded >= criticalCount) notifyReady();
        }
      }).catch(() => {
        abortControllersRef.current.delete(fi);
        loadingRef.current[fi] = false;
        if (fi === 0) {
          notifyReady();
          return;
        }
        if (fi < criticalCount && criticalLoaded < criticalCount) {
          criticalLoaded++;
          onProgress?.(Math.round(criticalLoaded / criticalCount * 100));
          if (criticalLoaded >= criticalCount) notifyReady();
        }
      }));
    };
    const tick = () => {
      if (!destroyed) rafRef.current = requestAnimationFrame(tick);
      const lenis = lenisRef?.current;
      const rawSp = lenis && lenis.limit > 0 ? lenis.scroll / lenis.limit : window.scrollY / Math.max(1, getScrollLimit());
      const sp = Math.max(0, Math.min(rawSp, 1));
      const fi = getFrameIndex(sp);
      playheadRef.current = fi;
      if (canvas.dataset.target !== String(fi)) canvas.dataset.target = String(fi);
      const chapter = getChapterFromProgress(sp);
      const blendTo = -1;
      const blendAlpha = 0;
      let gradeIdx = -1;
      let gradeAlpha = 0;
      for (let i = 0; i < N_CHAPTERS; i++) {
        const peak = CHAPTER_GRADES[i].opacity;
        const raw = gradeOpacityAt(sp, i) * peak;
        if (raw <= 2e-3) continue;
        gradeIdx = i;
        gradeAlpha = raw >= peak - 2e-3 ? peak : Math.round(raw / (peak / GRADE_STEPS)) * (peak / GRADE_STEPS);
        break;
      }
      if (chapter !== lastChapterRef.current) {
        lastChapterRef.current = chapter;
      }
      const RECENTRE_EVERY = 8;
      if (Math.abs(fi - lastEvictAtRef.current) >= RECENTRE_EVERY || lastEvictAtRef.current < 0) {
        lastEvictAtRef.current = fi;
        const lo = Math.max(0, fi - RETAIN_RADIUS);
        const hi = Math.min(LAST_FRAME, fi + RETAIN_RADIUS);
        evictExcept(lo, hi);
        enqueue(fi);
        for (let d = 1; d <= RETAIN_RADIUS; d++) {
          if (fi + d <= hi) enqueue(fi + d);
          if (fi - d >= lo) enqueue(fi - d);
        }
        pump();
      }
      const gradeSame = gradeIdx === lastGradeIdxRef.current && gradeAlpha === lastGradeAlphaRef.current;
      const blendSame = blendTo === lastBlendToRef.current && blendAlpha === lastBlendAlphaRef.current;
      if (fi === lastFrameRef.current && gradeSame && blendSame) return;
      let bmp = bitmapsRef.current[fi];
      if (!bmp) {
        for (let d = 1; d <= FALLBACK_RADIUS; d++) {
          const lo = fi - d, hi = fi + d;
          if (lo >= 0 && bitmapsRef.current[lo]) {
            bmp = bitmapsRef.current[lo];
            break;
          }
          if (hi < FRAME_COUNT && bitmapsRef.current[hi]) {
            bmp = bitmapsRef.current[hi];
            break;
          }
        }
      }
      if (!bmp) return;
      const exact = bitmapsRef.current[fi] === bmp;
      const partnerBmp = null;
      lastFrameRef.current = exact ? fi : -1;
      lastGradeIdxRef.current = gradeIdx;
      lastGradeAlphaRef.current = gradeAlpha;
      lastBlendToRef.current = -1;
      lastBlendAlphaRef.current = 0;
      canvas.dataset.frame = String(bitmapsRef.current.indexOf(bmp));
      drawBitmap(bmp, gradeIdx, gradeAlpha, partnerBmp, blendAlpha);
    };
    const INITIAL_AHEAD = isTouch ? 24 : 32;
    for (let f = 0; f <= INITIAL_AHEAD; f++) enqueue(f);
    pump();
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      destroyed = true;
      genRef.current++;
      cancelAnimationFrame(rafRef.current);
      clearTimeout(fallback);
      ro?.disconnect();
      boxRo?.disconnect();
      abortControllersRef.current.forEach((c) => c.abort());
      abortControllersRef.current.clear();
      bitmapsRef.current.forEach((bmp) => bmp?.close());
      bitmapsRef.current = Array(FRAME_COUNT).fill(null);
      loadingRef.current = Array(FRAME_COUNT).fill(false);
      notifiedRef.current = false;
      lastFrameRef.current = -1;
      lastChapterRef.current = -1;
      lastBlendToRef.current = -1;
      lastBlendAlphaRef.current = -1;
    };
  }, [reduce, lenisRef, onReady]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "aria-hidden": true,
      className: "fixed inset-0 z-[1] overflow-clip pointer-events-none cinematic-stage-overlay",
      style: {
        backgroundColor: "oklch(0.03 0.006 260)",
        willChange: "transform",
        transform: "translateZ(0)",
        contain: "layout paint style",
        touchAction: "pan-y"
      },
      children: [
        reduce ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: filmStill,
            alt: "",
            className: "absolute inset-0 h-full w-full object-cover select-none pointer-events-none",
            style: { filter: "brightness(0.65) saturate(0.52)" }
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "canvas",
          {
            ref: canvasRef,
            className: "absolute inset-0 select-none pointer-events-none",
            style: {
              width: "100%",
              height: "100%",
              willChange: "transform",
              transform: "translateZ(0)",
              // Preserve the established phone grade; avoid the desktop
              // full-viewport filter pass during every bitmap upload.
              filter: typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches ? "brightness(0.80) contrast(1.04) saturate(0.84)" : void 0
            }
          }
        ),
        reduce && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "aria-hidden": true,
            className: "absolute inset-0 pointer-events-none",
            style: {
              mixBlendMode: "color",
              background: `linear-gradient(${CHAPTER_GRADES[0].angle}deg, ${CHAPTER_GRADES[0].stops.map(([o, c]) => `${c} ${o * 100}%`).join(", ")})`,
              opacity: CHAPTER_GRADES[0].opacity
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              background: "linear-gradient(180deg, oklch(0.03 0.006 260 / 0.38) 0%, oklch(0.03 0.006 260 / 0.12) 48%, oklch(0.03 0.006 260 / 0.42) 100%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse at center, transparent 52%, oklch(0.02 0.006 260 / 0.50) 100%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: {
              background: [
                "linear-gradient(225deg, oklch(0.01 0.003 260 / 0.99) 0%, oklch(0.01 0.003 260 / 0.99) 13%, oklch(0.01 0.003 260 / 0.86) 22%, oklch(0.01 0.003 260 / 0.40) 36%, transparent 50%)",
                "radial-gradient(ellipse 50% 42% at 100% 100%, oklch(0.01 0.003 260 / 0.92) 0%, transparent 65%)"
              ].join(", ")
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-x-0 top-0 h-28 pointer-events-none",
            style: {
              background: "linear-gradient(to bottom, oklch(0.03 0.006 260 / 0.26), transparent)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-x-0 bottom-0 h-28 pointer-events-none",
            style: {
              background: "linear-gradient(to top, oklch(0.03 0.006 260 / 0.26), transparent)"
            }
          }
        )
      ]
    }
  );
}
function ScrollPerf() {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (new URLSearchParams(location.search).get("perf") !== "1") return;
    const el = ref.current;
    if (!el) return;
    el.hidden = false;
    let raf = 0, last = 0, start = performance.now(), count = 0, longFrames = 0, worst = 0, longTasks = 0;
    const observer = typeof PerformanceObserver !== "undefined" ? new PerformanceObserver((list) => {
      longTasks += list.getEntries().length;
    }) : null;
    try {
      observer?.observe({ type: "longtask", buffered: false });
    } catch {
    }
    const tick = (t) => {
      if (last) {
        const ms = t - last;
        worst = Math.max(worst, ms);
        if (ms > 50) longFrames++;
      }
      last = t;
      count++;
      if (t - start >= 1e3) {
        const canvas = document.querySelector("canvas[data-target]");
        const frame = canvas?.dataset.frame ?? "?";
        const target = canvas?.dataset.target ?? "?";
        el.textContent = `SCROLL CHECK · build 2
${Math.round(count * 1e3 / (t - start))} fps · >50ms: ${longFrames} · worst: ${Math.round(worst)}ms
Long tasks: ${longTasks} · frame ${frame}/${target}
Viewport ${innerWidth}×${innerHeight} · DPR ${devicePixelRatio}
Canvas ${canvas?.width ?? "?"}×${canvas?.height ?? "?"}
${navigator.userAgent}
Reload this tab after an update. Local only.`;
        count = 0;
        start = t;
        worst = 0;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { ref, hidden: true, "aria-live": "off", style: { position: "fixed", bottom: 10, left: 10, zIndex: 99999, maxWidth: "min(550px,95vw)", padding: 10, margin: 0, font: "11px/1.4 monospace", whiteSpace: "pre-wrap", color: "#fff", background: "rgba(0,0,0,.88)", border: "1px solid #aaa", pointerEvents: "none" } });
}
const SceneDecorations = reactExports.lazy(() => import("./SceneDecorations-DHTzl-jh.js"));
const AmbientAtmosphere = reactExports.lazy(() => import("./AmbientAtmosphere-DvgpoowE.js"));
const ChapterAtmosphere = reactExports.lazy(() => import("./ChapterAtmosphere-C2x6mrs4.js"));
const GrapheneVolumetric = reactExports.lazy(() => import("./GrapheneVolumetric-Cd28HX-u.js"));
const CursorAura = reactExports.lazy(() => import("./CursorAura-ZaS4LJGX.js"));
function Index() {
  const scrollProgress = reactExports.useRef(0);
  const mouse = reactExports.useRef({
    x: 0,
    y: 0
  });
  const [entered, setEntered] = reactExports.useState(false);
  const [scenesReady, setScenesReady] = reactExports.useState(false);
  const [isLowPower, setIsLowPower] = reactExports.useState(false);
  const [contentVisible, setContentVisible] = reactExports.useState(() => {
    if (typeof window === "undefined") return false;
    const isReload = performance.getEntriesByType?.("navigation")[0]?.type === "reload";
    if (isReload) return false;
    return window.sessionStorage?.getItem(LOADER_SESSION_KEY) === "1";
  });
  const [videoReady, setVideoReady] = reactExports.useState(() => {
    if (typeof window === "undefined") return false;
    const isReload = performance.getEntriesByType?.("navigation")[0]?.type === "reload";
    if (isReload) return false;
    return window.sessionStorage?.getItem(LOADER_SESSION_KEY) === "1";
  });
  const [frameProgress, setFrameProgress] = reactExports.useState(() => {
    if (typeof window === "undefined") return 0;
    const isReload = performance.getEntriesByType?.("navigation")[0]?.type === "reload";
    if (isReload) return 0;
    return window.sessionStorage?.getItem(LOADER_SESSION_KEY) === "1" ? 100 : 0;
  });
  const handleScroll = reactExports.useCallback((p) => {
    scrollProgress.current = p;
  }, []);
  const handleLoaderDone = reactExports.useCallback(() => {
    setContentVisible(true);
  }, []);
  const handleProgress = reactExports.useCallback((pct) => {
    setFrameProgress((prev) => Math.max(prev, pct));
  }, []);
  const handleVideoReady = reactExports.useCallback(() => setVideoReady(true), []);
  const lenisRef = useLenis(handleScroll);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator;
    nav.connection?.saveData || ["slow-2g", "2g", "3g"].includes(nav.connection?.effectiveType ?? "");
    window.matchMedia?.("(pointer: coarse)").matches;
    setIsLowPower(true);
  }, []);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    const onResize = () => {
      lenisRef.current?.resize();
    };
    window.addEventListener("resize", onResize, {
      passive: true
    });
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, [lenisRef]);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    const prev = window.history.scrollRestoration;
    try {
      window.history.scrollRestoration = "manual";
    } catch {
    }
    const navEntry = performance.getEntriesByType("navigation")[0];
    const hasIntentionalHash = Boolean(window.location.hash && window.location.hash.length > 1);
    const shouldForceTop = !hasIntentionalHash || navEntry?.type === "reload";
    let engaged = false;
    const engage = () => {
      engaged = true;
    };
    const ENGAGE_EVENTS = ["wheel", "touchstart", "keydown", "pointerdown"];
    const snapTop = () => {
      if (engaged) return;
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(0, {
          immediate: true,
          force: true,
          lock: true
        });
      } else {
        window.scrollTo(0, 0);
      }
    };
    if (shouldForceTop) {
      for (const t of ENGAGE_EVENTS) {
        window.addEventListener(t, engage, {
          passive: true
        });
      }
      snapTop();
      const r1 = requestAnimationFrame(snapTop);
      const t1 = window.setTimeout(snapTop, 60);
      const t2 = window.setTimeout(snapTop, 300);
      const onPageShow = (e) => {
        if (e.persisted && !window.location.hash) snapTop();
      };
      window.addEventListener("pageshow", onPageShow);
      return () => {
        cancelAnimationFrame(r1);
        clearTimeout(t1);
        clearTimeout(t2);
        for (const t of ENGAGE_EVENTS) window.removeEventListener(t, engage);
        window.removeEventListener("pageshow", onPageShow);
        try {
          window.history.scrollRestoration = prev;
        } catch {
        }
      };
    }
    return () => {
      try {
        window.history.scrollRestoration = prev;
      } catch {
      }
    };
  }, [lenisRef]);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    if (!videoReady) {
      const stop = () => lenisRef.current?.stop();
      stop();
      const t = window.setTimeout(stop, 80);
      return () => clearTimeout(t);
    }
    lenisRef.current?.start();
  }, [videoReady, lenisRef]);
  reactExports.useEffect(() => {
    const t = setTimeout(() => setEntered(true), 300);
    const w = window;
    let idleId = 0;
    let fallback = 0;
    if (w.requestIdleCallback) {
      idleId = w.requestIdleCallback(() => setScenesReady(true), {
        timeout: 1500
      });
    } else {
      fallback = window.setTimeout(() => setScenesReady(true), 900);
    }
    return () => {
      clearTimeout(t);
      if (idleId) w.cancelIdleCallback?.(idleId);
      if (fallback) clearTimeout(fallback);
    };
  }, []);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let targetX = 0;
    let targetY = 0;
    const onMove = (e) => {
      targetX = e.clientX / window.innerWidth * 2 - 1;
      targetY = e.clientY / window.innerHeight * 2 - 1;
    };
    let raf = 0;
    const loop = () => {
      mouse.current.x += (targetX - mouse.current.x) * 0.06;
      mouse.current.y += (targetY - mouse.current.y) * 0.06;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-transparent text-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Loader, { progress: frameProgress, onDone: handleLoaderDone }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollPerf, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CanvasLayer, { onReady: handleVideoReady, onProgress: handleProgress, lenisRef }),
    scenesReady && entered && !isLowPower && /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx(SceneDecorations, {}) }),
    scenesReady && entered && !isLowPower && webglSupported() && /* @__PURE__ */ jsxRuntimeExports.jsx(WebGLBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx(GrapheneVolumetric, { scrollProgress, mouse }) }) }),
    scenesReady && entered && !isLowPower && /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AmbientAtmosphere, {}) }),
    scenesReady && entered && !isLowPower && /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChapterAtmosphere, {}) }),
    scenesReady && entered && !isLowPower && /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CursorAura, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: {
      opacity: contentVisible ? 1 : 0,
      transition: contentVisible ? "opacity 500ms ease" : "none",
      pointerEvents: contentVisible ? void 0 : "none"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Nav, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(HUD, { scrollProgress, lenisRef }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(MobileCTABar, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("main", { id: "main", className: "relative z-[10] bg-transparent", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollSections, {}) })
    ] })
  ] });
}
const index = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  component: Index
}, Symbol.toStringTag, { value: "Module" }));
export {
  CHAPTER_BANDS as C,
  HOME_CHAPTER_IDS as H,
  N_CHAPTERS as N,
  CONTENT_FADE as a,
  index as i,
  useChapterPhase as u
};