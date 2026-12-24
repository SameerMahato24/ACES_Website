import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Linkedin,
  Award,
  Shield,
  Users,
  ArrowUpRight,
  X,
  GraduationCap,
  UserRound,
} from 'lucide-react';
import {
  EXECUTIVES,
  CORE_MEMBERS,
  CLUB_TEAMS,
  FACULTY_COORDINATOR,
} from '../data/teamData';

const ease = [0.22, 1, 0.36, 1];

function MemberAvatar({ photo, name, size = 'lg' }) {
  const dims = size === 'xl' ? 'h-28 w-28 sm:h-32 sm:w-32' : size === 'lg' ? 'h-24 w-24' : 'h-16 w-16';
  const isChairperson = name === 'Sameer Mahato';

  return (
    <div
      className={`group relative ${dims} shrink-0 overflow-hidden rounded-2xl border border-[#c3a160]/45 bg-[var(--aces-surface-soft)] p-0.5 shadow-sm`}
    >
      <img
        src={photo}
        alt={name}
        loading="lazy"
        className={`h-full w-full rounded-[14px] object-cover object-top transition duration-500 ${
          isChairperson
            ? 'origin-top scale-[1.08] group-hover:scale-[1.12]'
            : 'group-hover:scale-105'
        }`}
      />
    </div>
  );
}

function LinkedInButton({ href, label = 'LinkedIn' }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={(event) => event.stopPropagation()}
      className="theme-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition hover:border-[#c3a160] hover:bg-[#c3a160] hover:text-white"
    >
      <Linkedin className="h-3.5 w-3.5" />
      <span>{label}</span>
      <ArrowUpRight className="h-3 w-3 opacity-75" />
    </a>
  );
}

function SectionHeading({ number, icon: Icon, title, subtitle, countLabel }) {
  return (
    <div className="theme-divider flex flex-col gap-3 border-b pb-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <div className="theme-chip flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#c3a160] uppercase">
            Section {number}
          </div>
          <h3 className="theme-ink mt-0.5 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight sm:text-3xl">
            {title}
          </h3>
          <p className="theme-muted text-xs sm:text-sm">{subtitle}</p>
        </div>
      </div>
      <span className="theme-chip self-start rounded-full px-4 py-1.5 font-mono text-xs font-bold sm:self-center">
        {countLabel}
      </span>
    </div>
  );
}

function ProfileCard({ member, group, onSelect }) {
  return (
    <motion.article
      role="button"
      tabIndex={0}
      aria-label={`Open ${member.name}'s profile`}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect?.();
        }
      }}
      whileHover={{ y: -4 }}
      className="antra-card flex h-full cursor-pointer flex-col justify-between rounded-[1.75rem] p-6 transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c3a160]"
    >
      <div className="flex items-center gap-4">
        <MemberAvatar photo={member.photo} name={member.name} size="lg" />
        <div className="min-w-0">
          <span className="theme-chip inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider uppercase">
            {member.role}
          </span>
          <h4 className="theme-ink mt-2 truncate font-[family-name:var(--font-display)] text-lg font-extrabold">
            {member.name}
          </h4>
          <p className="theme-muted text-xs">{member.badge}</p>
        </div>
      </div>

      <div className="theme-divider-subtle mt-5 flex items-center justify-between border-t pt-4">
        <span className="theme-subtle font-mono text-[10px] font-semibold tracking-wider uppercase">
          {group}
        </span>
        <div className="flex items-center gap-2">
          {member.linkedin && <LinkedInButton href={member.linkedin} />}
          <ArrowUpRight className="h-3.5 w-3.5 text-[#c3a160]" />
        </div>
      </div>
    </motion.article>
  );
}

