import React, { useEffect, useRef } from "react";

// Fireworks (and, when `celebrate` is on, confetti) drawn inside their parent section only.
// Pauses when off screen; nothing for visitors who prefer reduced motion.
const COLORS = ["#F4DA93", "#FBF7EE", "#D63E47", "#5FB3A1", "#E2C06E"];

export default function Fireworks({ celebrate = false }) {
  const ref = useRef(null);
  const celebrateRef = useRef(celebrate);
  celebrateRef.current = celebrate;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, visible = true, last = 0, nextBurst = 0, partyStart = 0;
    const parts = [];
    const size = () => {
      const r = canvas.parentElement.getBoundingClientRect();
      w = r.width; h = r.height; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const ro = new ResizeObserver(size); ro.observe(canvas.parentElement);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { last = 0; raf = requestAnimationFrame(tick); } });
    io.observe(canvas);

    const burst = () => {
      const x = w * (0.1 + Math.random() * 0.8), y = h * (0.12 + Math.random() * 0.45);
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const n = 46 + Math.floor(Math.random() * 20);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2, sp = 1.6 + Math.random() * 2.6;
        parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, decay: 0.011 + Math.random() * 0.01, color, r: 1.6 + Math.random() * 1.4, kind: "spark" });
      }
    };
    const confetti = () => {
      for (let i = 0; i < 3; i++)
        parts.push({ x: Math.random() * w, y: -10, vx: (Math.random() - 0.5) * 1.2, vy: 1.4 + Math.random() * 1.6, life: 1, decay: 0.006, color: COLORS[Math.floor(Math.random() * COLORS.length)], r: 4 + Math.random() * 4, kind: "confetti", rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3 });
    };

    function tick(t) {
      if (!visible) return;
      const dt = last ? Math.min(3, (t - last) / 16.7) : 1; last = t;
      // A burst of confetti for the first 15 seconds of celebrating, then gentle fireworks.
      if (celebrateRef.current && !partyStart) partyStart = t;
      const party = celebrateRef.current && t - partyStart < 15000;
      if (t > nextBurst) { burst(); if (party) burst(); nextBurst = t + (party ? 450 : 1100) + Math.random() * 500; }
      if (party) confetti();
      ctx.clearRect(0, 0, w, h);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.kind === "spark") { p.vy += 0.035 * dt; p.vx *= 0.985; p.vy *= 0.985; } else { p.rot += p.vr * dt; }
        p.life -= p.decay * dt;
        if (p.life <= 0 || p.y > h + 20) { parts.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        if (p.kind === "spark") { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
        else { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore(); }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}
