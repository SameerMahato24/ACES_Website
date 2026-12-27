import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import ScrollReveal from './ScrollReveal';
import {
  Clock,
  MapPin,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  Disc3,
  Trophy,
  GraduationCap,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';

const ease = [0.22, 1, 0.36, 1];

export default function EventsSection({
  events,
  loading,
  onOpenEventPage,
  onQuickRegister,
  theme = 'dark',
}) {
  const isDark = theme === 'dark';
  const [showFarewell, setShowFarewell] = useState(false);
  const touchStart = useRef(null);
  const aarambh = events.find((event) => event.id === 'aces-aarambh');
  const farewell = events.find((event) => event.id === 'aces-farewell-2027');
  const otherEvents = events.filter((event) => event.id !== 'aces-aarambh' && event.id !== 'aces-farewell-2027');

  const visibleEvents = [...otherEvents, ...(showFarewell ? [farewell || aarambh] : [aarambh || farewell]).filter(Boolean)];

  return (
    <>
      {/* Part A: Adaptive Flagship Events Band */}
      <section
        id="events"
        className={`relative z-10 overflow-hidden border-t py-24 sm:py-28 transition-colors duration-300 ${isDark
            ? 'arch-grid-dark border-white/15 bg-[#141513] text-white'
            : 'arch-grid-bg border-slate-200 bg-[#eef2f7] text-slate-900'
          }`}
      >
        <img
          src="/images/gallery/2026-27/council-inauguration-puja.jpg"
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover grayscale ${isDark ? 'opacity-[0.06]' : 'opacity-[0.04]'
            }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${isDark
              ? 'bg-[radial-gradient(ellipse_at_78%_18%,rgba(244,200,74,0.08),transparent_48%),linear-gradient(180deg,rgba(20,21,19,0.92)_0%,rgba(16,17,15,0.97)_100%)]'
              : 'bg-[radial-gradient(ellipse_at_78%_18%,rgba(244,200,74,0.18),transparent_48%),linear-gradient(180deg,rgba(238,242,247,0.88)_0%,rgba(246,247,249,0.95)_100%)]'
            }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute right-0 bottom-0 select-none font-[family-name:var(--font-display)] font-extrabold leading-none tracking-[-0.04em] ${isDark ? 'text-white/[0.12]' : 'text-slate-900/[0.06]'
            }`}
          style={{ fontSize: 'clamp(7rem, 20vw, 20rem)' }}
        >
          ACES
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Header */}
          <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className={isDark ? 'antra-pill-dark' : 'antra-pill'}>
                <span className="h-1.5 w-1.5 rounded-full bg-[#f4c84a]" />
                On The ACES Calendar
              </span>
              <h2
                className={`mt-5 font-[family-name:var(--font-display)] text-4xl leading-[1.1] font-extrabold tracking-[-0.03em] sm:text-6xl ${isDark ? 'text-white' : 'text-slate-950'
                  }`}
              >
                Where Ideas Inspire, And{' '}
                <span className={isDark ? 'gold-text-gradient-dark' : 'gold-text-gradient'}>
                  Events Come Alive
                </span>
              </h2>
              <p
                className={`mt-4 max-w-2xl text-sm leading-relaxed sm:text-base ${isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
              >
                Explore ACES events for the 2026–27 session, register for flagship experiences,
                and stay tuned for the Farewell.
              </p>
            </div>
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] font-medium backdrop-blur-sm ${isDark
                  ? 'border-white/15 bg-white/6 text-[#f6e1a4]'
                  : 'border-amber-500/30 bg-white text-amber-800 shadow-sm'
                }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#f4c84a]" />
              Verified Digital E-Pass on Registration
            </div>
          </ScrollReveal>

          {/* Two Flagship Event Cards — ONLY Register button */}
          {loading ? (
            <div className="mt-12 grid gap-7 lg:grid-cols-2">
              {[1, 2].map((n) => (
                <div
                  key={n}
                  className="h-[440px] animate-pulse rounded-[1.75rem] border border-white/10 bg-white/5"
                />
              ))}
            </div>
          ) : (
            <div className="mt-12 grid gap-7 lg:grid-cols-2">
              {visibleEvents.map((event, idx) => {
                const isDisco = event.accent === 'disco';
                const isAarambh = event.id === 'aces-aarambh';
                const isFarewell = event.id === 'aces-farewell-2027';
                const inSwitcher = Boolean(aarambh && farewell && (isAarambh || isFarewell));
                const Icon = isFarewell ? GraduationCap : isDisco ? Disc3 : Trophy;
                return (
                  <div
                    key={event.id}
                    className="flex min-w-0 flex-col gap-3"
                    onTouchStart={inSwitcher ? (e) => { touchStart.current = e.touches[0].clientX; } : undefined}
                    onTouchEnd={inSwitcher ? (e) => {
                      if (touchStart.current === null) return;
                      const distance = e.changedTouches[0].clientX - touchStart.current;
                      if (Math.abs(distance) > 60) setShowFarewell(distance > 0);
                      touchStart.current = null;
                    } : undefined}
                  >
                  <motion.article
                    key={event.id}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.65, delay: idx * 0.12, ease }}
                    className={`group relative flex flex-1 flex-col justify-between overflow-hidden rounded-[1.75rem] border p-7 transition-all duration-400 hover:-translate-y-1.5 sm:p-9 ${isDisco
                        ? 'border-fuchsia-300/35 bg-[#1d1e1a] hover:border-fuchsia-300/55 hover:shadow-[0_24px_60px_rgba(217,70,239,0.12)]'
                        : isFarewell
                        ? 'border-teal-300/35 bg-[#1b211e] hover:border-teal-300/65 hover:shadow-[0_24px_60px_rgba(45,212,191,0.12)]'
                        : 'border-[#c3a160]/35 bg-[#1d1e1a] hover:border-[#d7c090]/65 hover:shadow-[0_24px_60px_rgba(195,161,96,0.12)]'
                      }`}
                  >
                    {/* Subtle accent top glow */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${isDisco
                          ? 'from-fuchsia-500/18 via-purple-500/5 to-transparent'
                          : isFarewell ? 'from-teal-400/16 via-teal-500/5 to-transparent'
                          : 'from-[#c3a160]/16 via-[#c3a160]/4 to-transparent'
                        }`}
                    />

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] font-bold tracking-wider uppercase ${isDisco
                              ? 'border-fuchsia-400/40 bg-fuchsia-500/15 text-fuchsia-200'
                              : isFarewell ? 'border-teal-300/40 bg-teal-400/15 text-teal-200'
                              : 'border-[#c3a160]/45 bg-[#c3a160]/15 text-[#f0dcb1]'
                            }`}
                        >
                          <Icon className={`h-3.5 w-3.5 ${isDisco ? 'animate-spin' : ''}`} />
                          {isAarambh ? 'Coming Soon' : event.status}
                        </span>
                        {!isAarambh && (
                          <span className="font-mono text-xs text-white/60">{event.time_label}</span>
                        )}
                      </div>

                      <h3 className="mt-4 font-[family-name:var(--font-display)] text-3xl leading-tight font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
                        {event.title}
                      </h3>
                      <p
                        className={`mt-1.5 font-[family-name:var(--font-serif-accent)] text-xl italic tracking-wide ${isDisco ? 'text-fuchsia-200' : isFarewell ? 'text-teal-200' : 'text-[#e2cc9c]'
                          }`}
                      >
                        {event.tagline}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#cfccc4]">
                        {event.description}
                      </p>
                      <div className="mt-5 grid gap-3 rounded-2xl border border-white/12 bg-[#11120f] p-4 text-xs text-[#dfdcd4] sm:grid-cols-2">
                        {isAarambh ? (
                          <div className="flex items-center gap-2 font-semibold text-[#f0dcb1]">
                            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#c3a160]" />
                            Coming Soon
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <Clock className={`h-3.5 w-3.5 shrink-0 ${isFarewell ? 'text-teal-300' : 'text-fuchsia-300'}`} />
                            <span className="font-semibold text-white">{event.time_label}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          <MapPin
                            className={`h-3.5 w-3.5 shrink-0 ${isDisco ? 'text-cyan-300' : isFarewell ? 'text-teal-300' : 'text-[#c3a160]'
                              }`}
                          />
                          <span className="break-words">{event.venue}</span>
                        </div>
                      </div>
                      {isDisco && (
                        <ul className="mt-6 space-y-2.5">
                          {event.highlights?.slice(1).map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-[13px] text-white/88">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-fuchsia-300" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Action: ONLY Register button — opens the event's full themed page (Freshers disco stage / AARAMBH ignition) */}
                    <div className="relative z-10 mt-8 border-t border-white/10 pt-5">
                      <button
                        type="button"
                        onClick={() => (onOpenEventPage ? onOpenEventPage(event) : onQuickRegister(event))}
                        className={`group/btn inline-flex w-full cursor-pointer items-center justify-between gap-3 rounded-full py-2 pr-2 pl-6 text-sm font-bold tracking-wide text-white transition ${isDisco
                            ? 'border border-fuchsia-400/45 bg-fuchsia-500/18 hover:border-fuchsia-300 hover:bg-fuchsia-500/30'
                            : isFarewell ? 'border border-teal-300/45 bg-teal-400/15 hover:border-teal-200 hover:bg-teal-400/25'
                            : 'border border-[#c3a160]/50 bg-[#c3a160]/18 hover:border-[#e5d1a4] hover:bg-[#c3a160]/30'
                          }`}
                      >
                        <span>{isFarewell ? 'View Farewell' : 'Register'}</span>
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover/btn:rotate-45 ${isDisco ? 'bg-fuchsia-500' : isFarewell ? 'bg-teal-700' : 'bg-[#c3a160]'
                            }`}
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </button>
                    </div>
                  </motion.article>
                  {inSwitcher && (
                    <button
                      type="button"
                      onClick={() => setShowFarewell((value) => !value)}
                      className="inline-flex min-h-11 items-center justify-center gap-2 self-center rounded-full border border-[#c3a160]/40 bg-[#1d1e1a] px-5 py-2 text-sm font-semibold text-[#f0dcb1] transition hover:border-[#e2cc9c] hover:bg-[#292820]"
                      aria-label={showFarewell ? 'Show AARAMBH' : 'Show Farewell'}
                    >
                      {showFarewell ? <ArrowLeft className="h-4 w-4" /> : null}
                      {showFarewell ? 'Swipe left · AARAMBH' : 'Swipe right · Farewell'}
                      {!showFarewell ? <ArrowRight className="h-4 w-4" /> : null}
                    </button>
                  )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

    </>
  );
}
