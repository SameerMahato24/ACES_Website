import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const STATS = [
  { num: '8', label: 'Council Leads', desc: '5 Executive Council & 5 Core Team members guiding ACES' },
  { num: '06', label: 'Club Wings', desc: 'Dedicated technical, creative, media, cultural & sports teams' },
  { num: '15', label: 'Team Heads', desc: 'Two student heads co-leading every ACES club wing' },
  { num: '07', label: 'AARAMBH Arenas', desc: 'Painting, gaming, dance, code, hardware, film & placements' },
  { num: '50', label: 'Members', desc: 'A growing community of Computer Engineering students' },
];

function CountUp({ value, width, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.7 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) {
      setCount(0);
      return undefined;
    }

    let frameId;
    const duration = 1050;
    const startedAt = performance.now() + delay;
    const update = (now) => {
      if (now < startedAt) {
        frameId = requestAnimationFrame(update);
        return;
      }
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(value * eased));
      if (progress < 1) frameId = requestAnimationFrame(update);
    };

    frameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameId);
  }, [delay, isInView, value]);

  return <span ref={ref}>{String(count).padStart(width, '0')}</span>;
}

export default function StatsSection() {
  return (
    <section className="theme-surface-alt relative z-10 border-t border-[var(--aces-border)] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-5 lg:px-10">
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="theme-ink font-[family-name:var(--font-display)] text-5xl font-extrabold tracking-tight sm:text-6xl">
              <CountUp value={Number(stat.num)} width={stat.num.length} delay={idx * 120} />
              <span className="text-[#c3a160]">+</span>
            </div>
            <div className="theme-divider-subtle mt-4 h-px border-t" />
            <div className="theme-ink mt-4 font-[family-name:var(--font-display)] text-lg font-bold">
              {stat.label}
            </div>
            <p className="theme-muted mt-1.5 text-sm leading-relaxed">{stat.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
