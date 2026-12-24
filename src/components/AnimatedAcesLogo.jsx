import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Generates symmetric left & right laurel wreath stems and paired leaf paths
 * modeled faithfully after public/images/aces-logo-transparent.png.
 */
function buildLaurelPaths() {
  const cx = 200;
  const cy = 200;
  const r = 136;

  // Angle helper: 0 deg = top (12 o'clock), going clockwise
  const pt = (radius, deg) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return [cx + radius * Math.cos(rad), cy + radius * Math.sin(rad)];
  };

  // Single pointed leaf path anchored at stem point (x, y) pointing along angleDeg
  const leafPath = (x, y, length, width, angleDeg) => {
    const rad = (angleDeg * Math.PI) / 180;
    const tipX = x + Math.cos(rad) * length;
    const tipY = y + Math.sin(rad) * length;
    const perpX = -Math.sin(rad);
    const perpY = Math.cos(rad);
    const c1x = x + Math.cos(rad) * length * 0.36 + perpX * width;
    const c1y = y + Math.sin(rad) * length * 0.36 + perpY * width;
    const c2x = x + Math.cos(rad) * length * 0.72 + perpX * width * 0.65;
    const c2y = y + Math.sin(rad) * length * 0.72 + perpY * width * 0.65;
    const c3x = x + Math.cos(rad) * length * 0.72 - perpX * width * 0.65;
    const c3y = y + Math.sin(rad) * length * 0.72 - perpY * width * 0.65;
    const c4x = x + Math.cos(rad) * length * 0.36 - perpX * width;
    const c4y = y + Math.sin(rad) * length * 0.36 - perpY * width;
    const f = (n) => n.toFixed(1);
    return `M ${f(x)} ${f(y)} C ${f(c1x)} ${f(c1y)}, ${f(c2x)} ${f(c2y)}, ${f(tipX)} ${f(tipY)} C ${f(c3x)} ${f(c3y)}, ${f(c4x)} ${f(c4y)}, ${f(x)} ${f(y)} Z`;
  };

  const stems = [];
  const leaves = [];

  // Build right side (174 deg -> 14 deg) and mirrored left side (186 deg -> 346 deg)
  for (const side of ['right', 'left']) {
    const dir = side === 'right' ? 1 : -1;
    const stemPoints = [];
    for (let i = 0; i <= 28; i += 1) {
      const t = i / 28;
      const deg = 176 - t * 160; // bottom -> top
      const [x, y] = pt(r, side === 'right' ? deg : 360 - deg);
      stemPoints.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    stems.push({ id: `stem-${side}`, d: stemPoints.join(' ') });

    // 10 pairs of crisp laurel leaves ascending along the stem
    const count = 10;
    for (let i = 0; i < count; i += 1) {
      const t = i / (count - 1);
      const deg = 164 - t * 138;
      const actualDeg = side === 'right' ? deg : 360 - deg;
      const [sx, sy] = pt(r, actualDeg);

      // Tangent pointing upward toward the top of the wreath (in screen SVG coords)
      const tangentScreenDeg = side === 'right' ? deg - 180 : 180 - (360 - deg);
      // Leaf length slightly fuller in the middle, tapered at ends
      const sizeScale = 0.78 + Math.sin(t * Math.PI) * 0.28;
      const len = 32 * sizeScale;
      const wid = 8.4 * sizeScale;

      // Outer leaf & inner leaf fanning neatly around stem
      const outAngle = tangentScreenDeg + dir * 32;
      const inAngle = tangentScreenDeg - dir * 28;

      leaves.push({
        id: `leaf-${side}-out-${i}`,
        d: leafPath(sx, sy, len, wid, outAngle),
        order: i,
        side,
      });
      if (i < count - 1) {
        leaves.push({
          id: `leaf-${side}-in-${i}`,
          d: leafPath(sx, sy, len * 0.92, wid * 0.9, inAngle),
          order: i + 0.35,
          side,
        });
      }
    }
  }

  return { stems, leaves };
}

