import { j as jsxRuntimeExports, m as motion, r as reactExports } from "./vendor-motion-C5d5sAsP.js";
import { C as CinematicPageShell, E as EditorialSection } from "./CinematicPageShell-CJoN31oN.js";
import { S as StatsStrip } from "./cinematic-BIObo3HE.js";
import { t as track } from "./router-ltOCb1Dv.js";
import "./Nav-C2KEKF3g.js";
import "./AmbientAtmosphere-DvgpoowE.js";
import "./CursorAura-ZaS4LJGX.js";
import "./SignatureMotif-UC3pmOEV.js";
import "./server-BjWEnvhn.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const backdrop = "/assets/story-07-future-D3KPkpfW.webp";
const backdropLight = "/assets/scene-contact-light-5Ch2QPim.svg";
const socials = [{
  label: "LinkedIn",
  href: "https://www.linkedin.com/in/sushanthpaatnaik/"
}, {
  label: "Twitter / X",
  href: "https://x.com/sushantinthinks"
}, {
  label: "YouTube",
  href: "https://www.youtube.com/@Susantinventions"
}, {
  label: "Instagram",
  href: "https://www.instagram.com/sushanthpaatnaik/"
}, {
  label: "Facebook",
  href: "https://www.facebook.com/sushanthpaatnaik"
}];
const intents = [{
  id: "partnership",
  label: "Industry Partnerships"
}, {
  id: "advisory",
  label: "Strategic Advisory"
}, {
  id: "speaking",
  label: "Speaking Engagements"
}, {
  id: "ventures",
  label: "Deep-Tech Ventures"
}, {
  id: "research",
  label: "Research Collaborations"
}];
const WEB3FORMS_ACCESS_KEY = "d97a576d-542a-4f25-bf19-04ef9df0f7f5";
function AccessForm() {
  const [intent, setIntent] = reactExports.useState("partnership");
  const [name, setName] = reactExports.useState("");
  const [org, setOrg] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [context, setContext] = reactExports.useState("");
  const [focused, setFocused] = reactExports.useState(null);
  const [status, setStatus] = reactExports.useState("idle");
  const intentLabel = reactExports.useMemo(() => intents.find((i) => i.id === intent)?.label ?? "Inquiry", [intent]);
  const mailto = reactExports.useMemo(() => {
    const subject = `[${intentLabel}] ${name || "New inquiry"}`;
    const body = [`Intent · ${intentLabel}`, "", `Name · ${name || "—"}`, `Organisation · ${org || "—"}`, `Email · ${email || "—"}`, `Phone · ${phone || "—"}`, "", `Context`, context || "—"].join("\n");
    return `mailto:info@sushanthpaatnaik.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [intentLabel, name, org, email, phone, context]);
  const ready = Boolean(name.trim() && email.trim() && context.trim());
  const missingReason = reactExports.useMemo(() => {
    if (ready) return null;
    const missing = [];
    if (!name.trim()) missing.push("your name");
    if (!email.trim()) missing.push("your email");
    if (!context.trim()) missing.push("a note in Context");
    if (!missing.length) return null;
    return `Add ${missing.join(", ")} to open the line.`;
  }, [ready, name, email, context]);
  async function handleSubmit(e) {
    e.preventDefault();
    if (!ready || status === "sending") return;
    setStatus("sending");
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 2e4);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `[${intentLabel}] ${name}`,
          from_name: name,
          Intent: intentLabel,
          name: name.trim(),
          Organisation: org || "—",
          email: email.trim(),
          Phone: phone || "—",
          message: context.trim()
        })
      });
      const data = await res.json();
      if (res.ok && data?.success) {
        setStatus("sent");
        track("contact_submit", {
          intent: intentLabel,
          outcome: "sent"
        });
      } else {
        setStatus("error");
        track("contact_submit", {
          intent: intentLabel,
          outcome: "rejected"
        });
      }
    } catch {
      setStatus("error");
      track("contact_submit", {
        intent: intentLabel,
        outcome: "network_error"
      });
    } finally {
      window.clearTimeout(timeoutId);
    }
  }
  const fieldClasses = (key) => {
    const isActive = focused === key;
    return `w-full bg-transparent border-0 border-b ${isActive ? "border-accent/60" : "border-foreground/[0.12]"} px-0 py-4 font-display text-[17px] md:text-[19px] tracking-[-0.005em] text-foreground/95 placeholder:text-foreground/25 placeholder:font-display placeholder:italic focus:outline-none focus:ring-0 field-underline transition-colors duration-500`;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.form, { initial: {
    opacity: 0,
    y: 24
  }, whileInView: {
    opacity: 1,
    y: 0
  }, viewport: {
    once: true,
    amount: 0.15
  }, transition: {
    duration: 1.3,
    ease: [0.19, 1, 0.22, 1]
  }, className: "not-prose relative mt-16", onSubmit: handleSubmit, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 border-y border-foreground/15 py-3 font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground/55", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent/80", children: "Access Protocol" }),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden md:inline text-muted-foreground/40", children: "Form № 01 · Single inbox" }),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary/70", children: "Triaged personally" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-x-16 gap-y-14 pt-16 md:pt-20 md:grid-cols-[1fr_2fr]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground/55", children: "01 · Intent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.4em] text-accent/70", children: "Select one" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 font-display italic text-[13px] text-foreground/40", children: "Choose the nature of your inquiry. One is pre-selected." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-col", role: "radiogroup", "aria-label": "Intent", children: [
          intents.map((i) => {
            const active = intent === i.id;
            return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setIntent(i.id), role: "radio", "aria-checked": active, className: `group grid w-full cursor-pointer grid-cols-[1.25rem_1fr] items-center gap-4 border-t border-foreground/[0.08] py-4 text-left transition-colors duration-500 ${active ? "text-foreground" : "text-foreground/55 hover:text-foreground/90"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: `relative flex h-4 w-4 items-center justify-center rounded-full border transition-all duration-300 ${active ? "border-accent" : "border-foreground/30 group-hover:border-foreground/60"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `h-1.5 w-1.5 rounded-full transition-transform duration-300 ${active ? "scale-100 bg-accent" : "scale-0 bg-foreground/50 group-hover:scale-75"}` }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-[17px] md:text-[18px] tracking-[-0.005em]", children: i.label })
            ] }) }, i.id);
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-foreground/[0.08]" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-12 md:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "contact-name", className: "block font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground/55", children: "02 · Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "contact-name", type: "text", required: true, autoComplete: "name", value: name, onChange: (e) => setName(e.target.value), onFocus: () => setFocused("name"), onBlur: () => setFocused(null), placeholder: "Your full name", className: `${fieldClasses("name")} mt-5` })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "contact-org", className: "block font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground/55", children: "03 · Organisation" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "contact-org", type: "text", autoComplete: "organization", value: org, onChange: (e) => setOrg(e.target.value), onFocus: () => setFocused("org"), onBlur: () => setFocused(null), placeholder: "Company, fund, lab, or independent", className: `${fieldClasses("org")} mt-5` })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-12 md:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "contact-email", className: "block font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground/55", children: "04 · Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "contact-email", type: "email", required: true, autoComplete: "email", value: email, onChange: (e) => setEmail(e.target.value), onFocus: () => setFocused("email"), onBlur: () => setFocused(null), placeholder: "you@domain.com", className: `${fieldClasses("email")} mt-5` })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { htmlFor: "contact-phone", className: "block font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground/55", children: [
              "05 · Phone ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/30", children: "· optional" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "contact-phone", type: "tel", inputMode: "tel", autoComplete: "tel", value: phone, onChange: (e) => setPhone(e.target.value), onFocus: () => setFocused("phone"), onBlur: () => setFocused(null), placeholder: "+91 00000 00000", className: `${fieldClasses("phone")} mt-5` })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "contact-context", className: "font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground/55", children: "06 · Context" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground/35", children: [
              context.length.toString().padStart(3, "0"),
              " / 600"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 font-display italic text-[13px] text-foreground/40", children: "One paragraph on what you are building, or considering." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { id: "contact-context", required: true, maxLength: 600, rows: 4, value: context, onChange: (e) => setContext(e.target.value), onFocus: () => setFocused("context"), onBlur: () => setFocused(null), placeholder: "Begin here…", className: `${fieldClasses("context")} mt-5 resize-none leading-[1.75]` })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-20 border-t border-foreground/15 pt-10", children: status === "sent" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 12
    }, animate: {
      opacity: 1,
      y: 0
    }, transition: {
      duration: 0.8,
      ease: [0.19, 1, 0.22, 1]
    }, className: "flex flex-col items-center gap-5 py-8 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 text-accent", children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 6 9 17l-5-5" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "status", className: "font-display text-[20px] md:text-[24px] tracking-[-0.015em] text-foreground/92", children: "Message sent." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-md font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground/55 leading-relaxed", children: "Received directly · a reply typically follows within 48 hours." })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col-reverse items-stretch gap-6 sm:flex-row sm:items-end sm:justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground/45", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Reply window · 48 hours" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "mailto:info@sushanthpaatnaik.com?subject=Hello", className: "inline-flex min-h-6 items-center text-foreground/65 transition-colors hover:text-accent", children: "Or write directly  —↗" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-stretch gap-3 sm:items-end", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", disabled: !ready || status === "sending", className: `group relative inline-flex items-center justify-center gap-4 overflow-hidden border px-9 py-5 font-mono text-[10px] uppercase tracking-[0.55em] transition-all duration-700 ${ready && status !== "sending" ? "border-foreground/85 bg-foreground/95 text-background hover:border-accent hover:bg-accent" : "cursor-not-allowed border-foreground/35 bg-foreground/[0.04] text-foreground/60"}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative z-10", children: status === "sending" ? "Sending…" : "Send message" }),
            status !== "sending" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative z-10 transition-transform duration-700 group-hover:translate-x-1.5", children: "—→" })
          ] }),
          status === "error" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { role: "alert", className: "max-w-[280px] text-right font-mono text-[10px] uppercase tracking-[0.3em] text-destructive/80 sm:max-w-none", children: [
            "Couldn't send.",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: mailto, className: "underline underline-offset-2 hover:text-accent", children: "email directly" }),
            "."
          ] }) : missingReason ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-[280px] text-right font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/45 sm:max-w-none", children: missingReason }) : null
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 font-mono text-[10px] uppercase tracking-[0.45em] text-muted-foreground/40", children: "Submissions are processed by Web3Forms and delivered by email. No email app required." })
    ] }) })
  ] });
}
function AccessAuthority() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StatsStrip, { className: "mt-10", items: [{
    v: "48h",
    l: "Typical reply"
  }, {
    v: "01",
    l: "Personally read"
  }, {
    v: "Selective",
    l: "Engagement policy"
  }, {
    v: "Global",
    l: "Operating reach"
  }] });
}
function ContactPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(CinematicPageShell, { eyebrow: "Contact · Direct Line · By Appointment", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    "Build with",
    /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden md:inline" }),
    " Sushanth."
  ] }), lead: "One inbox. Read personally. Open to industry partnerships, strategic advisory, speaking, deep-tech ventures, and research collaborations, when the work is right.", backdrop, backdropLight, overlay: 0.35, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AccessAuthority, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 18
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true,
      amount: 0.4
    }, transition: {
      duration: 1.2,
      ease: [0.19, 1, 0.22, 1]
    }, className: "not-prose mt-20 border-t border-foreground/[0.08] pt-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.5em] text-accent/75", children: "Closing Statement" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-6 max-w-2xl font-display text-[19px] md:text-[22px] leading-[1.5] tracking-[-0.015em] text-foreground/85", children: [
        "Building systems for industrial futures and material intelligence.",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block mt-3 text-foreground/55 italic", children: "The desk is deliberately narrow. It opens only for work that deserves a multi-year horizon." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AccessForm, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(EditorialSection, { number: "07 · Direct lines", heading: "The shortest path.", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "mailto:info@sushanthpaatnaik.com?subject=Hello", className: "inline-flex min-h-6 items-center text-foreground underline-offset-4 hover:underline", children: "info@sushanthpaatnaik.com" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/65", children: "A short, specific note moves faster than a long one. One paragraph on context, one on what you are hoping to build." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "08 · Geography", heading: "Bhubaneswar · New Delhi · Ahmedabad.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Work travel across Europe, the Gulf, and Southeast Asia on a recurring basis." }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "09 · Registry", heading: "Find me elsewhere.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "not-prose mt-4 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-[0.3em]", children: socials.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: s.href, target: "_blank", rel: "noopener noreferrer", className: "inline-flex min-h-6 items-center text-foreground/70 hover:text-accent transition-colors", children: [
      s.label,
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-60", children: "↗" })
    ] }) }, s.label)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "10 · Signal", heading: "What to write about.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Industrial partnerships in advanced materials. Funding structure for deep-tech. Research collaboration in graphene, energy, water, or climate systems. Advisory and board work. Editorial, press, and speaking." }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "11 · Noise", heading: "Kept off the desk.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Generic outreach, mass campaigns, or unsolicited fundraising decks. Keeping the inbox narrow is what lets the signal survive." }) })
  ] });
}
export {
  ContactPage as component
};