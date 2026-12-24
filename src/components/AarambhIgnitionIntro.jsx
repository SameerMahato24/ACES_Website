import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Flame, ArrowRight } from 'lucide-react';

/**
 * Full-screen cinematic Fire & Ash Ignition intro for AARAMBH.
 * Renders real-time rising flame plumes, swirling molten embers, radial ignition shockwave,
 * and drifting charred ash flakes on an HTML5 canvas behind the igniting AARAMBH title.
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

    // Rising glowing ember sparks
    const emberCount = Math.min(130, Math.max(65, Math.floor(width / 11)));
    const embers = Array.from({ length: emberCount }, () => ({
      x: Math.random() * width,
      y: height * (0.45 + Math.random() * 0.72),
      vy: 1.4 + Math.random() * 3.8,
      vx: (Math.random() - 0.5) * 1.1,
      size: 1.2 + Math.random() * 3.4,
      life: Math.random(),
      decay: 0.004 + Math.random() * 0.008,
      phase: Math.random() * Math.PI * 2,
      hue: 16 + Math.random() * 36, // deep orange -> bright gold
    }));

    // Floating charred grey-white ash flakes
    const ashCount = Math.min(72, Math.max(36, Math.floor(width / 20)));
    const ashes = Array.from({ length: ashCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: 0.5 + Math.random() * 1.5,
      vx: 0.4 + Math.random() * 1.2,
      w: 2.5 + Math.random() * 6,
      h: 1 + Math.random() * 3,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.06,
      alpha: 0.18 + Math.random() * 0.42,
      phase: Math.random() * Math.PI * 2,
    }));

    // Volumetric soft fire glow tongues along the bottom ignition line
    const flames = Array.from({ length: 18 }, (_, i) => ({
      xRatio: (i + 0.5) / 18 + (Math.random() - 0.5) * 0.04,
      baseR: 90 + Math.random() * 130,
      speed: 1.8 + Math.random() * 2.4,
      phase: Math.random() * Math.PI * 2,
    }));

    const draw = (now) => {
      const elapsed = (now - startTime) / 1000;
      ctx.clearRect(0, 0, width, height);

      // Base deep charcoal-ember background
      const bg = ctx.createRadialGradient(
        width * 0.5,
        height * 0.72,
        10,
        width * 0.5,
        height * 0.65,
        Math.max(width, height) * 0.78
      );
      const ignitionBoost = Math.min(1, elapsed / 0.9);
      bg.addColorStop(0, `rgba(124, 38, 8, ${0.34 + ignitionBoost * 0.25})`);
      bg.addColorStop(0.32, `rgba(52, 16, 6, ${0.42 + ignitionBoost * 0.16})`);
      bg.addColorStop(0.7, 'rgba(13, 8, 7, 0.94)');
      bg.addColorStop(1, 'rgba(6, 4, 4, 1)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Additive fire & ignition energy layer
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Initial radial shockwave ignition burst (0.15s -> 1.8s)
      if (elapsed > 0.1 && elapsed < 2.2) {
        const t = (elapsed - 0.1) / 2.1;
        const radius = t * Math.max(width, height) * 0.72;
        const alpha = (1 - t) * (1 - t) * 0.58;
        const wave = ctx.createRadialGradient(
          width * 0.5,
          height * 0.52,
          Math.max(0, radius - 90),
          width * 0.5,
          height * 0.52,
          radius + 30
        );
        wave.addColorStop(0, 'rgba(255, 100, 10, 0)');
        wave.addColorStop(0.65, `rgba(255, 145, 32, ${alpha})`);
        wave.addColorStop(0.85, `rgba(255, 224, 130, ${alpha * 0.85})`);
        wave.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = wave;
        ctx.fillRect(0, 0, width, height);
      }

      // Soft bottom flame plumes rising continuously
      flames.forEach((f) => {
        const fx = f.xRatio * width + Math.sin(elapsed * f.speed + f.phase) * 28;
        const fy =
          height * 1.02 -
          Math.abs(Math.sin(elapsed * (f.speed * 0.7) + f.phase)) * height * 0.18 * ignitionBoost;
        const r = f.baseR * (0.85 + 0.25 * Math.sin(elapsed * f.speed * 1.4 + f.phase));
        const g = ctx.createRadialGradient(fx, fy, 4, fx, fy, r);
        g.addColorStop(0, `rgba(255, 215, 100, ${0.22 * ignitionBoost})`);
        g.addColorStop(0.38, `rgba(255, 102, 16, ${0.2 * ignitionBoost})`);
        g.addColorStop(0.72, `rgba(185, 28, 28, ${0.1 * ignitionBoost})`);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(fx, fy, r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Rising molten embers
      embers.forEach((e) => {
        e.y -= e.vy * (0.85 + ignitionBoost * 0.55);
        e.x += e.vx + Math.sin(elapsed * 2.2 + e.phase) * 0.9;
        e.life -= e.decay;

        if (e.life <= 0 || e.y < -20 || e.x < -30 || e.x > width + 30) {
          e.x = width * (0.1 + Math.random() * 0.8);
          e.y = height + Math.random() * 40;
          e.vy = 1.6 + Math.random() * 4.2;
          e.life = 0.7 + Math.random() * 0.4;
          e.size = 1.2 + Math.random() * 3.6;
        }

        const alpha = Math.max(0, Math.min(1, e.life)) * 0.95;
        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.size * 3.2);
        grad.addColorStop(0, `hsla(${e.hue + 18}, 100%, 88%, ${alpha})`);
        grad.addColorStop(0.35, `hsla(${e.hue}, 100%, 58%, ${alpha * 0.85})`);
        grad.addColorStop(1, `hsla(${e.hue - 10}, 95%, 42%, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size * 3.2, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();

      // Floating charred ash flakes (normal blending so they read like dark/grey ash against fire)
      ashes.forEach((a) => {
        a.y -= a.vy;
        a.x += a.vx + Math.sin(elapsed * 1.4 + a.phase) * 0.65;
        a.angle += a.spin;

        if (a.y < -20 || a.x > width + 20) {
          a.x = Math.random() * width * 0.9;
          a.y = height + 15 + Math.random() * 50;
        }

        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.angle);
        // Subtle glowing ember edge on a few ash flecks
        ctx.fillStyle =
          a.phase > 4.6
            ? `rgba(255, 178, 120, ${a.alpha})`
            : `rgba(210, 200, 194, ${a.alpha * 0.8})`;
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
 * Ambient subtle rising ember & ash drift for inside the AARAMBH stage header.
 */