// Geometric ACES emblem letters matching the chamfered block typography in aces-logo-transparent.png
const ACES_LETTER_PATHS = [
  // A
  'M 141 180 L 147 148 L 154 143 L 160 148 L 166 180 M 145 168 L 162 168',
  // C
  'M 193 150 L 188 144 L 178 144 L 173 150 L 173 174 L 178 180 L 188 180 L 193 174',
  // E
  'M 222 144 L 203 144 L 203 180 L 222 180 M 203 162 L 218 162',
  // S
  'M 251 150 L 246 144 L 236 144 L 231 150 L 231 157 L 236 162 L 246 162 L 251 167 L 251 174 L 246 180 L 236 180 L 231 174',
];

// Three connected people silhouettes + radiating signal arcs (exact ACES inner icon)
const SIGNAL_ARCS = [
  // Center person arcs (3)
  { id: 'c1', d: 'M 183 224 A 22 22 0 0 1 217 224', delay: 1.55 },
  { id: 'c2', d: 'M 173 216 A 34 34 0 0 1 227 216', delay: 1.72 },
  { id: 'c3', d: 'M 163 208 A 46 46 0 0 1 237 208', delay: 1.88 },
  // Left person arcs (2)
  { id: 'l1', d: 'M 140 232 A 16 16 0 0 1 166 232', delay: 1.65 },
  { id: 'l2', d: 'M 133 225 A 25 25 0 0 1 172 225', delay: 1.82 },
  // Right person arcs (2)
  { id: 'r1', d: 'M 234 232 A 16 16 0 0 1 260 232', delay: 1.65 },
  { id: 'r2', d: 'M 228 225 A 25 25 0 0 1 267 225', delay: 1.82 },
];

