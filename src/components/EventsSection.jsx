import { motion } from 'framer-motion';
import {
  Clock,
  MapPin,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Disc3,
  Trophy,
} from 'lucide-react';

export default function EventsSection({ events, loading, onOpenEventPage, onQuickRegister }) {
  return (
    <section id="events" className="relative z-10 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.24em] text-cyan-300 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              On the ACES calendar
            </div>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Upcoming Events
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Find the next workshop, competition, and campus gathering.
            </p>
          </div>
          <div className="rounded-2xl border border-cyan-400/25 bg-cyan-950/30 px-4 py-2.5 font-mono text-xs text-cyan-200">
            Open an event for its full brief and registration
          </div>
        </div>

        {/* Two Grand Flagship Cards */}
        {loading ? (
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {[1, 2].map((n) => (
              <div key={n} className="glass-panel h-[440px] animate-pulse rounded-3xl p-8" />
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {events.map((event, idx) => {
              const isDisco = event.accent === 'disco';
              const isAarambh = event.id === 'aces-aarambh';
              const Icon = isDisco ? Disc3 : Trophy;
              return (
                <motion.article
                  key={event.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.12 }}
                  onClick={() => onOpenEventPage(event)}
                  className={`group glass-panel glass-card-hover relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border p-7 sm:p-8 ${
                    isDisco ? 'border-fuchsia-400/35' : 'border-cyan-400/35'
                  }`}
                >
                  {/* Top themed glow */}
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b ${
                      isDisco
                        ? 'from-fuchsia-500/20 via-pink-500/5 to-transparent'
                        : 'from-cyan-500/20 via-indigo-500/5 to-transparent'
                    }`}
                  />

                  <div className="relative">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] font-bold tracking-wider uppercase ${
                          isDisco
                            ? 'border-fuchsia-400/45 bg-fuchsia-500/15 text-fuchsia-200'
                            : 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200'
                        }`}
                      >
                        <Icon className={`h-3.5 w-3.5 ${isDisco ? 'animate-spin' : ''}`} />
                        {isAarambh ? 'Coming Soon' : event.status}
                      </span>
                      {!isAarambh && <span className="font-mono text-xs text-slate-400">{event.time_label}</span>}
                    </div>

                    <h3 className="event-display mt-5 text-4xl leading-none text-white transition group-hover:text-cyan-100 sm:text-5xl">
                      {event.title}
                    </h3>
                    <p
                      className={`mt-1 font-[family-name:var(--font-event-display)] text-lg italic tracking-wide ${
                        isDisco ? 'text-fuchsia-300' : 'text-cyan-300'
                      }`}
                    >
                      {event.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-300/95">
                      {event.description}
                    </p>

                    <div className="mt-5 grid gap-2.5 rounded-2xl border border-slate-800/80 bg-slate-950/65 p-4 text-xs text-slate-300 sm:grid-cols-2">
                      {isAarambh ? (
                        <div className="flex items-center gap-2 font-semibold text-amber-200">
                          <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                          Coming Soon
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                          <span className="font-semibold text-white">{event.time_label}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-fuchsia-300" />
                        <span className="truncate">{event.venue}</span>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2">
                      {event.highlights?.slice(isDisco ? 1 : 0).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-slate-200">
                          <CheckCircle2
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              isDisco ? 'text-fuchsia-400' : 'text-cyan-400'
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Event actions */}
                  <div className="relative mt-7 border-t border-slate-800/80 pt-5">
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenEventPage(event);
                        }}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r px-5 py-3 text-sm font-bold text-slate-950 transition hover:scale-[1.01] cursor-pointer ${
                          isDisco
                            ? 'from-fuchsia-400 via-pink-300 to-cyan-300 shadow-[0_0_28px_rgba(232,121,249,0.35)]'
                            : 'from-cyan-300 via-sky-400 to-indigo-300 shadow-[0_0_28px_rgba(34,211,238,0.35)]'
                        }`}
                      >
                        <span>View event</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickRegister(event);
                        }}
                        className="rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200 cursor-pointer"
                      >
                        Register
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
