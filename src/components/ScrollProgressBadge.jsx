import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * Reference-video circular gold scroll progress badge (bottom-right).
 * Shows 0%–96% with an animated gold ring; becomes a crisp white scroll-to-top arrow button at bottom.
 */
export default function ScrollProgressBadge() {
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setPercent(Math.round(ratio * 100));
      setVisible(window.scrollY > 120);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!visible) return null;

  const isBottom = percent >= 96;
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percent / 100) * circumference;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className={`fixed right-5 bottom-5 z-40 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full shadow-[0_12px_32px_rgba(20,21,19,0.22)] transition-all duration-300 hover:scale-105 sm:right-7 sm:bottom-7 ${
        isBottom
          ? 'ring-1 ring-[#c3a160]/45'
          : 'backdrop-blur-md'
      }`}
      style={{
        backgroundColor: 'var(--aces-badge-bg)',
        color: 'var(--aces-badge-ink)',
      }}
    >
      {isBottom ? (
        <ArrowUp className="h-5 w-5" strokeWidth={2.2} />
      ) : (
        <>
          <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
            <circle
              cx="28"
              cy="28"
              r={radius}
              fill="none"
              stroke="rgba(195,161,96,0.24)"
              strokeWidth="2.5"
            />
            <circle
              cx="28"
              cy="28"
              r={radius}
              fill="none"
              stroke="#c3a160"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{ transition: 'stroke-dashoffset 0.12s ease-out' }}
            />
          </svg>
          <span className="theme-gold-text relative z-10 text-[11px] font-bold tabular-nums">
            {percent}%
          </span>
        </>
      )}
    </button>
  );
}
