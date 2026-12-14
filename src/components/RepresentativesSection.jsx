import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Linkedin, Award, Shield, Users, ArrowUpRight, X, Quote, GraduationCap } from 'lucide-react';
import { EXECUTIVES, CORE_MEMBERS, CLUB_TEAMS, FACULTY_COORDINATOR } from '../data/teamData';

function MemberAvatar({ photo, name, size = 'lg', accent = 'cyan', onClick }) {
  const dims = size === 'lg' ? 'h-24 w-24' : 'h-16 w-16';
  const isChairperson = name === 'Sameer Mahato';
  const ringClass =
    accent === 'violet'
      ? 'border-fuchsia-400/40 from-fuchsia-500/20 to-slate-900'
      : 'border-cyan-400/45 from-cyan-500/20 to-slate-900';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open ${name}'s profile`}
      className={`group relative ${dims} shrink-0 cursor-pointer overflow-hidden rounded-2xl border ${ringClass} bg-gradient-to-br p-0.5 shadow-[0_0_24px_rgba(34,211,238,0.16)] transition duration-300 hover:scale-[1.04] hover:shadow-[0_0_30px_rgba(125,211,252,0.34)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200`}
    >
      <img
        src={photo}
        alt={name}
        className={`h-full w-full rounded-[14px] object-cover object-top transition duration-500 ${isChairperson ? 'origin-top scale-[1.08] group-hover:scale-[1.1]' : 'group-hover:scale-105'}`}
      />
    </button>
  );
}

function LinkedInButton({ href, label = 'LinkedIn' }) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-500/20 hover:text-white"
    >
      <Linkedin className="h-3.5 w-3.5 text-cyan-300" />
      <span>{label}</span>
      <ArrowUpRight className="h-3 w-3 opacity-75" />
    </a>
  );
}

