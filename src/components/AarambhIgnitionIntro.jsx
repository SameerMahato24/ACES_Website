import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/** Layered flame with a hot core and restrained, natural flicker. */
function FlameEmblem() {
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = 240;
    const height = 280;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    let frame = 0;
    const draw = (now) => {
      const t = now / 1000;
      const cx = width / 2;
      const base = 226;
      ctx.clearRect(0, 0, width, height);

      const bed = ctx.createRadialGradient(cx, base - 10, 2, cx, base - 10, 86);
      bed.addColorStop(0, 'rgba(255, 113, 24, 0.2)');
      bed.addColorStop(0.52, 'rgba(174, 47, 11, 0.1)');
      bed.addColorStop(1, 'rgba(174, 47, 11, 0)');
      ctx.fillStyle = bed;
      ctx.fillRect(0, 90, width, height - 90);

      const tongues = [
        { x: -31, w: 35, h: 92, phase: 0.3, alpha: 0.7, colors: ['#57180d', '#c44412', '#ff8a20'] },
        { x: 34, w: 38, h: 120, phase: 2.1, alpha: 0.76, colors: ['#641b0c', '#db4a0d', '#ff9c26'] },
        { x: -4, w: 68, h: 174, phase: 1.2, alpha: 0.94, colors: ['#76200a', '#ed5611', '#ffae38'] },
      ];

      tongues.forEach((tongue, index) => {
        const sway = Math.sin(t * (1.25 + index * 0.17) + tongue.phase) * (5 + index * 1.5);
        const pulse = 1 + Math.sin(t * (2.1 + index * 0.14) + tongue.phase) * 0.035;
        const x = cx + tongue.x;
        const w = tongue.w * pulse;
        const h = tongue.h * (1 + Math.sin(t * 1.6 + tongue.phase) * 0.025);
        const top = base - h;
        const path = new Path2D();
        path.moveTo(x - w * 0.48, base);
        path.bezierCurveTo(x - w * 0.72, base - h * 0.2, x - w * 0.35 + sway, base - h * 0.46, x - w * 0.1 + sway, top + h * 0.28);
        path.bezierCurveTo(x + sway * 0.1, top + h * 0.12, x - w * 0.02 - sway * 0.2, top + h * 0.06, x + sway * 0.08, top);
        path.bezierCurveTo(x + w * 0.34 + sway, top + h * 0.24, x + w * 0.22 - sway, base - h * 0.28, x + w * 0.5, base);
        path.closePath();

        const gradient = ctx.createLinearGradient(0, base, 0, top);
        gradient.addColorStop(0, tongue.colors[0]);
        gradient.addColorStop(0.54, tongue.colors[1]);
        gradient.addColorStop(1, tongue.colors[2]);
        ctx.globalAlpha = tongue.alpha;
        ctx.fillStyle = gradient;
        ctx.shadowColor = 'rgba(255, 92, 16, 0.28)';
        ctx.shadowBlur = 14;
        ctx.fill(path);
        ctx.shadowBlur = 0;
      });

      // A narrow hot core and a soft heat veil keep the flame volumetric.
      ctx.globalAlpha = 0.9;
      const corePath = new Path2D();
      const coreSway = Math.sin(t * 2.7) * 3;
      corePath.moveTo(cx - 21, base - 2);
      corePath.bezierCurveTo(cx - 39, base - 38, cx - 10 + coreSway, base - 62, cx + coreSway, base - 116);
      corePath.bezierCurveTo(cx + 26 + coreSway, base - 84, cx + 17, base - 44, cx + 26, base - 17);
      corePath.bezierCurveTo(cx + 13, base - 3, cx - 8, base + 1, cx - 21, base - 2);
      corePath.closePath();
      const core = ctx.createLinearGradient(0, base, 0, base - 116);
      core.addColorStop(0, 'rgba(255, 166, 49, 0.9)');
      core.addColorStop(0.58, 'rgba(255, 222, 139, 0.96)');
      core.addColorStop(1, 'rgba(255, 249, 222, 0.82)');
      ctx.fillStyle = core;
      ctx.fill(corePath);
      ctx.globalAlpha = 1;

      for (let i = 0; i < 11; i += 1) {
        const phase = (t * (0.22 + (i % 4) * 0.035) + i * 0.173) % 1;
        const x = cx + Math.sin(t * 0.9 + i * 2.4) * (14 + (i % 3) * 7);
        const y = base - 12 - phase * 162;
        const radius = (1.1 + (i % 3) * 0.45) * (1 - phase * 0.42);
        const alpha = Math.sin(Math.PI * phase) * 0.68;
        const spark = ctx.createRadialGradient(x, y, 0, x, y, radius * 3.2);
        spark.addColorStop(0, `rgba(255, 241, 190, ${alpha})`);
        spark.addColorStop(0.35, `rgba(255, 164, 55, ${alpha * 0.72})`);
        spark.addColorStop(1, 'rgba(255, 120, 24, 0)');
        ctx.fillStyle = spark;
        ctx.beginPath();
        ctx.arc(x, y, radius * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion) frame = window.requestAnimationFrame(draw);
    };

    draw(0);
    return () => window.cancelAnimationFrame(frame);
  }, [reduceMotion]);

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.88, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="relative mb-5 grid h-36 w-36 place-items-center rounded-full border border-amber-100/10 bg-[radial-gradient(circle_at_50%_68%,rgba(112,44,14,0.24),rgba(18,13,9,0.16)_58%,rgba(255,255,255,0.015)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_55px_rgba(0,0,0,0.2)] sm:h-40 sm:w-40"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-full border border-amber-100/[0.06]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(ellipse_at_50%_72%,rgba(245,111,25,0.14),transparent_62%)] blur-xl" />
      <canvas ref={canvasRef} aria-hidden="true" className="relative z-10 h-[90%] w-[82%]" />
    </motion.div>
  );
}
/**
 * Restrained, cinematic Fire & Ash particle canvas for the AARAMBH ignition opening.
 * Intentionally minimalistic: deep obsidian ground, gentle warm horizon glow,
 * delicate drifting embers & subtle charred ash flakes.
 */
