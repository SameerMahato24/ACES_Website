import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Generates ultra-clean symmetrical laurel wreath stems and graduated leaf pairs
 * faithfully proportioned after public/images/aces-logo-transparent.png.
 */
function buildPolishedLaurel() {
  const cx = 210;
  const cy = 210;
  const r = 148;

  // Convert clock-degree (0 = top, clockwise) to SVG coords
  const polar = (radius, deg) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return [cx + radius * Math.cos(rad), cy + radius * Math.sin(rad)];
  };

  // Sculpted pointed almond leaf anchored at (x, y) pointing along angleDeg
  const leaf = (x, y, length, width, angleDeg) => {
    const rad = (angleDeg * Math.PI) / 180;
    const tipX = x + Math.cos(rad) * length;
    const tipY = y + Math.sin(rad) * length;
    const px = -Math.sin(rad);
    const py = Math.cos(rad);
    const f = (n) => n.toFixed(1);
    const c1x = x + Math.cos(rad) * length * 0.3 + px * width;
    const c1y = y + Math.sin(rad) * length * 0.3 + py * width;
    const c2x = x + Math.cos(rad) * length * 0.72 + px * width * 0.56;
    const c2y = y + Math.sin(rad) * length * 0.72 + py * width * 0.56;
    const c3x = x + Math.cos(rad) * length * 0.72 - px * width * 0.56;
    const c3y = y + Math.sin(rad) * length * 0.72 - py * width * 0.56;
    const c4x = x + Math.cos(rad) * length * 0.3 - px * width;
    const c4y = y + Math.sin(rad) * length * 0.3 - py * width;
    return `M ${f(x)} ${f(y)} C ${f(c1x)} ${f(c1y)}, ${f(c2x)} ${f(c2y)}, ${f(tipX)} ${f(tipY)} C ${f(c3x)} ${f(c3y)}, ${f(c4x)} ${f(c4y)}, ${f(x)} ${f(y)} Z`;
  };

  const stems = [];
  const leaves = [];

  for (const side of ['right', 'left']) {
    const sign = side === 'right' ? 1 : -1;
    const pts = [];
    for (let i = 0; i <= 36; i += 1) {
      const t = i / 36;
      const deg = 175 - t * 159; // bottom -> top
      const [x, y] = polar(r, side === 'right' ? deg : 360 - deg);
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    stems.push({ id: `stem-${side}`, d: pts.join(' ') });

    const pairs = 11;
    for (let i = 0; i < pairs; i += 1) {
      const t = i / (pairs - 1);
      const deg = 165 - t * 141;
      const actualDeg = side === 'right' ? deg : 360 - deg;
      const [sx, sy] = polar(r, actualDeg);

      // Exact upward unit tangent angle in SVG screen space
      const rad = ((actualDeg - 90) * Math.PI) / 180;
      const tx = Math.sin(rad) * sign;
      const ty = -Math.cos(rad) * sign;
      const tangentDeg = (Math.atan2(ty, tx) * 180) / Math.PI;

      const taper = 0.76 + Math.sin(t * Math.PI) * 0.3;
      const len = 34 * taper;
      const wid = 8.8 * taper;

      leaves.push({
        id: `leaf-${side}-out-${i}`,
        d: leaf(sx, sy, len, wid, tangentDeg + sign * 30),
        order: i,
      });
      if (i < pairs - 1) {
        leaves.push({
          id: `leaf-${side}-in-${i}`,
          d: leaf(sx, sy, len * 0.9, wid * 0.88, tangentDeg - sign * 29),
          order: i + 0.3,
        });
      }
    }
  }

  return { stems, leaves };
}

// Precision geometric chamfered ACES block letters (faithful double-weight emblem geometry)
const ACES_WORDMARK_STROKES = [
  // A (outer silhouette + crossbar)
  'M 141 187 L 149 149 Q 150 144 155 144 L 158 144 Q 163 144 164 149 L 172 187',
  'M 146 173 L 167 173',
  // C (clean chamfered octagonal arc)
  'M 202 152 L 195 144 L 186 144 L 179 152 L 179 179 L 186 187 L 195 187 L 202 179',
  // E (crisp balanced horizontal bars)
  'M 235 144 L 213 144 L 213 187 L 235 187',
  'M 213 165.5 L 230 165.5',
  // S (symmetric chamfered S-curve)
  'M 268 152 L 261 144 L 251 144 L 244 152 L 244 158 L 251 165.5 L 261 165.5 L 268 173 L 268 179 L 261 187 L 251 187 L 244 179',
];

