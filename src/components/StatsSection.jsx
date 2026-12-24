import { motion } from 'framer-motion';

const STATS = [
  { num: '10', label: 'Council Leads', desc: '5 Executive Council & 5 Core Team members guiding ACES' },
  { num: '09', label: 'Club Wings', desc: 'Dedicated technical, creative, media, cultural & sports teams' },
  { num: '18', label: 'Team Heads', desc: 'Two student heads co-leading every ACES club wing' },
  { num: '09', label: 'AARAMBH Arenas', desc: 'Painting, gaming, dance, code, hardware, film & placements' },
];

export default function StatsSection() {
  return (
    <section className="theme-surface-alt relative z-10 border-t border-[var(--aces-border)] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-10">
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="theme-ink font-[family-name:var(--font-display)] text-5xl font-extrabold tracking-tight sm:text-6xl">
              {stat.num}<span className="text-[#c3a160]">+</span>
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
