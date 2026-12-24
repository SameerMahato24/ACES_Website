import { useReducedMotion } from 'framer-motion';

/**
 * Displays the exact original ACES logo (/images/aces-logo-transparent.png)
 * with its original design and colors completely unchanged — NO glow/halo,
 * only a clean shimmering sheen sweep masked strictly to the logo pixels.
 */
export default function AnimatedAcesLogo() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative flex w-full items-center justify-center bg-transparent py-2 select-none">
      <div
        className={`relative z-10 h-[290px] w-[290px] sm:h-[340px] sm:w-[340px] lg:h-[370px] lg:w-[370px] ${
          reduceMotion ? '' : 'aces-logo-float'
        }`}
      >
        <img
          src="/images/aces-logo-transparent.png"
          alt="ACES — Association of Computer Engineering Students"
          draggable={false}
          className="h-full w-full object-contain"
        />

        {/* Shimmering sheen sweep masked strictly to the actual logo pixels */}
        {!reduceMotion && <div aria-hidden="true" className="aces-logo-shimmer-layer" />}
      </div>
    </div>
  );
}