export default function RepresentativesSection() {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedProfile, setSelectedProfile] = useState(null);

  const openProfile = (member, group) => {
    setSelectedProfile({ ...member, group });
  };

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

  const showFaculty = activeTab === 'all' || activeTab === 'faculty';
  const showExecutives = activeTab === 'all' || activeTab === 'executives';
  const showCore = activeTab === 'all' || activeTab === 'core';
  const showTeams = activeTab === 'all' || activeTab === 'teams';

  return (
    <section
      id="representatives"
      className="theme-surface arch-grid-bg relative z-10 overflow-hidden border-t border-[var(--aces-border)] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f4c84a]/45 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="antra-pill">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c3a160]" />
              ACES Council 2026–27 · Catalyst for Growth
            </span>
            <h2 className="theme-ink mt-4 font-[family-name:var(--font-display)] text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] sm:text-5xl">
              Meet The <span className="gold-text-gradient">Representatives</span> Of ACES Council
            </h2>
            <p className="theme-muted mt-3 max-w-2xl text-sm leading-relaxed sm:text-base">
              Organized section-wise — beginning with our Faculty Co-ordinator, followed by the
              Executive Council, Core Team, and the Team Heads of every ACES wing.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Sections' },
              { id: 'faculty', label: 'Faculty Co-ordinator' },
              { id: 'executives', label: 'Executive Council (5)' },
              { id: 'core', label: 'Core Team (5)' },
              { id: 'teams', label: 'Team Heads (9 Teams)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                  activeTab === tab.id ? 'theme-filter-active' : 'theme-filter-inactive'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* SECTION 01: Faculty Co-ordinator */}
        {showFaculty && (
          <section aria-labelledby="section-faculty" className="mt-14">
            <div className="rounded-[2rem] border border-[var(--aces-border-subtle)] bg-[var(--aces-surface-soft)]/55 p-6 sm:p-8">
              <SectionHeading
                number="01"
                icon={GraduationCap}
                title="Faculty Co-ordinator"
                subtitle="Academic mentorship, department guidance & institutional leadership"
                countLabel="1 Faculty Mentor"
              />

              <motion.article
                id="section-faculty"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease }}
                role="button"
                tabIndex={0}
                aria-label={`Open ${FACULTY_COORDINATOR.name}'s profile`}
                onClick={() => openProfile(FACULTY_COORDINATOR, 'Faculty Co-ordinator')}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openProfile(FACULTY_COORDINATOR, 'Faculty Co-ordinator');
                  }
                }}
                className="antra-card mt-7 flex cursor-pointer flex-col items-center gap-6 rounded-[1.75rem] p-6 text-center sm:flex-row sm:p-8 sm:text-left"
              >
                <MemberAvatar
                  photo={FACULTY_COORDINATOR.photo}
                  name={FACULTY_COORDINATOR.name}
                  size="xl"
                />
                <div className="flex-1">
                  <div className="theme-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Faculty Co-ordinator
                  </div>
                  <h4 className="theme-ink mt-2.5 font-[family-name:var(--font-display)] text-2xl font-extrabold sm:text-3xl">
                    {FACULTY_COORDINATOR.name}
                  </h4>
                  <p className="theme-muted mt-1 text-sm font-medium">
                    {FACULTY_COORDINATOR.department}
                  </p>
                  {FACULTY_COORDINATOR.quote && (
                    <p className="theme-ink mt-3 max-w-2xl font-[family-name:var(--font-serif-accent)] text-lg italic sm:text-xl">
                      “{FACULTY_COORDINATOR.quote}”
                    </p>
                  )}
                </div>
                <div className="theme-divider hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border sm:flex">
                  <ArrowUpRight className="h-4 w-4 text-[#c3a160]" />
                </div>
              </motion.article>
            </div>
          </section>
        )}

        {/* SECTION 02: Executive Council */}
        {showExecutives && (
          <section aria-labelledby="section-executive" className="mt-12">
            <div className="rounded-[2rem] border border-[var(--aces-border-subtle)] bg-[var(--aces-surface-soft)]/55 p-6 sm:p-8">
              <SectionHeading
                number="02"
                icon={Award}
                title="Executive Council"
                subtitle="Guiding vision, mentorship, advisory excellence & collective spirit"
                countLabel="5 Executives"
              />

              <div id="section-executive" className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {EXECUTIVES.map((member, idx) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease }}
                  >
                    <ProfileCard
                      member={member}
                      group="Executive Council"
                      onSelect={() => openProfile(member, 'Executive Council')}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 03: Core Team */}
        {showCore && (
          <section aria-labelledby="section-core" className="mt-12">
            <div className="rounded-[2rem] border border-[var(--aces-border-subtle)] bg-[var(--aces-surface-soft)]/55 p-6 sm:p-8">
              <SectionHeading
                number="03"
                icon={Shield}
                title="Core Team"
                subtitle="The operational pillars driving unity, coordination & student excellence"
                countLabel="5 Core Members"
              />

              <div id="section-core" className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {CORE_MEMBERS.map((member, idx) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease }}
                  >
                    <ProfileCard
                      member={member}
                      group="Core Team"
                      onSelect={() => openProfile(member, 'Core Team')}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 04: Team Heads (Each Respective Team) */}
        {showTeams && (
          <section aria-labelledby="section-teams" className="mt-12">
            <div className="rounded-[2rem] border border-[var(--aces-border-subtle)] bg-[var(--aces-surface-soft)]/55 p-6 sm:p-8">
              <SectionHeading
                number="04"
                icon={Users}
                title="Team Heads"
                subtitle="Dedicated team heads co-leading each respective ACES wing"
                countLabel="9 Teams · 18 Heads"
              />

              <div id="section-teams" className="mt-8 space-y-6">
                {CLUB_TEAMS.map((team, idx) => (
                  <motion.div
                    key={team.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.45, delay: (idx % 3) * 0.05, ease }}
                    className="antra-card rounded-[1.75rem] p-6"
                  >
                    <div className="theme-divider-subtle flex flex-wrap items-center justify-between gap-2 border-b pb-4">
                      <div>
                        <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#c3a160]">
                          <span>TEAM {team.number}</span>
                          <span className="h-1 w-1 rounded-full bg-[#c3a160]/60" />
                          <span className="theme-muted font-medium">2 Team Heads</span>
                        </div>
                        <h4 className="theme-ink mt-1 font-[family-name:var(--font-display)] text-xl font-extrabold sm:text-2xl">
                          {team.name} Team
                        </h4>
                      </div>
                      <span className="theme-chip rounded-full px-3.5 py-1 text-[10px] font-bold uppercase">
                        Wing {team.number}
                      </span>
                    </div>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      {team.heads.map((head) => (
                        <motion.article
                          key={head.id}
                          role="button"
                          tabIndex={0}
                          aria-label={`Open ${head.name}'s profile`}
                          onClick={() => openProfile(head, `${team.name} Team`)}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                              event.preventDefault();
                              openProfile(head, `${team.name} Team`);
                            }
                          }}
                          whileHover={{ y: -3 }}
                          className="antra-card-sub flex cursor-pointer items-center justify-between gap-4 rounded-2xl p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3a160]"
                        >
                          <div className="flex min-w-0 items-center gap-3.5">
                            <MemberAvatar photo={head.photo} name={head.name} size="sm" />
                            <div className="min-w-0">
                              <div className="theme-ink truncate text-base font-bold">
                                {head.name}
                              </div>
                              <div className="theme-gold-text truncate text-xs font-semibold">
                                {head.role}
                              </div>
                              <div className="theme-subtle mt-0.5 font-mono text-[10px] tracking-wider uppercase">
                                {team.name} · Head
                              </div>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            {head.linkedin && <LinkedInButton href={head.linkedin} />}
                            <ArrowUpRight className="h-4 w-4 text-[#c3a160]" />
                          </div>
                        </motion.article>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Adaptive Profile Modal */}
      <AnimatePresence>
        {selectedProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProfile(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-[#060912]/78 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="representative-profile-title"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              onClick={(event) => event.stopPropagation()}
              className="relative my-auto w-full max-w-2xl overflow-hidden rounded-[2rem] border border-[#c3a160]/40 p-6 shadow-2xl sm:p-9"
              style={{ backgroundColor: 'var(--aces-surface)', color: 'var(--aces-ink)' }}
            >
              <button
                type="button"
                onClick={() => setSelectedProfile(null)}
                aria-label="Close profile"
                className="theme-filter-inactive absolute top-5 right-5 cursor-pointer rounded-full p-2 transition hover:border-[#c3a160] hover:bg-[#c3a160] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
                <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-[#c3a160]/40 bg-[var(--aces-surface-soft)] shadow-md sm:h-40 sm:w-40">
                  <img
                    src={selectedProfile.photo}
                    alt={selectedProfile.name}
                    className={`h-full w-full object-cover object-top ${
                      selectedProfile.name === 'Sameer Mahato' ? 'origin-top scale-[1.06]' : ''
                    }`}
                  />
                </div>

                <div className="pt-1">
                  <div className="theme-gold-text text-[10px] font-bold tracking-[0.2em] uppercase">
                    {selectedProfile.group}
                  </div>
                  <h3
                    id="representative-profile-title"
                    className="theme-ink mt-2 font-[family-name:var(--font-display)] text-2xl leading-tight font-extrabold sm:text-3xl"
                  >
                    {selectedProfile.name}
                  </h3>
                  <p className="theme-muted mt-1.5 text-sm font-semibold">
                    {selectedProfile.role}
                    {selectedProfile.department ? ` · ${selectedProfile.department}` : ''}
                  </p>
                  {selectedProfile.badge && (
                    <p className="theme-gold-text mt-1 text-xs font-medium">
                      {selectedProfile.badge}
                    </p>
                  )}
                  {selectedProfile.caption && (
                    <p className="theme-muted mt-3 text-sm leading-relaxed">
                      {selectedProfile.caption}
                    </p>
                  )}
                  {selectedProfile.linkedin && (
                    <div className="mt-4">
                      <LinkedInButton href={selectedProfile.linkedin} />
                    </div>
                  )}
                </div>
              </div>

              {selectedProfile.quote ? (
                <div className="theme-divider-subtle mt-7 border-t pt-6">
                  <blockquote className="theme-ink text-center font-[family-name:var(--font-serif-accent)] text-xl leading-relaxed italic sm:text-2xl">
                    “{selectedProfile.quote}”
                  </blockquote>
                </div>
              ) : (
                <div className="theme-divider-subtle theme-muted mt-7 border-t pt-6 text-sm">
                  <UserRound className="mb-2 h-5 w-5 text-[#c3a160]" />
                  Thank you for being a part of ACES.
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
