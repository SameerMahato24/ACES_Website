import { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export default function IntroOverlay({ show, onFinish }) {
  const reduceMotion = useReducedMotion();
  const finishRef = useRef(onFinish);

  useEffect(() => {
    finishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    if (!show) return undefined;

    const finishTimer = setTimeout(() => finishRef.current(), reduceMotion ? 1800 : 5000);
    return () => {
      clearTimeout(finishTimer);
    };
  }, [show, reduceMotion]);

  const reveal = reduceMotion
    ? { duration: 0.01 }
    : { duration: 1.25, ease: [0.22, 1, 0.36, 1] };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="aces-cinematic-intro"
          role="dialog"
          aria-modal="true"
          aria-label="ACES opening introduction"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.025, transition: { duration: 0.7, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#03070d] text-[#fffaf2]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_43%,rgba(19,58,82,0.42)_0%,rgba(5,12,20,0.74)_42%,rgba(2,5,9,0.98)_100%)]" />
          <motion.div
            initial={{ opacity: 0.1, scaleX: 0.15 }}
            animate={{ opacity: [0.1, 0.42, 0.12], scaleX: [0.15, 1, 1] }}
            transition={{ duration: reduceMotion ? 0.01 : 2.2, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-x-0 top-[43%] h-56 origin-center bg-[radial-gradient(ellipse_at_center,rgba(92,190,242,0.18),transparent_68%)] blur-2xl"
          />
          <div className="pointer-events-none absolute inset-0 opacity-[0.055] [background-image:radial-gradient(rgba(255,255,255,0.65)_0.5px,transparent_0.7px)] [background-size:4px_4px]" />

          <motion.div
            initial={{ height: '13vh' }}
            animate={{ height: '0vh' }}
            transition={reveal}
            className="pointer-events-none absolute inset-x-0 top-0 z-20 border-b border-white/10 bg-[#03070d]"
          />
          <motion.div
            initial={{ height: '13vh' }}
            animate={{ height: '0vh' }}
            transition={reveal}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 border-t border-white/10 bg-[#03070d]"
          />

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: [0, 0.8, 0.1] }}
            transition={{ duration: reduceMotion ? 0.01 : 1.35, ease: 'easeOut' }}
            className="pointer-events-none absolute left-0 right-0 top-1/2 z-10 h-px origin-center bg-gradient-to-r from-transparent via-sky-100 to-transparent shadow-[0_0_26px_rgba(92,190,242,0.8)]"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.72, rotateY: reduceMotion ? 0 : -42, rotateX: reduceMotion ? 0 : 12, filter: reduceMotion ? 'blur(0px)' : 'blur(14px)' }}
              animate={{ opacity: 1, scale: 1, rotateY: 0, rotateX: 0, filter: 'blur(0px)' }}
              transition={reveal}
              style={{ perspective: 1100, transformStyle: 'preserve-3d' }}
              className="relative mb-6 flex h-64 w-64 items-center justify-center sm:mb-8 sm:h-[21rem] sm:w-[21rem]"
            >
              <motion.div
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 rounded-full border border-sky-100/20"
              />
              <div className="absolute inset-9 rounded-full border border-sky-200/10 shadow-[0_0_80px_rgba(92,190,242,0.12)]" />
              <motion.div
                animate={reduceMotion ? undefined : { opacity: [0.18, 0.5, 0.18], scale: [0.9, 1.05, 0.9] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-12 rounded-full bg-sky-300/10 blur-2xl"
              />
              <motion.img
                src="/images/aces-logo-transparent.png"
                alt="ACES - Association of Computer Engineering Students"
                animate={reduceMotion ? undefined : { y: [0, -3, 0], rotateY: [0, 1.4, 0, -1.4, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 h-52 w-52 object-contain drop-shadow-[0_8px_0_rgba(18,54,76,0.7)] drop-shadow-[0_18px_26px_rgba(0,0,0,0.65)] sm:h-72 sm:w-72"
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18, letterSpacing: '0.04em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.01em' }}
              transition={{ ...reveal, delay: reduceMotion ? 0 : 0.18 }}
              className="max-w-2xl font-[family-name:var(--font-display)] text-lg leading-snug font-semibold tracking-[0.04em] text-[#fffaf2] sm:text-2xl"
            >
              Association of Computer Engineering Students
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...reveal, delay: reduceMotion ? 0 : 0.3 }}
              className="mt-2 font-[family-name:var(--font-serif-accent)] text-sm leading-none font-medium italic tracking-[0.12em] text-sky-100/90 sm:text-base"
            >
              Catalyst for Growth
            </motion.p>

            <motion.button
              type="button"
              onClick={onFinish}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={reduceMotion ? undefined : { y: -2, backgroundColor: 'rgba(255,255,255,0.12)' }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              transition={{ ...reveal, delay: reduceMotion ? 0 : 0.42 }}
              className="mt-8 inline-flex min-h-11 items-center gap-2 border border-white/25 bg-black/25 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white backdrop-blur-sm transition-colors hover:border-sky-100/60 hover:text-sky-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-100 sm:mt-10 sm:text-sm"
            >
              Enter ACES <ChevronRight className="h-4 w-4" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
