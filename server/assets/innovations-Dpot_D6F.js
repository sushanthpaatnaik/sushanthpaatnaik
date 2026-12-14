import { r as reactExports, j as jsxRuntimeExports, m as motion } from "./vendor-motion-C5d5sAsP.js";
import { i as items, t as track, L as Link } from "./router-ltOCb1Dv.js";
import { C as CinematicPageShell } from "./CinematicPageShell-CJoN31oN.js";
import { F as FounderPortrait, P as Product3DModal, T as Tilt3DSurface } from "./Product3DView-BFoE-rf4.js";
import { E as EvidenceBadge } from "./cinematic-BIObo3HE.js";
import { b as backdrop, s as stageMeta } from "./story-03-material-BzfnrlzY.js";
import "./server-BjWEnvhn.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./Nav-C2KEKF3g.js";
import "./AmbientAtmosphere-DvgpoowE.js";
import "./CursorAura-ZaS4LJGX.js";
import "./SignatureMotif-UC3pmOEV.js";
function LatticeField({
  className = "",
  density = 1,
  drift = true,
  intensity = 0.06
}) {
  const [coarse, setCoarse] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setCoarse(window.matchMedia("(pointer: coarse)").matches);
  }, []);
  const activeDrift = drift && !coarse;
  const r = 22 / density;
  const w = r * Math.sqrt(3);
  const h = r * 1.5;
  const cols = Math.ceil(1600 / w) + 2;
  const rows = Math.ceil(1e3 / h) + 2;
  const points = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cx = col * w + (row % 2 ? w / 2 : 0);
      const cy = row * h;
      points.push({ cx, cy });
    }
  }
  const hex = (cx, cy) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = Math.PI / 3 * i - Math.PI / 6;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
    }
    return pts.join(" ");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.svg,
    {
      "aria-hidden": true,
      viewBox: "0 0 1600 1000",
      preserveAspectRatio: "xMidYMid slice",
      className: `pointer-events-none absolute inset-0 h-full w-full ${className}`,
      initial: { opacity: 0 },
      animate: { opacity: intensity },
      transition: { duration: 1.4 },
      style: activeDrift ? { "--lat-lo": intensity * 0.6, "--lat-hi": intensity, animation: "lat-drift 14s ease-in-out 1.4s infinite" } : void 0,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("radialGradient", { id: "lattice-fade", cx: "50%", cy: "50%", r: "60%", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "white", stopOpacity: "1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "70%", stopColor: "white", stopOpacity: "0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "white", stopOpacity: "0" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("mask", { id: "lattice-mask", children: /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "1600", height: "1000", fill: "url(#lattice-fade)" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "g",
          {
            mask: "url(#lattice-mask)",
            fill: "none",
            stroke: "oklch(0.78 0.04 232)",
            strokeWidth: "0.5",
            strokeOpacity: "0.6",
            children: points.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: hex(p.cx, p.cy) }, i))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("g", { mask: "url(#lattice-mask)", fill: "oklch(0.82 0.05 232)", children: points.filter((_, i) => i % 17 === 0).map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: p.cx, cy: p.cy, r: "1.1", opacity: "0.5" }, `n-${i}`)) })
      ]
    }
  );
}
const backdropLight = "/assets/scene-innovations-light-D9SZpAKp.svg";
const founderShowroom = "/assets/founder-showroom-FfhnWJ8g.webp";
const filters = ["All", "Commercial", "Pilot", "R&D"];
const domainOptions = Array.from(new Set(items.map((it) => it.domain))).sort();
const materialSpec = [{
  k: "Atomic Layers",
  v: "1",
  note: "Monolayer carbon"
}, {
  k: "Tensile Strength",
  v: "130 GPa",
  note: "≈ 200× steel"
}, {
  k: "Surface Area",
  v: "2,630 m²/g",
  note: "Per gram"
}, {
  k: "Thermal Conductivity",
  v: "5,000 W/mK",
  note: "≈ 13× copper"
}];
const grantedPatents = [{
  title: "Production of graphene oxide from graphite",
  number: "564322",
  jurisdiction: void 0,
  issued: "March 28, 2025"
}, {
  title: "Process for producing graphene from graphite",
  number: "559803",
  jurisdiction: "India",
  issued: "February 10, 2025"
}];
const STAGE_RANK = {
  Commercial: 0,
  Pilot: 1,
  "R&D": 2
};
function InnovationsPage() {
  const [filter, setFilter] = reactExports.useState("All");
  const [domainFilter, setDomainFilter] = reactExports.useState("All");
  const [patentOnly, setPatentOnly] = reactExports.useState(false);
  const [featuredOnly, setFeaturedOnly] = reactExports.useState(false);
  const [view, setView] = reactExports.useState("gallery");
  const [sortKey, setSortKey] = reactExports.useState("stage");
  const [sortDir, setSortDir] = reactExports.useState("asc");
  const [active, setActive] = reactExports.useState(null);
  const [showPatents, setShowPatents] = reactExports.useState(false);
  const matchesFilters = (it, opts = {}) => {
    const stage = opts.stage ?? filter;
    if (stage !== "All" && it.stage !== stage) return false;
    if (domainFilter !== "All" && it.domain !== domainFilter) return false;
    if (patentOnly && !it.status.includes("Patent")) return false;
    if (featuredOnly && !it.featured) return false;
    return true;
  };
  const visible = reactExports.useMemo(() => items.filter((it) => matchesFilters(it)), [filter, domainFilter, patentOnly, featuredOnly]);
  const refinementActive = domainFilter !== "All" || patentOnly || featuredOnly;
  const resetRefinements = () => {
    setDomainFilter("All");
    setPatentOnly(false);
    setFeaturedOnly(false);
  };
  const filtersReady = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (!filtersReady.current) {
      filtersReady.current = true;
      return;
    }
    track("innovation_filter", {
      stage: filter,
      domain: domainFilter,
      patent_only: patentOnly,
      featured_only: featuredOnly,
      results: visible.length
    });
  }, [filter, domainFilter, patentOnly, featuredOnly, visible.length]);
  const sortedVisible = reactExports.useMemo(() => {
    const list = [...visible];
    list.sort((a, b) => {
      const cmp = sortKey === "stage" ? STAGE_RANK[a.stage] - STAGE_RANK[b.stage] : a[sortKey].localeCompare(b[sortKey]);
      return sortDir === "asc" ? cmp : -cmp;
    });
    return list;
  }, [visible, sortKey, sortDir]);
  const toggleSort = (key) => {
    if (key === sortKey) setSortDir((d) => d === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };
  const openProduct = (it) => {
    track("innovation_open", {
      product: it.title,
      stage: it.stage,
      domain: it.domain
    });
    const largeFrameTitles = /* @__PURE__ */ new Set([
      "Graphacrete",
      "Graffisol",
      "Ceraphene",
      "Ignitron D",
      "Lubritron",
      // Added with its film. The secondary slot is aspect-1.15/1, so a 16:9
      // video there loses about a third of its width to object-cover; the hero
      // is 16/10 and shows it nearly whole.
      "Coalorix",
      "Pyronex",
      "Bitumax",
      "Gryogen"
    ]);
    const productUrls = {
      Graphacrete: "https://monoatomlabs.co/products/graphacrete",
      Graffisol: "https://monoatomlabs.co/products/graffisol",
      Ceraphene: "https://monoatomlabs.co/products/ceraphene",
      "HD-G-PE": "https://monoatomlabs.co/products/hd-g-pe",
      Graphyre: "https://monoatomlabs.co/products/pipeline/graphyre",
      Graphosite: "https://monoatomlabs.co/products/pipeline/graphosite",
      Thermaphene: "https://monoatomlabs.co/products/pipeline/thermaphene",
      Armophene: "https://monoatomlabs.co/products/pipeline/armophene",
      "Ignitron D": "https://grafillium.com/#/products/ignitron-d",
      "Ignitron P": "https://grafillium.com/#/products/ignitron-p",
      Lubritron: "https://grafillium.com/#/products/lubritron",
      Coalorix: "https://grafillium.com/#/products/coalorix",
      Bitumax: "https://grafillium.com/#/products/bitumax",
      Aquamax: "https://grafillium.com/#/products/aquamax",
      Pyronex: "https://grafillium.com/#/products/pyronex"
    };
    const productFilms = {
      "Ignitron D": "/videos/ignitron-d-film.mp4"
    };
    const productFilmNotes = {
      "Ignitron D": "Where the energy in diesel combustion is lost, and the point in the burn at which the catalyst acts. Narrated, with on-screen captions."
    };
    const captions = {
      Graphacrete: "Infrastructure · Concrete deployment",
      Graffisol: "Solar array · Coating application",
      Ceraphene: "Automotive surface · Hydrophobic ceramic",
      "Ignitron D": "Diesel fleet · Combustion systems",
      Lubritron: "Engine internals · Friction-reduction",
      Coalorix: "Thermal plant · Boiler combustion",
      Pyronex: "Timber siding · Direct flame test",
      Bitumax: "Bitumen binder · Drop-in dosing"
    };
    setActive({
      title: it.title,
      domain: it.domain,
      status: it.status,
      metric: it.metric,
      body: it.body,
      img: it.cutout,
      detailImg: it.application,
      applicationVideo: {
        Graphacrete: "/videos/graphacrete.mp4",
        Graffisol: "/videos/graffisol.mp4",
        Ceraphene: "/videos/ceraphene.mp4",
        // Ignitron D and Lubritron are already in largeFrameTitles, so these
        // videos take the hero slot and the studio still drops below, same as
        // the other three. Unlike the application stills, both are genuine
        // first-party product footage rather than illustrative renders.
        "Ignitron D": "/videos/ignitron-d.mp4",
        Lubritron: "/videos/lubritron-3b026bf2.mp4",
        Coalorix: "/videos/coalorix.mp4",
        Pyronex: "/videos/pyronex.mp4",
        Bitumax: "/videos/bitumax.mp4",
        // Supplied without an audio track, unlike the rest — HeroVideo's unmute
        // control is inert on it. Hashed filename because public/videos/ serves
        // from fixed paths at max-age 2592000, so a bare name would strand
        // every returning visitor on whatever they cached.
        Gryogen: "/videos/gryogen-256a9011.mp4"
      }[it.title],
      stage: it.stage,
      specs: it.specs,
      positioning: it.positioning,
      applicationContext: it.applicationContext,
      // Gryogen's film was supplied without an audio track, so the panel does
      // not offer an unmute control on it.
      applicationVideoSilent: it.title === "Gryogen",
      largeApplicationFrame: largeFrameTitles.has(it.title),
      applicationCaption: captions[it.title],
      // Vertical narrated explainer, in its own slot below the application
      // row. It does not replace the landscape film above it — the two are
      // different assets: 1440x810 deployment footage against a 480x854
      // captioned product film.
      productUrl: productUrls[it.title],
      productFilm: productFilms[it.title],
      productFilmNote: productFilmNotes[it.title],
      aquamaxSimulation: it.title === "Aquamax"
    });
  };
  const grouped = reactExports.useMemo(() => {
    const stages = ["Commercial", "Pilot", "R&D"];
    return stages.map((s) => ({
      stage: s,
      list: visible.filter((it) => it.stage === s)
    })).filter((g) => g.list.length > 0);
  }, [visible]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(CinematicPageShell, { eyebrow: `Innovations · Catalogue · ${String(items.length).padStart(2, "0")} of ${String(items.length).padStart(2, "0")}`, title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    "One material platform.",
    /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden md:inline" }),
    " Twenty-five industrial expressions."
  ] }), lead: "A curated R&D archive of advanced materials engineering. Graphene calibrated for concrete, solar, batteries, ceramics, polymers, water, hydrogen, mobility, storage and armour, traced from bench formulation through plant pilot to field deployment. The research behind these programmes is led with the Monoatom Labs R&D team.", backdrop, backdropLight, overlay: 0.35, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(FounderPortrait, { variant: "documentary", src: founderShowroom, alt: "Sushanth Paatnaik in the R&D showroom, instrumentation and engineering context", caption: "Calibrating instrumentation in the R&D showroom, with graphene formulations under bench-scale validation.", meta: "Field · R&D Facility" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "not-prose relative mt-12 overflow-hidden rounded-sm border border-foreground/[0.06] bg-[var(--surface-plate)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(LatticeField, { intensity: 0.05 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 px-6 py-9 md:px-9 md:py-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-7 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-8 bg-accent/60" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-foreground/55", children: "Material · Substrate Specification" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-foreground/[0.08]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/45", children: "C · sp² · 0.142 nm" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4", children: materialSpec.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 12
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true,
          amount: 0.4
        }, transition: {
          duration: 0.8,
          delay: i * 0.07,
          ease: [0.19, 1, 0.22, 1]
        }, className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/50", children: s.k }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl md:text-4xl tracking-[-0.03em] text-foreground/95", children: s.v }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45", children: s.note })
        ] }, s.k)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "not-prose mt-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-8 bg-foreground/[0.12]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-foreground/55", children: "Catalogue · Filter by readiness stage" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-foreground/[0.08]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/40", children: "TRL · I–III" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:flex sm:divide-x sm:divide-foreground/[0.08] overflow-hidden rounded-sm border border-foreground/[0.08] bg-[var(--surface-plate)]", children: filters.map((f) => {
        const isActive = f === filter;
        const count = items.filter((it) => matchesFilters(it, {
          stage: f
        })).length;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setFilter(f), className: `group relative sm:flex-1 px-4 py-4 text-left transition-colors duration-500 border-foreground/[0.08] [&:nth-child(n+3)]:border-t sm:[&:nth-child(n+3)]:border-t-0 [&:nth-child(even)]:border-l sm:[&:nth-child(even)]:border-l-0 ${isActive ? "bg-foreground/[0.04]" : "hover:bg-foreground/[0.02]"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: `absolute left-0 right-0 top-0 h-px transition-colors duration-500 ${isActive ? "bg-accent/70" : "bg-transparent group-hover:bg-foreground/15"}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `block font-mono text-[10px] uppercase tracking-[0.38em] transition-colors duration-500 ${isActive ? "text-accent/85" : "text-foreground/45"}`, children: f === "All" ? "All Stages" : f === "R&D" ? "Stage III" : f === "Pilot" ? "Stage II" : "Stage I" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `mt-2 block font-display text-[15px] tracking-[-0.01em] transition-colors duration-500 ${isActive ? "text-foreground/95" : "text-foreground/70"}`, children: f }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mt-1 block font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/40", children: [
            String(count).padStart(2, "0"),
            " · Programs"
          ] })
        ] }, f);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "not-prose mt-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-8 bg-foreground/[0.12]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.4em] text-foreground/45", children: "Refine · Domain · Patent Status · Featured" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-foreground/[0.08]" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "group relative inline-flex cursor-pointer items-center gap-2.5 rounded-sm border border-foreground/20 bg-[var(--surface-raised)] py-2.5 pl-4 pr-9 shadow-[0_1px_0_0_oklch(1_0_0/0.03)] transition-colors duration-300 hover:border-accent/50 focus-within:border-accent/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pointer-events-none font-mono text-[10px] uppercase tracking-[0.26em] text-foreground/45", children: "Domain" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pointer-events-none h-3 w-px bg-foreground/[0.14]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: domainFilter, onChange: (e) => setDomainFilter(e.target.value), "aria-label": "Filter by domain, click to choose an industry category", className: `appearance-none bg-transparent font-mono text-[10px] uppercase tracking-[0.28em] transition-colors duration-300 focus:outline-none ${domainFilter === "All" ? "text-foreground/80" : "text-accent/90"}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "All", children: "All Domains" }),
            domainOptions.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: d, children: d }, d))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "pointer-events-none absolute right-3.5 font-mono text-[12px] text-accent/75 transition-colors duration-300 group-hover:text-accent", children: "▾" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setPatentOnly((v) => !v), "aria-pressed": patentOnly, className: `inline-flex items-center gap-2.5 rounded-sm border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.3em] transition-colors duration-300 ${patentOnly ? "border-accent/50 bg-accent/[0.08] text-accent/90" : "border-foreground/20 bg-[var(--surface-raised)] text-foreground/70 hover:border-accent/40 hover:text-foreground/90"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: `h-1.5 w-1.5 rounded-full border transition-colors duration-300 ${patentOnly ? "border-accent bg-accent" : "border-foreground/40 bg-transparent"}` }),
          "Patent-associated only"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setFeaturedOnly((v) => !v), "aria-pressed": featuredOnly, className: `inline-flex items-center gap-2.5 rounded-sm border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.3em] transition-colors duration-300 ${featuredOnly ? "border-accent/50 bg-accent/[0.08] text-accent/90" : "border-foreground/20 bg-[var(--surface-raised)] text-foreground/70 hover:border-accent/40 hover:text-foreground/90"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: `h-1.5 w-1.5 rounded-full border transition-colors duration-300 ${featuredOnly ? "border-accent bg-accent" : "border-foreground/40 bg-transparent"}` }),
          "Featured only"
        ] }),
        refinementActive && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: resetRefinements, className: "font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/40 underline-offset-4 transition-colors duration-500 hover:text-accent/85 hover:underline", children: "Reset refinements" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "not-prose mt-6 flex flex-wrap items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/evidence-standards", className: "inline-flex min-h-6 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/45 transition-colors duration-500 hover:text-accent/85", children: [
        "What do these labels mean? ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, children: "→" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "group", "aria-label": "Catalogue view, click to switch between a visual gallery and a sortable table", className: "inline-flex items-center overflow-hidden rounded-sm border border-foreground/20 bg-[var(--surface-raised)] pl-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pointer-events-none font-mono text-[10px] uppercase tracking-[0.26em] text-foreground/45", children: "View" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-3 h-3 w-px bg-foreground/[0.14]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setView("gallery"), "aria-pressed": view === "gallery", title: "Browse as a visual gallery of cards", className: `px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.32em] transition-colors duration-300 ${view === "gallery" ? "bg-accent/[0.1] text-accent/90" : "text-foreground/60 hover:bg-foreground/[0.04] hover:text-foreground/85"}`, children: "Gallery" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setView("table"), "aria-pressed": view === "table", title: "Switch to a sortable side-by-side comparison table", className: `border-l border-foreground/20 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.32em] transition-colors duration-300 ${view === "table" ? "bg-accent/[0.1] text-accent/90" : "text-foreground/60 hover:bg-foreground/[0.04] hover:text-foreground/85"}`, children: "Compare Table" })
      ] })
    ] }),
    visible.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "not-prose mt-12 flex flex-col items-center gap-4 rounded-sm border border-foreground/[0.08] bg-[var(--surface-plate)] px-6 py-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/50", children: "No programs match this combination" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: resetRefinements, className: "font-mono text-[10px] uppercase tracking-[0.3em] text-accent/75 underline-offset-4 hover:underline", children: "Reset refinements" })
    ] }) : view === "table" ? /* @__PURE__ */ jsxRuntimeExports.jsx(InnovationsTable, { items: sortedVisible, sortKey, sortDir, onSort: toggleSort, onOpen: openProduct }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "not-prose mt-12 space-y-20", children: grouped.map((group) => {
      const meta = stageMeta[group.stage];
      const heroes = group.list.filter((i) => i.featured);
      const rest = group.list.filter((i) => !i.featured);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "mb-8 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-foreground/[0.08] pt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-accent/80", children: meta.tone }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl md:text-3xl tracking-[-0.02em] text-foreground/95", children: meta.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/50", children: meta.sub }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/40", children: [
            String(group.list.length).padStart(2, "0"),
            " · Programs"
          ] })
        ] }),
        heroes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 grid grid-cols-1 gap-4 md:grid-cols-2", children: heroes.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx(HeroCard, { item: it, onOpen: () => openProduct(it) }, it.title)) }),
        rest.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-4", children: rest.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx(CompactCard, { item: it, onOpen: () => openProduct(it) }, it.title)) })
      ] }, group.stage);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "not-prose relative mt-24 overflow-hidden rounded-sm border border-foreground/[0.06] bg-[var(--surface-plate)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(LatticeField, { intensity: 0.04 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 px-6 py-9 md:px-9 md:py-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-7 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-8 bg-accent/60" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-foreground/55", children: "Patent · IP Register" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-foreground/[0.08]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/45", children: "Filed · Pending · In-Drafting" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4", children: [{
          k: "Patents Filed",
          v: items.filter((i) => i.status.includes("Patent")).length.toString().padStart(2, "0"),
          note: "Across stages"
        }, {
          k: "Application Domains",
          v: "10+",
          note: "Industrial verticals"
        }, {
          k: "Programs of Record",
          v: items.length.toString().padStart(2, "0"),
          note: "Catalogued formulations"
        }, {
          k: "Research Years",
          v: "14+",
          note: "Continuous bench → field"
        }].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 12
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true,
          amount: 0.4
        }, transition: {
          duration: 0.8,
          delay: i * 0.07,
          ease: [0.19, 1, 0.22, 1]
        }, className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/50", children: s.k }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl md:text-4xl tracking-[-0.03em] text-foreground/95", children: s.v }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45", children: s.note })
        ] }, s.k)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-9 border-t border-foreground/[0.06] pt-7", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setShowPatents((v) => !v), "aria-expanded": showPatents, className: "inline-flex min-h-6 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/55 transition-colors duration-500 hover:text-accent/85", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              showPatents ? "Hide" : "Show",
              " granted patents"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: `transition-transform duration-300 ${showPatents ? "rotate-180" : ""}`, children: "▾" })
          ] }),
          showPatents && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 space-y-6", children: [
            grantedPatents.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-foreground/[0.06] pt-6 first:border-t-0 first:pt-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base md:text-lg text-foreground/95", children: p.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/50", children: [
                p.jurisdiction ? `${p.jurisdiction} Patent · ` : "",
                "No. ",
                p.number,
                " · Issued ",
                p.issued
              ] })
            ] }, p.number)),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pt-1 text-[12.5px] leading-relaxed text-foreground/50", children: "Foundational process patents underlying the graphene production platform, not tied to a single catalogued product. Full records available via Engage." })
          ] })
        ] })
      ] })
    ] }),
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
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/engage", className: "group relative inline-flex items-center justify-center gap-3 px-8 py-4 md:px-10 md:py-5 bg-[var(--surface-raised)] border border-foreground/[0.10] rounded-sm transition-all duration-700 hover:border-foreground/25 hover:bg-[var(--surface-high)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000", style: {
            background: "radial-gradient(120% 100% at 50% 0%, color-mix(in oklab, var(--foreground) 3%, transparent) 0%, transparent 55%)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative font-mono text-[11px] uppercase tracking-[0.35em] text-foreground/75 group-hover:text-foreground/90 transition-colors duration-700", children: "Discuss an Industrial Application" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative font-mono text-[10px] text-foreground/40 group-hover:text-foreground/60 transition-colors duration-700", children: "→" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/ventures", className: "group relative inline-flex items-center justify-center gap-3 px-8 py-4 md:px-10 md:py-5 border border-transparent rounded-sm transition-all duration-700 hover:border-foreground/[0.08] hover:bg-[var(--surface-level)]/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] uppercase tracking-[0.35em] text-foreground/50 group-hover:text-foreground/75 transition-colors duration-700", children: "Explore the Ventures" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-foreground/30 group-hover:text-foreground/50 transition-colors duration-700", children: "→" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Product3DModal, { item: active, onClose: () => {
      if (active) track("innovation_close", {
        product: active.title
      });
      setActive(null);
    } })
  ] });
}
function HeroCard({
  item,
  onOpen
}) {
  if (item.scene) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.article, { initial: {
      opacity: 0,
      y: 20
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true,
      amount: 0.25
    }, transition: {
      duration: 0.95,
      ease: [0.19, 1, 0.22, 1]
    }, onClick: onOpen, role: "button", tabIndex: 0, onKeyDown: (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onOpen();
      }
    }, "aria-label": `Open product inspection for ${item.title}`, className: "group relative flex cursor-pointer flex-col overflow-hidden rounded-sm border border-[var(--product-border)] focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/70", style: {
      background: "var(--product-plate)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[16/10] w-full overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SceneMedia, { item, position: "inset-x-0 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute left-4 top-4 z-10 flex items-center gap-2 rounded-sm border border-foreground/[0.08] bg-[var(--surface-chip)] backdrop-blur-sm px-2.5 py-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-6 bg-accent/70" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.38em] text-accent/85", children: "Archive entry" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute right-4 top-4 z-10 hidden md:flex items-center gap-2 rounded-sm border border-foreground/[0.08] bg-[var(--surface-chip)] px-2.5 py-1.5 backdrop-blur-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-accent/75" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/55", children: "Scene still" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-[var(--product-border)] p-5 md:p-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/55", children: item.domain }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-2 font-display text-2xl leading-[1.1] tracking-[-0.02em] text-foreground/98 md:text-3xl", children: item.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-5 bg-accent/60" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/70", children: item.metric })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EvidenceBadge, { stage: item.stage, label: item.status }) })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.article, { initial: {
    opacity: 0,
    y: 20
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true,
    amount: 0.25
  }, transition: {
    duration: 0.95,
    ease: [0.19, 1, 0.22, 1]
  }, onClick: onOpen, role: "button", tabIndex: 0, onKeyDown: (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen();
    }
  }, "aria-label": `Open product inspection for ${item.title}`, className: "group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-sm border border-[var(--product-border)] focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/70", style: {
    background: "var(--product-plate)"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Tilt3DSurface, { src: item.cutout, alt: `${item.title}, ${item.body}`, hero: true, tintHue: domainHue(item.domain), bgSrc: item.application, bgExposure: CONTEXT_EXPOSURE[item.title], contextual: true, imgClassName: "opacity-[0.98] transition-opacity duration-[1400ms] ease-out group-hover:opacity-100", imgStyle: {
        filter: "var(--product-shadow-hero) var(--product-lift)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "absolute right-0 top-0 h-full w-[46%] opacity-45", style: {
        background: "var(--product-sheen)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0", style: {
        background: "var(--product-scrim-ctx-hero)"
      } })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute left-4 top-4 z-10 flex items-center gap-2 rounded-sm border border-foreground/[0.08] bg-[var(--surface-chip)] backdrop-blur-sm px-2.5 py-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-6 bg-accent/70" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.38em] text-accent/85", children: "Archive entry" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute right-4 top-4 z-10 hidden md:flex items-center gap-2 rounded-sm border border-foreground/[0.08] bg-[var(--surface-chip)] px-2.5 py-1.5 backdrop-blur-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-accent/75" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/55", children: "Studio still" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 bottom-0 z-10 p-5 md:p-7 md:pr-[5.5rem]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/55", children: item.domain }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-2 font-display text-2xl leading-[1.1] tracking-[-0.02em] text-foreground/98 md:text-3xl", children: item.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-5 bg-accent/60" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/70", children: item.metric })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EvidenceBadge, { stage: item.stage, label: item.status }) })
    ] })
  ] });
}
const CONTEXT_EXPOSURE = {
  "Aerophenter": 0.49,
  "Aquamax": 1.17,
  "Armophene": 1.23,
  "Bitumax": 0.91,
  "Ceraphene": 1.17,
  "Coalorix": 1.23,
  "Graphenode": 1.26,
  "Graphosite": 1.26,
  "Graphyre": 1.78,
  "HD-G-PE": 1.09,
  "Hydrocell": 1.55,
  "Ignitron P": 2.1,
  "Lubritron": 1.14,
  "Mariphene": 0.7,
  "Pyronex": 0.4,
  "Rustene": 1.17,
  "Thermaphene": 0.92,
  "Thermene": 0.75,
  "Vitraphene": 0.59,
  "Voltaphene": 0.77
};
const DOMAIN_HUE = {
  Construction: 250,
  // cool mineral — cement, aggregate
  Infrastructure: 250,
  Solar: 65,
  // amber
  Ceramics: 70,
  // warm stone
  Coatings: 70,
  Polymers: 300,
  "Energy Storage": 255,
  // deep blue
  "Grid Storage": 255,
  Hydrogen: 220,
  // cyan
  Thermal: 45,
  // copper
  "Thermal Power": 45,
  Tribology: 45,
  Textiles: 85,
  // warm sand
  "Smart Textiles": 85,
  Mobility: 235,
  // steel
  Defence: 235,
  Water: 205,
  // teal
  "Atmospheric Water": 205,
  Composites: 265
  // graphite
};
function domainHue(domain) {
  return DOMAIN_HUE[domain.split("·")[0].trim()];
}
function SceneMedia({
  item,
  position = ""
}) {
  const cover = item.sceneFit === "cover";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    !cover && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: item.scene, alt: "", "aria-hidden": true, loading: "lazy", decoding: "async", className: "absolute inset-0 h-full w-full scale-110 object-cover", style: {
      filter: "var(--scene-backdrop-filter)"
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: item.scene, alt: `${item.title}, ${item.body}`, loading: "lazy", decoding: "async", className: `absolute inset-y-0 h-full transition-transform duration-[1600ms] ease-out group-hover:scale-[1.03] ${cover ? "inset-x-0 w-full object-cover" : `object-contain ${position}`}`, style: {
      filter: "var(--scene-img-filter)"
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0", style: {
      background: "var(--scene-vignette)",
      opacity: "var(--scene-vignette-opacity)"
    } })
  ] });
}
function CompactCard({
  item,
  onOpen
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.article,
    {
      initial: {
        opacity: 0,
        y: 14
      },
      whileInView: {
        opacity: 1,
        y: 0
      },
      viewport: {
        once: true,
        amount: 0.3
      },
      transition: {
        duration: 0.8,
        ease: [0.19, 1, 0.22, 1]
      },
      onClick: onOpen,
      role: "button",
      tabIndex: 0,
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      },
      "aria-label": `Open product inspection for ${item.title}`,
      className: "group relative flex cursor-pointer flex-col overflow-hidden rounded-sm border border-[var(--product-border)] focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/70",
      style: {
        background: "var(--product-plate)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[3/2] w-full overflow-hidden sm:aspect-[4/3]", children: [
          item.scene ? (
            /* Photographed as a finished scene, so it is shown as one: no
               cyclorama, no floor, no contact shadow — those exist to seat a
               cut-out that has no ground of its own, and this frame already has
               asphalt in it.
                The source is square and the frame is landscape, so object-cover
               would slice the subject: at 4/3 only 940 of 1254 source rows
               survive and the tube spans 1138 of them. It is contained instead,
               over a blurred, scaled copy of the same file that fills the frame
               edge to edge — the technique ArchiveMosaic uses for its
               `fit === "contain"` cards. Both layers carry `loading="lazy"`
               explicitly: they share a src, and an eager backdrop would warm the
               cache for the contained image and silently defeat its lazy
               attribute (see the /recognitions note). */
            /* @__PURE__ */ jsxRuntimeExports.jsx(SceneMedia, { item, position: "inset-x-0 w-full" })
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Tilt3DSurface, { src: item.cutout, alt: `${item.title}, ${item.body}`, tintHue: domainHue(item.domain), bgSrc: item.application, bgExposure: CONTEXT_EXPOSURE[item.title], contextual: true, imgClassName: "opacity-[0.98] transition-opacity duration-[1200ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:opacity-100", imgStyle: {
            filter: "var(--product-shadow) var(--product-lift)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-sm border border-foreground/[0.08] bg-[var(--surface-chip)] backdrop-blur-sm px-2 py-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-5 bg-accent/60" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-accent/75", children: "Still" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-[var(--product-border)] p-3.5 md:p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/55", children: item.domain }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-1 font-display text-base leading-tight tracking-[-0.01em] text-foreground/95 md:text-lg", children: item.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 line-clamp-1 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55", children: item.metric }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EvidenceBadge, { stage: item.stage, label: item.status, className: "whitespace-nowrap text-[10px] px-1.5 py-0.5" }) })
        ] })
      ]
    }
  );
}
function SortHeader({
  label,
  active,
  dir,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "whitespace-nowrap px-4 py-3 text-left md:px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick, "aria-sort": active ? dir === "asc" ? "ascending" : "descending" : "none", className: `inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.32em] transition-colors duration-500 ${active ? "text-accent/85" : "text-foreground/45 hover:text-foreground/70"}`, children: [
    label,
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: `transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0"}`, children: dir === "asc" ? "↑" : "↓" })
  ] }) });
}
function InnovationsTable({
  items: items2,
  sortKey,
  sortDir,
  onSort,
  onOpen
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "not-prose mt-12 overflow-hidden rounded-sm border border-foreground/[0.08]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[880px] border-collapse text-left", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-foreground/[0.08] bg-[var(--surface-plate)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SortHeader, { label: "Technology", active: sortKey === "title", dir: sortDir, onClick: () => onSort("title") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SortHeader, { label: "Domain", active: sortKey === "domain", dir: sortDir, onClick: () => onSort("domain") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SortHeader, { label: "Stage", active: sortKey === "stage", dir: sortDir, onClick: () => onSort("stage") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SortHeader, { label: "Metric", active: sortKey === "metric", dir: sortDir, onClick: () => onSort("metric") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SortHeader, { label: "Status", active: sortKey === "status", dir: sortDir, onClick: () => onSort("status") })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: items2.map((it, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { role: "button", tabIndex: 0, onClick: () => onOpen(it), onKeyDown: (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onOpen(it);
      }
    }, "aria-label": `Open product inspection for ${it.title}`, className: `cursor-pointer transition-colors duration-300 hover:bg-foreground/[0.03] focus:outline-none focus-visible:bg-foreground/[0.04] ${i !== items2.length - 1 ? "border-b border-foreground/[0.06]" : ""}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "whitespace-nowrap px-4 py-4 md:px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-[15px] tracking-[-0.01em] text-foreground/95", children: it.title }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "whitespace-nowrap px-4 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/60 md:px-5", children: it.domain }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "whitespace-nowrap px-4 py-4 md:px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/70", children: it.stage }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "whitespace-nowrap px-4 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/60 md:px-5", children: it.metric }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "whitespace-nowrap px-4 py-4 md:px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EvidenceBadge, { stage: it.stage, label: it.status }) })
    ] }, it.title)) })
  ] }) }) });
}
export {
  InnovationsPage as component
};