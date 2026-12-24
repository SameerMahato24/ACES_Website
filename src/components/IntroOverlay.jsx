import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const SHUTTER_COUNT = 6;

/**
 * Exact reference-video vertical shutter preloader displaying ONLY "ACES".
 * Phase 1 (0–0.95s): Pure dark obsidian screen with bold white "ACES" reveal.
 * Phase 2 (0.95–1.95s): Vertical white-edged shutter columns sweep/collapse horizontally.
 * Phase 3 (1.95–2.45s): Crisp reveal into the hero section.
 */
export default function IntroOverlay({ show, onFinish }) {
  const reduceMotion = useReducedMotion();
  const finishRef = useRef(onFinish);
  const [phase, setPhase] = useState('hold'); // 'hold' | 'split'

  useEffect(() => {
    finishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    if (!show) return undefined;

    if (reduceMotion) {
      const quickTimer = setTimeout(() => finishRef.current(), 700);
      return () => clearTimeout(quickTimer);
    }

    setPhase('hold');
    const splitTimer = setTimeout(() => setPhase('split'), 1050);
    const finishTimer = setTimeout(() => finishRef.current(), 2350);

    return () => {
      clearTimeout(splitTimer);
      clearTimeout(finishTimer);
    };
  }, [show, reduceMotion]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="aces-shutter-intro"
          role="dialog"
          aria-modal="true"
          aria-label="ACES introduction"
          onClick={() => finishRef.current()}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[120] flex cursor-pointer items-center justify-center overflow-hidden bg-transparent"
        >
          {/* Underlying surface matching active theme */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{ opacity: phase === 'split' ? 0 : 1 }}
            transition={{ duration: 0.55, delay: phase === 'split' ? 0.52 : 0, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0"
            style={{ backgroundColor: 'var(--aces-bg)' }}
          />

          {/* 6 Vertical Obsidian Shutter Columns */}
          <div className="pointer-events-none fixed inset-0 grid grid-cols-6">
            {Array.from({ length: SHUTTER_COUNT }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ scaleX: 1, opacity: 1 }}
                animate={
                  phase === 'split'
                    ? { scaleX: 0, opacity: 0.98 }
                    : { scaleX: 1, opacity: 1 }
                }
                transition={{
                  duration: 0.68,
                  delay: phase === 'split' ? i * 0.06 : 0,
                  ease: [0.76, 0, 0.24, 1],
                }}
                style={{ transformOrigin: i % 2 === 0 ? 'right center' : 'left center' }}
                className="relative h-full w-full bg-[#111210]"
              />
            ))}
          </div>

          {/* ONLY "ACES" centered — bold geometric white with subtle shimmer */}
          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.96, letterSpacing: '0.28em' }}
            animate={
              phase === 'split'
                ? { opacity: 0, scale: 1.06, letterSpacing: '0.18em' }
                : { opacity: 1, y: 0, scale: 1, letterSpacing: '0.12em' }
            }
            transition={{
              duration: phase === 'split' ? 0.5 : 0.72,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none relative z-10 select-none px-6 text-center"
          >
            <span
              className="block font-[family-name:var(--font-display)] font-extrabold uppercase text-white"
              style={{ fontSize: 'clamp(3.2rem, 11vw, 7.5rem)', lineHeight: 1 }}
            >
              ACES
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