// Three radiating Wi-Fi / signal arc groups mirroring the exact ACES emblem
const SIGNAL_ARCS = [
  { id: 'c1', d: 'M 192 232 A 23 23 0 0 1 228 232', delay: 1.5 },
  { id: 'c2', d: 'M 181 223 A 36 36 0 0 1 239 223', delay: 1.66 },
  { id: 'c3', d: 'M 170 214 A 49 49 0 0 1 250 214', delay: 1.82 },
  { id: 'l1', d: 'M 146 242 A 16 16 0 0 1 174 242', delay: 1.58 },
  { id: 'l2', d: 'M 139 235 A 25 25 0 0 1 181 235', delay: 1.74 },
  { id: 'r1', d: 'M 246 242 A 16 16 0 0 1 274 242', delay: 1.58 },
  { id: 'r2', d: 'M 239 235 A 25 25 0 0 1 281 235', delay: 1.74 },
];

/**
 * Pure floating glowing ACES vector logo — NO dark square box, NO backdrop card,
 * NO corner pill — animating directly over the hero canvas exactly like the reference video.
 */
export default function AnimatedAcesLogo({ theme = 'dark' }) {
  const reduceMotion = useReducedMotion();
  const [cycle, setCycle] = useState(0);
  const { stems, leaves } = useMemo(() => buildPolishedLaurel(), []);
  const isDark = theme === 'dark';

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = window.setInterval(() => setCycle((prev) => prev + 1), 7200);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const drawTiming = (delay = 0, duration = 1.2) =>
    reduceMotion
      ? { duration: 0.01 }
      : {
          pathLength: { delay, duration, ease: [0.42, 0, 0.2, 1] },
          opacity: { delay, duration: 0.28, ease: 'easeOut' },
        };

  const primaryStroke = isDark ? 'url(#acesGlowStrokeDark)' : 'url(#acesGlowStrokeLight)';
  const outerGlowColor = isDark ? '#7dd3fc' : '#0284c7';
  const secondaryGlowColor = isDark ? '#c4b5fd' : '#d97706';
  const wordmarkColor = isDark ? '#ffffff' : '#0f172a';
  const leafFillColor = isDark ? 'url(#acesLeafTintDark)' : 'url(#acesLeafTintLight)';

  return (
    <div
      onClick={() => setCycle((prev) => prev + 1)}
      title="Click to replay ACES emblem animation"
      className="group relative flex w-full cursor-pointer items-center justify-center bg-transparent py-2 select-none"
    >
      {/* Subtle borderless ambient radial aura floating behind the pure logo */}
      <motion.div
        key={`aura-${cycle}`}
        aria-hidden="true"
        initial={reduceMotion ? { opacity: isDark ? 0.38 : 0.22 } : { opacity: 0, scale: 0.82 }}
        animate={
          reduceMotion
            ? { opacity: isDark ? 0.38 : 0.22 }
            : {
                opacity: isDark ? [0, 0.22, 0.48, 0.34] : [0, 0.14, 0.28, 0.2],
                scale: [0.82, 0.96, 1.05, 1],
              }
        }
        transition={{ duration: 3.4, times: [0, 0.42, 0.75, 1], ease: 'easeOut' }}
        className="pointer-events-none absolute h-[84%] w-[84%] max-w-[340px] rounded-full blur-3xl"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(226,232,255,0.28) 0%, rgba(167,139,250,0.22) 38%, rgba(56,189,248,0.12) 66%, transparent 82%)'
            : 'radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(244,200,74,0.16) 44%, transparent 78%)',
        }}
      />

      {/* Pure floating glowing SVG logo */}
      <div className="aces-logo-float relative z-10 flex w-full items-center justify-center">
        <svg
          key={cycle}
          viewBox="0 0 420 420"
          className="h-[290px] w-[290px] overflow-visible sm:h-[340px] sm:w-[340px] lg:h-[365px] lg:w-[365px]"
          role="img"
          aria-label="ACES glowing animated emblem"
        >
          <defs>
            {/* Layered crisp neon glow filter matching the reference video */}
            <filter id="acesLogoGlow" x="-45%" y="-45%" width="190%" height="190%">
              <feGaussianBlur in="SourceGraphic" stdDeviation={isDark ? '2.4' : '1.4'} result="b1" />
              <feGaussianBlur in="SourceGraphic" stdDeviation={isDark ? '6.5' : '3.2'} result="b2" />
              <feMerge>
                <feMergeNode in="b2" />
                <feMergeNode in="b1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="acesLogoHalo" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation={isDark ? '10' : '6'} />
            </filter>

            <linearGradient id="acesGlowStrokeDark" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="48%" stopColor="#e2e8ff" />
              <stop offset="100%" stopColor="#7dd3fc" />
            </linearGradient>
            <linearGradient id="acesGlowStrokeLight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="52%" stopColor="#0369a1" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>

            <linearGradient id="acesLeafTintDark" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.16" />
            </linearGradient>
            <linearGradient id="acesLeafTintLight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.14" />
            </linearGradient>
          </defs>

          {/* Soft volumetric outer bloom pass */}
          <g filter="url(#acesLogoHalo)" opacity={isDark ? '0.68' : '0.28'}>
            <motion.circle
              cx="210"
              cy="210"
              r="112"
              fill="none"
              stroke={secondaryGlowColor}
              strokeWidth="4.5"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTiming(0.14, 1.35)}
            />
            {stems.map((stem) => (
              <motion.path
                key={`halo-${stem.id}`}
                d={stem.d}
                fill="none"
                stroke={outerGlowColor}
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={drawTiming(0.05, 1.55)}
              />
            ))}
          </g>

          {/* Crisp main glowing emblem */}
          <g filter="url(#acesLogoGlow)">
            {/* Primary inner emblem circle */}
            <motion.circle
              cx="210"
              cy="210"
              r="112"
              fill="none"
              stroke={primaryStroke}
              strokeWidth="3.4"
              strokeLinecap="round"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTiming(0.1, 1.35)}
            />

            {/* Hairline secondary double-outline ring (echoes the video's double-stroke precision) */}
            <motion.circle
              cx="210"
              cy="210"
              r="104"
              fill="none"
              stroke={isDark ? 'rgba(196,181,253,0.45)' : 'rgba(15,23,42,0.22)'}
              strokeWidth="0.95"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTiming(0.3, 1.35)}
            />

            {/* Symmetric laurel stems */}
            {stems.map((stem) => (
              <motion.path
                key={stem.id}
                d={stem.d}
                fill="none"
                stroke={primaryStroke}
                strokeWidth="2.1"
                strokeLinecap="round"
                initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={drawTiming(0.04, 1.5)}
              />
            ))}

            {/* Graduated symmetrical laurel leaves */}
            {leaves.map((item) => (
              <motion.path
                key={item.id}
                d={item.d}
                fill={leafFillColor}
                stroke={primaryStroke}
                strokeWidth="1.45"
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
                          delay: 0.22 + item.order * 0.13,
                          duration: 0.56,
                          ease: [0.32, 0, 0.2, 1],
                        },
                        opacity: { delay: 0.22 + item.order * 0.13, duration: 0.2 },
                        fillOpacity: { delay: 2.1 + item.order * 0.05, duration: 0.65 },
                      }
                }
              />
            ))}

            {/* Bold architectural ACES wordmark */}
            {ACES_WORDMARK_STROKES.map((d, idx) => (
              <motion.path
                key={`word-${idx}`}
                d={d}
                fill="none"
                stroke={wordmarkColor}
                strokeWidth="5.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={drawTiming(0.9 + idx * 0.13, 0.8)}
              />
            ))}

            {/* Center member silhouette */}
            <motion.circle
              cx="210"
              cy="251"
              r="12"
              fill={isDark ? 'rgba(125,211,252,0.2)' : 'rgba(14,165,233,0.18)'}
              stroke={wordmarkColor}
              strokeWidth="2.6"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTiming(1.28, 0.55)}
            />
            <motion.path
              d="M 184 287 A 26 24 0 0 1 236 287"
              fill="none"
              stroke={wordmarkColor}
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTiming(1.4, 0.6)}
            />

            {/* Left member silhouette */}
            <motion.circle
              cx="160"
              cy="258"
              r="8.8"
              fill={isDark ? 'rgba(125,211,252,0.16)' : 'rgba(14,165,233,0.14)'}
              stroke={isDark ? '#e0f2fe' : '#0369a1'}
              strokeWidth="2.2"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTiming(1.4, 0.5)}
            />
            <motion.path
              d="M 142 285 A 18 17 0 0 1 178 285"
              fill="none"
              stroke={isDark ? '#e0f2fe' : '#0369a1'}
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTiming(1.52, 0.5)}
            />

            {/* Right member silhouette */}
            <motion.circle
              cx="260"
              cy="258"
              r="8.8"
              fill={isDark ? 'rgba(125,211,252,0.16)' : 'rgba(14,165,233,0.14)'}
              stroke={isDark ? '#e0f2fe' : '#0369a1'}
              strokeWidth="2.2"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTiming(1.4, 0.5)}
            />
            <motion.path
              d="M 242 285 A 18 17 0 0 1 278 285"
              fill="none"
              stroke={isDark ? '#e0f2fe' : '#0369a1'}
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={drawTiming(1.52, 0.5)}
            />

            {/* Concentric broadcasting / Wi-Fi signal arcs */}
            {SIGNAL_ARCS.map((arc) => (
              <motion.path
                key={arc.id}
                d={arc.d}
                fill="none"
                stroke={isDark ? '#bae6fd' : '#0284c7'}
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={drawTiming(arc.delay, 0.52)}
              />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
