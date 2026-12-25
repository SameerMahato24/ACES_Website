import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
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
import Grainient from './Grainient';
import GhostFibers from './GhostFibers';

const ease = [0.22, 1, 0.36, 1];
const HERO_SENTENCE = 'ACES brings Computer Engineering students together through workshops, competitions, and campus events. Find your people, try something new, and build what comes next.';

function TypewriterText({ text, className }) {
  const [visibleText, setVisibleText] = useState('');

  useEffect(() => {
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setVisibleText(text.slice(0, index));
      if (index >= text.length) window.clearInterval(timer);
    }, 24);
    return () => window.clearInterval(timer);
  }, [text]);

  return (
    <p className={className} aria-label={text}>
      <span aria-hidden="true">{visibleText}</span>
      {visibleText.length < text.length && <span aria-hidden="true" className="ml-0.5 inline-block h-[1em] w-0.5 animate-pulse bg-current align-middle" />}
    </p>
  );
}

function HeroCount({ value, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.7 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return undefined;

    let frameId;
    const duration = 1000;
    const startedAt = performance.now() + delay;
    const update = (now) => {
      if (now < startedAt) {
        frameId = requestAnimationFrame(update);
        return;
      }
      const progress = Math.min((now - startedAt) / duration, 1);
      setCount(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frameId = requestAnimationFrame(update);
    };

    frameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameId);
  }, [delay, isInView, value]);

  return <span ref={ref}>{count}</span>;
}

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
        {isDark && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[58%] overflow-hidden"
            style={{
              maskImage: 'radial-gradient(ellipse 110% 95% at 50% 100%, #000 34%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 110% 95% at 50% 100%, #000 34%, transparent 100%)',
            }}
          >
            <div className="absolute -inset-8 overflow-hidden">
              <Grainient
                className="h-full w-full scale-105 blur-[24px]"
                colors={['#120f17', '#3f0d1a', '#be123c', '#fb923c', '#fde68a']}
                angle={150}
                flow={0.8}
                bands={1}
                silk={0.4}
                softness={1}
                speed={0.22}
                intro={false}
                interactive={false}
              />
            </div>
            <GhostFibers
              className="absolute inset-0 opacity-55"
              glowColor="#c9971d"
              lineColor="#fde68a"
              secondaryColor="#733b18"
              gradient="depth"
              layers={2}
              waves={0.8}
              twist={1.2}
              threads={56}
              fiberStyle="dots"
              depthOfField={0.75}
              hoverEffect="focus"
              speed={0.24}
              flow={0.18}
              particles={0.25}
              sparkle={0.65}
              glow={0.55}
              brightness={0.7}
              vignette={0.6}
              intro
              mouseInteraction
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,12,0.38)_0%,rgba(10,10,12,0.18)_48%,transparent_100%)]" />
          </div>
        )}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col items-center gap-8">
              <motion.div
                initial={{ opacity: 0, y: 26, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.15, ease }}
                className="w-full"
              >
                <AnimatedAcesLogo theme={theme} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.45 }}
                transition={{ duration: 0.75, delay: 0.3, ease }}
                className={`grid w-full grid-cols-3 gap-3 border-t pt-6 sm:gap-6 ${isDark ? 'border-white/10' : 'border-slate-900/10'}`}
              >
                <div>
                  <div className={`font-mono text-[10px] font-semibold tracking-[0.16em] uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Leadership</div>
                  <div className={`mt-1.5 font-[family-name:var(--font-display)] text-lg font-extrabold sm:text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}><HeroCount value={10} delay={0} /> leads</div>
                  <div className={`mt-0.5 text-[11px] sm:text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>5 executive · 5 core</div>
                </div>
                <div>
                  <div className={`font-mono text-[10px] font-semibold tracking-[0.16em] uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Club Wings</div>
                  <div className={`mt-1.5 font-[family-name:var(--font-display)] text-lg font-extrabold sm:text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}><HeroCount value={9} delay={140} /> teams</div>
                  <div className={`mt-0.5 text-[11px] sm:text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>18 team heads</div>
                </div>
                <div>
                  <div className={`font-mono text-[10px] font-semibold tracking-[0.16em] uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>AARAMBH</div>
                  <div className={`mt-1.5 font-[family-name:var(--font-display)] text-lg font-extrabold sm:text-2xl ${isDark ? 'text-white' : 'text-slate-900'}`}><HeroCount value={9} delay={280} /> arenas</div>
                  <div className={`mt-0.5 text-[11px] sm:text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Art · code · career</div>
                </div>
              </motion.div>

            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="flex flex-col gap-8"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                  <span className="h-4 w-[2px] rounded-full bg-[#f4c84a]" />
                  <Award className={`h-3.5 w-3.5 ${isDark ? 'text-[#f4c84a]' : 'text-amber-600'}`} />
                  <span className={isDark ? 'text-slate-100' : 'text-slate-900'}>ACES · Computer Engineering</span>
                  <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Sinhgad Institutes</span>
                </div>
                <h1 className={`mt-6 overflow-visible font-[family-name:var(--font-display)] text-[2.7rem] leading-[1.06] font-extrabold tracking-[-0.035em] sm:text-6xl lg:text-[4.25rem] ${isDark ? 'text-white' : 'text-slate-950'}`}>
                  A place to learn,<br />
                  make, and <span className="gold-text-gradient mr-[-0.08em] inline-block px-[0.04em] pb-[0.08em] font-[family-name:var(--font-serif-accent)] text-[1.09em] font-semibold italic">grow</span><br />
                  <span className="gold-text-gradient font-[family-name:var(--font-serif-accent)] text-[1.09em] font-semibold italic">together.</span>
                </h1>
                <TypewriterText
                  text={HERO_SENTENCE}
                  className={`mt-6 max-w-xl min-h-[5.5rem] text-[15px] leading-relaxed sm:min-h-[5rem] sm:text-[17px] ${isDark ? 'text-slate-300' : 'text-slate-600'}`}
                />
              </div>

              <div className={`w-full overflow-hidden rounded-2xl border shadow-[0_24px_56px_rgba(2,6,23,0.24)] ${isDark ? 'border-[var(--aces-hero-border)] bg-[#1d1e1a]/92 backdrop-blur-md' : 'border-slate-900/12 bg-white shadow-[0_22px_54px_rgba(15,23,42,0.1)]'}`}>
                <div className={`grid sm:grid-cols-2 ${isDark ? 'divide-y divide-white/10 sm:divide-x sm:divide-y-0' : 'divide-y divide-slate-200 sm:divide-x sm:divide-y-0'}`}>
                  <button
                    type="button"
                    onClick={() => (freshers ? onOpenEventPage(freshers) : onQuickRegister())}
                    className={`group flex cursor-pointer items-center justify-between gap-3 border-b p-5 text-left transition ${isDark ? 'border-amber-300/15 bg-amber-300/[0.08] hover:bg-amber-300/[0.14]' : 'border-amber-200 bg-amber-50 hover:bg-amber-100/80'}`}
                  >
                    <div>
                      <div className={`font-mono text-[10px] font-bold tracking-[0.14em] uppercase ${isDark ? 'text-[#f4c84a]' : 'text-amber-600'}`}>Featured Event</div>
                      <div className={`mt-1 font-[family-name:var(--font-display)] text-lg font-extrabold ${isDark ? 'text-amber-100' : 'text-amber-950'}`}>ACES Freshers&apos; Party</div>
                      <div className={`mt-0.5 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Register now</div>
                    </div>
                    <ArrowRight className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 ${isDark ? 'text-[#f4c84a]' : 'text-amber-600'}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => (aarambh ? onOpenEventPage(aarambh) : onQuickRegister())}
                    className={`group flex cursor-pointer items-center justify-between gap-3 p-5 text-left transition ${isDark ? 'hover:bg-white/[0.04]' : 'hover:bg-amber-50/50'}`}
                  >
                    <div className="min-w-0">
                      <div className={`flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase ${isDark ? 'text-[#f4c84a]' : 'text-amber-600'}`}>
                        <Compass className="h-3 w-3" /><span>Nine Competitions</span>
                      </div>
                      <div className={`mt-1 font-[family-name:var(--font-display)] text-lg font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>ACES AARAMBH</div>
                      <div className={`mt-0.5 text-[11px] leading-snug ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Kalakriti · Kurukshetra · Nritya · Kalpa · Yantra · Drishti · Drishya · Chakravyuh · Vijaypath
                      </div>
                    </div>
                    <ArrowRight className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 ${isDark ? 'text-[#f4c84a]' : 'text-amber-600'}`} />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={onQuickRegister}
                  className={`flex w-full cursor-pointer items-center justify-center gap-2 border-t px-5 py-3.5 text-xs font-semibold transition ${isDark ? 'border-white/10 bg-[#171714] text-slate-200 hover:bg-white/[0.06] hover:text-[#f4c84a]' : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-amber-50 hover:text-amber-700'}`}
                >
                  <Calendar className={`h-3.5 w-3.5 ${isDark ? 'text-[#f4c84a]' : 'text-amber-600'}`} />
                  <span>Quick registration</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>      </section>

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
              viewport={{ once: false, amount: 0.2 }}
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
                  viewport={{ once: false, amount: 0.15 }}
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
