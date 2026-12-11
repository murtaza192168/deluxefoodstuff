import { useEffect } from "react";

// A light, short snowfall the first time a visitor opens the site in a session.
// Thirty flakes, fades out after ~12 seconds, never blocks clicks, off for reduced motion.
const KEY = "delux-snow-2026";

export default function Snowfall() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY) === "1") return;
      sessionStorage.setItem(KEY, "1");
    } catch {
      return; // storage blocked: skip the effect
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = document.createElement("canvas");
    Object.assign(canvas.style, { position: "fixed", inset: "0", width: "100%", height: "100%", pointerEvents: "none", zIndex: "1090", transition: "opacity 1.6s ease" });
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0;
    const size = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    window.addEventListener("resize", size);

    // Gold and ice-blue snowflake shapes, so they show on the light cream page.
    const COLORS = ["rgba(184,145,63,.75)", "rgba(120,160,190,.7)", "rgba(184,145,63,.55)"];
    const flakes = Array.from({ length: 30 }, (_, i) => ({
      x: Math.random() * w, y: Math.random() * -h, r: 4 + Math.random() * 5, rot: Math.random() * Math.PI, color: COLORS[i % 3],
      vy: 0.5 + Math.random() * 0.9, sway: Math.random() * Math.PI * 2, swaySpeed: 0.008 + Math.random() * 0.012,
    }));

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy; f.sway += f.swaySpeed;
        const x = f.x + Math.sin(f.sway) * 14;
        if (f.y > h + 10) { f.y = -10; f.x = Math.random() * w; }
        f.rot += 0.004;
        ctx.save(); ctx.translate(x, f.y); ctx.rotate(f.rot);
        ctx.strokeStyle = f.color; ctx.lineWidth = 1.4; ctx.lineCap = "round"; ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3, ex = Math.cos(a) * f.r, ey = Math.sin(a) * f.r;
          ctx.moveTo(0, 0); ctx.lineTo(ex, ey);
          const bx = Math.cos(a) * f.r * 0.55, by = Math.sin(a) * f.r * 0.55, s = f.r * 0.3;
          ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(a + 0.8) * s, by + Math.sin(a + 0.8) * s);
          ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(a - 0.8) * s, by + Math.sin(a - 0.8) * s);
        }
        ctx.stroke(); ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const fade = setTimeout(() => (canvas.style.opacity = "0"), 11000);
    const stop = setTimeout(cleanup, 13000);
    function cleanup() {
      cancelAnimationFrame(raf); clearTimeout(fade); clearTimeout(stop);
      window.removeEventListener("resize", size); canvas.remove();
    }
    return cleanup;
  }, []);
  return null;
}