export function AarambhEmberDrift({ count = 18 }) {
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
                ? 'absolute h-1.5 w-2.5 rounded-[2px] bg-stone-300/35'
                : 'absolute h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(249,115,22,0.95)]'
            }
            style={{
              left: `${(i * 19 + 5) % 94 + 3}%`,
              bottom: '-8px',
            }}
            animate={{
              y: [0, -260 - (i % 5) * 45],
              x: [0, (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 14)],
              opacity: [0, isAsh ? 0.55 : 0.92, 0],
              rotate: isAsh ? [0, 120 + i * 25] : 0,
              scale: isAsh ? [0.8, 1.1, 0.7] : [0.6, 1.25, 0.4],
            }}
            transition={{
              duration: 3.4 + (i % 5) * 0.75,
              delay: i * 0.22,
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
          aria-label="ACES AARAMBH fire ignition introduction"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)', transition: { duration: 0.55 } }}
          className="fixed inset-0 z-[80] flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#080504] px-4 text-center"
        >
          {/* Real-time Fire, Spark, Shockwave & Ash Canvas */}
          {!reduceMotion && <FireAshCanvas active={isOpen} />}

          {/* Warm ignition vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_28%,rgba(5,3,3,0.78)_100%)]"
          />

          {/* Skip Button */}
          <button
            type="button"
            onClick={onEnter}
            className="absolute top-6 right-6 z-20 cursor-pointer rounded-full border border-orange-300/25 bg-black/45 px-4 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-orange-100/80 uppercase backdrop-blur-md transition hover:border-amber-300/60 hover:text-white"
          >
            Skip Intro
          </button>

          {/* Center Ignition Flash & Title */}
          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.86, y: 26 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-4xl flex-col items-center px-3"
          >
            {/* Glowing Ignition Core behind AARAMBH */}
            <motion.div
              aria-hidden="true"
              animate={
                reduceMotion
                  ? undefined
                  : { opacity: [0.45, 0.82, 0.55], scale: [0.95, 1.12, 1] }
              }
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(249,115,22,0.45)_0%,rgba(234,88,12,0.22)_42%,transparent_74%)] blur-2xl"
            />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.55 }}
              className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-orange-950/55 px-4 py-1.5 font-mono text-[10px] font-bold tracking-[0.28em] text-amber-200 uppercase backdrop-blur-md sm:text-xs"
            >
              <Flame className="h-3.5 w-3.5 animate-pulse text-orange-400" />
              ACES Presents · The Ignition
            </motion.div>

            <motion.h2
              initial={reduceMotion ? false : { opacity: 0, letterSpacing: '0.28em', scale: 0.9 }}
              animate={{ opacity: 1, letterSpacing: '0.07em', scale: 1 }}
              transition={{ duration: 1.05, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="aarambh-fire-text relative mt-4 max-w-full whitespace-nowrap font-[family-name:var(--font-display)] leading-none font-extrabold drop-shadow-[0_0_38px_rgba(249,115,22,0.55)]"
              style={{ fontSize: 'clamp(2.6rem, 11vw, 7rem)' }}
            >
              AARAMBH
            </motion.h2>

            {/* Expanding molten line */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 h-[2px] w-full max-w-md origin-center bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_16px_rgba(251,146,60,0.9)]"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.82, duration: 0.6 }}
              className="mt-4 font-[family-name:var(--font-serif-accent)] text-xl italic tracking-wide text-amber-100/92 sm:text-3xl"
            >
              Nine arenas · Ignited from spark to glory
            </motion.p>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.55 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={onEnter}
              className="group mt-9 inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-amber-300/60 bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500 px-8 py-3.5 text-xs font-extrabold tracking-[0.16em] text-[#1a0b02] uppercase shadow-[0_0_32px_rgba(249,115,22,0.55)] transition hover:shadow-[0_0_46px_rgba(251,191,36,0.75)]"
            >
              <Flame className="h-4 w-4" />
              <span>Enter the Ignition</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