export default function RepresentativesSection() {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedProfile, setSelectedProfile] = useState(null);

  useEffect(() => {
    if (!selectedProfile) return undefined;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProfile(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProfile]);

  if (!EXECUTIVES.length && !CORE_MEMBERS.length && !CLUB_TEAMS.length) return null;

  const showExecutives = activeTab === 'all' || activeTab === 'executives';
  const showCore = activeTab === 'all' || activeTab === 'core';
  const showTeams = activeTab === 'all' || activeTab === 'teams';

  return (
    <section id="representatives" className="relative z-10 py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.24em] text-cyan-300 uppercase">
              <Award className="h-3.5 w-3.5" />
              ACES Council 2026–27 · Catalyst for Growth
            </div>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Club Representatives
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Meet the Faculty Coordinator, Executive Council, Core Team, and the heads of every ACES wing.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Representatives' },
              { id: 'executives', label: 'Executive Council (5)' },
              { id: 'core', label: 'Core Team (5)' },
              { id: 'teams', label: 'Club Heads (9 Teams)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-cyan-300 to-sky-400 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.35)]'
                    : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-panel mt-10 flex flex-col items-center gap-5 rounded-3xl border border-cyan-400/25 p-6 text-center sm:flex-row sm:text-left"
        >
          <MemberAvatar
            photo={FACULTY_COORDINATOR.photo}
            name={FACULTY_COORDINATOR.name}
            size="lg"
            onClick={() => setSelectedProfile({ ...FACULTY_COORDINATOR, group: 'Faculty Coordinator' })}
          />
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-cyan-200 uppercase">
              <GraduationCap className="h-3.5 w-3.5" /> Faculty Coordinator
            </div>
            <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
              {FACULTY_COORDINATOR.name}
            </h3>
            <p className="mt-1 text-sm text-slate-400">{FACULTY_COORDINATOR.department}</p>
            <blockquote className="mt-3 max-w-2xl border-l-2 border-cyan-400/40 pl-3.5 font-[family-name:var(--font-serif-accent)] text-lg leading-relaxed italic text-slate-200">
              &ldquo;{FACULTY_COORDINATOR.quote}&rdquo;
            </blockquote>
          </div>
        </motion.article>

        {/* 1. EXECUTIVE COUNCIL (5) */}
        {showExecutives && (
          <div className="mt-14">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/10 text-cyan-300">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                    1. Executive Council
                  </h3>
                  <p className="text-xs text-slate-400">
                    Guiding vision, mentorship &amp; collective spirit
                  </p>
                </div>
              </div>
              <span className="hidden rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-semibold text-cyan-300 sm:inline-block">
                5 Executives
              </span>
            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {EXECUTIVES.map((member, idx) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="glass-panel glass-card-hover flex flex-col justify-between rounded-3xl border border-cyan-400/20 p-6"
                >
                  <div>
                    <div className="flex items-center gap-4">
                      <MemberAvatar
                        photo={member.photo}
                        name={member.name}
                        size="lg"
                        accent="cyan"
                        onClick={() => setSelectedProfile({ ...member, group: 'Executive Council' })}
                      />
                      <div className="min-w-0">
                        <span className="inline-block rounded-full border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-cyan-300 uppercase">
                          {member.role}
                        </span>
                        <h4 className="mt-2 truncate font-[family-name:var(--font-display)] text-lg font-bold text-white">
                          {member.name}
                        </h4>
                        <p className="text-xs text-slate-400">{member.badge}</p>
                      </div>
                    </div>

                    <blockquote className="mt-4 border-l-2 border-cyan-400/35 pl-3 font-[family-name:var(--font-serif-accent)] text-[16px] leading-relaxed italic text-slate-300">
                      &ldquo;{member.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4">
                    <span className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                      Catalyst for Growth
                    </span>
                    <LinkedInButton href={member.linkedin} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* 2. CORE TEAM (5) */}
        {showCore && (
          <div className="mt-16">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-fuchsia-400/35 bg-fuchsia-500/10 text-fuchsia-300">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                    2. Core Team
                  </h3>
                  <p className="text-xs text-slate-400">
                    The pillars driving unity, dedication &amp; student excellence
                  </p>
                </div>
              </div>
              <span className="hidden rounded-full border border-fuchsia-400/25 bg-fuchsia-500/10 px-3 py-1 font-mono text-xs font-semibold text-fuchsia-300 sm:inline-block">
                5 Core Members
              </span>
            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CORE_MEMBERS.map((member, idx) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="glass-panel glass-card-hover flex flex-col justify-between rounded-3xl border border-fuchsia-400/20 p-6"
                >
                  <div>
                    <div className="flex items-center gap-4">
                      <MemberAvatar
                        photo={member.photo}
                        name={member.name}
                        size="lg"
                        accent="violet"
                        onClick={() => setSelectedProfile({ ...member, group: 'Core Team' })}
                      />
                      <div className="min-w-0">
                        <span className="inline-block rounded-full border border-fuchsia-400/35 bg-fuchsia-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-fuchsia-300 uppercase">
                          {member.role}
                        </span>
                        <h4 className="mt-2 truncate font-[family-name:var(--font-display)] text-lg font-bold text-white">
                          {member.name}
                        </h4>
                        <p className="text-xs text-slate-400">{member.badge}</p>
                      </div>
                    </div>

                    <blockquote className="mt-4 border-l-2 border-fuchsia-400/35 pl-3 font-[family-name:var(--font-serif-accent)] text-[16px] leading-relaxed italic text-slate-300">
                      &ldquo;{member.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-5 flex items-center justify-end border-t border-slate-800/80 pt-4">
                    <LinkedInButton href={member.linkedin} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* 3. TEAM LEADERS (9 Teams × 2 Heads) */}
        {showTeams && (
          <div className="mt-16">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/10 text-cyan-300">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                    3. Club Heads (9 Wings · 18 Heads)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Each team co-led by 2 dedicated Team Heads inspiring collaboration &amp; success
                  </p>
                </div>
              </div>
              <span className="hidden rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-semibold text-cyan-300 sm:inline-block">
                9 Teams · 18 Heads
              </span>
            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-2">
              {CLUB_TEAMS.map((team, idx) => (
                <motion.div
                  key={team.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
                  className="glass-panel glass-card-hover rounded-3xl border border-slate-800/90 p-6"
                >
                  <div className="border-b border-slate-800/80 pb-4">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-300">
                      <span>TEAM {team.number}</span>
                      <span className="h-1 w-1 rounded-full bg-slate-600" />
                      <span className="text-slate-400">2 Team Heads</span>
                    </div>
                    <h4 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                      {team.name}
                    </h4>
                    <p className="mt-0.5 text-sm text-slate-400">
                      Two student heads
                    </p>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {team.heads.map((head) => (
                      <div
                        key={head.id}
                        className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-950/65 p-4 transition hover:border-cyan-400/40"
                      >
                        <div>
                          <div className="flex items-center gap-3">
                            <MemberAvatar
                              photo={head.photo}
                              name={head.name}
                              size="sm"
                              accent="cyan"
                              onClick={() => setSelectedProfile({ ...head, group: `${team.name} Team` })}
                            />
                            <div className="min-w-0">
                              <div className="truncate text-sm font-bold text-white">
                                {head.name}
                              </div>
                              <div className="truncate text-[11px] font-medium text-cyan-300/90">
                                {head.role}
                              </div>
                            </div>
                          </div>
                          <blockquote className="mt-3 border-l-2 border-cyan-400/30 pl-2.5 font-[family-name:var(--font-serif-accent)] text-[14px] leading-relaxed italic text-slate-300/90">
                            &ldquo;{head.quote}&rdquo;
                          </blockquote>
                        </div>

                        <div className="mt-3.5">
                          <LinkedInButton href={head.linkedin} />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProfile(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="representative-profile-title"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              onClick={(event) => event.stopPropagation()}
              className="glass-panel relative w-full max-w-2xl overflow-hidden rounded-3xl border border-cyan-300/25 p-6 shadow-[0_28px_90px_rgba(0,0,0,0.7)] sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelectedProfile(null)}
                aria-label="Close profile"
                className="absolute top-4 right-4 rounded-full border border-white/15 bg-black/30 p-2 text-slate-200 transition hover:border-amber-200/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
                <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-cyan-200/30 bg-slate-900 shadow-[0_0_32px_rgba(34,211,238,0.14)] sm:h-40 sm:w-40">
                  <img
                    src={selectedProfile.photo}
                    alt={selectedProfile.name}
                    className={`h-full w-full object-cover object-top ${selectedProfile.name === 'Sameer Mahato' ? 'origin-top scale-[1.06]' : ''}`}
                  />
                </div>
                <div className="pt-1">
                  <div className="text-[10px] font-semibold tracking-[0.2em] text-cyan-200/80 uppercase">
                    {selectedProfile.group}
                  </div>
                  <h3
                    id="representative-profile-title"
                    className="mt-2 font-[family-name:var(--font-serif-accent)] text-3xl leading-tight font-semibold text-white sm:text-4xl"
                  >
                    Hello, {selectedProfile.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-amber-100/90">
                    {selectedProfile.role}
                    {selectedProfile.department ? ` · ${selectedProfile.department}` : ''}
                  </p>
                  {selectedProfile.caption && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {selectedProfile.caption}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-7 border-t border-white/10 pt-6">
                <div className="flex items-start gap-3">
                  <Quote className="mt-1 h-5 w-5 shrink-0 text-amber-200/75" />
                  <div>
                    <blockquote className="font-[family-name:var(--font-serif-accent)] text-xl leading-relaxed italic text-slate-100 sm:text-2xl">
                      &ldquo;{selectedProfile.quote}&rdquo;
                    </blockquote>
                    <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-cyan-200/75 uppercase">
                      {selectedProfile.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
