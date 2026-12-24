import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Sparkles,
  Users,
  Trophy,
  Calendar,
  Compass,
  Award,
} from 'lucide-react';
import AnimatedAcesLogo from './AnimatedAcesLogo';

const ease = [0.22, 1, 0.36, 1];

const PILLARS = [
  {
    title: 'Technical Workshops & AI',
    desc: 'Hands-on GENESIS sessions, generative AI labs, and engineering bootcamps built for real-world skills.',
    icon: Code2,
  },
  {
    title: 'AARAMBH Conclave',
    desc: 'Nine flagship competitions across painting, esports, dance, hackathons, hardware, film, and placements.',
    icon: Trophy,
  },
  {
    title: 'Vibrant Campus Culture',
    desc: "From Freshers' Party disco nights to Engineers' Day and Cultural Days — celebrating student unity.",
    icon: Sparkles,
  },
  {
    title: 'Student Leadership',
    desc: 'Co-led by 10 council leads and 9 dedicated club wings empowering every Computer Engineering student.',
    icon: Users,
  },
];

export default function HeroSection({ events, onOpenEventPage, onQuickRegister, theme = 'dark' }) {
  const freshers = events.find((event) => event.id === 'aces-freshers-party') || events[0];
  const aarambh = events.find((event) => event.id === 'aces-aarambh') || events[1];
  const isDark = theme === 'dark';

  return (
    <>
      {/* Reference-Image Structured Hero (2-Column Editorial Grid) */}
      <section
        id="top"
        className="aces-hero-bg relative isolate flex min-h-[96vh] items-center overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-16 lg:min-h-screen"
      >
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Right column: Badge, Headline, Subtitle, Dual Buttons, 3-Column Stats */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease }}
                className="flex flex-wrap items-center gap-2.5 text-xs font-semibold"
              >
                <span className="h-4 w-[2px] rounded-full bg-[#f4c84a]" />
                <Award
                  className={`h-3.5 w-3.5 ${isDark ? 'text-[#f4c84a]' : 'text-amber-600'}`}
                />
                <span className={isDark ? 'text-slate-100' : 'text-slate-900'}>
                  ACES · Computer Engineering
                </span>
                <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
                  Sinhgad Institutes
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease }}
                className={`mt-6 font-[family-name:var(--font-display)] text-[2.7rem] leading-[1.06] font-extrabold tracking-[-0.035em] sm:text-6xl lg:text-[4.25rem] ${
                  isDark ? 'text-white' : 'text-slate-950'
                }`}
              >
                A place to learn,
                <br />
                make, and{' '}
                <span
                  className={`font-[family-name:var(--font-serif-accent)] text-[1.09em] font-semibold italic ${
                    isDark ? 'text-[#ffe082]' : 'text-amber-600'
                  }`}
                >
                  grow
                </span>
                <br />
                <span
                  className={`font-[family-name:var(--font-serif-accent)] text-[1.09em] font-semibold italic ${
                    isDark ? 'text-[#ffe082]' : 'text-amber-600'
                  }`}
                >
                  together.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.32, ease }}
                className={`mt-6 max-w-lg text-[15px] leading-relaxed sm:text-[17px] ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                ACES brings Computer Engineering students together through workshops, competitions,
                and campus events. Find your people, try something new, and build what comes next.
              </motion.p>

              {/* CTA Buttons matching reference picture */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.42, ease }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => (freshers ? onOpenEventPage(freshers) : onQuickRegister())}
                  className="group inline-flex cursor-pointer items-center gap-2.5 rounded-lg bg-[#f4c84a] px-6 py-3.5 text-sm font-bold text-[#0f172a] shadow-[0_10px_28px_rgba(244,200,74,0.28)] transition hover:-translate-y-0.5 hover:bg-[#ffda66] hover:shadow-[0_14px_34px_rgba(244,200,74,0.38)]"
                >
                  <span>Explore ACES Freshers&apos; Party</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => (aarambh ? onOpenEventPage(aarambh) : onQuickRegister())}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-5 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 ${
                    isDark
                      ? 'border-slate-500/35 bg-white/[0.03] text-slate-100 hover:border-[#f4c84a]/60 hover:bg-white/[0.08]'
                      : 'border-slate-300 bg-white text-slate-800 shadow-sm hover:border-amber-500 hover:bg-amber-50/60'
                  }`}
                >
                  <Code2 className="h-4 w-4 text-[#f4c84a]" />
                  <span>See AARAMBH</span>
                </button>
              </motion.div>

              {/* Bottom 3-Column Stats matching reference picture */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.52, ease }}
                className={`mt-12 grid grid-cols-3 gap-4 border-t pt-6 sm:gap-6 ${
                  isDark ? 'border-white/10' : 'border-slate-900/10'
                }`}
              >
                <div>
                  <div
                    className={`font-mono text-[10px] font-semibold tracking-[0.16em] uppercase ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    Leadership
                  </div>
                  <div
                    className={`mt-1.5 font-[family-name:var(--font-display)] text-lg font-extrabold sm:text-2xl ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    10 leads
                  </div>
                  <div
                    className={`mt-0.5 text-[11px] sm:text-xs ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    5 executive · 5 core
                  </div>
                </div>

                <div>
                  <div
                    className={`font-mono text-[10px] font-semibold tracking-[0.16em] uppercase ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    Club Wings
                  </div>
                  <div
                    className={`mt-1.5 font-[family-name:var(--font-display)] text-lg font-extrabold sm:text-2xl ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    9 teams
                  </div>
                  <div
                    className={`mt-0.5 text-[11px] sm:text-xs ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    18 team heads
                  </div>
                </div>

                <div>
                  <div
                    className={`font-mono text-[10px] font-semibold tracking-[0.16em] uppercase ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    AARAMBH
                  </div>
                  <div
                    className={`mt-1.5 font-[family-name:var(--font-display)] text-lg font-extrabold sm:text-2xl ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    9 arenas
                  </div>
                  <div
                    className={`mt-0.5 text-[11px] sm:text-xs ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    Art · code · career
                  </div>
                </div>
              </motion.div>
            </div>

            {/* RIGHT COLUMN: Pure Floating Animated ACES Logo (No Box!) + Info Card Directly Below */}
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.28, ease }}
              className="order-first flex flex-col items-center gap-6 lg:order-first lg:col-span-6"
            >
              {/* Pure Glowing Logo Floating Directly Over Hero Canvas (No Dark Square Box) */}
              <AnimatedAcesLogo theme={theme} />

              {/* Info Card Directly Below Logo (Matching Picture Reference) */}
              <div
                className={`w-full overflow-hidden rounded-2xl border shadow-[0_24px_56px_rgba(2,6,23,0.34)] ${
                  isDark
                    ? 'border-[var(--aces-hero-border)] bg-[#0c1322]/92 backdrop-blur-md'
                    : 'border-slate-900/12 bg-white shadow-[0_22px_54px_rgba(15,23,42,0.1)]'
                }`}
              >
                {/* MIDDLE ROW: 2-Column Split (Featured Event + ACES AARAMBH) */}
                <div
                  className={`grid sm:grid-cols-2 ${
                    isDark
                      ? 'divide-y divide-white/10 sm:divide-x sm:divide-y-0'
                      : 'divide-y divide-slate-200 sm:divide-x sm:divide-y-0'
                  }`}
                >
                  {/* Featured Event Cell */}
                  <button
                    type="button"
                    onClick={() => (freshers ? onOpenEventPage(freshers) : onQuickRegister())}
                    className={`group flex cursor-pointer items-center justify-between gap-3 p-5 text-left transition ${
                      isDark ? 'hover:bg-white/[0.04]' : 'hover:bg-amber-50/50'
                    }`}
                  >
                    <div>
                      <div
                        className={`font-mono text-[10px] font-bold tracking-[0.14em] uppercase ${
                          isDark ? 'text-[#f4c84a]' : 'text-amber-600'
                        }`}
                      >
                        Featured Event
                      </div>
                      <div
                        className={`mt-1 font-[family-name:var(--font-display)] text-lg font-extrabold ${
                          isDark ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        ACES Freshers&apos; Party
                      </div>
                      <div
                        className={`mt-0.5 text-xs ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        Register now
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 ${
                        isDark ? 'text-[#f4c84a]' : 'text-amber-600'
                      }`}
                    />
                  </button>

                  {/* ACES AARAMBH Cell */}
                  <button
                    type="button"
                    onClick={() => (aarambh ? onOpenEventPage(aarambh) : onQuickRegister())}
                    className={`group flex cursor-pointer items-center justify-between gap-3 p-5 text-left transition ${
                      isDark ? 'hover:bg-white/[0.04]' : 'hover:bg-amber-50/50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div
                        className={`flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase ${
                          isDark ? 'text-[#f4c84a]' : 'text-amber-600'
                        }`}
                      >
                        <Compass className="h-3 w-3" />
                        <span>Nine Competitions</span>
                      </div>
                      <div
                        className={`mt-1 font-[family-name:var(--font-display)] text-lg font-extrabold ${
                          isDark ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        ACES AARAMBH
                      </div>
                      <div
                        className={`mt-0.5 text-[11px] leading-snug ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        Kalakriti · Kurukshetra · Nritya · Kalpa · Yantra · Drishti · Drishya ·
                        Chakravyuh · Vijaypath
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 ${
                        isDark ? 'text-[#f4c84a]' : 'text-amber-600'
                      }`}
                    />
                  </button>
                </div>

                {/* BOTTOM FULL-WIDTH STRIP: Quick Registration */}
                <button
                  type="button"
                  onClick={onQuickRegister}
                  className={`flex w-full cursor-pointer items-center justify-center gap-2 border-t px-5 py-3.5 text-xs font-semibold transition ${
                    isDark
                      ? 'border-white/10 bg-[#090f1c] text-slate-200 hover:bg-white/[0.06] hover:text-[#f4c84a]'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-amber-50 hover:text-amber-700'
                  }`}
                >
                  <Calendar className={`h-3.5 w-3.5 ${isDark ? 'text-[#f4c84a]' : 'text-amber-600'}`} />
                  <span>Quick registration</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* "WHO WE ARE" + 4 Adaptive Feature Cards Band */}
      <section
        id="about"
        className="theme-surface arch-grid-bg relative z-10 overflow-hidden border-t border-[var(--aces-border)] py-20 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f4c84a]/45 to-transparent"
        />
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="antra-pill">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f4c84a]" />
                Who We Are
              </span>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease }}
              className="lg:col-span-8"
            >
              <h2 className="theme-ink font-[family-name:var(--font-display)] text-4xl leading-[1.12] font-extrabold tracking-[-0.03em] sm:text-6xl">
                Experience <span className="gold-text-gradient">The Spirit Of</span> Computer
                Engineering
              </h2>
              <p className="theme-muted mt-4 max-w-2xl text-[15px] leading-relaxed sm:text-base">
                ACES is the official student association of Computer Engineering at Sinhgad
                Institutes — dedicated to technical mastery, creative expression, and lifelong
                camaraderie across every academic year.
              </p>
            </motion.div>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease }}
                  className="antra-card flex flex-col justify-between rounded-[1.5rem] p-7"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="theme-ink font-[family-name:var(--font-display)] text-[1.22rem] leading-snug font-bold">
                        {pillar.title}
                      </h3>
                      <div className="theme-chip flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                    </div>
                    <div className="theme-hr my-5 h-px" />
                    <p className="theme-muted text-[13.5px] leading-relaxed">{pillar.desc}</p>
                  </div>
                  <div className="mt-6 font-mono text-[11px] font-bold tracking-[0.14em] text-[#c3a160]">
                    0{idx + 1}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
