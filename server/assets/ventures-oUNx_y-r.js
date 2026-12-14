import { j as jsxRuntimeExports, m as motion } from "./vendor-motion-C5d5sAsP.js";
import { L as Link } from "./router-ltOCb1Dv.js";
import { C as CinematicPageShell, E as EditorialSection } from "./CinematicPageShell-CJoN31oN.js";
import "./server-BjWEnvhn.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./Nav-C2KEKF3g.js";
import "./AmbientAtmosphere-DvgpoowE.js";
import "./CursorAura-ZaS4LJGX.js";
import "./SignatureMotif-UC3pmOEV.js";
const backdrop = "/assets/story-05-ventures-cYbDS4Tr.webp";
const backdropLight = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201600%201000'%20preserveAspectRatio='xMidYMid%20slice'%3e%3c!--%20Light-native%20plate%20for%20Ventures:%20six%20venture%20nodes%20in%20orbit%20around%20one%20platform%20core%20—%20'six%20companies,%20one%20materials%20platform'%20drawn%20as%20a%20quiet%20system%20diagram%20for%20the%20paper%20canvas.%20--%3e%3cg%20fill='none'%3e%3ccircle%20cx='1150'%20cy='430'%20r='92'%20stroke='%235c564a'%20stroke-width='1'%20opacity='0.20'/%3e%3ccircle%20cx='1150'%20cy='430'%20r='126'%20stroke='%235c564a'%20stroke-width='1'%20stroke-dasharray='2%207'%20opacity='0.14'/%3e%3ccircle%20cx='1150'%20cy='430'%20r='270'%20stroke='%235c564a'%20stroke-width='1'%20opacity='0.12'/%3e%3cline%20x1='1150'%20y1='430'%20x2='1206.1'%20y2='165.9'%20stroke='%235c564a'%20stroke-width='1'%20opacity='0.14'/%3e%3cline%20x1='1150'%20y1='430'%20x2='1406.8'%20y2='346.6'%20stroke='%235c564a'%20stroke-width='1'%20opacity='0.14'/%3e%3cline%20x1='1150'%20y1='430'%20x2='1350.6'%20y2='610.7'%20stroke='%235c564a'%20stroke-width='1'%20opacity='0.14'/%3e%3cline%20x1='1150'%20y1='430'%20x2='1093.9'%20y2='694.1'%20stroke='%235c564a'%20stroke-width='1'%20opacity='0.14'/%3e%3cline%20x1='1150'%20y1='430'%20x2='893.2'%20y2='513.4'%20stroke='%235c564a'%20stroke-width='1'%20opacity='0.14'/%3e%3cline%20x1='1150'%20y1='430'%20x2='949.4'%20y2='249.3'%20stroke='%235c564a'%20stroke-width='1'%20opacity='0.14'/%3e%3cline%20x1='1206.1'%20y1='165.9'%20x2='1406.8'%20y2='346.6'%20stroke='%238a6f3c'%20stroke-width='1'%20opacity='0.20'/%3e%3cline%20x1='1406.8'%20y1='346.6'%20x2='1350.6'%20y2='610.7'%20stroke='%238a6f3c'%20stroke-width='1'%20opacity='0.20'/%3e%3cline%20x1='1350.6'%20y1='610.7'%20x2='1093.9'%20y2='694.1'%20stroke='%238a6f3c'%20stroke-width='1'%20opacity='0.20'/%3e%3cline%20x1='1093.9'%20y1='694.1'%20x2='893.2'%20y2='513.4'%20stroke='%238a6f3c'%20stroke-width='1'%20opacity='0.20'/%3e%3cline%20x1='893.2'%20y1='513.4'%20x2='949.4'%20y2='249.3'%20stroke='%238a6f3c'%20stroke-width='1'%20opacity='0.20'/%3e%3cline%20x1='949.4'%20y1='249.3'%20x2='1206.1'%20y2='165.9'%20stroke='%238a6f3c'%20stroke-width='1'%20opacity='0.20'/%3e%3ccircle%20cx='1206.1'%20cy='165.9'%20r='10'%20stroke='%23a8823f'%20stroke-width='1'%20fill='none'%20opacity='0.30'/%3e%3ccircle%20cx='1206.1'%20cy='165.9'%20r='4'%20fill='%23a8823f'%20opacity='0.60'/%3e%3ccircle%20cx='1406.8'%20cy='346.6'%20r='10'%20stroke='%23a8823f'%20stroke-width='1'%20fill='none'%20opacity='0.30'/%3e%3ccircle%20cx='1406.8'%20cy='346.6'%20r='4'%20fill='%23a8823f'%20opacity='0.60'/%3e%3ccircle%20cx='1350.6'%20cy='610.7'%20r='10'%20stroke='%23a8823f'%20stroke-width='1'%20fill='none'%20opacity='0.30'/%3e%3ccircle%20cx='1350.6'%20cy='610.7'%20r='4'%20fill='%23a8823f'%20opacity='0.60'/%3e%3ccircle%20cx='1093.9'%20cy='694.1'%20r='10'%20stroke='%23a8823f'%20stroke-width='1'%20fill='none'%20opacity='0.30'/%3e%3ccircle%20cx='1093.9'%20cy='694.1'%20r='4'%20fill='%23a8823f'%20opacity='0.60'/%3e%3ccircle%20cx='893.2'%20cy='513.4'%20r='10'%20stroke='%23a8823f'%20stroke-width='1'%20fill='none'%20opacity='0.30'/%3e%3ccircle%20cx='893.2'%20cy='513.4'%20r='4'%20fill='%23a8823f'%20opacity='0.60'/%3e%3ccircle%20cx='949.4'%20cy='249.3'%20r='10'%20stroke='%23a8823f'%20stroke-width='1'%20fill='none'%20opacity='0.30'/%3e%3ccircle%20cx='949.4'%20cy='249.3'%20r='4'%20fill='%23a8823f'%20opacity='0.60'/%3e%3ccircle%20cx='1150'%20cy='430'%20r='5'%20fill='%23a8823f'%20opacity='0.65'/%3e%3cpath%20d='M%20640%20830%20A%20620%20620%200%200%201%201560%20180'%20stroke='%235c564a'%20stroke-width='1'%20fill='none'%20stroke-dasharray='1%206'%20opacity='0.10'/%3e%3ccircle%20cx='900'%20cy='150'%20r='1.6'%20fill='%235c564a'%20opacity='0.26'/%3e%3ccircle%20cx='1340'%20cy='120'%20r='1.6'%20fill='%235c564a'%20opacity='0.24'/%3e%3ccircle%20cx='1470'%20cy='300'%20r='1.6'%20fill='%235c564a'%20opacity='0.28'/%3e%3ccircle%20cx='860'%20cy='700'%20r='1.6'%20fill='%235c564a'%20opacity='0.22'/%3e%3ccircle%20cx='1280'%20cy='760'%20r='1.6'%20fill='%235c564a'%20opacity='0.24'/%3e%3ccircle%20cx='700'%20cy='300'%20r='1.6'%20fill='%235c564a'%20opacity='0.18'/%3e%3ccircle%20cx='1520'%20cy='560'%20r='1.6'%20fill='%235c564a'%20opacity='0.22'/%3e%3c/g%3e%3c/svg%3e";
const vinroxLogo = "/assets/vinrox-CrLyhA_B.webp";
const vprplLogo = "/assets/vprpl-BhuCZOvZ.webp";
const tileopediaLogo = "/assets/tileopedia-mark-BONDqRKN.webp";
const wehearLogo = "/assets/wehear-DzCe5in2.webp";
const wehearLogoLight = "/assets/wehear-light-7hzXGVV3.webp";
const sunrooofLogo = "/assets/sunrooof-C818KFrs.webp";
const greenomersLogoLight = "/assets/greenomers-light-Bn20qnCn.webp";
const monoatomLogo = "/assets/monoatom-labs-BfBUn7c8.webp";
const grafilliumLogo = "/assets/grafillium-BZ8KyfKW.webp";
const spiLogo = "/assets/spi-industries-CUMws0s3.webp";
const inthinksLogo = "/assets/inthinks-BXr6QOdg.webp";
const starunicoLogo = "/assets/starunico-DYQuCWSz.webp";
const magppieLogo = "data:image/webp;base64,UklGRkQDAABXRUJQVlA4WAoAAAAQAAAAswAAIwAAQUxQSOcCAAABkJVtTxhLvwQctA6mDsBB1wF1gATWARIiYSQgYSREAhJy0QSyp2fnOiImAN91abW1gO+aNgD7O3xVZdsCgFf5qtr+/kuZavuqKmoi6rV+VQ0ltVpK+6pyxH2vXxXKCSASfs3wyvmM4bdDbq1mgM2+zewfNqc+bPZtLTYW/UOvicb2p/feW7Q6T/bee90s1glAYccTtth1poo9E2WyrOxd5t+bQbLcN41lmTZN9A6gimP2GDPsQjN9IQ9ZHdlNJHsJv54i0YriwjMSpk7xzH6SvWS8fkJy6Ra5RJkuM/twGS+/EbyEnyJB28WF5vrMW+zBbEmfG1NS3SQ/pWrZh5XPUCRYUUxOAHYyJE4lIGQ2xhSAowyje9F1/Ul68PloH5coanlrxSKDN6jNaCvAy5BtAYjG8MpwnZJ4O8SFtFS0bg0jQw8fVvsaunEugTXZntJu5MPKwK5J0A7RB1xXqpHX3k8bAQC7RFHfAGtFO433T2jGudb/0bva5xqPmxQgi8oLpGWgaV2rRlVCnA1rbKSlfRjBaZbWelM60BXqC6xtwKVJWCjKJbNpqYoZVsJbdMYDoiJxFzUtRFEZQDDKT2o5ty4mYSbn0oaY9AR0pZHCWCCNAIC1vlD/zeI2NT+2RxRlsJJXWGsxxvjWJNyKQQ6HV4VbwSPCuOkjLBziWm6nwQ6bE8Gtwq3sdvBAmyEsNJ9+2w2Jt/tlBJdR4DUK/DJcJ+JMWmGfEQCAjW6RxnDgGuDUa8Bj0C3GwiHO+VYNqVoVnab+XldKR8CkdV3XlY6AyScUK680r34LwxDOry2SmGnqwHI3sO7SaXJzCcPYVlj7XObQRgCAai12TG3Pmk4uaBph4RC9weyaxBs+LmP7j0QtrRQjWcUgZWePjP8I+o2x8jFgR2OEGwItjYT/SrnllV30PoGhSVSAzFOjBvx+pFYlpJRSUAqpQCT9nCmknwaQamcRGUwlwM6kh7VCanMgvQI4yfGYAABWUDggNgAAAFAEAJ0BKrQAJAA+HQ6GQqEEHQAEAHEtIAAA7sqvl7jT3k306dOnTp06b4AA/v9gGAAAAAAAAA==";
const ventures = [{
  code: "01",
  name: "Monoatom Labs",
  year: "2025",
  role: "Co-Founder & CEO",
  category: "Materials",
  domain: "Graphene at scale",
  thesis: "Develops a scalable, low-cost method for manufacturing graphene, and the applications built on it.",
  href: "https://monoatomlabs.co/",
  logo: monoatomLogo,
  logoScale: 1.06,
  invert: true
}, {
  code: "02",
  name: "Grafillium",
  year: "2025",
  role: "Co-Founder & CIO",
  category: "Materials",
  domain: "Eco nano additives",
  thesis: "Develops nano-additives that improve efficiency and cut emissions in power, logistics and heavy industry.",
  href: "https://grafillium.com/",
  logo: grafilliumLogo,
  logoScale: 1,
  invert: true
}, {
  code: "03",
  name: "SPI Industries",
  year: "2024",
  role: "Founder & CEO",
  category: "Industrial Systems",
  domain: "R&D industrial solutions",
  thesis: "Industrial R&D in nanomaterial engineering, taking materials science through to deployable systems.",
  href: "https://spiindustries.co/",
  logo: spiLogo,
  logoScale: 0.98
}, {
  code: "04",
  name: "InThinks",
  year: "2026",
  role: "Co-Founder",
  // Both from the company's own language. "Technology Transfer" is its nav
  // item and the class of business; the domain is its own H2, "From early
  // technology to industrial readiness". "Innovation Studio" carried the same
  // error the old thesis did — implying it originates ideas rather than
  // identifying and developing ones already emerging from research — and it
  // also echoed the domain, so both moved together.
  category: "Technology Transfer",
  domain: "Research to industrial readiness",
  // "An ideation studio that shapes early-stage thinking into products" had
  // the core verb wrong: InThinks does not originate ideas, it identifies
  // technologies already emerging from academic and research ecosystems,
  // acquires them, and develops them from TRL 1-3 to TRL 7-9. Its own badge
  // reads "Technology development & transfer", and the demand side — industry
  // submitting challenges to match against the portfolio — is half the model.
  thesis: "Identifies early-stage technologies emerging from research, develops them to industrial readiness, then transfers or licenses them to industry.",
  href: "https://inthinks.com/",
  // Supplied as a blue line drawing on an opaque white field. The knockout
  // takes alpha from distance-from-white rather than a hard threshold, so
  // the anti-aliased strokes stay soft instead of stair-stepping. No invert
  // — the blue reads on the dark plate as drawn.
  logo: inthinksLogo,
  logoScale: 1.06
}, {
  code: "05",
  name: "Starunico Capital",
  year: "2026",
  role: "Co-Founder",
  category: "Deep-Tech Capital",
  domain: "Early-stage deep-tech investment",
  // "Strategic investment ... into industrial systems" was wrong twice over:
  // the firm invests its own capital rather than acting as a strategic
  // investor, and its stated frontiers run well past industrial systems —
  // semiconductors, aerospace and life sciences among them. Stage is the
  // thing it leads with, on the site and in the owner's own framing.
  thesis: "Invests in deep-tech startups at the earliest stages, then supports the rounds that follow.",
  href: "https://starunicocapital.com/",
  // The hand-and-shoot symbol, cropped off the left of the supplied lockup.
  // Its navy stems and leaf outlines are lifted toward slate the same way the
  // IOCL ring is on /voices — the green is the brand's own and untouched, but
  // the navy half of the mark vanished against near-black.
  logo: starunicoLogo,
  logoScale: 1.06
}, {
  code: "06",
  name: "Magppie",
  year: "2025",
  role: "Chief Innovation Officer",
  category: "Design + Living",
  domain: "Stone wellness kitchens",
  thesis: "A first-of-its-kind 100% stone-built modular kitchen. Applies materials-led design to homes and living spaces.",
  href: "https://magppie.com/",
  logo: magppieLogo,
  logoScale: 1,
  // Inverted, because the supplied file is the BLACK wordmark — measured,
  // its opaque pixels are 0,0,0. The version Magppie's own site serves is
  // the white one, and building from that while still inverting is what
  // rendered this plate as an empty box: white type inverted to black, on
  // near-black. Check which one a replacement file is before changing this.
  invert: true
}];
function monogram(name) {
  const caps = name.match(/[A-Z]/g) ?? [];
  return (caps.length >= 2 ? caps.slice(0, 2).join("") : name.slice(0, 2)).toUpperCase();
}
const advisories = [
  {
    name: "Vinrox",
    category: "Electronic Hardware",
    blurb: "Contract electronics manufacturing and product engineering.",
    logo: vinroxLogo,
    scale: 0.89,
    offsetY: 0,
    invert: true
  },
  {
    name: "VPRPL",
    category: "Civil Structures",
    blurb: "Advanced materials and sustainable building solutions for infrastructure.",
    logo: vprplLogo,
    scale: 0.85,
    offsetY: -1
  },
  /* The dark chip is gone: with a paper-side mark there is nothing left for
     it to rescue, and a black tile in a row of paper plates was always the
     compromise rather than the design. */
  {
    name: "WeHear",
    category: "Assistive Tech",
    blurb: "Accessible technology and user-centred design for assistive devices.",
    logo: wehearLogo,
    logoLight: wehearLogoLight,
    scale: 0.78,
    offsetY: 0,
    darkChip: true
  },
  {
    name: "Tileopedia",
    category: "Building Materials",
    blurb: "Next-generation tiles, material innovation and surface technologies.",
    logo: tileopediaLogo,
    scale: 0.93,
    offsetY: 0
  },
  {
    name: "Sunrooof",
    category: "Wellness Lighting",
    blurb: "Sunlight-inspired indoor lighting and healthier indoor spaces.",
    logo: sunrooofLogo,
    scale: 1.13,
    offsetY: 0,
    lightSource: true
  },
  /* Colour in both themes, by request. The white-only cut it used to ship on
     graphite is gone: the real mark's bright green carries against near-black,
     and the darker "GREEN POLYMERS" subline is lifted by --mark-colour. */
  {
    name: "Greenomers",
    category: "Green Chemistry",
    blurb: "Bio-based materials and circular-economy chemistry.",
    logo: greenomersLogoLight,
    scale: 1.1,
    offsetY: 0
  }
];
const holdingStats = [{
  value: "06",
  label: "Operating Vehicles"
}, {
  value: "06",
  label: "Advisory Positions"
}, {
  value: "03",
  label: "Material Science Layers"
}, {
  value: "01",
  label: "Closed Loop System"
}];
function VenturesPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(CinematicPageShell, { eyebrow: "Ventures · The Operating Group", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    "Six companies,",
    /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden md:inline" }),
    " one materials platform."
  ] }), lead: "Founder, co-founder and chief innovation officer across six companies, and an advisory role at six more across industry, materials and climate. Together they cover one chain rather than six separate bets: the material, the products built on it, the route from laboratory to plant, and the capital that waits out a development cycle.", backdrop, backdropLight, overlay: 0.35, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      opacity: 1,
      y: 20
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true,
      amount: 1
    }, transition: {
      duration: 1,
      ease: [0.19, 1, 0.22, 1]
    }, className: "not-prose mb-12 md:mb-16 grid grid-cols-2 md:grid-cols-4 gap-px rounded-md overflow-hidden ring-1 ring-foreground/[0.07] bg-foreground/[0.03] shadow-[0_1px_2px_rgb(0_0_0/0.05),0_12px_32px_-16px_rgb(0_0_0/0.12)]", children: holdingStats.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col items-center gap-1.5 px-4 py-6 md:py-8 bg-[var(--surface-plate-soft)] transition-colors duration-500 hover:bg-[var(--surface-plate)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl md:text-3xl tracking-[-0.02em] text-foreground/95", children: s.value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-muted-foreground/60", children: s.label })
    ] }, s.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "sr-only", children: "Operating companies" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "not-prose flex flex-col", children: ventures.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.li, { initial: {
      opacity: 0,
      y: 18
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true,
      amount: 0.35
    }, transition: {
      duration: 0.9,
      delay: i * 0.07,
      ease: [0.19, 1, 0.22, 1]
    }, className: "group relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-px bg-foreground/[0.06]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/2 left-0 h-px w-0 bg-accent/30 transition-all duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:top-0 group-hover:w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-x-[-2%] inset-y-2 opacity-0 transition-opacity duration-[1100ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:opacity-100", style: {
        background: "radial-gradient(60% 70% at 22% 50%, oklch(0.62 0.025 232 / 0.08), transparent 72%)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative grid grid-cols-1 gap-y-6 py-9 transition-transform duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-[2px] md:grid-cols-[112px_1fr] md:gap-x-10 md:gap-y-0 md:py-11", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-start md:justify-center md:pt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative grid h-[76px] w-[76px] place-items-center overflow-hidden rounded-sm border border-[var(--logo-plate-border)] bg-[image:var(--logo-plate)] transition-colors duration-[1100ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:border-accent/25", children: [
          v.logo ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: v.logo, alt: `${v.name} logo`, loading: "lazy", decoding: "async", style: {
            maxHeight: `${Math.round(48 * (v.logoScale ?? 1))}px`,
            maxWidth: `${Math.round(74 * (v.logoScale ?? 1))}%`,
            /* invert records that the SOURCE is dark, not that a
               filter is always wanted — the theme decides. */
            filter: v.invert ? "var(--mark-flip-soft)" : "brightness(1.06) contrast(1.04)"
          }, className: "h-auto w-auto object-contain opacity-[0.86] transition-all duration-[1100ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:opacity-100 group-hover:scale-[1.05]" }) : (
            /* Monogram stands in only where the company has no
               reachable first-party mark. Same plate, same optical
               weight, so a missing file does not read as a hole. */
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "font-display text-[21px] tracking-[0.06em] text-foreground/45 transition-colors duration-[1100ms] group-hover:text-foreground/65", children: monogram(v.name) })
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[1100ms] group-hover:opacity-100", style: {
            background: "radial-gradient(70% 60% at 50% 22%, oklch(0.78 0.02 232 / 0.12), transparent 74%)"
          } })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-baseline justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.32em] text-muted-foreground/50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              v.code,
              " · ",
              v.year
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-accent/70", children: v.category })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 font-display text-xl md:text-[1.6rem] tracking-[-0.015em] text-foreground/95 transition-colors duration-700 group-hover:text-foreground", children: v.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1.5 text-[11px] uppercase tracking-[0.18em] text-foreground/55", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent/75", children: v.role }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-[2.5px] text-foreground/25", children: " · " }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: v.domain })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 max-w-2xl text-[15px] md:text-[15px] leading-[1.72] text-foreground/65 transition-colors duration-700 group-hover:text-foreground/80", children: v.thesis }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: v.href, target: "_blank", rel: "noopener noreferrer", className: "mt-5 inline-flex min-h-6 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/55 hover:text-foreground/90 transition-colors duration-700", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative", children: [
              "Visit ",
              v.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-px w-0 bg-foreground/25 group-hover:w-full transition-all duration-700" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "transition-transform duration-700 group-hover:translate-x-0.5", children: "↗" })
          ] })
        ] })
      ] })
    ] }, v.name)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(EditorialSection, { number: "01 · Architecture", heading: "How the six fit together.", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/95", children: "Research" }),
        " at Monoatom feeds",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/95", children: "materials" }),
        " at Grafillium, which feed",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/95", children: "industrial products" }),
        " at SPI. InThinks handles technology transfer across all three. Starunico provides the early-stage funding. Magppie applies the same materials work to homes and living spaces."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Each company stands on its own. Together they cover the path from raw material to finished product." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(EditorialSection, { number: "02 · Advisory", heading: "Six companies I advise.", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "These are seats I hold rather than companies I run. Each sits in a different part of the same chain, from components through to finished buildings." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "not-prose mt-14 mb-px flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-foreground/[0.08]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-foreground/55", children: "Sectors · One Chain" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-foreground/[0.08]" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "not-prose grid grid-cols-2 gap-px bg-foreground/[0.05] ring-1 ring-foreground/[0.05] sm:grid-cols-3 md:grid-cols-6 rounded-sm overflow-hidden", children: advisories.map((a, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 18
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true,
        amount: 0.4
      }, transition: {
        duration: 0.9,
        delay: i * 0.07,
        ease: [0.19, 1, 0.22, 1]
      }, className: "group relative flex flex-col items-center justify-between gap-7 overflow-hidden bg-[var(--surface-plate)] px-5 py-10 md:py-12 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0", style: {
          background: "var(--card-wash)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-x-0 top-0 h-1/2", style: {
          background: "linear-gradient(180deg, oklch(1 0 0 / 0.025) 0%, transparent 100%)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[1100ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:opacity-100", style: {
          background: "radial-gradient(60% 50% at 50% 30%, oklch(0.78 0.02 232 / 0.10), transparent 72%)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "absolute left-0 right-0 top-0 h-px bg-foreground/[0.06] transition-all duration-[1100ms] group-hover:bg-accent/30" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative z-10 font-mono text-[10px] uppercase tracking-[0.42em] text-accent/70", children: a.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `relative z-10 flex items-center justify-center w-full ${a.darkChip ? "rounded-[3px] bg-[image:var(--chip-plate)]" : ""}`,
            style: {
              height: "80px"
            },
            children: [
              a.logoLight && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: a.logoLight, alt: "", "aria-hidden": true, loading: "lazy", style: {
                maxHeight: `${Math.round(58 * a.scale)}px`,
                maxWidth: `${Math.round(88 * a.scale)}%`,
                transform: `translateY(${a.offsetY || 0}px)`
              }, className: "mark-on-paper h-auto w-auto object-contain transition-transform duration-[1100ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.04]" }),
              a.logo ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: a.logo, alt: `${a.name}, ${a.category}`, loading: "lazy", style: {
                maxHeight: `${Math.round(58 * a.scale)}px`,
                maxWidth: `${Math.round(88 * a.scale)}%`,
                transform: `translateY(${a.offsetY || 0}px)`,
                /* Three states, not two. Measured over each asset's
                   opaque pixels: Vinrox is a dark mark, VPRPL/WeHear/
                   Tileopedia are colour, and Sunroof and Greenomers
                   are genuinely white — which no flag recorded, so on
                   paper they were white on near-white and vanished. */
                filter: a.invert ? "var(--mark-flip-adv)" : a.lightSource ? "var(--mark-flip-lt)" : "var(--mark-colour)"
              }, className: `h-auto w-auto object-contain opacity-[0.88] transition-all duration-[1100ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:opacity-100 group-hover:scale-[1.04] group-hover:drop-shadow-[0_0_14px_oklch(1_0_0_/_0.18)] ${a.logoLight ? "mark-on-graphite" : ""}` }) : (
                // Text wordmark fallback until the real logo asset is supplied.
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-[15px] tracking-[0.02em] text-foreground/70 opacity-[0.88] transition-opacity duration-[1100ms] group-hover:opacity-100", children: a.name })
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col items-center gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "block h-px w-6 bg-foreground/20 transition-all duration-[1100ms] group-hover:w-10 group-hover:bg-accent/45" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-[13px] tracking-[-0.005em] text-foreground/80 transition-colors duration-[1100ms] group-hover:text-foreground/95", children: a.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-[22ch] text-center text-[11.5px] leading-[1.55] text-foreground/55 min-h-[5.6rem] md:min-h-[5.4rem]", children: a.blurb })
        ] })
      ] }, a.name)) })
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
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/innovations", className: "group relative inline-flex items-center justify-center gap-3 px-8 py-4 md:px-10 md:py-5 bg-[var(--surface-raised)] border border-foreground/[0.10] rounded-sm transition-all duration-700 hover:border-foreground/25 hover:bg-[var(--surface-high)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000", style: {
            background: "radial-gradient(120% 100% at 50% 0%, color-mix(in oklab, var(--foreground) 3%, transparent) 0%, transparent 55%)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative font-mono text-[11px] uppercase tracking-[0.35em] text-foreground/75 group-hover:text-foreground/90 transition-colors duration-700", children: "Explore the Technology" }),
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
  VenturesPage as component
};