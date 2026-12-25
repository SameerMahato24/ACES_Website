import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/** Layered flame with a hot core and restrained, natural flicker. */
function FlameEmblem({ large = false }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.72, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className={`relative flex items-center justify-center ${large ? '' : 'mb-5'}`}
    >
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? undefined
            : { opacity: [0.3, 0.52, 0.36], scale: [0.88, 1.06, 0.94] }
        }
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        className={`pointer-events-none absolute rounded-full bg-[radial-gradient(ellipse,rgba(255,132,24,0.34)_0%,rgba(191,58,10,0.16)_43%,transparent_72%)] blur-2xl ${large ? 'h-64 w-64 sm:h-80 sm:w-80' : 'h-32 w-32'}`}
      />

      <svg
        viewBox="0 0 160 180"
        className={`relative z-10 overflow-visible ${large ? 'h-48 w-48 sm:h-60 sm:w-60' : 'h-28 w-28 sm:h-32 sm:w-32'}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="flameOuter" x1="18%" y1="94%" x2="82%" y2="8%">
            <stop offset="0%" stopColor="#7c2410" />
            <stop offset="34%" stopColor="#c4420c" />
            <stop offset="68%" stopColor="#f36b12" />
            <stop offset="100%" stopColor="#ffd15a" />
          </linearGradient>
          <linearGradient id="flameTongue" x1="20%" y1="100%" x2="76%" y2="2%">
            <stop offset="0%" stopColor="#ef4c0a" />
            <stop offset="55%" stopColor="#ff9f1c" />
            <stop offset="100%" stopColor="#fff0a8" />
          </linearGradient>
          <radialGradient id="flameCore" cx="50%" cy="74%" r="72%">
            <stop offset="0%" stopColor="#fffef0" />
            <stop offset="44%" stopColor="#fff1a6" />
            <stop offset="100%" stopColor="#ff9d24" />
          </radialGradient>
          <filter id="flameSoftGlow" x="-45%" y="-35%" width="190%" height="190%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse cx="80" cy="162" rx="40" ry="8" fill="#f97316" opacity="0.18" filter="url(#flameSoftGlow)" />
        <g filter="url(#flameSoftGlow)">
          <motion.path
            d="M80 164 C52 162 31 145 27 119 C23 94 39 75 53 57 C51 78 62 87 65 101 C74 82 73 53 83 17 C97 37 105 53 101 76 C113 66 120 49 119 38 C139 60 148 88 139 117 C132 147 108 164 80 164 Z"
            fill="url(#flameOuter)"
            animate={
              reduceMotion
                ? undefined
                : {
                    scaleY: [1, 1.035, 0.975, 1.02, 1],
                    scaleX: [1, 0.985, 1.018, 0.99, 1],
                    rotate: [0, -1.2, 1.3, -0.5, 0],
                  }
            }
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '82px 160px' }}
          />
          <motion.path
            d="M55 149 C39 139 37 119 46 101 C53 88 64 80 67 65 C80 81 79 96 74 110 C88 99 95 82 95 67 C111 85 119 100 114 120 C109 141 94 153 77 155 C69 155 61 153 55 149 Z"
            fill="url(#flameTongue)"
            opacity="0.96"
            animate={
              reduceMotion
                ? undefined
                : {
                    scaleY: [1, 1.06, 0.96, 1.035, 1],
                    scaleX: [1, 0.96, 1.04, 0.98, 1],
                  }
            }
            transition={{ duration: 1.55, delay: 0.12, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '80px 151px' }}
          />
          <motion.path
            d="M79 151 C67 143 65 131 70 119 C74 111 81 104 82 94 C94 106 99 118 97 130 C96 141 89 149 79 151 Z"
            fill="url(#flameCore)"
            animate={
              reduceMotion
                ? undefined
                : { opacity: [0.9, 1, 0.82, 0.98, 0.9], scaleY: [1, 1.04, 0.98, 1.02, 1] }
            }
            transition={{ duration: 1.2, delay: 0.08, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '82px 150px' }}
          />
        </g>

        <motion.path
          d="M48 152 C61 160 99 161 112 150"
          fill="none"
          stroke="#ffc45b"
          strokeWidth="1.4"
          strokeLinecap="round"
          animate={reduceMotion ? undefined : { opacity: [0.28, 0.72, 0.35] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* A few hot flecks lift from the flame tip like sparks carried by heat. */}
        {[0, 1, 2, 3].map((spark) => (
          <motion.circle
            key={spark}
            cx={62 + spark * 12}
            cy={spark % 2 === 0 ? 120 : 132}
            r={spark % 2 === 0 ? 1.35 : 0.9}
            fill={spark % 2 === 0 ? '#ffe7a0' : '#ff9c37'}
            initial={false}
            animate={reduceMotion ? undefined : {
              x: [0, (spark - 1.5) * 7, (spark - 1.5) * 11],
              y: [0, -15 - (spark % 2) * 5, -30 - (spark % 2) * 8],
              opacity: [0, 0.9, 0],
              scale: [0.55, 1, 0.35],
            }}
            transition={{ duration: 1.7 + spark * 0.22, delay: spark * 0.38, repeat: Infinity, ease: 'easeOut' }}
          />
        ))}
      </svg>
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

          {/* Editorial event lockup with a dedicated flame visual. */}
          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid w-full max-w-6xl items-center gap-2 px-5 py-4 sm:gap-4 sm:px-10 sm:py-10 md:grid-cols-[1.05fr_0.95fr] md:gap-10 lg:px-14"
          >
            <div className="order-2 text-center md:order-1 md:text-left">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-white/[0.035] px-3.5 py-2 font-mono text-[10px] font-semibold tracking-[0.2em] text-amber-200/90 uppercase backdrop-blur-md"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(253,230,138,0.85)]" />
                ACES · Annual Conclave
              </motion.div>

              <motion.h2
                initial={reduceMotion ? false : { opacity: 0, y: 12, letterSpacing: '0.2em' }}
                animate={{ opacity: 1, y: 0, letterSpacing: '0.075em' }}
                transition={{ duration: 0.9, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="aarambh-refined-text mt-5 whitespace-nowrap font-[family-name:var(--font-display)] text-[clamp(2.8rem,8vw,6rem)] leading-none font-extrabold drop-shadow-[0_0_28px_rgba(217,130,43,0.22)]"
              >
                AARAMBH
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.62, duration: 0.5 }}
                className="mt-4 font-[family-name:var(--font-serif-accent)] text-xl italic tracking-wide text-amber-100/90 sm:text-2xl"
              >
                Nine arenas · Where ideas ignite
              </motion.p>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-stone-300/80 md:mx-0 sm:text-base">
                A campus-wide celebration of creativity, competition and engineering. Find your arena, bring your team and make your mark.
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
                {['Create', 'Compete', 'Build'].map((label) => (
                  <span key={label} className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 font-mono text-[9px] font-medium tracking-[0.16em] text-stone-300/80 uppercase">
                    {label}
                  </span>
                ))}
              </div>

              <motion.button
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.82, duration: 0.5 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onEnter}
                className="group mt-8 inline-flex cursor-pointer items-center gap-3 rounded-full border border-amber-200/55 bg-[linear-gradient(120deg,#f4d48b,#bf8b3e)] px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-[#18110a] uppercase shadow-[0_12px_36px_rgba(188,127,43,0.18)] transition hover:border-amber-100 hover:brightness-110"
              >
                <span>Enter AARAMBH</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92, x: 18 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.22, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative order-1 mx-auto flex aspect-square w-full max-w-[220px] items-center justify-center md:order-2 md:max-w-[420px]"
            >
              <div aria-hidden="true" className="absolute inset-[8%] rounded-full border border-amber-200/15 bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.12),rgba(57,28,12,0.08)_48%,transparent_72%)] shadow-[inset_0_0_75px_rgba(244,170,54,0.06)]" />
              <div aria-hidden="true" className="absolute inset-[16%] rounded-full border border-dashed border-amber-100/10" />
              <div aria-hidden="true" className="absolute inset-[25%] rounded-full border border-amber-100/[0.07]" />
              <div aria-hidden="true" className="absolute top-[13%] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-amber-200 shadow-[0_0_20px_rgba(253,230,138,0.9)]" />
              <FlameEmblem large />
              <div className="absolute bottom-[12%] rounded-full border border-amber-200/15 bg-[#100c08]/70 px-3.5 py-1.5 font-mono text-[9px] font-semibold tracking-[0.18em] text-amber-100/75 uppercase backdrop-blur-md">
                Ignite your arena
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
