import { r as reactExports, j as jsxRuntimeExports } from "./vendor-motion-C5d5sAsP.js";
function CursorAura() {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !fine) return;
    const el = ref.current;
    if (!el) return;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let x = tx;
    let y = ty;
    let active = 0;
    let targetActive = 0;
    let idleTimer;
    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      targetActive = 1;
      if (idleTimer) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        targetActive = 0;
      }, 2200);
    };
    let raf = 0;
    let wx = NaN, wy = NaN, wo = NaN;
    const loop = () => {
      x += (tx - x) * 0.045;
      y += (ty - y) * 0.045;
      active += (targetActive - active) * 0.04;
      if (!(Math.abs(x - wx) < 0.5 && Math.abs(y - wy) < 0.5)) {
        wx = x;
        wy = y;
        el.style.transform = `translate3d(${Math.round(x) - 320}px, ${Math.round(y) - 320}px, 0)`;
      }
      const o = active * 0.85;
      if (!(Math.abs(o - wo) < 4e-3)) {
        wo = o;
        el.style.opacity = o.toFixed(3);
      }
      if (targetActive === 0 && active < 4e-3 && Math.abs(tx - x) < 0.5 && Math.abs(ty - y) < 0.5) {
        if (wo !== 0) {
          wo = 0;
          el.style.opacity = "0";
        }
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    kick();
    window.addEventListener("pointermove", (e) => {
      onMove(e);
      kick();
    }, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      if (idleTimer) window.clearTimeout(idleTimer);
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "aria-hidden": true,
      className: "pointer-events-none fixed left-0 top-0 z-[4] h-[640px] w-[640px] mix-blend-screen opacity-0 will-change-transform",
      style: {
        background: "radial-gradient(circle at center, oklch(0.62 0.08 235 / 0.06) 0%, oklch(0.5 0.06 240 / 0.025) 35%, transparent 65%)"
      },
      ref
    }
  );
}
export {
  CursorAura as default
};