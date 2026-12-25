import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/** Layered flame with a hot core and restrained, natural flicker. */
function FlameEmblem() {
  return (
    <div className="relative mb-5 grid h-36 w-36 place-items-center rounded-full border border-amber-100/10 bg-[radial-gradient(circle_at_50%_68%,rgba(91,42,19,0.26),rgba(18,13,9,0.16)_58%,rgba(255,255,255,0.015)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_18px_55px_rgba(0,0,0,0.2)] sm:h-40 sm:w-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-full border border-amber-100/[0.055]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(ellipse_at_50%_72%,rgba(194,86,29,0.09),transparent_64%)]" />
      <svg viewBox="0 0 180 200" role="img" aria-label="AARAMBH flame emblem" className="relative z-10 h-[82%] w-[76%] overflow-visible">
        <defs>
          <linearGradient id="ignition-metal" x1="0.18" y1="0.95" x2="0.82" y2="0.08">
            <stop offset="0" stopColor="#8b3d1f" />
            <stop offset="0.48" stopColor="#d87832" />
            <stop offset="1" stopColor="#f3d697" />
          </linearGradient>
          <linearGradient id="ignition-core" x1="0.38" y1="1" x2="0.65" y2="0">
            <stop offset="0" stopColor="#d76a29" />
            <stop offset="0.62" stopColor="#f3bd68" />
            <stop offset="1" stopColor="#fff0c6" />
          </linearGradient>
          <radialGradient id="ignition-base" cx="50%" cy="84%" r="65%">
            <stop offset="0" stopColor="#f5a14a" stopOpacity="0.42" />
            <stop offset="1" stopColor="#f5a14a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="90" cy="163" rx="45" ry="18" fill="url(#ignition-base)" />
        <path
          d="M89 158 C65 157 47 143 43 122 C39 101 51 82 68 64 C68 76 73 84 82 89 C81 66 94 40 108 24 C116 43 119 59 115 75 C126 68 134 57 137 44 C149 63 154 81 151 101 C147 132 123 155 98 158 C95 159 92 159 89 158 Z"
          fill="url(#ignition-metal)"
          opacity="0.88"
        />
        <path
          d="M90 149 C73 146 64 134 65 118 C66 105 74 94 84 83 C86 96 93 101 99 106 C101 91 107 78 113 67 C124 84 130 98 128 114 C126 133 111 147 94 149 Z"
          fill="#180e09"
          opacity="0.92"
        />
        <path
          d="M91 143 C81 138 78 129 81 119 C84 110 90 104 95 95 C103 106 108 116 106 127 C105 136 100 142 91 143 Z"
          fill="url(#ignition-core)"
        />
        <path d="M51 130 C59 147 73 155 89 157" fill="none" stroke="#f5d89b" strokeOpacity="0.3" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    </div>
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