function FireAshCanvas({ active }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const startTime = performance.now();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Tasteful ember count for clean cinematic depth
    const emberCount = Math.min(72, Math.max(38, Math.floor(width / 20)));
    const embers = Array.from({ length: emberCount }, () => ({
      x: Math.random() * width,
      y: height * (0.35 + Math.random() * 0.75),
      vy: 0.9 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.7,
      size: 1 + Math.random() * 2.2,
      life: Math.random(),
      decay: 0.003 + Math.random() * 0.0055,
      phase: Math.random() * Math.PI * 2,
      hue: 24 + Math.random() * 24,
    }));

    // Subtle floating charred ash flecks
    const ashCount = Math.min(54, Math.max(26, Math.floor(width / 28)));
    const ashes = Array.from({ length: ashCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: 0.4 + Math.random() * 1.1,
      vx: 0.25 + Math.random() * 0.8,
      w: 2 + Math.random() * 4.5,
      h: 1 + Math.random() * 2.2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.04,
      alpha: 0.14 + Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2,
    }));

    const draw = (now) => {
      const elapsed = (now - startTime) / 1000;
      const ignition = Math.min(1, elapsed / 1.1);
      ctx.clearRect(0, 0, width, height);

      // Clean matte obsidian background with restrained warm bottom glow
      const bg = ctx.createRadialGradient(
        width * 0.5,
        height * 0.88,
        12,
        width * 0.5,
        height * 0.72,
        Math.max(width, height) * 0.72
      );
      bg.addColorStop(0, `rgba(146, 64, 14, ${0.22 + ignition * 0.14})`);
      bg.addColorStop(0.32, `rgba(54, 24, 9, ${0.26 + ignition * 0.08})`);
      bg.addColorStop(0.7, 'rgba(11, 9, 8, 0.96)');
      bg.addColorStop(1, 'rgba(7, 6, 5, 1)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Subtle expanding ignition ring once on entry
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      if (elapsed > 0.08 && elapsed < 2.1) {
        const t = (elapsed - 0.08) / 2.02;
        const radius = t * Math.max(width, height) * 0.55;
        const alpha = (1 - t) * (1 - t) * 0.34;
        const ring = ctx.createRadialGradient(
          width * 0.5,
          height * 0.46,
          Math.max(0, radius - 65),
          width * 0.5,
          height * 0.46,
          radius + 25
        );
        ring.addColorStop(0, 'rgba(245, 158, 11, 0)');
        ring.addColorStop(0.7, `rgba(217, 119, 6, ${alpha})`);
        ring.addColorStop(0.88, `rgba(253, 224, 71, ${alpha * 0.55})`);
        ring.addColorStop(1, 'rgba(180, 83, 9, 0)');
        ctx.fillStyle = ring;
        ctx.fillRect(0, 0, width, height);
      }

      // Soft rising embers
      embers.forEach((e) => {
        e.y -= e.vy * (0.8 + ignition * 0.35);
        e.x += e.vx + Math.sin(elapsed * 1.8 + e.phase) * 0.6;
        e.life -= e.decay;

        if (e.life <= 0 || e.y < -16 || e.x < -20 || e.x > width + 20) {
          e.x = width * (0.12 + Math.random() * 0.76);
          e.y = height + Math.random() * 32;
          e.vy = 1.1 + Math.random() * 2.5;
          e.life = 0.72 + Math.random() * 0.3;
          e.size = 1 + Math.random() * 2.2;
        }

        const alpha = Math.max(0, Math.min(1, e.life)) * 0.85;
        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.size * 3.1);
        grad.addColorStop(0, `hsla(${e.hue + 18}, 100%, 88%, ${alpha})`);
        grad.addColorStop(0.4, `hsla(${e.hue}, 96%, 58%, ${alpha * 0.7})`);
        grad.addColorStop(1, `hsla(${e.hue - 8}, 90%, 40%, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size * 3.1, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // Delicate drifting charred ash flakes
      ashes.forEach((a) => {
        a.y -= a.vy;
        a.x += a.vx + Math.sin(elapsed * 1.1 + a.phase) * 0.45;
        a.angle += a.spin;

        if (a.y < -16 || a.x > width + 16) {
          a.x = Math.random() * width * 0.88;
          a.y = height + 12 + Math.random() * 40;
        }

        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.angle);
        ctx.fillStyle = `rgba(214, 206, 198, ${a.alpha})`;
        ctx.fillRect(-a.w / 2, -a.h / 2, a.w, a.h);
        ctx.restore();
      });

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full"
    />
  );
}

/**
 * Minimal ambient rising ember & ash drift for the AARAMBH stage header.
 */
export function AarambhEmberDrift({ count = 12 }) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => {
        const isAsh = i % 3 === 0;
        return (
          <motion.span
            key={i}
            className={
              isAsh
                ? 'absolute h-1 w-2 rounded-[1px] bg-stone-300/25'
                : 'absolute h-1 w-1 rounded-full bg-amber-300/80 shadow-[0_0_8px_rgba(245,158,11,0.8)]'
            }
            style={{
              left: `${(i * 23 + 7) % 90 + 5}%`,
              bottom: '-6px',
            }}
            animate={{
              y: [0, -240 - (i % 4) * 35],
              x: [0, (i % 2 === 0 ? 1 : -1) * (14 + (i % 3) * 10)],
              opacity: [0, isAsh ? 0.42 : 0.72, 0],
              rotate: isAsh ? [0, 95 + i * 20] : 0,
            }}
            transition={{
              duration: 4 + (i % 4) * 0.85,
              delay: i * 0.3,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
        );
      })}
    </div>
  );
}

export default function AarambhIgnitionIntro({ isOpen, onEnter }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') onEnter();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onEnter]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="ACES PRESENTS AARAMBH"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[80] flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#080706] px-4 text-center"
        >
          {!reduceMotion && <FireAshCanvas active={isOpen} />}

          {/* Restrained dark vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_26%,rgba(5,4,3,0.72)_100%)]"
          />

          {/* Subtle Skip action */}
          <button
            type="button"
            onClick={onEnter}
            className="absolute top-6 right-6 z-20 cursor-pointer rounded-full border border-white/15 bg-black/40 px-4 py-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-stone-300 uppercase backdrop-blur-md transition hover:border-amber-300/50 hover:text-white"
          >
            Skip
          </button>

          {/* Centered ACES ignition lockup. */}
          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-3xl flex-col items-center px-3 text-center"
          >
            <FlameEmblem />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.55 }}
              className="font-mono text-[11px] font-semibold tracking-[0.38em] text-amber-200/85 uppercase sm:text-xs"
            >
              ACES PRESENTS
            </motion.p>

            <motion.h2
              initial={reduceMotion ? false : { opacity: 0, letterSpacing: '0.22em', scale: 0.94 }}
              animate={{ opacity: 1, letterSpacing: '0.08em', scale: 1 }}
              transition={{ duration: 0.95, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="aarambh-refined-text mt-3 max-w-full whitespace-nowrap font-[family-name:var(--font-display)] leading-none font-extrabold drop-shadow-[0_0_32px_rgba(217,130,43,0.3)]"
              style={{
                fontSize: 'clamp(2rem, 8vw, 6.75rem)',
                letterSpacing: 'clamp(0.02em, 0.8vw, 0.08em)',
              }}
            >
              AARAMBH
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 h-px w-44 origin-center bg-gradient-to-r from-transparent via-amber-300/65 to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.78, duration: 0.55 }}
              className="mt-4 font-[family-name:var(--font-serif-accent)] text-xl italic tracking-wide text-stone-200/88 sm:text-2xl"
            >
              Nine arenas · Where ideas ignite
            </motion.p>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.5 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onEnter}
              className="group mt-9 inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-amber-300/45 bg-amber-300/12 px-7 py-3 text-xs font-semibold tracking-[0.18em] text-amber-100 uppercase backdrop-blur-md transition hover:border-amber-200/80 hover:bg-amber-300 hover:text-[#120d06]"
            >
              <span>Enter AARAMBH</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

