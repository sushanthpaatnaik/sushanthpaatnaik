import { j as jsxRuntimeExports, r as reactExports } from "./vendor-motion-C5d5sAsP.js";
import { u as useThemeControl, L as Link } from "./router-ltOCb1Dv.js";
const spLogo = "/assets/sp-logo-BimhYPe3.svg";
const OPTIONS = [
  // Auto is the only one whose behaviour is not obvious from its name, so it
  // is the only one that says anything. Plain language on purpose: what it
  // follows, not which API it follows it with.
  { value: "auto", label: "Auto", hint: "Follows your device and environment where supported" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" }
];
function ThemeSelector({ size = "sm" }) {
  const { preference, resolved, forcedDark, choose } = useThemeControl();
  const lg = size === "lg";
  const onKeyDown = (e, i) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + OPTIONS.length) % OPTIONS.length;
    choose(OPTIONS[next].value);
    e.currentTarget.parentElement?.children[next]?.focus();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      role: "radiogroup",
      "aria-label": "Colour theme",
      className: `inline-flex items-center rounded-sm border border-foreground/[0.14] bg-background/40 ${lg ? "gap-1 p-1" : "gap-0.5 p-0.5"}`,
      children: [
        OPTIONS.map((o, i) => {
          const on = preference === o.value;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": on,
              tabIndex: on ? 0 : -1,
              onClick: () => choose(o.value),
              onKeyDown: (e) => onKeyDown(e, i),
              title: o.hint,
              className: `relative rounded-[2px] font-mono uppercase transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/70 ${lg ? "min-h-11 px-4 text-[11px] tracking-[0.28em]" : "min-h-6 px-2 py-1 text-[9.5px] tracking-[0.22em]"} ${on ? "text-foreground" : "text-muted-foreground/70 hover:text-foreground/85"}`,
              children: [
                on && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "absolute inset-x-1.5 bottom-0.5 h-px bg-accent/70" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { "aria-hidden": true, className: on ? "opacity-100" : "opacity-0", children: [
                  "·",
                  " "
                ] }),
                o.label
              ]
            },
            o.value
          );
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", "aria-live": "polite", children: forcedDark ? "The homepage is always dark. Your preference applies to the other pages." : preference === "auto" ? `Auto, currently ${resolved}` : `${preference} theme` })
      ]
    }
  );
}
function ThemeGlyph({ pref }) {
  if (pref === "light") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", "aria-hidden": true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "7", cy: "7", r: "2.8", stroke: "currentColor", strokeWidth: "1.1" }),
      [0, 45, 90, 135, 180, 225, 270, 315].map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "line",
        {
          x1: 7 + 4.6 * Math.cos(a * Math.PI / 180),
          y1: 7 + 4.6 * Math.sin(a * Math.PI / 180),
          x2: 7 + 6 * Math.cos(a * Math.PI / 180),
          y2: 7 + 6 * Math.sin(a * Math.PI / 180),
          stroke: "currentColor",
          strokeWidth: "1.1",
          strokeLinecap: "round"
        },
        a
      ))
    ] });
  }
  if (pref === "dark") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", "aria-hidden": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "path",
      {
        d: "M11.2 8.6A4.8 4.8 0 0 1 5.4 2.8a4.9 4.9 0 1 0 5.8 5.8Z",
        stroke: "currentColor",
        strokeWidth: "1.1",
        strokeLinejoin: "round"
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", "aria-hidden": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "7", cy: "7", r: "5", stroke: "currentColor", strokeWidth: "1.1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M7 2a5 5 0 0 0 0 10Z", fill: "currentColor", opacity: "0.75" })
  ] });
}
function ThemeMenu() {
  const { preference, resolved, forcedDark, choose } = useThemeControl();
  const [open, setOpen] = reactExports.useState(false);
  const wrap = reactExports.useRef(null);
  const trigger = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      setOpen(false);
      trigger.current?.focus();
    };
    const onDown = (e) => {
      if (!wrap.current?.contains(e.target)) setOpen(false);
    };
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("mousedown", onDown);
    };
  }, [open]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: wrap, className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        ref: trigger,
        type: "button",
        "aria-haspopup": "menu",
        "aria-expanded": open,
        "aria-label": `Colour theme: ${preference === "auto" ? `auto, currently ${resolved}` : preference}. Change`,
        onClick: () => setOpen((v) => !v),
        className: "inline-flex h-8 w-8 items-center justify-center rounded-full border border-foreground/15 text-foreground/70 transition-colors duration-300 hover:border-foreground/35 hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeGlyph, { pref: preference })
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        role: "menu",
        "aria-label": "Colour theme",
        className: "absolute right-0 top-10 z-50 min-w-[8.5rem] rounded-sm border border-foreground/[0.12] bg-popover/95 p-1 backdrop-blur-md",
        children: [
          OPTIONS.map((o) => {
            const on = preference === o.value;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                title: o.hint,
                type: "button",
                role: "menuitemradio",
                "aria-checked": on,
                onClick: () => {
                  choose(o.value);
                  setOpen(false);
                  trigger.current?.focus();
                },
                className: `flex w-full items-center gap-2.5 rounded-[2px] px-2.5 py-2 text-left font-mono text-[10px] uppercase tracking-[0.26em] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/70 ${on ? "text-foreground" : "text-muted-foreground/75 hover:text-foreground/90"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeGlyph, { pref: o.value }),
                  o.label,
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: `ml-auto text-accent ${on ? "opacity-100" : "opacity-0"}`, children: "✓" })
                ]
              },
              o.value
            );
          }),
          forcedDark && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "border-t border-foreground/[0.08] px-2.5 pb-1 pt-2 font-mono text-[9px] leading-relaxed tracking-[0.14em] text-muted-foreground/60", children: "The homepage stays dark" })
        ]
      }
    )
  ] });
}
const navLinks = [
  { to: "/about", label: "About" },
  { to: "/early-works", label: "Early Works" },
  { to: "/innovations", label: "Innovations" },
  { to: "/ventures", label: "Ventures" },
  { to: "/recognitions", label: "Recognitions" },
  { to: "/voices", label: "Voices" },
  { to: "/essays", label: "Essays" },
  { to: "/news", label: "News" },
  { to: "/engage", label: "Engage" }
];
function Nav() {
  const [open, setOpen] = reactExports.useState(false);
  const [scrolled, setScrolled] = reactExports.useState(false);
  const { forcedDark } = useThemeControl();
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  reactExports.useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": true,
        className: `pointer-events-none fixed top-0 left-0 right-0 z-40 nav-backdrop transition-[height] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${scrolled ? "h-16 md:h-[60px]" : "h-24 md:h-28"}`,
        style: {
          background: scrolled ? "var(--nav-veil-scrolled)" : "var(--nav-veil)",
          WebkitBackdropFilter: forcedDark ? "none" : "blur(12px)",
          backdropFilter: forcedDark ? "none" : "blur(12px)",
          maskImage: "linear-gradient(180deg, #000 0%, #000 70%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(180deg, #000 0%, #000 70%, transparent 100%)",
          transition: "height 0.5s cubic-bezier(0.19,1,0.22,1), background 0.5s cubic-bezier(0.19,1,0.22,1)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "header",
      {
        className: `fixed top-0 left-0 right-0 z-50 px-5 md:px-10 flex items-center justify-between gap-x-4 pointer-events-none transition-[padding-top,padding-bottom] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${scrolled ? "py-2 md:py-3.5" : "py-4 md:py-6"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "group flex shrink-0 items-center gap-3 pointer-events-auto", "aria-label": "Sushanth Paatnaik, Home", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: spLogo,
                alt: "",
                "aria-hidden": true,
                width: 28,
                height: 28,
                className: `select-none transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] opacity-90 group-hover:opacity-100 ${scrolled ? "h-6 w-6 md:h-7 md:w-7" : "h-7 w-7 md:h-8 md:w-8"}`,
                style: { filter: "var(--logo-glow)" },
                draggable: false
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `uppercase font-medium leading-none whitespace-nowrap transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${scrolled ? "text-[10px] md:text-[11px] tracking-[0.14em] md:tracking-[0.26em]" : "text-[10px] md:text-sm tracking-[0.16em] md:tracking-[0.3em]"}`,
                children: "Sushanth Paatnaik"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "nav",
            {
              className: `nav-main-links hidden xl:flex min-w-0 items-center text-[10px] uppercase tracking-[0.28em] pointer-events-auto ${forcedDark ? "text-muted-foreground/90" : "text-muted-foreground/70"}`,
              children: navLinks.map((l, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Fragment, { children: [
                i > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "w-6 min-w-2.5 shrink" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: l.to,
                    className: "shrink-0 inline-flex min-h-6 items-center whitespace-nowrap hover:text-foreground transition-colors duration-300 relative after:absolute after:bottom-[-3px] after:left-0 after:h-px after:w-0 after:bg-foreground/30 after:transition-all after:duration-500 hover:after:w-full",
                    activeProps: { className: "text-foreground after:!w-full after:!bg-primary/60" },
                    children: l.label
                  }
                )
              ] }, l.to))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex shrink-0 items-center gap-3 pointer-events-auto", children: [
            !forcedDark && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden xl:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeMenu, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "btn-cinematic btn-cinematic-sm", children: "Contact" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "aria-label": open ? "Close menu" : "Open menu",
                "aria-expanded": open,
                onClick: () => setOpen((v) => !v),
                className: "xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 text-foreground/80 hover:text-foreground hover:border-foreground/35 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Menu" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", "aria-hidden": true, children: open ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 2 L12 12", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2 L2 12", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" })
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 4 H12", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 10 H12", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" })
                  ] }) })
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `fixed inset-0 z-[45] xl:hidden transition-opacity duration-500 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`,
        style: {
          background: "var(--nav-drawer)",
          WebkitBackdropFilter: "blur(14px)",
          backdropFilter: "blur(14px)"
        },
        onClick: () => setOpen(false),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "nav",
          {
            onClick: (e) => e.stopPropagation(),
            className: "flex h-full w-full flex-col items-start gap-4 sm:gap-5 px-8 sm:px-12 pt-24 pb-10 overflow-y-auto [&>:first-child]:mt-auto [&>:last-child]:mb-auto",
            style: {
              maskImage: "linear-gradient(180deg, transparent 0, transparent 3.75rem, #000 6rem)",
              WebkitMaskImage: "linear-gradient(180deg, transparent 0, transparent 3.75rem, #000 6rem)"
            },
            children: [
              navLinks.map((l, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: l.to,
                  onClick: () => setOpen(false),
                  className: "font-display text-3xl sm:text-4xl tracking-[-0.02em] text-foreground/85 hover:text-gradient transition-colors",
                  style: { transitionDelay: `${i * 30}ms` },
                  children: l.label
                },
                l.to
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/contact",
                  onClick: () => setOpen(false),
                  className: "mt-4 font-display text-3xl sm:text-4xl tracking-[-0.02em] text-primary/90 hover:text-primary transition-colors",
                  children: "Contact →"
                }
              ),
              !forcedDark && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 w-full border-t border-foreground/[0.10] pt-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 font-mono text-[10px] uppercase tracking-[0.32em] text-muted-foreground/60", children: "Theme" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeSelector, { size: "lg" })
              ] })
            ]
          }
        )
      }
    )
  ] });
}
export {
  Nav as N
};