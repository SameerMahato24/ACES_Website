import { useReducedMotion } from 'framer-motion';

const LOGO_PIECES = [
  { row: 0, col: 0, x: -42, y: -38, rotate: -8 },
  { row: 0, col: 1, x: 0, y: -52, rotate: 5 },
  { row: 0, col: 2, x: 42, y: -38, rotate: 8 },
  { row: 1, col: 0, x: -54, y: 0, rotate: -6 },
  { row: 1, col: 1, x: 0, y: 0, rotate: 0 },
  { row: 1, col: 2, x: 54, y: 0, rotate: 6 },
  { row: 2, col: 0, x: -42, y: 38, rotate: 8 },
  { row: 2, col: 1, x: 0, y: 52, rotate: -5 },
  { row: 2, col: 2, x: 42, y: 38, rotate: -8 },
];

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
            {LOGO_PIECES.map((piece, index) => (
              <img
                key={`${piece.row}-${piece.col}`}
                src="/images/aces-logo-transparent.png"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="aces-logo-piece h-full w-full object-contain"
                style={{
                  clipPath: `inset(${piece.row * 33.333}% ${(2 - piece.col) * 33.333}% ${(2 - piece.row) * 33.333}% ${piece.col * 33.333}%)`,
                  '--piece-x': `${piece.x}px`,
                  '--piece-y': `${piece.y}px`,
                  '--piece-rotate': `${piece.rotate}deg`,
                  animationDelay: `${index * 55}ms`,
                }}
              />
            ))}
            <div aria-hidden="true" className="aces-logo-shimmer-layer" />
          </>
        )}
      </div>
    </div>
  );
}
