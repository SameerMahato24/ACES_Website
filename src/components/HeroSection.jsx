import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Code2, Cpu, Layers } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1];

export default function HeroSection({ events, onOpenEventPage, onQuickRegister }) {
  const freshers = events.find((event) => event.id === 'aces-freshers-party') || events[0];
  const aarambh = events.find((event) => event.id === 'aces-aarambh') || events[1];

  return (
    <section
      id="top"
      className="aces-hero relative isolate flex min-h-screen items-center overflow-hidden bg-[#080d18] pt-28 pb-16 sm:pt-32"
    >
      <div className="aces-hero-background pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_42%,rgba(179,104,52,0.14),transparent_44%),linear-gradient(115deg,#080d18_0%,#0b1220_62%,#11151d_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080d18] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease }}
          className="lg:col-span-6"
        >
          <div className="flex flex-wrap items-center gap-3 text-xs tracking-wide text-slate-300">
            <span className="inline-flex items-center gap-2 border-l-2 border-amber-400 pl-3 font-medium text-amber-100">
              <Cpu className="h-3.5 w-3.5" />
              ACES · Computer Engineering
            </span>
            <span className="text-slate-500">Sinhgad Institutes</span>
          </div>

          <h1 className="aces-hero-title mt-7 max-w-3xl font-[family-name:var(--font-display)] text-4xl leading-[1.08] font-semibold tracking-[-0.04em] text-[#f7f3ed] sm:text-6xl lg:text-[4.35rem]">
            A place to learn, make, and{' '}
            <span className="font-[family-name:var(--font-serif-accent)] font-semibold italic text-amber-200">
              grow together.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            ACES brings Computer Engineering students together through workshops, competitions, and campus events. Find your people, try something new, and build what comes next.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => freshers && onOpenEventPage(freshers)}
              className="group inline-flex min-h-12 items-center gap-3 bg-amber-300 px-5 py-3 text-sm font-semibold text-[#21170d] transition-colors hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
            >
              Explore ACES Freshers&apos; Party
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => aarambh && onOpenEventPage(aarambh)}
              className="inline-flex min-h-12 items-center gap-2 border border-white/20 px-5 py-3 text-sm font-medium text-slate-100 transition-colors hover:border-amber-200/60 hover:text-amber-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
            >
              <Code2 className="h-4 w-4 text-amber-200" />
              See AARAMBH
            </button>
          </div>

          <div className="mt-12 grid max-w-xl grid-cols-3 border-t border-white/10 pt-6">
            <div className="pr-3">
              <div className="text-[10px] font-medium tracking-[0.16em] text-slate-400 uppercase">Leadership</div>
              <div className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-white sm:text-2xl">10 leads</div>
              <div className="mt-1 text-xs text-slate-400">5 executive · 5 core</div>
            </div>
            <div className="border-l border-white/10 px-4">
              <div className="text-[10px] font-medium tracking-[0.16em] text-slate-400 uppercase">Club wings</div>
              <div className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-white sm:text-2xl">9 teams</div>
              <div className="mt-1 text-xs text-slate-400">18 team heads</div>
            </div>
            <div className="border-l border-white/10 pl-4">
              <div className="text-[10px] font-medium tracking-[0.16em] text-slate-400 uppercase">AARAMBH</div>
              <div className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-white sm:text-2xl">9 arenas</div>
              <div className="mt-1 text-xs text-slate-400">Art · code · career</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.12, ease }}
          className="lg:col-span-6"
        >
          <div className="aces-hero-media relative overflow-hidden border border-white/10 bg-[#111722] shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
            <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[1.35/1]">
              <motion.img
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.8, ease: 'easeOut' }}
                src="/images/gallery/2026-27/cultural-night-celebration.jpg"
                alt="ACES students celebrating together at a campus cultural event"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090b10]/90 via-[#090b10]/5 to-[#090b10]/10" />
              <div className="aces-hero-badge absolute top-4 left-4 flex items-center gap-2 bg-[#0b0e13]/75 px-3 py-2 backdrop-blur-sm">
                <img src="/images/aces-logo.jpg" alt="" className="aces-logo-blend h-7 w-7 rounded-full object-contain" />
                <span className="text-[10px] font-semibold tracking-[0.14em] text-white/90 uppercase">Life at ACES</span>
              </div>
              <div className="absolute right-5 bottom-5 left-5 sm:right-7 sm:bottom-7 sm:left-7">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-amber-200 uppercase">More than a classroom</p>
                <h2 className="mt-2 max-w-lg font-[family-name:var(--font-serif-accent)] text-3xl leading-tight font-semibold text-white sm:text-4xl">
                  The best ideas happen together.
                </h2>
              </div>
            </div>

            <div className="grid sm:grid-cols-2">
              {freshers && (
                <button
                  type="button"
                  onClick={() => onOpenEventPage(freshers)}
                  className="group flex min-h-[116px] flex-col justify-center border-t border-white/10 px-5 py-4 text-left transition-colors hover:bg-white/[0.04] sm:border-r"
                >
                  <span className="text-[10px] font-semibold tracking-[0.15em] text-amber-200 uppercase">Featured event</span>
                  <span className="mt-2 flex items-center justify-between gap-2 text-sm font-semibold text-white">
                    {freshers.title}<ArrowRight className="h-4 w-4 shrink-0 text-amber-200 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-1 text-xs text-slate-400">Open event details</span>
                </button>
              )}
              {aarambh && (
                <button
                  type="button"
                  onClick={() => onOpenEventPage(aarambh)}
                  className="group flex min-h-[116px] flex-col justify-center border-t border-white/10 px-5 py-4 text-left transition-colors hover:bg-white/[0.04]"
                >
                  <span className="text-[10px] font-semibold tracking-[0.15em] text-amber-200 uppercase">
                    <Layers className="mr-1 inline h-3 w-3" /> Nine competitions
                  </span>
                  <span className="mt-2 flex items-center justify-between gap-2 text-sm font-semibold text-white">
                    {aarambh.title}<ArrowRight className="h-4 w-4 shrink-0 text-amber-200 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-1 text-xs text-slate-400">Kalakriti · Kurukshetra · Nritya · Kalpa · Yantra · Drishti · Drishya · Chakravyuh · Vijaypath</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onQuickRegister}
              className="aces-hero-quick flex w-full items-center justify-center gap-2 border-t border-white/10 bg-[#0d121b] py-3 text-xs font-medium text-slate-300 transition-colors hover:text-amber-100 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-amber-200"
            >
              <Calendar className="h-3.5 w-3.5 text-amber-200" />
              Quick registration
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