const STARS = Array.from({ length: 34 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 94 + 3}%`,
  top: `${(i * 53 + 7) % 92 + 4}%`,
  size: i % 5 === 0 ? 2.5 : i % 3 === 0 ? 1.8 : 1.2,
  delay: (i * 0.27) % 4,
  duration: 2.8 + (i % 4) * 0.9,
}));

/**
 * Animated ACES Logo Showcase replicating the uploaded reference video's UI/UX:
 * Deep cosmic starfield backdrop + sequential glowing white/lavender/cyan SVG stroke-draw
 * animation + luminous double-outline bloom + subtle loop replay.
 */
export default function AnimatedAcesLogo({ onReplayReady }) {
  const reduceMotion = useReducedMotion();
  const [cycle, setCycle] = useState(0);
  const { stems, leaves } = useMemo(() => buildLaurelPaths(), []);

  useEffect(() => {
    if (reduceMotion) return undefined;
    // Replay the crisp stroke-draw -> bloom -> hold animation every 6.8s like the video
    const timer = window.setInterval(() => {
      setCycle((prev) => prev + 1);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  useEffect(() => {
    onReplayReady?.(() => setCycle((prev) => prev + 1));
  }, [onReplayReady]);

  const drawTransition = (delay = 0, duration = 1.25) =>
    reduceMotion
      ? { duration: 0.01 }
      : {
          pathLength: { delay, duration, ease: [0.42, 0, 0.2, 1] },
          opacity: { delay, duration: 0.25, ease: 'easeOut' },
        };

  return (
    <div
      onClick={() => setCycle((prev) => prev + 1)}
      title="Click to replay ACES neon logo ignition"
      className="group relative flex aspect-[4/3.1] w-full cursor-pointer items-center justify-center overflow-hidden bg-[#0a0616] select-none sm:aspect-[4/2.95]"
    >
      {/* Cosmic purple-indigo radial backdrop matching the reference video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(88, 63, 180, 0.28) 0%, rgba(30, 18, 66, 0.55) 38%, rgba(9, 6, 22, 0.96) 76%, #060410 100%)',
        }}
      />
      {/* Subtle diagonal soft haze matching video atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_22%_20%,rgba(56,189,248,0.12),transparent_45%),radial-gradient(ellipse_at_80%_78%,rgba(192,132,252,0.16),transparent_48%)]"
      />

      {/* Twinkling starfield specks matching the video */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {STARS.map((star) => (
          <motion.span
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              boxShadow: star.size > 2 ? '0 0 6px rgba(216,180,254,0.9)' : 'none',
            }}
            animate={
              reduceMotion
                ? { opacity: 0.45 }
                : { opacity: [0.12, 0.72, 0.12], scale: [0.8, 1.25, 0.8] }
            }
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Subtle top-left LIFE AT ACES badge matching the picture reference */}
      <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#0d111c]/82 px-3 py-1.5 backdrop-blur-md">
        <div className="flex h-5 w-5 items-center justify-center rounded-full border border-sky-400/50 bg-black/70 p-0.5">
          <img
            src="/images/aces-logo.jpg"
            alt=""
            className="aces-logo-blend h-full w-full rounded-full object-contain"
          />
        </div>
        <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-slate-100 uppercase">
          Life at ACES
        </span>
      </div>

      {/* Center glowing pulsing halo behind logo */}
      <motion.div
        key={`halo-${cycle}`}
        aria-hidden="true"
        initial={reduceMotion ? { opacity: 0.4 } : { opacity: 0, scale: 0.78 }}
        animate={
          reduceMotion
            ? { opacity: 0.4 }
            : { opacity: [0, 0.22, 0.52, 0.36], scale: [0.78, 0.96, 1.06, 1] }
        }
        transition={{ duration: 3.4, times: [0, 0.4, 0.72, 1], ease: 'easeOut' }}
        className="pointer-events-none absolute h-[66%] w-[66%] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(226, 232, 255, 0.34) 0%, rgba(167, 139, 250, 0.26) 36%, rgba(56, 189, 248, 0.12) 66%, transparent 82%)',
        }}
      />

      {/* Neon Vector Stroke-Draw ACES Logo */}
      <div className="aces-logo-float relative z-10 flex h-full w-full items-center justify-center p-5 sm:p-7">
        <svg
          key={cycle}
          viewBox="0 0 400 400"
          className="h-[88%] max-h-[340px] w-[88%] max-w-[340px] overflow-visible"
          role="img"
          aria-label="Animated ACES Emblem Logo"
        >
          <defs>
            {/* Multi-layer neon white-lavender glow matching reference video */}
            <filter id="acesNeonGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3.2" result="blur1" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="7.5" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="acesSoftBloom" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="11" />
            </filter>
            <linearGradient id="acesStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#e2e8ff" />
              <stop offset="100%" stopColor="#bae6fd" />
            </linearGradient>
            <linearGradient id="acesLeafFill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0.16" />
            </linearGradient>
          </defs>

          {/* Subtle ambient double-outline bloom behind main strokes */}
          <g filter="url(#acesSoftBloom)" opacity="0.62">
            <motion.circle
              cx="200"
              cy="200"
              r="102"
              fill="none"
              stroke="#a78bfa"
              strokeWidth="4.5"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTransition(0.15, 1.4)}
            />
            {stems.map((stem) => (
              <motion.path
                key={`bloom-${stem.id}`}
                d={stem.d}
                fill="none"
                stroke="#7dd3fc"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={drawTransition(0.05, 1.6)}
              />
            ))}
          </g>

          {/* Crisp primary glowing line-art group */}
          <g filter="url(#acesNeonGlow)">
            {/* Subtle outer dashed tech halo ring (echoes the video's geometric framing) */}
            <motion.circle
              cx="200"
              cy="200"
              r="176"
              fill="none"
              stroke="rgba(167, 139, 250, 0.28)"
              strokeWidth="1"
              strokeDasharray="6 10"
              initial={{ opacity: 0, rotate: -18 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: 1.9, duration: 1.4, ease: 'easeOut' }}
              style={{ transformOrigin: '200px 200px' }}
            />

            {/* Main Inner Emblem Circle */}
            <motion.circle
              cx="200"
              cy="200"
              r="102"
              fill="none"
              stroke="url(#acesStrokeGrad)"
              strokeWidth="3.2"
              strokeLinecap="round"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTransition(0.12, 1.35)}
            />

            {/* Secondary subtle inner ring for video double-stroke depth */}
            <motion.circle
              cx="200"
              cy="200"
              r="95"
              fill="none"
              stroke="rgba(196, 181, 253, 0.42)"
              strokeWidth="0.9"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTransition(0.32, 1.3)}
            />

            {/* Laurel Stems */}
            {stems.map((stem) => (
              <motion.path
                key={stem.id}
                d={stem.d}
                fill="none"
                stroke="url(#acesStrokeGrad)"
                strokeWidth="2.1"
                strokeLinecap="round"
                initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={drawTransition(0.05, 1.5)}
              />
            ))}

            {/* Laurel Leaves (stroke-drawn + subtle translucent neon fill fade-in) */}
            {leaves.map((leaf) => (
              <motion.path
                key={leaf.id}
                d={leaf.d}
                fill="url(#acesLeafFill)"
                stroke="url(#acesStrokeGrad)"
                strokeWidth="1.55"
                strokeLinejoin="round"
                initial={{
                  pathLength: reduceMotion ? 1 : 0,
                  opacity: reduceMotion ? 1 : 0,
                  fillOpacity: reduceMotion ? 1 : 0,
                }}
                animate={{
                  pathLength: 1,
                  opacity: 1,
                  fillOpacity: 1,
                }}
                transition={
                  reduceMotion
                    ? { duration: 0.01 }
                    : {
                        pathLength: {
                          delay: 0.25 + leaf.order * 0.14,
                          duration: 0.58,
                          ease: [0.32, 0, 0.2, 1],
                        },
                        opacity: { delay: 0.25 + leaf.order * 0.14, duration: 0.2 },
                        fillOpacity: { delay: 2.15 + leaf.order * 0.06, duration: 0.65 },
                      }
                }
              />
            ))}

            {/* ACES Geometric Letter Outlines */}
            {ACES_LETTER_PATHS.map((d, idx) => (
              <motion.path
                key={`aces-letter-${idx}`}
                d={d}
                fill="none"
                stroke="#ffffff"
                strokeWidth="4.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={drawTransition(0.95 + idx * 0.16, 0.85)}
              />
            ))}

            {/* Center Person (head + shoulders) */}
            <motion.circle
              cx="200"
              cy="242"
              r="11.5"
              fill="rgba(125,211,252,0.18)"
              stroke="#ffffff"
              strokeWidth="2.4"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTransition(1.25, 0.55)}
            />
            <motion.path
              d="M 176 276 A 24 22 0 0 1 224 276"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.7"
              strokeLinecap="round"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTransition(1.38, 0.6)}
            />

            {/* Left Person */}
            <motion.circle
              cx="153"
              cy="248"
              r="8.2"
              fill="rgba(125,211,252,0.15)"
              stroke="#e0f2fe"
              strokeWidth="2.1"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTransition(1.38, 0.5)}
            />
            <motion.path
              d="M 136 274 A 17 16 0 0 1 170 274"
              fill="none"
              stroke="#e0f2fe"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTransition(1.5, 0.5)}
            />

            {/* Right Person */}
            <motion.circle
              cx="247"
              cy="248"
              r="8.2"
              fill="rgba(125,211,252,0.15)"
              stroke="#e0f2fe"
              strokeWidth="2.1"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTransition(1.38, 0.5)}
            />
            <motion.path
              d="M 230 274 A 17 16 0 0 1 264 274"
              fill="none"
              stroke="#e0f2fe"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTransition(1.5, 0.5)}
            />

            {/* Radiating Signal / Wi-Fi Arcs */}
            {SIGNAL_ARCS.map((arc) => (
              <motion.path
                key={arc.id}
                d={arc.d}
                fill="none"
                stroke="#bae6fd"
                strokeWidth="2.6"
                strokeLinecap="round"
                initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={drawTransition(arc.delay, 0.55)}
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Subtle bottom gradient scrim + tagline caption echoing the picture reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0b101e] via-[#0b101e]/60 to-transparent"
      />
      <div className="absolute right-5 bottom-4 left-5 z-20 flex items-end justify-between gap-3">
        <div>
          <div className="font-mono text-[9px] font-bold tracking-[0.2em] text-[#f5c942] uppercase">
            Association of Computer Engineering Students
          </div>
          <div className="mt-0.5 font-[family-name:var(--font-serif-accent)] text-xl leading-none font-semibold text-white sm:text-2xl">
            The best ideas happen together.
          </div>
        </div>
        <span className="hidden rounded-full border border-white/15 bg-white/6 px-2.5 py-1 font-mono text-[9px] font-semibold tracking-wider text-slate-300 uppercase opacity-0 transition group-hover:opacity-100 sm:inline-block">
          Replay
        </span>
      </div>
    </div>
  );
}
