import { useReducedMotion } from 'framer-motion';

export default function AnimatedAcesLogo() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative flex w-full items-center justify-center bg-transparent py-2 select-none">
      <div
        className={`relative z-10 h-[290px] w-[290px] sm:h-[340px] sm:w-[340px] lg:h-[370px] lg:w-[370px] ${
          reduceMotion ? 'aces-logo-stage' : 'aces-logo-stage aces-logo-float'
        }`}
      >
        {!reduceMotion && (
          <>
            <div aria-hidden="true" className="aces-logo-halo" />
            <div aria-hidden="true" className="aces-logo-aura-ring" />
          </>
        )}
        <img
          src="/images/aces-logo-transparent.png"
          alt="ACES — Association of Computer Engineering Students"
          draggable={false}
          className="aces-logo-art h-full w-full object-contain"
        />

        {/* Blue-white shimmer stays clipped to the original logo silhouette. */}
        {!reduceMotion && <div aria-hidden="true" className="aces-logo-shimmer-layer" />}
      </div>
    </div>
  );
}
