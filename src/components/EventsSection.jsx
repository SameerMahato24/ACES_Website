import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  MapPin,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  Disc3,
  Trophy,
} from 'lucide-react';

const ease = [0.22, 1, 0.36, 1];

const STATS = [
  { num: '10', label: 'Council Leads', desc: '5 Executive Council & 5 Core Team members guiding ACES' },
  { num: '09', label: 'Club Wings', desc: 'Dedicated technical, creative, media, cultural & sports teams' },
  { num: '18', label: 'Team Heads', desc: 'Two student heads co-leading every ACES club wing' },
  { num: '09', label: 'AARAMBH Arenas', desc: 'Painting, gaming, dance, code, hardware, film & placements' },
];

const EXPERIENCE_LIST = [
  {
    num: '01',
    title: 'Induction Program',
    caption:
      'Welcoming incoming Computer Engineering students with orientation, council installation, and faculty mentorship.',
    image: '/images/gallery/2026-27/council-inauguration-puja.jpg',
    action: 'gallery',
  },
  {
    num: '02',
    title: 'Engineers Day',
    caption:
      'Honoring engineering excellence and our faculty mentors through awards, lamp lighting, and heartfelt tributes.',
    image: '/images/gallery/2026-27/teachers-engineers-day.jpg',
    action: 'gallery',
  },
  {
    num: '03',
    title: 'Technical Events',
    caption:
      'Hands-on GENESIS workshops, generative AI labs, coding sprints, and engineering bootcamps built for real-world impact.',
    image: '/images/gallery/2026-27/genesis-gen-ai-workshop.jpg',
    action: 'gallery',
  },
  {
    num: '04',
    title: 'Cultural Events',
    caption:
      'Vibrant traditional days, music, dance, and festive campus celebrations uniting every Computer Engineering batch.',
    image: '/images/gallery/2026-27/cultural-days-celebration.jpeg',
    action: 'gallery',
  },
  {
    num: '05',
    title: 'Freshers',
    caption:
      'Disco lights, live DJ beats, spotlight beams, and an unforgettable welcome night for the newest ACES batch.',
    image: '/images/gallery/2026-27/cultural-night-celebration.jpg',
    action: 'freshers',
  },
  {
    num: '06',
    title: 'Farewell',
    caption:
      'A heartfelt send-off celebrating our graduating seniors, shared milestones, memories, and lifelong ACES bonds.',
    image: '/images/gallery/2026-27/sports-complex-family.jpg',
    action: 'gallery',
  },
  {
    num: '07',
    title: 'AARAMBH',
    caption:
      'Our flagship 9-arena annual conclave spanning art, esports, dance, hackathons, hardware, photography, film & careers.',
    image: '/images/gallery/2026-27/genesis-gen-ai-poster.png',
    action: 'aarambh',
  },
];

