import { motion, useReducedMotion } from 'framer-motion';

/**
 * Displays the exact original ACES logo (/images/aces-logo-transparent.png)
 * with its original design and colors completely unchanged — floating transparently
 * on the right-hand side with only a refined glowing aura and silhouette-masked shimmer sweep.
 */
export default function AnimatedAcesLogo({ theme = 'dark' }) {
  const reduceMotion = useReducedMotion();
  const isDark = theme === 'dark';

  return (
    <div className="relative flex w-full items-center justify-center bg-transparent py-2 select-none">
      {/* Soft ambient radial halo matching the logo's original sky-blue color */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? undefined
            : {
                opacity: isDark ? [0.34, 0.62, 0.34] : [0.2, 0.36, 0.2],
                scale: [0.94, 1.05, 0.94],
              }
        }
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute h-[78%] w-[78%] max-w-[340px] rounded-full blur-3xl"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(82, 190, 240, 0.44) 0%, rgba(56, 189, 248, 0.2) 48%, transparent 76%)'
            : 'radial-gradient(circle, rgba(82, 190, 240, 0.3) 0%, rgba(14, 165, 233, 0.12) 52%, transparent 78%)',
        }}
      />

      {/* Exact original ACES logo with ambient glow + silhouette-masked shimmer */}
      <div
        className={`relative z-10 h-[290px] w-[290px] sm:h-[340px] sm:w-[340px] lg:h-[370px] lg:w-[370px] ${
          reduceMotion ? '' : 'aces-logo-float'
        }`}
      >
        <img
          src="/images/aces-logo-transparent.png"
          alt="ACES — Association of Computer Engineering Students"
          draggable={false}
          className={`h-full w-full object-contain ${reduceMotion ? '' : 'aces-logo-glow-pulse'}`}
        />

        {/* Luminous diagonal shimmer masked strictly to the actual logo pixels */}
        {!reduceMotion && <div aria-hidden="true" className="aces-logo-shimmer-layer" />}
      </div>
    </div>
  );
}
