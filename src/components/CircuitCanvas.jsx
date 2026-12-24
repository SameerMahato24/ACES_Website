import { useEffect, useRef } from 'react';

/**
 * Subtle Architectural Constellation Canvas
 * - On Freshers Party (dark disco mode): vibrant glowing nodes
 * - On main ACES site (Antra alabaster theme): subtle champagne-gold & charcoal draft points
 */
export default function CircuitCanvas({ darkMode = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width / 2, y: height / 2, active: false };
    const NODE_COUNT = darkMode
      ? Math.min(54, Math.max(24, Math.floor(width / 30)))
      : Math.min(34, Math.max(16, Math.floor(width / 46)));

    const nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (darkMode ? 0.42 : 0.22),
      vy: (Math.random() - 0.5) * (darkMode ? 0.42 : 0.22),
      r: Math.random() * 1.4 + 0.9,
      pulse: Math.random() * Math.PI * 2,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    const handleMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMove, { passive: true });

    const strokeRgb = darkMode ? '125, 211, 252' : '15, 23, 42';
    const dotRgb = darkMode ? '244, 200, 74' : '195, 161, 96';

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        a.pulse += 0.025;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          const maxDist = darkMode ? 145 : 130;
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (darkMode ? 0.22 : 0.14);
            ctx.strokeStyle = `rgba(${strokeRgb}, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (mouse.active) {
          const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (md < 160) {
            ctx.strokeStyle = `rgba(${strokeRgb}, ${(1 - md / 160) * (darkMode ? 0.34 : 0.22)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        const glow = (darkMode ? 0.45 : 0.24) + (darkMode ? 0.32 : 0.16) * Math.sin(a.pulse);
        ctx.fillStyle = `rgba(${dotRgb}, ${glow})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMove);
    };
  }, [darkMode]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-0 ${darkMode ? 'opacity-65' : 'opacity-70'}`}
      aria-hidden="true"
    />
  );
}
