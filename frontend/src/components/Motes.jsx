// Drifting silk motes and stray crimson fibres on a canvas.
// Pauses when off screen or when the tab is hidden, and rests entirely under reduced motion.
import { useEffect, useRef } from 'react';
import { useCalm } from '../hooks/useCalm.js';

export default function Motes({ density = 1, color = '236, 222, 190', silk = true, className = '' }) {
  const ref = useRef(null);
  const calm = useCalm();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || calm) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = true;
    let parts = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const make = (fresh) => ({
      x: Math.random() * w,
      y: fresh ? Math.random() * h : h + 10,
      r: Math.random() * 1.6 + 0.4,
      vy: Math.random() * 0.25 + 0.08,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: Math.random() * 0.01 + 0.004,
      alpha: Math.random() * 0.55 + 0.2,
      fibre: silk && Math.random() < 0.08,
      len: Math.random() * 18 + 10,
      rot: Math.random() * Math.PI,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.round(((w * h) / 16000) * density));
      parts = Array.from({ length: count }, () => make(true));
    };

    const tick = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y -= p.vy;
        p.sway += p.swaySpeed;
        p.x += Math.sin(p.sway) * 0.25;
        if (p.y < -20) Object.assign(p, make(false));
        const fade = Math.min(1, p.y / (h * 0.25));
        if (p.fibre) {
          p.rot += 0.004;
          ctx.strokeStyle = `rgba(229, 69, 92, ${p.alpha * fade})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.quadraticCurveTo(
            p.x + Math.cos(p.rot) * p.len * 0.5 + 4,
            p.y + Math.sin(p.rot) * p.len * 0.5,
            p.x + Math.cos(p.rot) * p.len,
            p.y + Math.sin(p.rot) * p.len,
          );
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(${color}, ${p.alpha * fade})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (raf) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [calm, density, color, silk]);

  if (calm) return null;
  return <canvas ref={ref} className={`motes ${className}`} aria-hidden="true" />;
}
