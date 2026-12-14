import { j as jsxRuntimeExports, m as motion, r as reactExports, A as AnimatePresence } from "./vendor-motion-C5d5sAsP.js";
import { r as reactDomExports, t as track, L as Link } from "./router-ltOCb1Dv.js";
const editorial = "/assets/founder-editorial-BLZA3-EB.webp";
const editorialLight = "/assets/founder-editorial-light-BtOD8CTK.webp";
const lab = "/assets/founder-lab-portrait-BCE-SkBa.webp";
function FounderPortrait({
  variant = "editorial",
  src: srcOverride,
  alt,
  caption,
  meta,
  eyebrow,
  narrative,
  plate,
  margin
}) {
  const src = srcOverride ?? (variant === "documentary" ? lab : editorial);
  const isDoc = variant === "documentary";
  const isEditorialDefault = variant === "editorial" && !srcOverride;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.figure,
    {
      initial: { opacity: 0, y: 16 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.3 },
      transition: { duration: 1.3, ease: [0.19, 1, 0.22, 1] },
      className: `not-prose relative mx-auto ${margin ?? "my-28 md:my-40"} max-w-[460px] md:max-w-[520px]`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "aria-hidden": true,
            className: "pointer-events-none absolute -inset-x-20 -inset-y-24 md:-inset-x-32 md:-inset-y-36",
            style: {
              background: "var(--photo-halo)",
              filter: "blur(34px)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "aria-hidden": true,
            className: "pointer-events-none absolute -inset-x-10 -inset-y-12",
            style: {
              background: "radial-gradient(42% 38% at 50% 32%, oklch(0.50 0.035 232 / 0.07), transparent 80%)",
              filter: "blur(22px)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative overflow-hidden rounded-sm border border-foreground/[0.05]",
            style: { background: "var(--photo-plate)", boxShadow: "var(--photo-frame-shadow)" },
            children: [
              plate && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 border-b border-foreground/[0.06] px-6 py-4 md:px-8 md:py-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 md:gap-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-[15px] md:text-[16px] tracking-[-0.012em] text-foreground/90", children: "Sushanth Paatnaik" }),
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-3 w-px bg-foreground/15" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.45em] text-muted-foreground/60", children: "Founder & Inventor" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-6 bg-foreground/15" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground/55", children: "India" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: isDoc ? "group relative aspect-[5/6] sm:aspect-[4/3] md:aspect-[16/9] w-full overflow-hidden bg-[var(--surface-sunken)]" : "group relative aspect-[4/5] sm:aspect-[3/4] md:aspect-[4/4.6] w-full overflow-hidden bg-[var(--surface-sunken)]",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src,
                        alt: alt ?? (isDoc ? "Sushanth Paatnaik in the lab, instrumentation and engineering context" : "Sushanth Paatnaik, editorial portrait"),
                        loading: "lazy",
                        decoding: "async",
                        className: (isDoc ? "absolute inset-0 h-full w-full object-cover object-[32%_center] md:object-[center_center] transition-transform duration-[1400ms] ease-[cubic-bezier(0.19,1,0.22,1)] will-change-transform motion-safe:md:group-hover:scale-[1.04] [filter:var(--photo-tone-doc)_var(--photo-filter)]" : "absolute inset-0 h-full w-full object-cover object-[center_top] transition-transform duration-[1400ms] ease-[cubic-bezier(0.19,1,0.22,1)] will-change-transform motion-safe:md:group-hover:scale-[1.03] [filter:var(--photo-tone-editorial)_var(--photo-filter)]") + (isEditorialDefault ? " mark-on-graphite" : "")
                      }
                    ),
                    isEditorialDefault && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: editorialLight,
                        alt: alt ?? "Sushanth Paatnaik, editorial portrait",
                        loading: "lazy",
                        decoding: "async",
                        className: "mark-on-paper absolute inset-0 h-full w-full object-cover object-[center_top] transition-transform duration-[1400ms] ease-[cubic-bezier(0.19,1,0.22,1)] will-change-transform motion-safe:md:group-hover:scale-[1.03]"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "aria-hidden": true,
                        className: `absolute inset-0 mix-blend-screen${isEditorialDefault ? " mark-on-graphite" : ""}`,
                        style: { background: "var(--photo-veil)" }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "aria-hidden": true,
                        className: `absolute inset-0 mix-blend-multiply${isEditorialDefault ? " mark-on-graphite" : ""}`,
                        style: {
                          background: isDoc ? "var(--photo-grade-doc)" : "var(--photo-grade)"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "aria-hidden": true,
                        className: `absolute inset-0 mix-blend-soft-light${isEditorialDefault ? " mark-on-graphite" : ""}`,
                        style: {
                          background: "radial-gradient(ellipse 55% 50% at 50% 38%, oklch(0.58 0.05 240 / 0.18), transparent 70%)"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "aria-hidden": true,
                        className: `absolute inset-0 mix-blend-screen${isEditorialDefault ? " mark-on-graphite" : ""}`,
                        style: {
                          background: "radial-gradient(ellipse 28% 36% at 84% 20%, oklch(0.62 0.10 55 / 0.08), transparent 65%)"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "aria-hidden": true,
                        className: `absolute inset-0 mix-blend-screen${isEditorialDefault ? " mark-on-graphite" : ""}`,
                        style: {
                          background: "radial-gradient(ellipse 30% 36% at 16% 80%, oklch(0.52 0.04 232 / 0.06), transparent 68%)"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "aria-hidden": true,
                        className: "absolute inset-0",
                        style: {
                          background: "var(--photo-dissolve)"
                        }
                      }
                    ),
                    isDoc && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute inset-0",
                        style: {
                          background: "radial-gradient(125% 100% at 50% 50%, transparent 52%, oklch(0.015 0.004 240 / 0.42) 100%)"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute inset-x-0 bottom-0 h-[14%]",
                        style: {
                          background: "var(--photo-foot)"
                        }
                      }
                    )
                  ]
                }
              ),
              (caption || meta || eyebrow || narrative?.length) && /* @__PURE__ */ jsxRuntimeExports.jsxs("figcaption", { className: "border-t border-foreground/[0.06] px-6 py-7 md:px-8 md:py-8", children: [
                (eyebrow || narrative?.length) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 md:mb-7 flex flex-col gap-4", children: [
                  eyebrow && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-5 bg-foreground/15" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground/55", children: eyebrow })
                  ] }),
                  narrative?.length ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 space-y-2", children: narrative.map((line) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-display text-[15px] md:text-[17px] leading-[1.5] tracking-[-0.01em] text-foreground/75",
                      children: line
                    },
                    line
                  )) }) : null
                ] }),
                (caption || meta) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-baseline justify-between gap-3 pt-5 border-t border-foreground/[0.05]", children: [
                  caption && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] md:text-[13px] leading-relaxed text-foreground/55 max-w-[85%]", children: caption }),
                  meta && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.45em] text-muted-foreground/45", children: meta })
                ] })
              ] })
            ]
          }
        )
      ]
    }
  );
}
const mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
const toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
  return false;
};
const Icon = reactExports.forwardRef(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => reactExports.createElement(
    "svg",
    {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      stroke: color,
      strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
      className: mergeClasses("lucide", className),
      ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
      ...rest
    },
    [
      ...iconNode.map(([tag, attrs]) => reactExports.createElement(tag, attrs)),
      ...Array.isArray(children) ? children : [children]
    ]
  )
);
const createLucideIcon = (iconName, iconNode) => {
  const Component = reactExports.forwardRef(
    ({ className, ...props }, ref) => reactExports.createElement(Icon, {
      ref,
      iconNode,
      className: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${iconName}`,
        className
      ),
      ...props
    })
  );
  Component.displayName = toPascalCase(iconName);
  return Component;
};
const __iconNode$7 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
];
const Maximize2 = createLucideIcon("maximize-2", __iconNode$7);
const __iconNode$6 = [
  ["path", { d: "m14 10 7-7", key: "oa77jy" }],
  ["path", { d: "M20 10h-6V4", key: "mjg0md" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M4 14h6v6", key: "rmj7iw" }]
];
const Minimize2 = createLucideIcon("minimize-2", __iconNode$6);
const __iconNode$5 = [
  ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
  ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
];
const Pause = createLucideIcon("pause", __iconNode$5);
const __iconNode$4 = [
  [
    "path",
    {
      d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
      key: "10ikf1"
    }
  ]
];
const Play = createLucideIcon("play", __iconNode$4);
const __iconNode$3 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode$3);
const __iconNode$2 = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
];
const Volume2 = createLucideIcon("volume-2", __iconNode$2);
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
  ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }]
];
const VolumeX = createLucideIcon("volume-x", __iconNode$1);
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
const sizeMeta = {
  S: { label: "DN-600", chimneyW: 78, collarW: 96, note: "Light industrial · ≤ 600 mm flue" },
  M: { label: "DN-1200", chimneyW: 120, collarW: 142, note: "Heavy industrial · ≤ 1200 mm flue" },
  L: { label: "DN-2400", chimneyW: 180, collarW: 206, note: "Thermal-grade · ≤ 2400 mm flue" }
};
const phases = [
  {
    code: "01",
    tag: "Vapor capture",
    title: "High-Voltage Intake Hood",
    body: "Detachable flanged hood seals over the chimney mouth via a quick-release collar and aligned bolt-clamp set, capturing exhaust plume before it dissipates."
  },
  {
    code: "02",
    tag: "Routing",
    title: "Corrugated 316L Conduit",
    body: "Pressure-rated, thermal-jacketed stainless corrugation routes captured vapor from the chimney head down to the ground-level recovery cabinet."
  },
  {
    code: "03",
    tag: "Recovery",
    title: "HV · Low-Current Condenser",
    body: "Inside the Aquamax cabinet, a high-voltage / ultra-low-current array collapses vapor into liquid through dielectric phase-change, for continuous duty."
  },
  {
    code: "04",
    tag: "Reclaim",
    title: "Condensate Recycle Loop",
    body: "Recovered condensate is filtered, mineralised and re-injected into plant process water, closing the loop on emissions-side moisture."
  }
];
function AquamaxSimulationCompact() {
  const [detached, setDetached] = reactExports.useState(false);
  const [size, setSize] = reactExports.useState("M");
  const [phaseIdx, setPhaseIdx] = reactExports.useState(0);
  const sm = sizeMeta[size];
  const phase = phases[phaseIdx];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      "aria-labelledby": "aquamax-compact-title",
      className: "relative overflow-hidden rounded-sm border border-foreground/[0.08] bg-[var(--surface-deep)]",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-baseline gap-x-4 gap-y-1.5 border-b border-foreground/[0.07] px-5 py-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.4em] text-accent/85", children: "Inspection · System Schematic" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h3",
            {
              id: "aquamax-compact-title",
              className: "font-display text-[15px] tracking-[-0.015em] text-foreground/95",
              children: "Aquamax · Vapor Recovery"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/45", children: "HV · LC · Closed-loop" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2.5 border-b border-foreground/[0.06] px-5 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setDetached((d) => !d),
              "aria-pressed": detached,
              className: "inline-flex items-center gap-2.5 rounded-sm border border-accent/40 bg-[var(--surface-level)] px-3 py-1.5 transition-colors hover:border-accent/70",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `h-1.5 w-1.5 rounded-full transition-colors ${detached ? "bg-accent/90" : "bg-foreground/40"}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/85", children: detached ? "Attach Hood" : "Detach Hood" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex divide-x divide-foreground/[0.08] overflow-hidden rounded-sm border border-foreground/[0.08]", children: Object.keys(sizeMeta).map((s) => {
            const active = s === size;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setSize(s),
                "aria-pressed": active,
                className: `px-2.5 py-1.5 transition-colors ${active ? "bg-foreground/[0.06]" : "hover:bg-foreground/[0.03]"}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `block font-mono text-[10px] uppercase tracking-[0.32em] ${active ? "text-accent/90" : "text-foreground/55"}`,
                    children: sizeMeta[s].label
                  }
                )
              },
              s
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/50", children: sm.note })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[16/9] overflow-hidden border-b border-foreground/[0.06] bg-[radial-gradient(ellipse_at_top,oklch(0.08_0.012_245)_0%,oklch(0.03_0.005_245)_70%)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { "aria-hidden": true, className: "absolute inset-0 h-full w-full opacity-[0.08]", xmlns: "http://www.w3.org/2000/svg", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("pattern", { id: "aqc-grid", width: "28", height: "28", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M 28 0 L 0 0 0 28", fill: "none", stroke: "currentColor", strokeWidth: "0.5" }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "100%", height: "100%", fill: "url(#aqc-grid)" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CompactScene, { detached, size, active: phaseIdx }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute left-3 top-3 flex items-center gap-2 rounded-sm border border-foreground/[0.08] bg-[var(--surface-glass-soft)] px-2.5 py-1 backdrop-blur-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 animate-pulse rounded-full bg-accent/85" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/70", children: "Live · Schematic" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-3 top-3 rounded-sm border border-foreground/[0.08] bg-[var(--surface-glass-soft)] px-2.5 py-1 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/70", children: detached ? "Hood · Released" : "Hood · Engaged" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-3 left-3 right-3 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/45", children: [
              "Cycle ",
              String(phaseIdx + 1).padStart(2, "0"),
              " / ",
              String(phases.length).padStart(2, "0")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-accent/75", children: phase.tag })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 border-b border-foreground/[0.06]", children: phases.map((p, i) => {
          const active = i === phaseIdx;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setPhaseIdx(i),
              "aria-pressed": active,
              className: `group relative border-foreground/[0.06] px-3 py-2.5 text-left transition-colors [&:not(:first-child)]:border-l ${active ? "bg-[var(--surface-level)]" : "hover:bg-foreground/[0.025]"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    "aria-hidden": true,
                    className: `absolute left-0 top-0 h-full w-px transition-colors ${active ? "bg-accent/80" : "bg-transparent"}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `block font-mono text-[10px] uppercase tracking-[0.32em] ${active ? "text-accent/90" : "text-foreground/45"}`,
                    children: p.code
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `mt-1 block font-mono text-[10px] uppercase tracking-[0.26em] ${active ? "text-foreground/85" : "text-foreground/55"}`,
                    children: p.tag
                  }
                )
              ]
            },
            p.code
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 6 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -4 },
            transition: { duration: 0.35, ease: [0.19, 1, 0.22, 1] },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-[17px] leading-[1.2] tracking-[-0.015em] text-foreground/95", children: phase.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-[12.5px] leading-[1.65] text-foreground/70", children: phase.body })
            ]
          },
          phase.code
        ) }) })
      ]
    }
  );
}
function CompactScene({ detached, size, active }) {
  const sm = sizeMeta[size];
  const chimneyX = 95;
  const chimneyTopY = 70;
  const chimneyBottomY = 280;
  const chimneyHalf = sm.chimneyW / 2;
  const collarHalf = sm.collarW / 2;
  const hoodAttachedY = chimneyTopY - 6;
  const hoodOffsetY = detached ? -34 : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 400 300",
      preserveAspectRatio: "xMidYMid meet",
      className: "absolute inset-0 h-full w-full",
      role: "img",
      "aria-label": "Aquamax deployment schematic",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "aqc-steel", x1: "0", x2: "1", y1: "0", y2: "0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "oklch(0.32 0.01 235)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "50%", stopColor: "oklch(0.48 0.012 235)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "oklch(0.22 0.008 235)" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "aqc-cabinet", x1: "0", x2: "0", y1: "0", y2: "1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "oklch(0.18 0.008 245)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "oklch(0.08 0.006 245)" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "aqc-vapor", x1: "0", x2: "0", y1: "1", y2: "0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "oklch(0.85 0.02 235)", stopOpacity: "0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "60%", stopColor: "oklch(0.85 0.02 235)", stopOpacity: "0.2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "oklch(0.92 0.02 235)", stopOpacity: "0" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("radialGradient", { id: "aqc-hoodInner", cx: "0.5", cy: "0.2", r: "0.8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "oklch(0.62 0.08 45)", stopOpacity: "0.55" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "oklch(0.2 0.02 45)", stopOpacity: "0" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "0", y1: chimneyBottomY, x2: "400", y2: chimneyBottomY, stroke: "oklch(0.25 0.008 235)", strokeWidth: "0.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: chimneyX - chimneyHalf,
            y: chimneyTopY,
            width: sm.chimneyW,
            height: chimneyBottomY - chimneyTopY,
            fill: "oklch(0.16 0.006 235)",
            stroke: "oklch(0.28 0.008 235)",
            strokeWidth: "0.6"
          }
        ),
        [110, 160, 210, 260].map((y) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "line",
          {
            x1: chimneyX - chimneyHalf,
            y1: y,
            x2: chimneyX + chimneyHalf,
            y2: y,
            stroke: "oklch(0.24 0.008 235)",
            strokeWidth: "0.5"
          },
          y
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "ellipse",
          {
            cx: chimneyX,
            cy: chimneyTopY,
            rx: chimneyHalf,
            ry: 6,
            fill: "oklch(0.08 0.005 235)",
            stroke: "oklch(0.32 0.008 235)",
            strokeWidth: "0.6"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: detached && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.g,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: { duration: 0.7, ease: [0.19, 1, 0.22, 1] },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.ellipse,
                {
                  cx: chimneyX,
                  cy: chimneyTopY - 24,
                  rx: chimneyHalf - 4,
                  ry: 30,
                  fill: "url(#aqc-vapor)",
                  animate: { ry: [28, 34, 28], opacity: [0.7, 0.95, 0.7] },
                  transition: { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.ellipse,
                {
                  cx: chimneyX - 6,
                  cy: chimneyTopY - 44,
                  rx: chimneyHalf + 4,
                  ry: 22,
                  fill: "url(#aqc-vapor)",
                  animate: { cy: [chimneyTopY - 44, chimneyTopY - 56, chimneyTopY - 44], opacity: [0.4, 0.7, 0.4] },
                  transition: { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
                }
              )
            ]
          },
          "plume"
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.g, { animate: { y: hoodOffsetY }, transition: { duration: 1, ease: [0.19, 1, 0.22, 1] }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              d: `M ${chimneyX - collarHalf} ${hoodAttachedY} L ${chimneyX - collarHalf - 8} ${hoodAttachedY - 22} L ${chimneyX - collarHalf - 26} ${hoodAttachedY - 44} L ${chimneyX + collarHalf + 26} ${hoodAttachedY - 44} L ${chimneyX + collarHalf + 8} ${hoodAttachedY - 22} L ${chimneyX + collarHalf} ${hoodAttachedY} Z`,
              fill: "url(#aqc-cabinet)",
              stroke: "oklch(0.36 0.01 235)",
              strokeWidth: "0.7"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: chimneyX, cy: hoodAttachedY - 42, rx: collarHalf + 18, ry: 3.5, fill: "oklch(0.05 0.005 235)", stroke: "oklch(0.4 0.01 235)", strokeWidth: "0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: chimneyX, cy: hoodAttachedY - 22, rx: collarHalf + 8, ry: 4, fill: "url(#aqc-hoodInner)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: chimneyX + collarHalf + 4, y: hoodAttachedY - 38, width: "22", height: "10", fill: "url(#aqc-steel)", stroke: "oklch(0.36 0.01 235)", strokeWidth: "0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "rect",
            {
              x: chimneyX - collarHalf - 3,
              y: hoodAttachedY - 2,
              width: collarHalf * 2 + 6,
              height: 6,
              fill: "oklch(0.36 0.012 235)",
              stroke: "oklch(0.5 0.012 235)",
              strokeWidth: "0.5"
            }
          ),
          Array.from({ length: 8 }).map((_, i) => {
            const x = chimneyX - collarHalf + (i + 0.5) * (collarHalf * 2 / 8);
            return /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: x, cy: hoodAttachedY + 1, r: "1.1", fill: "oklch(0.62 0.1 45)" }, i);
          })
        ] }),
        (() => {
          const startX = chimneyX + collarHalf + 26;
          const startY = hoodAttachedY - 33 + hoodOffsetY;
          const endX = 300;
          const endY = 200;
          const path = `M ${startX} ${startY} C ${startX + 50} ${startY}, ${endX - 60} ${endY - 30}, ${endX} ${endY}`;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: path, stroke: "oklch(0.4 0.012 235)", strokeWidth: "10", fill: "none", strokeLinecap: "round", opacity: 0.85 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: path, stroke: "oklch(0.12 0.005 235)", strokeWidth: "0.6", fill: "none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.path,
              {
                d: path,
                stroke: "oklch(0.78 0.1 45)",
                strokeWidth: "1.4",
                fill: "none",
                strokeDasharray: "5 8",
                animate: { strokeDashoffset: [13, 0] },
                transition: { duration: 1.6, repeat: Infinity, ease: "linear" },
                opacity: active >= 1 ? 0.9 : 0.25
              }
            )
          ] });
        })(),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { opacity: active >= 2 ? 1 : 0.55, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: 290, y: 195, width: 92, height: 75, fill: "url(#aqc-cabinet)", stroke: "oklch(0.36 0.01 235)", strokeWidth: "0.7" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("g", { stroke: "oklch(0.55 0.12 45)", strokeWidth: "0.9", fill: "none", children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: `M ${300} ${220 + i * 7} Q ${336} ${214 + i * 7}, ${372} ${220 + i * 7}` }, i)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: 302, cy: 208, r: "2.4", fill: "oklch(0.08 0.005 235)", stroke: "oklch(0.5 0.01 235)", strokeWidth: "0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: 312, cy: 208, r: "2.4", fill: "oklch(0.08 0.005 235)", stroke: "oklch(0.5 0.01 235)", strokeWidth: "0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: 290, y: 262, width: 92, height: 4, fill: "oklch(0.06 0.005 235)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: 295, y: 265.4, fill: "oklch(0.62 0.08 45)", fontSize: "3", fontFamily: "ui-monospace, monospace", letterSpacing: "0.4", children: "AQUAMAX · HV-LC" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { opacity: active >= 3 ? 0.85 : 0.15, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.path,
            {
              d: `M 347 276 L 347 286 L 60 286 L 60 272`,
              stroke: "oklch(0.62 0.08 195)",
              strokeWidth: "1",
              fill: "none",
              strokeDasharray: "3 6",
              animate: { strokeDashoffset: [9, 0] },
              transition: { duration: 1.8, repeat: Infinity, ease: "linear" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: 140, y: 283, fill: "oklch(0.62 0.08 195)", fontSize: "3.4", fontFamily: "ui-monospace, monospace", letterSpacing: "0.5", children: "RECYCLED · CONDENSATE → PROCESS WATER" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { fill: "oklch(0.62 0.005 235)", fontFamily: "ui-monospace, monospace", fontSize: "3.4", letterSpacing: "0.4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: chimneyX - chimneyHalf - 38, y: chimneyTopY + 10, children: "INTAKE HOOD" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: 215, y: 170, children: "CORRUGATED 316L" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("text", { x: 296, y: 188, children: "HV · LOW-CURRENT UNIT" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("text", { x: chimneyX - 12, y: chimneyBottomY - 6, fill: "oklch(0.5 0.005 235)", children: [
            "STACK · ",
            sm.label
          ] })
        ] })
      ]
    }
  );
}
function useReducedMotion() {
  const [reduced, setReduced] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(m.matches);
    update();
    m.addEventListener?.("change", update);
    return () => m.removeEventListener?.("change", update);
  }, []);
  return reduced;
}
function FilmGrain({ opacity = 0.07 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "aria-hidden": true,
      className: "pointer-events-none absolute inset-0 mix-blend-overlay",
      style: {
        opacity,
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.92' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.55 0 0 0 0 0.58 0 0 0 0 0.62 0 0 0 0.9 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`,
        backgroundSize: "220px 220px"
      }
    }
  );
}
function Tilt3DSurface({
  src,
  alt,
  className = "",
  style,
  imgClassName = "",
  imgStyle,
  children,
  hero = false,
  tintHue,
  bgSrc,
  contextual = false,
  bgExposure
}) {
  const reduced = useReducedMotion();
  const [coarse, setCoarse] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setCoarse(window.matchMedia("(pointer: coarse)").matches);
  }, []);
  const still = reduced || coarse;
  const pad = hero ? "p-[7%]" : "p-[9%]";
  const reflPad = hero ? "7%" : "9%";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative h-full w-full overflow-hidden ${className}`, style, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        "aria-hidden": true,
        className: "absolute inset-0",
        animate: still ? void 0 : { opacity: [0.95, 1, 0.96] },
        transition: still ? void 0 : { duration: 10, repeat: Infinity, ease: "easeInOut" },
        style: {
          background: "var(--stage-cyc)"
        }
      }
    ),
    contextual && bgSrc && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: bgSrc,
        alt: "",
        "aria-hidden": true,
        loading: "lazy",
        decoding: "async",
        className: "absolute inset-0 h-full w-full scale-105 object-cover",
        style: {
          opacity: "var(--stage-ctx-bg-opacity)",
          filter: bgExposure ? `var(--stage-ctx-bg-filter) brightness(${bgExposure})` : "var(--stage-ctx-bg-filter)"
        }
      }
    ),
    tintHue != null && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": true,
        className: "absolute inset-0",
        style: {
          background: `radial-gradient(ellipse 82% 66% at 50% 36%, oklch(var(--stage-tint-l) var(--stage-tint-c) ${tintHue}), transparent 74%)`,
          opacity: "var(--stage-tint-opacity)",
          mixBlendMode: "var(--stage-tint-blend)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": true,
        className: "absolute inset-x-[6%] top-[6%] h-[36%] rounded-[50%] opacity-55 blur-3xl",
        style: { background: "var(--stage-key)" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": true,
        className: "pointer-events-none absolute inset-0",
        style: { background: "var(--stage-separation)" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": true,
        className: "absolute inset-x-0 bottom-0 h-[42%]",
        style: {
          background: "var(--stage-floor)",
          ...contextual ? { opacity: "var(--stage-ctx-floor-opacity)" } : null
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": true,
        className: "absolute left-[4%] right-[4%] bottom-[18%] h-px opacity-40",
        style: { background: "var(--stage-horizon)" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": true,
        className: "absolute bottom-[14%] left-1/2 h-[8%] w-[58%] -translate-x-1/2 rounded-[50%] opacity-85 blur-2xl",
        style: { background: "var(--stage-contact)" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": true,
        className: "absolute bottom-[10%] left-1/2 h-[14%] w-[82%] -translate-x-1/2 rounded-[50%] opacity-60 blur-3xl",
        style: { background: "var(--stage-bounce)" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.img,
      {
        src,
        alt,
        loading: "lazy",
        animate: still ? void 0 : { y: [0, -2.5, 0], scale: [1.012, 1.02, 1.012] },
        transition: still ? void 0 : { duration: 11, repeat: Infinity, ease: "easeInOut" },
        className: `absolute inset-0 h-full w-full object-contain ${pad} ${imgClassName}`,
        style: {
          filter: "var(--stage-subject-shadow)",
          ...imgStyle
        }
      }
    ),
    !coarse && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": true,
        className: "pointer-events-none absolute inset-0 overflow-hidden",
        style: {
          transform: "scaleY(-1) translateY(-78%)",
          opacity: "var(--stage-refl-opacity)",
          filter: "var(--stage-refl-filter)",
          maskImage: "linear-gradient(180deg, oklch(0 0 0 / 0.85) 0%, transparent 60%)",
          WebkitMaskImage: "linear-gradient(180deg, oklch(0 0 0 / 0.85) 0%, transparent 60%)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.img,
          {
            src,
            alt: "",
            loading: "lazy",
            animate: still ? void 0 : { y: [0, -2.5, 0], scale: [1.012, 1.02, 1.012] },
            transition: still ? void 0 : { duration: 11, repeat: Infinity, ease: "easeInOut" },
            className: "absolute inset-0 h-full w-full object-contain",
            style: { padding: reflPad }
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": true,
        className: "pointer-events-none absolute inset-x-[10%] top-[6%] h-px opacity-55",
        style: { background: "var(--stage-rim)" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": true,
        className: "pointer-events-none absolute inset-0",
        style: {
          background: "var(--stage-vignette)",
          ...contextual ? { opacity: "var(--stage-ctx-vig-opacity)" } : null
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": true,
        className: "pointer-events-none absolute inset-0",
        style: {
          background: "var(--stage-foot)"
        }
      }
    ),
    contextual && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": true,
        className: "pointer-events-none absolute inset-x-0 top-0 h-[15%]",
        style: { background: "var(--stage-ctx-head)" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FilmGrain, { opacity: 0.06 }),
    children
  ] });
}
function HeroVideo({
  src,
  className,
  style,
  caption,
  silent = false
}) {
  const ref = reactExports.useRef(null);
  const mountedRef = reactExports.useRef(true);
  const rampRafRef = reactExports.useRef(null);
  const muteTimeoutRef = reactExports.useRef(null);
  const [muted, setMuted] = reactExports.useState(true);
  const [hintVisible, setHintVisible] = reactExports.useState(false);
  const [isFullscreen, setIsFullscreen] = reactExports.useState(false);
  const [isPlaying, setIsPlaying] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    return () => {
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
    };
  }, []);
  reactExports.useEffect(() => {
    if (!muted) {
      setHintVisible(false);
      return;
    }
    const t = window.setTimeout(() => setHintVisible(true), 2400);
    return () => window.clearTimeout(t);
  }, [muted]);
  reactExports.useEffect(() => {
    const onChange = () => {
      const el = document.fullscreenElement || document.webkitFullscreenElement;
      setIsFullscreen(el === ref.current);
    };
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
    };
  }, []);
  reactExports.useEffect(() => {
    return () => {
      mountedRef.current = false;
      if (rampRafRef.current !== null) cancelAnimationFrame(rampRafRef.current);
      if (muteTimeoutRef.current !== null) window.clearTimeout(muteTimeoutRef.current);
      const el = ref.current;
      if (el) {
        try {
          el.pause();
          el.muted = true;
          el.volume = 0;
        } catch {
        }
      }
    };
  }, []);
  const rampVolume = (target, durationMs = 650) => {
    const el = ref.current;
    if (!el) return;
    if (rampRafRef.current !== null) cancelAnimationFrame(rampRafRef.current);
    const start = el.volume;
    const t0 = performance.now();
    const step = (now) => {
      if (!mountedRef.current || !ref.current) return;
      const k = Math.min(1, (now - t0) / durationMs);
      const eased = 1 - Math.pow(1 - k, 3);
      ref.current.volume = start + (target - start) * eased;
      if (k < 1) rampRafRef.current = requestAnimationFrame(step);
      else rampRafRef.current = null;
    };
    rampRafRef.current = requestAnimationFrame(step);
  };
  const enableSound = () => {
    const el = ref.current;
    if (!el) return;
    el.muted = false;
    el.volume = 0;
    setMuted(false);
    el.play().catch(() => {
    });
    rampVolume(1, 700);
  };
  const disableSound = () => {
    const el = ref.current;
    if (!el) return;
    rampVolume(0, 350);
    if (muteTimeoutRef.current !== null) window.clearTimeout(muteTimeoutRef.current);
    muteTimeoutRef.current = window.setTimeout(() => {
      muteTimeoutRef.current = null;
      if (!mountedRef.current || !ref.current) return;
      ref.current.muted = true;
      setMuted(true);
    }, 360);
  };
  const toggle = (e) => {
    e.stopPropagation();
    if (muted) enableSound();
    else disableSound();
  };
  const toggleFullscreen = async (e) => {
    e.stopPropagation();
    const el = ref.current;
    if (!el) return;
    const doc = document;
    const inFs = !!(document.fullscreenElement || doc.webkitFullscreenElement);
    try {
      if (inFs) {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (doc.webkitExitFullscreen) await doc.webkitExitFullscreen();
      } else if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen();
      } else if (el.webkitEnterFullscreen) {
        el.webkitEnterFullscreen();
      }
    } catch {
    }
  };
  const togglePlay = (e) => {
    e?.stopPropagation();
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {
      });
    } else {
      el.pause();
    }
  };
  const replay = (e) => {
    e.stopPropagation();
    const el = ref.current;
    if (!el) return;
    el.currentTime = 0;
    el.play().catch(() => {
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.video,
      {
        ref,
        src,
        autoPlay: true,
        muted: true,
        loop: true,
        playsInline: true,
        preload: "none",
        onClick: () => togglePlay(),
        initial: { opacity: 0, scale: 1.025 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 1.1, ease: [0.19, 1, 0.22, 1] },
        className: `cursor-pointer ${className ?? ""}`,
        style
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "@container pointer-events-none absolute inset-x-4 bottom-4 z-20 flex flex-col items-end gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: muted && hintVisible && !silent && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 6 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: 6 },
          transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] },
          className: "rounded-sm border border-accent/25 bg-[var(--surface-glass-soft)] px-2.5 py-1 backdrop-blur-md",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.34em] text-accent/85", children: "Sound Available" })
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex w-full flex-wrap items-center gap-x-4 gap-y-2", children: [
        caption && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "ml-1 font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/80", children: caption }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-auto ml-auto flex items-center gap-1.5 rounded-sm border border-foreground/[0.14] bg-[var(--surface-veil)] p-1 backdrop-blur-md", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: togglePlay,
              "aria-label": isPlaying ? "Pause" : "Play",
              className: "group/pp flex h-7 items-center gap-1.5 rounded-[2px] px-2 transition-colors hover:bg-[var(--surface-glass)]",
              children: [
                isPlaying ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "h-3.5 w-3.5 text-foreground/75 transition-colors group-hover/pp:text-accent", strokeWidth: 1.6 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-3.5 w-3.5 text-accent/95 transition-colors", strokeWidth: 1.6 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden @[26rem]:inline font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/70 transition-colors group-hover/pp:text-foreground/95", children: isPlaying ? "Pause" : "Play" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "h-3 w-px bg-foreground/[0.12]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: replay,
              "aria-label": "Replay from start",
              className: "group/rp flex h-7 items-center justify-center rounded-[2px] px-2 transition-colors hover:bg-[var(--surface-glass)]",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-3.5 w-3.5 text-foreground/65 transition-colors group-hover/rp:text-accent", strokeWidth: 1.6 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "h-3 w-px bg-foreground/[0.12]" }),
          !silent && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: toggle,
              "aria-label": muted ? "Enable sound" : "Mute sound",
              className: "group/snd flex h-7 items-center gap-1.5 rounded-[2px] px-2 transition-colors hover:bg-[var(--surface-glass)]",
              children: [
                muted ? /* @__PURE__ */ jsxRuntimeExports.jsx(VolumeX, { className: "h-3.5 w-3.5 text-foreground/65 transition-colors group-hover/snd:text-accent", strokeWidth: 1.6 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { className: "h-3.5 w-3.5 text-accent/90", strokeWidth: 1.6 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden @[26rem]:inline font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/70 transition-colors group-hover/snd:text-foreground/95", children: muted ? "Sound" : "Mute" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "h-3 w-px bg-foreground/[0.12]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: toggleFullscreen,
              "aria-label": isFullscreen ? "Exit full view" : "Open full view",
              className: "group/fs flex h-7 items-center gap-1.5 rounded-[2px] px-2 transition-colors hover:bg-[var(--surface-glass)]",
              children: [
                isFullscreen ? /* @__PURE__ */ jsxRuntimeExports.jsx(Minimize2, { className: "h-3.5 w-3.5 text-accent/90", strokeWidth: 1.6 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize2, { className: "h-3.5 w-3.5 text-foreground/65 transition-colors group-hover/fs:text-accent", strokeWidth: 1.6 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden @[26rem]:inline font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/70 transition-colors group-hover/fs:text-foreground/95", children: isFullscreen ? "Exit" : "Full View" })
              ]
            }
          )
        ] })
      ] })
    ] })
  ] });
}
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function ProductCta({ item }) {
  const shell = "group/cta flex items-center justify-between gap-4 rounded-sm border border-foreground/[0.12] bg-background/40 px-4 py-3.5 transition-colors duration-500 hover:border-accent/45 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/70";
  const label = "font-mono text-[10.5px] uppercase tracking-[0.3em] text-foreground/75 transition-colors group-hover/cta:text-foreground";
  const mark = "font-mono text-[11px] text-foreground/40 transition-colors group-hover/cta:text-accent";
  if (item.productUrl) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "a",
      {
        href: item.productUrl,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": `Explore ${item.title} product details on the company website`,
        onClick: () => {
          let domain = "";
          try {
            domain = new URL(item.productUrl).hostname;
          } catch {
          }
          track("product_site_click", {
            innovation_name: item.title,
            // The catalogue carries no id field, so this is derived from the
            // title rather than stored — which makes it the same slug the
            // company sites use ("Ignitron D" → ignitron-d) and keeps the two
            // analytics properties from drifting apart. Titles are unique
            // across all 25, verified against the rendered grid and the
            // JSON-LD ItemList, so the slug is unique too.
            innovation_id: slugify(item.title),
            destination_domain: domain,
            destination_url: item.productUrl,
            stage: item.stage
          });
        },
        className: shell,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: label, children: "Explore Product Details" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: mark, children: "↗" })
        ]
      }
    );
  }
  if (item.stage === "R&D") return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/engage", "aria-label": `Engage on ${item.title}`, className: shell, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: label, children: "Engage on this Innovation" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: mark, children: "→" })
  ] });
}
function Product3DModal({
  item,
  onClose
}) {
  const [mounted, setMounted] = reactExports.useState(false);
  useReducedMotion();
  const hasApplicationMedia = Boolean(item?.detailImg || item?.applicationVideo);
  reactExports.useEffect(() => setMounted(true), []);
  reactExports.useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    const prevPad = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPad;
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose]);
  if (!mounted) return null;
  return reactDomExports.createPortal(
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: item && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] },
        className: "fixed inset-0 z-[80] overflow-y-auto overscroll-contain",
        style: {
          background: "var(--panel-ground)",
          backdropFilter: "blur(20px)",
          willChange: "opacity",
          transform: "translateZ(0)"
        },
        onClick: onClose,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none fixed left-0 right-0 top-0 z-[82] flex items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5 md:px-10", style: { background: "var(--panel-topveil)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-auto flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-8 bg-accent/70" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-accent/85", children: "Product · Inspection" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: (e) => {
                  e.stopPropagation();
                  onClose();
                },
                className: "pointer-events-auto flex items-center gap-2 rounded-sm border border-foreground/[0.12] bg-[var(--surface-veil)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.38em] text-foreground/75 backdrop-blur-md transition-colors hover:border-accent/40 hover:text-foreground",
                "aria-label": "Close product inspection",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5", strokeWidth: 1.6 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Close · ESC" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "Close" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-full w-full items-center justify-center py-24 md:py-28", children: item.aquamaxSimulation ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              onClick: (e) => e.stopPropagation(),
              initial: { opacity: 0, y: 14 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: 8 },
              transition: { duration: 0.55, ease: [0.19, 1, 0.22, 1] },
              style: { willChange: "transform, opacity" },
              className: "relative grid w-full max-w-[1480px] grid-cols-1 gap-x-10 gap-y-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:px-10",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid content-start gap-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[1.05/1] overflow-hidden rounded-sm border border-foreground/[0.08] bg-[var(--surface-sunken)]", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.img,
                      {
                        src: item.img,
                        alt: `${item.title}, HV-LC recovery system`,
                        draggable: false,
                        initial: { opacity: 0, scale: 1.02 },
                        animate: { opacity: 1, scale: 1 },
                        transition: { duration: 1, ease: [0.19, 1, 0.22, 1] },
                        className: "absolute inset-0 h-full w-full object-contain px-[5%] py-[7%]",
                        style: { filter: "contrast(1.04) saturate(0.94) brightness(0.97) var(--media-lift)" }
                      },
                      item.img + "-aqua-hero"
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute inset-0",
                        style: {
                          background: "var(--panel-vig-a)"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FilmGrain, { opacity: 0.05 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 border-l border-t border-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute right-2.5 top-2.5 h-3.5 w-3.5 border-r border-t border-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute left-2.5 bottom-2.5 h-3.5 w-3.5 border-l border-b border-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute right-2.5 bottom-2.5 h-3.5 w-3.5 border-r border-b border-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute left-5 top-4 z-10 flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-accent/85" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.4em] text-foreground/72", children: "HV-LC Recovery System · Archive" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute bottom-5 left-5 z-10 font-mono text-[10px] uppercase tracking-[0.34em] text-foreground/70", children: "Aquamax · Studio capture" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute bottom-5 right-5 z-10 font-mono text-[10px] uppercase tracking-[0.34em] text-foreground/45", children: "ƒ/2.0 · 85mm · cinema" })
                  ] }),
                  item.detailImg && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "theme-dark-island group relative aspect-[16/10] overflow-hidden rounded-sm border border-foreground/[0.08] bg-[var(--surface-deep)]", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.img,
                      {
                        src: item.detailImg,
                        alt: `${item.title}, field deployment`,
                        draggable: false,
                        initial: { opacity: 0, scale: 1.025 },
                        animate: { opacity: 1, scale: 1 },
                        transition: { duration: 1, delay: 0.08, ease: [0.19, 1, 0.22, 1] },
                        className: "absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035]",
                        style: { filter: "contrast(1.05) saturate(0.86) brightness(0.92) var(--media-lift)" }
                      },
                      item.detailImg + "-aqua-app"
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute inset-0",
                        style: {
                          background: "var(--panel-vig-b)"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 bg-[image:var(--panel-media-foot)]" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 border-l border-t border-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute right-2.5 top-2.5 h-3.5 w-3.5 border-r border-t border-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute left-2.5 bottom-2.5 h-3.5 w-3.5 border-l border-b border-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute right-2.5 bottom-2.5 h-3.5 w-3.5 border-r border-b border-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FilmGrain, { opacity: 0.06 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute left-5 top-4 z-10 flex items-center gap-2 opacity-80", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-accent/85" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.4em] text-foreground/72", children: "Deployment Context" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute bottom-5 left-5 z-10 font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/80", children: [
                      item.title,
                      " · Cooling tower recovery"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-[1fr_auto] gap-4 border-b border-foreground/[0.08] pb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-6 bg-accent/70" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-accent/85", children: item.stage })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 font-display text-3xl sm:text-4xl tracking-[-0.025em] text-foreground/98 md:text-5xl", children: item.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/55", children: item.domain })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-md text-[14.5px] leading-relaxed text-foreground/80", children: item.positioning || item.body }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-px overflow-hidden rounded-sm border border-foreground/[0.08] bg-foreground/[0.08]", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background/50 px-4 py-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/45", children: "Performance" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 font-display text-xl tracking-[-0.015em] text-foreground/95", children: item.metric })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background/50 px-4 py-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/45", children: "Program Status" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 font-mono text-[11px] uppercase tracking-[0.28em] text-foreground/75", children: item.status })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCta, { item })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AquamaxSimulationCompact, {}) })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              onClick: (e) => e.stopPropagation(),
              initial: { opacity: 0, y: 14 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: 8 },
              transition: { duration: 0.55, ease: [0.19, 1, 0.22, 1] },
              style: { willChange: "transform, opacity" },
              className: "relative grid w-full max-w-[1240px] grid-cols-1 gap-x-12 gap-y-8 px-4 sm:px-6 lg:grid-cols-[1.65fr_0.9fr] md:px-10",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid content-start gap-5", children: [
                  item.largeApplicationFrame ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "theme-dark-island group relative aspect-[16/10] overflow-hidden rounded-sm border border-foreground/[0.1] bg-[var(--surface-deep)]", children: [
                    item.applicationVideo ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      HeroVideo,
                      {
                        src: item.applicationVideo,
                        silent: item.applicationVideoSilent,
                        caption: item.applicationCaption ?? `${item.title} · Deployment`,
                        className: "absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035]",
                        style: { filter: "var(--film-tone-hero) var(--media-lift)" }
                      },
                      item.applicationVideo + "-hero"
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.img,
                      {
                        src: item.detailImg ?? item.img,
                        alt: `${item.title}, field deployment`,
                        draggable: false,
                        initial: { opacity: 0, scale: 1.025 },
                        animate: { opacity: 1, scale: 1 },
                        transition: { duration: 1.1, ease: [0.19, 1, 0.22, 1] },
                        className: "absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035]",
                        style: { filter: "contrast(1.05) saturate(0.86) brightness(0.92) var(--media-lift)" }
                      },
                      (item.detailImg ?? item.img) + "-hero"
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute inset-0",
                        style: {
                          background: "var(--panel-vig-b)"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 bg-[image:var(--panel-media-foot)]" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 border-l border-t border-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute right-2.5 top-2.5 h-3.5 w-3.5 border-r border-t border-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute left-2.5 bottom-2.5 h-3.5 w-3.5 border-l border-b border-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute right-2.5 bottom-2.5 h-3.5 w-3.5 border-r border-b border-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FilmGrain, { opacity: 0.06 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute left-5 top-4 z-10 flex items-center gap-2 opacity-70 transition-opacity duration-500 group-hover:opacity-100", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-accent/85" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.4em] text-foreground/70", children: "Deployment Context" })
                    ] }),
                    !item.applicationVideo && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute bottom-5 left-5 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/80", children: item.applicationCaption ?? `${item.title} · Deployment` }) })
                  ] }) : (
                    /* Not an island, for the same reason the largeApplicationFrame
                       products' "Engineered Artifact" box below isn't one: this
                       frame holds item.img — which is it.cutout, the transparent
                       cut-out, not a photograph — on a CSS cyclorama rather than a
                       fixed dark plate. The old theme-dark-island + flat surface
                       here was leftover from when this box genuinely held a
                       photograph with an unpredictable light/dark bottom strip;
                       it hasn't since img was aliased to the cutout, so every one
                       of the ~18 non-hero-frame products (Graphenodes, Thermene,
                       Texaphene, HD-G-PE, Bitumax and the rest) was stuck showing
                       its product on a graphite plate even on paper — the one
                       dark card left in an otherwise light panel, and the exact
                       thing the largeApplicationFrame comment below already warns
                       against. Same cyclorama, same tokens, so it's lit for paper
                       exactly as the grid cards and the Engineered Artifact box
                       already are. */
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group relative aspect-[1.05/1] overflow-hidden rounded-sm border border-foreground/[0.08] bg-[var(--photo-plate)]", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          "aria-hidden": true,
                          className: "absolute inset-0",
                          style: {
                            background: "var(--panel-stage-cyc)"
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          "aria-hidden": true,
                          className: "pointer-events-none absolute inset-x-[10%] top-[5%] h-[28%] rounded-[50%] opacity-55 blur-3xl",
                          style: { background: "var(--stage-key)" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          "aria-hidden": true,
                          className: "pointer-events-none absolute bottom-[10%] left-1/2 h-[6%] w-[64%] -translate-x-1/2 rounded-[50%] opacity-85 blur-2xl",
                          style: { background: "var(--panel-stage-contact)" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.img,
                        {
                          src: item.img,
                          alt: item.title,
                          draggable: false,
                          initial: { opacity: 0, scale: 1.015 },
                          animate: { opacity: 1, scale: 1 },
                          transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] },
                          className: "absolute inset-0 h-full w-full object-contain px-[9%] py-[10%] transition-transform duration-[1600ms] ease-out group-hover:scale-[1.025] group-hover:-translate-y-1",
                          style: { filter: "var(--panel-stage-shadow)" }
                        },
                        item.img
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 border-l border-t border-foreground/30" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute right-2.5 top-2.5 h-3.5 w-3.5 border-r border-t border-foreground/30" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute left-2.5 bottom-2.5 h-3.5 w-3.5 border-l border-b border-foreground/30" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute right-2.5 bottom-2.5 h-3.5 w-3.5 border-r border-b border-foreground/30" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FilmGrain, { opacity: 0.05 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute inset-x-5 bottom-5 z-10 flex flex-wrap items-end justify-between gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.34em]", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/70", children: "Archive · Studio capture" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/45", children: "ƒ/2.0 · 85mm · cinema" })
                      ] })
                    ] })
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: hasApplicationMedia ? "grid grid-cols-1 gap-5 sm:grid-cols-[1.35fr_1fr]" : "grid grid-cols-1 gap-5",
                      children: [
                        !hasApplicationMedia ? null : item.largeApplicationFrame ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "theme-dark-island group relative aspect-[1.45/1] overflow-hidden rounded-sm border border-foreground/[0.08] bg-[var(--surface-deep)]", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            motion.img,
                            {
                              src: item.detailImg ?? item.img,
                              alt: `${item.title}, supporting field context`,
                              draggable: false,
                              initial: { opacity: 0, scale: 1.02 },
                              animate: { opacity: 1, scale: 1 },
                              transition: { duration: 0.9, delay: 0.1, ease: [0.19, 1, 0.22, 1] },
                              className: "absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]",
                              style: { filter: "contrast(1.05) saturate(0.82) brightness(0.88) var(--media-lift)" }
                            },
                            (item.detailImg ?? item.img) + "-fieldctx"
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              "aria-hidden": true,
                              className: "pointer-events-none absolute inset-0",
                              style: {
                                background: "var(--panel-vig-d)"
                              }
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 bg-[image:var(--panel-media-foot-tight)]" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(FilmGrain, { opacity: 0.06 }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 left-3 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/65", children: "Application · Deployment context" }) })
                        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "theme-dark-island group relative aspect-[1.15/1] overflow-hidden rounded-sm border border-foreground/[0.08] bg-[var(--surface-plate-soft)]", children: [
                          item.applicationVideo ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                            HeroVideo,
                            {
                              src: item.applicationVideo,
                              silent: item.applicationVideoSilent,
                              className: "absolute inset-0 h-full w-full object-cover opacity-95 transition-opacity duration-300 group-hover:opacity-100",
                              style: { filter: "contrast(1.05) saturate(0.85) brightness(0.9) var(--media-lift)" }
                            },
                            item.applicationVideo + "-secondary"
                          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                            motion.img,
                            {
                              src: item.detailImg ?? item.img,
                              alt: `${item.title}, application`,
                              initial: { opacity: 0, scale: 1.02 },
                              animate: { opacity: 1, scale: 1 },
                              transition: { duration: 0.9, delay: 0.1, ease: [0.19, 1, 0.22, 1] },
                              className: "absolute inset-0 h-full w-full object-cover",
                              style: { filter: "contrast(1.05) saturate(0.82) brightness(0.88) var(--media-lift)" }
                            },
                            (item.detailImg ?? item.img) + "-app"
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              "aria-hidden": true,
                              className: "pointer-events-none absolute inset-0",
                              style: {
                                background: "var(--panel-vig-d)"
                              }
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 bg-[image:var(--panel-media-foot-tight)]" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(FilmGrain, { opacity: 0.07 }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 left-3 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/65", children: "Application · Deployment context" }) }),
                          item.applicationVideo && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-sm border border-foreground/[0.12] bg-[var(--surface-veil)] px-2 py-1 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 animate-pulse rounded-full bg-accent/90" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/80", children: "Live · Loop" })
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-sm border border-foreground/[0.08] bg-[var(--surface-plate-soft)] px-5 py-5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              "aria-hidden": true,
                              className: "absolute inset-0",
                              style: {
                                background: "var(--panel-frame)"
                              }
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex h-full flex-col justify-between gap-5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.34em] text-accent/75", children: hasApplicationMedia ? "Application Note" : "Capture Note" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-[12.5px] leading-[1.65] text-foreground/74", children: hasApplicationMedia ? "Application context prioritised over studio artifact: the assembly the material sits in, the industrial environment it is specified for, and the scale at which it works." : "Photographed against a low-key graphite cyclorama. Soft top diffusion, single edge key, controlled specular rolloff, staged as a confidential industrial artifact." })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-foreground/[0.08] pt-3", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/45", children: hasApplicationMedia ? "Capture context" : "Optical treatment" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/62", children: hasApplicationMedia ? "Application context · illustrative" : "Cinema lens · shallow DOF · 16mm grain" })
                            ] })
                          ] })
                        ] })
                      ]
                    }
                  ),
                  item.productFilm && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 items-start gap-5 sm:grid-cols-[240px_1fr]", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "theme-dark-island group relative mx-auto aspect-[9/16] w-[240px] max-w-full overflow-hidden rounded-sm border border-foreground/[0.08] bg-[var(--surface-deep)] sm:mx-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        HeroVideo,
                        {
                          src: item.productFilm,
                          className: "absolute inset-0 h-full w-full object-cover",
                          style: { filter: "contrast(1.04) saturate(0.9) brightness(0.95) var(--media-lift)" }
                        },
                        item.productFilm + "-film"
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          "aria-hidden": true,
                          className: "pointer-events-none absolute inset-0",
                          style: {
                            background: "var(--panel-vig-e)"
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FilmGrain, { opacity: 0.05 })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-sm border border-foreground/[0.08] bg-[var(--surface-plate-soft)] px-5 py-5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          "aria-hidden": true,
                          className: "absolute inset-0",
                          style: {
                            background: "var(--panel-frame)"
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col gap-5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.34em] text-accent/75", children: "Product Film" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-[12.5px] leading-[1.65] text-foreground/74", children: item.productFilmNote ?? "A short narrated explainer on what the product does and where it acts." })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-foreground/[0.08] pt-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/45", children: "Format" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/62", children: "Vertical · 0:30 · narrated" })
                        ] })
                      ] })
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-foreground/[0.08] pb-6", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-6 bg-accent/70" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-accent/85", children: item.stage })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 font-display text-3xl sm:text-4xl tracking-[-0.025em] text-foreground/98 xl:text-5xl", children: item.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/55", children: item.domain })
                  ] }),
                  item.largeApplicationFrame && /* Not an island. This frame holds the transparent cut-out on
                  a CSS cyclorama, not a photograph — so the cyclorama can be
                  lit for paper exactly as the grid cards are, and the product
                  stands on it. Keeping it dark made the one black card in an
                  otherwise light panel. */
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group relative mx-auto aspect-[1/1.15] w-full max-w-[92%] overflow-hidden rounded-sm border border-[var(--product-border)] bg-[var(--photo-plate)]", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "aria-hidden": true,
                        className: "absolute inset-0",
                        style: {
                          background: "var(--panel-stage-cyc)"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute inset-x-[10%] top-[5%] h-[28%] rounded-[50%] opacity-55 blur-3xl",
                        style: { background: "var(--stage-key)" }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute bottom-[10%] left-1/2 h-[6%] w-[64%] -translate-x-1/2 rounded-[50%] opacity-85 blur-2xl",
                        style: { background: "var(--panel-stage-contact)" }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.img,
                      {
                        src: item.img,
                        alt: `${item.title}, engineered artifact`,
                        draggable: false,
                        initial: { opacity: 0, y: 8, scale: 0.985 },
                        animate: { opacity: 1, y: 0, scale: 1 },
                        transition: { duration: 1, delay: 0.15, ease: [0.19, 1, 0.22, 1] },
                        className: "absolute inset-0 h-full w-full object-contain px-[9%] py-[10%] transition-transform duration-[1600ms] ease-out group-hover:scale-[1.025] group-hover:-translate-y-1",
                        style: {
                          filter: "var(--panel-stage-shadow)"
                        }
                      },
                      item.img + "-hero-artifact"
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 border-l border-t border-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute right-2.5 top-2.5 h-3.5 w-3.5 border-r border-t border-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute left-2.5 bottom-2.5 h-3.5 w-3.5 border-l border-b border-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute right-2.5 bottom-2.5 h-3.5 w-3.5 border-r border-b border-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FilmGrain, { opacity: 0.05 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute left-4 top-3.5 z-10 flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-accent/80" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.36em] text-foreground/72", children: "Engineered Artifact · Studio" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute bottom-3.5 left-4 right-4 z-10 flex items-end justify-between gap-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/72", children: item.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.34em] text-foreground/40", children: "ƒ/2.0 · 85mm · cinema" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-md text-[14.5px] leading-relaxed text-foreground/80", children: item.positioning || item.body }),
                  item.specs && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-px overflow-hidden rounded-sm border border-foreground/[0.08] bg-foreground/[0.08]", children: item.specs.map((spec) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background/50 px-4 py-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/45", children: spec.k }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 font-display text-xl tracking-[-0.015em] text-foreground/95", children: spec.v }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/45", children: spec.note })
                  ] }, spec.k)) }),
                  item.applicationContext && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-hidden rounded-sm border border-foreground/[0.08] bg-[var(--surface-plate-soft)] px-4 py-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/45", children: "Application Context" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-2.5 space-y-1.5", children: item.applicationContext.map((ctx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1 w-1 rounded-full bg-accent/60" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10.5px] uppercase tracking-[0.22em] text-foreground/65", children: ctx })
                    ] }, ctx)) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-px overflow-hidden rounded-sm border border-foreground/[0.08] bg-foreground/[0.08]", children: [
                    !item.specs && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background/50 px-4 py-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/45", children: "Performance" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 font-display text-xl tracking-[-0.015em] text-foreground/95", children: item.metric })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background/50 px-4 py-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/45", children: "Program Status" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 font-mono text-[11px] uppercase tracking-[0.28em] text-foreground/75", children: item.status })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCta, { item })
                ] })
              ]
            }
          ) })
        ]
      }
    ) }),
    document.body
  );
}
export {
  FounderPortrait as F,
  HeroVideo as H,
  Product3DModal as P,
  Tilt3DSurface as T
};