export default function EventsSection({
  events,
  loading,
  onOpenEventPage,
  onQuickRegister,
  theme = 'dark',
}) {
  const [activeExp, setActiveExp] = useState(0);
  const currentExp = EXPERIENCE_LIST[activeExp] || EXPERIENCE_LIST[0];
  const isDark = theme === 'dark';

  const handleExpClick = (action) => {
    if (action === 'freshers') {
      const target = events.find((e) => e.id === 'aces-freshers-party');
      if (target) onOpenEventPage(target);
      return;
    }
    if (action === 'aarambh') {
      const target = events.find((e) => e.id === 'aces-aarambh');
      if (target) onOpenEventPage(target);
      return;
    }
    document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Part A: Adaptive Flagship Events Band */}
      <section
        id="events"
        className={`relative z-10 overflow-hidden border-t py-24 sm:py-28 transition-colors duration-300 ${
          isDark
            ? 'arch-grid-dark border-white/10 bg-[#0b1120] text-white'
            : 'arch-grid-bg border-slate-200 bg-[#eef2f7] text-slate-900'
        }`}
      >
        {/* Subtle atmospheric backdrop + giant watermark */}
        <img
          src="/images/gallery/2026-27/council-inauguration-puja.jpg"
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover grayscale ${
            isDark ? 'opacity-[0.06]' : 'opacity-[0.04]'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            isDark
              ? 'bg-[radial-gradient(ellipse_at_78%_18%,rgba(244,200,74,0.12),transparent_48%),linear-gradient(180deg,rgba(11,17,32,0.92)_0%,rgba(8,13,24,0.97)_100%)]'
              : 'bg-[radial-gradient(ellipse_at_78%_18%,rgba(244,200,74,0.18),transparent_48%),linear-gradient(180deg,rgba(238,242,247,0.88)_0%,rgba(246,247,249,0.95)_100%)]'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute right-[-2%] bottom-[-4%] select-none font-[family-name:var(--font-display)] font-extrabold leading-none tracking-[-0.04em] ${
            isDark ? 'text-white/[0.025]' : 'text-slate-900/[0.035]'
          }`}
          style={{ fontSize: 'clamp(7rem, 22vw, 20rem)' }}
        >
          ACES
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Header */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className={isDark ? 'antra-pill-dark' : 'antra-pill'}>
                <span className="h-1.5 w-1.5 rounded-full bg-[#f4c84a]" />
                On The ACES Calendar
              </span>
              <h2
                className={`mt-5 font-[family-name:var(--font-display)] text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] sm:text-5xl ${
                  isDark ? 'text-white' : 'text-slate-950'
                }`}
              >
                Where Ideas Inspire, And{' '}
                <span className={isDark ? 'gold-text-gradient-dark' : 'gold-text-gradient'}>
                  Events Come Alive
                </span>
              </h2>
              <p
                className={`mt-4 max-w-2xl text-sm leading-relaxed sm:text-base ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                Explore our two flagship experiences for the 2026–27 session. Open any event to
                read its full brief, highlights, and reserve your verified QR E-Pass.
              </p>
            </div>
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] font-medium backdrop-blur-sm ${
                isDark
                  ? 'border-white/15 bg-white/6 text-[#f6e1a4]'
                  : 'border-amber-500/30 bg-white text-amber-800 shadow-sm'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#f4c84a]" />
              Verified Digital E-Pass on Registration
            </div>
          </div>

          {/* Two Flagship Event Cards */}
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
              {events.map((event, idx) => {
                const isDisco = event.accent === 'disco';
                const isAarambh = event.id === 'aces-aarambh';
                const Icon = isDisco ? Disc3 : Trophy;
                return (
                  <motion.article
                    key={event.id}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.65, delay: idx * 0.12, ease }}
                    onClick={() => onOpenEventPage(event)}
                    className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[1.75rem] border p-7 transition-all duration-400 hover:-translate-y-1.5 sm:p-9 ${
                      isDisco
                        ? 'border-fuchsia-400/25 bg-[linear-gradient(155deg,rgba(28,16,38,0.88),rgba(14,13,20,0.95))] hover:border-fuchsia-300/55 hover:shadow-[0_24px_60px_rgba(217,70,239,0.16)]'
                        : 'border-[#c3a160]/30 bg-[linear-gradient(155deg,rgba(32,30,25,0.92),rgba(18,18,16,0.96))] hover:border-[#d7c090]/65 hover:shadow-[0_24px_60px_rgba(195,161,96,0.18)]'
                    }`}
                  >
                    {/* Subtle accent top glow */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${
                        isDisco
                          ? 'from-fuchsia-500/18 via-purple-500/5 to-transparent'
                          : 'from-[#c3a160]/18 via-[#c3a160]/5 to-transparent'
                      }`}
                    />

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] font-bold tracking-wider uppercase ${
                            isDisco
                              ? 'border-fuchsia-400/40 bg-fuchsia-500/15 text-fuchsia-200'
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

                      <h3 className="mt-6 font-[family-name:var(--font-display)] text-3xl leading-tight font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
                        {event.title}
                      </h3>
                      <p
                        className={`mt-1.5 font-[family-name:var(--font-serif-accent)] text-xl italic tracking-wide ${
                          isDisco ? 'text-fuchsia-200' : 'text-[#e2cc9c]'
                        }`}
                      >
                        {event.tagline}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#cfccc4]">
                        {event.description}
                      </p>

                      <div className="mt-6 grid gap-3 rounded-2xl border border-white/10 bg-black/30 p-4 text-xs text-[#dfdCD4] sm:grid-cols-2">
                        {isAarambh ? (
                          <div className="flex items-center gap-2 font-semibold text-[#f0dcb1]">
                            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#c3a160]" />
                            Coming Soon
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <Clock className="h-3.5 w-3.5 shrink-0 text-fuchsia-300" />
                            <span className="font-semibold text-white">{event.time_label}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          <MapPin
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isDisco ? 'text-cyan-300' : 'text-[#c3a160]'
                            }`}
                          />
                          <span className="truncate">{event.venue}</span>
                        </div>
                      </div>

                      <ul className="mt-6 space-y-2.5">
                        {event.highlights?.slice(isDisco ? 1 : 0).map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-[13px] text-white/88">
                            <CheckCircle2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isDisco ? 'text-fuchsia-300' : 'text-[#c3a160]'
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Actions */}
                    <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenEventPage(event);
                        }}
                        className="antra-btn-outline group/btn inline-flex flex-1 cursor-pointer items-center justify-between gap-3 rounded-full py-1.5 pr-1.5 pl-6 text-sm font-semibold text-white"
                      >
                        <span>Open Event Brief</span>
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover/btn:rotate-45 ${
                            isDisco ? 'bg-fuchsia-500' : 'bg-[#c3a160]'
                          }`}
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickRegister(event);
                        }}
                        className="cursor-pointer rounded-full border border-white/20 bg-white/8 px-5 py-3 text-xs font-bold tracking-wide text-white transition hover:border-[#c3a160] hover:bg-[#c3a160] hover:text-white"
                      >
                        Register
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Part B: Antra Numbered Interactive Events & Highlights Showcase (sec_011–sec_013) */}
      <section className="theme-surface relative z-10 overflow-hidden py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Header */}
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="antra-pill">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c3a160]" />
                What We Host
              </span>
            </div>
            <div className="lg:col-span-8">
              <h2 className="theme-ink font-[family-name:var(--font-display)] text-3xl leading-[1.12] font-extrabold tracking-[-0.03em] sm:text-5xl">
                Explore Our{' '}
                <span className="gold-text-gradient">Signature Campus</span>{' '}
                Experiences
              </h2>
              <p className="theme-muted mt-3 max-w-2xl text-sm leading-relaxed sm:text-base">
                Hover or tap any experience below to preview moments from ACES across technical
                workshops, flagship nights, and student-led celebrations.
              </p>
            </div>
          </div>

          {/* Interactive Photo + Numbered List */}
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
            {/* Left rounded image card with frosted caption (sec_012) */}
            <div className="lg:col-span-5">
              <div className="theme-divider relative aspect-[4/3.6] overflow-hidden rounded-[1.75rem] border bg-[#141513] shadow-[0_24px_55px_rgba(20,21,19,0.16)]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentExp.image}
                    src={currentExp.image}
                    alt={currentExp.title}
                    initial={{ opacity: 0.2, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.45, ease }}
                    className="h-full w-full object-cover object-center"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141513]/55 via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/20 bg-[#141513]/60 p-5 text-white backdrop-blur-lg">
                  <div className="text-[10px] font-bold tracking-[0.16em] text-[#e5d1a4] uppercase">
                    {currentExp.num} · Featured Highlight
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-white/92">
                    {currentExp.caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Right interactive numbered list */}
            <div className="theme-divider divide-y divide-[var(--aces-border)] border-t border-b lg:col-span-7">
              {EXPERIENCE_LIST.map((item, idx) => {
                const isActive = idx === activeExp;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onMouseEnter={() => setActiveExp(idx)}
                    onFocus={() => setActiveExp(idx)}
                    onClick={() => handleExpClick(item.action)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors sm:py-6"
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-mono text-xs font-bold transition-colors ${
                          isActive ? 'theme-gold-text' : 'theme-subtle'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={`font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight transition-all duration-300 sm:text-3xl ${
                          isActive
                            ? 'theme-ink translate-x-1.5'
                            : 'theme-muted group-hover:theme-ink group-hover:translate-x-1'
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isActive
                          ? 'bg-[#c3a160] text-white shadow-[0_6px_20px_rgba(195,161,96,0.35)]'
                          : 'theme-filter-inactive group-hover:bg-[#c3a160] group-hover:text-white'
                      }`}
                    >
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Part C: Antra 4-Column Stats Counter Strip (sec_013) */}
          <div className="theme-divider mt-20 grid gap-8 border-t pt-14 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease }}
              >
                <div className="theme-ink font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {stat.num}
                  <span className="text-[#c3a160]">+</span>
                </div>
                <div className="theme-hr mt-4 h-px" />
                <div className="theme-ink mt-4 font-[family-name:var(--font-display)] text-base font-bold">
                  {stat.label}
                </div>
                <p className="theme-muted mt-1.5 text-[13px] leading-relaxed">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
