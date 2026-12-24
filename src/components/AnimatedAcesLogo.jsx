import { useReducedMotion } from 'framer-motion';

export default function AnimatedAcesLogo() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative flex w-full items-center justify-center bg-transparent py-2 select-none">
      <div
        className="aces-logo-stage relative z-10 h-[290px] w-[290px] sm:h-[340px] sm:w-[340px] lg:h-[370px] lg:w-[370px]"
      >
        <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
          <filter id="aces-logo-outline" x="-12%" y="-12%" width="124%" height="124%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="expanded" />
            <feComposite in="expanded" in2="SourceAlpha" operator="out" result="outline" />
            <feFlood floodColor="#63c9eb" result="blue" />
            <feComposite in="blue" in2="outline" operator="in" />
          </filter>
        </svg>
        <img
          src="/images/aces-logo-transparent.png"
          alt="ACES — Association of Computer Engineering Students"
          draggable={false}
          className={`aces-logo-art h-full w-full object-contain${reduceMotion ? ' aces-logo-static' : ''}`}
        />

        {!reduceMotion && (
          <>
            <img
              src="/images/aces-logo-transparent.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="aces-logo-trace h-full w-full object-contain"
            />
            <div aria-hidden="true" className="aces-logo-shimmer-layer" />
          </>
        )}
      </div>
    </div>
  );
}
