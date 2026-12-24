import { useReducedMotion } from 'framer-motion';
import acesLogoOutline from '../assets/aces-logo-outline.svg?raw';

export default function AnimatedAcesLogo() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative flex w-full items-center justify-center bg-transparent py-2 select-none">
      <div
        className="aces-logo-stage relative z-10 h-[290px] w-[290px] sm:h-[340px] sm:w-[340px] lg:h-[370px] lg:w-[370px]"
      >
        <img
          src="/images/aces-logo-transparent.png"
          alt="ACES — Association of Computer Engineering Students"
          draggable={false}
          className={`aces-logo-art h-full w-full object-contain${reduceMotion ? ' aces-logo-static' : ''}`}
        />

        {!reduceMotion && (
          <>
            <div
              aria-hidden="true"
              className="aces-logo-outline"
              dangerouslySetInnerHTML={{ __html: acesLogoOutline }}
            />
            <div aria-hidden="true" className="aces-logo-shimmer-layer" />
          </>
        )}
      </div>
    </div>
  );
}
