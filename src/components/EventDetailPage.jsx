import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import DiscoBall from './DiscoBall';
import DigitalPassCard from './DigitalPassCard';
import AarambhIgnitionIntro, { AarambhEmberDrift } from './AarambhIgnitionIntro';
import RotatingText from './RotatingText';
import SpecularButton from './SpecularButton';
import { authorizedRegistrationFetch } from '../utils/apiAuth';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MapPin,
  Sparkles,
  CheckCircle2,
  Palette,
  Gamepad2,
  Code2,
  Cpu,
  Disc3,
  Camera,
  Clapperboard,
  Compass,
  Briefcase,
  Ticket,
  Loader2,
  ShieldCheck,
  X,
} from 'lucide-react';

const AARAMBH_COMPETITIONS = [
  {
    id: 'KALAKRITI',
    selectValue: 'KALAKRITI - Painting Competition',
    title: 'KALAKRITI',
    subtitle: 'Painting Competition',
    participation: 'Solo entry only',
    accent: '#fb7185',
    icon: Palette,
    gradient: 'from-rose-500/25 via-amber-500/15 to-slate-950',
    border: 'border-rose-400/40',
    badge: 'text-rose-300 bg-rose-500/15 border-rose-400/35',
    description:
      'KALAKRITI is AARAMBH’s live art arena. Create an original canvas piece, respond to the announced theme, and let composition, technique, and visual storytelling speak for you. Bring your own point of view; the finished work will be presented for judging.',
    details: 'Individual canvas · theme announced at the event',
  },
  {
    id: 'KURUKSHETRA',
    selectValue: 'KURUKSHETRA - Gaming Competition',
    title: 'KURUKSHETRA',
    subtitle: 'Gaming Competition',
    accent: '#a78bfa',
    participation: 'Solo · Duo (2 players) · Trio (3 players) · Quad (4 players)',
    icon: Gamepad2,
    gradient: 'from-fuchsia-500/25 via-purple-600/15 to-slate-950',
    border: 'border-fuchsia-400/40',
    badge: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/35',
    description:
      'KURUKSHETRA turns the gaming floor into a focused esports arena. Players compete through organized rounds where quick reactions, calm decision-making, and smart teamwork carry each match toward the final bracket.',
    details: 'Solo & Squad Brackets · Knockout & Grand Finals',
  },
  {
    id: 'NRITYA',
    selectValue: 'NRITYA - Dancing Competition',
    title: 'NRITYA',
    subtitle: 'Dancing Competition',
    accent: '#f59e0b',
    participation: 'Solo · Duo (2 dancers) · Trio (3 dancers) · Quad (4 dancers)',
    icon: DancingFigure,
    gradient: 'from-amber-400/25 via-orange-500/15 to-slate-950',
    border: 'border-amber-400/40',
    badge: 'text-amber-300 bg-amber-500/15 border-amber-400/35',
    description:
      'NRITYA brings the main stage to life with performances across classical, hip-hop, contemporary, and fusion styles. Shape a clear concept, build a routine around the music, and perform for the live audience under the AARAMBH lights.',
    details: 'Solo, Duet & Group Crews · Stage Lighting & Live Audio',
  },
  {
    id: 'KALPA',
    selectValue: 'KALPA - Hackathon',
    title: 'KALPA',
    subtitle: 'Hackathon',
    accent: '#22d3ee',
    participation: 'Solo · Duo (2 builders) · Trio (3 builders) · Quad (4 builders)',
    icon: Code2,
    gradient: 'from-cyan-400/25 via-sky-500/15 to-slate-950',
    border: 'border-cyan-400/40',
    badge: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/35',
    description:
      'KALPA is a timed build-and-pitch challenge. Choose a real problem, plan a practical solution, develop a working software prototype, and explain the idea to mentors and judges. The review considers usefulness, execution, and how clearly the team presents its work.',
    details: 'Teams of 2–4 · Problem Statements · Mentor & Jury Pitch',
  },
  {
    id: 'YANTRA',
    selectValue: 'YANTRA - Hardware Model Exhibition',
    title: 'YANTRA',
    subtitle: 'Hardware Model Exhibition',
    accent: '#34d399',
    participation: 'Solo · Duo (2 makers) · Trio (3 makers) · Quad (4 makers)',
    icon: Cpu,
    gradient: 'from-emerald-400/25 via-teal-500/15 to-slate-950',
    border: 'border-emerald-400/40',
    badge: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/35',
    description:
      'YANTRA is the hardware and physical-computing showcase. Present an IoT prototype, robot, embedded system, or engineered model, then walk visitors and judges through its design, components, and a live demonstration of what it can do.',
    details: 'Live Demo Booths · Working Circuit & Model Judging',
  },
  {
    id: 'DRISHTI',
    selectValue: 'DRISHTI - Photography Competition',
    title: 'DRISHTI',
    subtitle: 'Mobile Photography & Visual Storytelling',
    accent: '#38bdf8',
    participation: 'Solo participation only',
    icon: Camera,
    gradient: 'from-sky-500/25 via-indigo-500/15 to-slate-950',
    border: 'border-sky-400/40',
    badge: 'text-sky-300 bg-sky-500/15 border-sky-400/35',
    description: 'DRISHTI is a solo photography challenge. Use your own phone or camera to capture an original image around the event prompt. Then present the photograph and explain the moment, idea, or feeling behind the click. Judges will look at composition, clarity, and how well the image communicates its meaning.',
    details: 'One original photo · captured on your own device · explain the story behind the click',
  },
  {
    id: 'DRISHYA',
    selectValue: 'DRISHYA - Short Film Making Competition',
    title: 'DRISHYA',
    subtitle: 'Short Film Making Competition',
    accent: '#fb923c',
    participation: 'Solo · Duo (2 participants) · Trio (maximum 3 participants)',
    icon: Clapperboard,
    gradient: 'from-orange-500/25 via-rose-500/15 to-slate-950',
    border: 'border-orange-400/40',
    badge: 'text-orange-300 bg-orange-500/15 border-orange-400/35',
    description: 'DRISHYA is a short-film storytelling challenge. Create and edit a concise original film using your own devices, then introduce the work and explain its idea, choices, and message. Entries are judged on storytelling, visual craft, sound, and how clearly the film leaves its meaning with the audience.',
    details: 'Original short film · device-based production · screening and creator explanation',
  },
  {
    id: 'CHAKRAVYUH',
    selectValue: 'CHAKRAVYUH - Code & Clue Hunt',
    title: 'CHAKRAVYUH',
    subtitle: 'Code & Clue Hunt',
    accent: '#14b8a6',
    participation: 'Duo (2 participants) · Trio (3 participants) · Quad (4 participants)',
    icon: Compass,
    gradient: 'from-teal-500/25 via-cyan-600/15 to-slate-950',
    border: 'border-teal-400/40',
    badge: 'text-teal-300 bg-teal-500/15 border-teal-400/35',
    description:
      'CHAKRAVYUH is a team clue-and-code hunt across campus spots. At each spot, your team receives a clue and a coding challenge — solve the code to unlock the clue for the next spot. The team that cracks every code and clue and reaches the final spot first wins CHAKRAVYUH.',
    details: 'Multi-spot trail · solve code at each spot · race to the final checkpoint',
  },
  {
    id: 'VIJAYPATH',
    selectValue: 'VIJAYPATH - Placement Preparation Series',
    title: 'VIJAYPATH',
    subtitle: 'Placement Preparation Series',
    accent: '#eab308',
    participation: 'Solo entry only',
    icon: Briefcase,
    gradient: 'from-yellow-500/25 via-amber-600/15 to-slate-950',
    border: 'border-yellow-400/40',
    badge: 'text-yellow-300 bg-yellow-500/15 border-yellow-400/35',
    description:
      'VIJAYPATH is a solo placement preparation series designed to get you ready for upcoming company drives. Experience the complete hiring journey step by step — clearing the Aptitude Test, Group Discussion (GD) round, Coding round, and the final Interview round.',
    details: 'Aptitude · Group Discussion (GD) · Coding Round · Final Interview',
  },
];

function hexToRgbTuple(hex) {
  const clean = String(hex || '').replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return '56, 189, 248';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

function getEntryModes(competition) {
  if (competition?.id === 'KALAKRITI' || competition?.id === 'DRISHTI' || competition?.id === 'VIJAYPATH') return ['Solo Entry'];
  if (['KURUKSHETRA', 'KALPA', 'NRITYA', 'YANTRA'].includes(competition?.id)) {
    return ['Solo Entry', 'Duo (2 participants)', 'Trio (3 participants)', 'Quad (4 participants)'];
  }
  if (competition?.id === 'DRISHYA') return ['Solo Entry', 'Duo (2 participants)', 'Trio (3 participants)'];
  if (competition?.id === 'CHAKRAVYUH') return ['Duo (2 participants)', 'Trio (3 participants)', 'Quad (4 participants)'];
  return ['Solo Entry', 'Duo (2 participants)', 'Quad (4 participants)'];
}

function getParticipantCount(mode) {
  if (mode?.startsWith('Duo')) return 2;
  if (mode?.startsWith('Trio')) return 3;
  if (mode?.startsWith('Quad')) return 4;
  return 1;
}

function DancingFigure({ className }) {
  return (
    <svg viewBox="0 0 240 300" fill="none" className={className} aria-hidden="true">
      <circle cx="124" cy="35" r="20" fill="currentColor" />
      <path d="M112 62c-16 7-26 24-24 43l5 43 38 4 15-42 23-42-17-10-23 32-11-28-6 0Z" fill="currentColor" opacity=".9" />
      <path d="m102 73-39-27-26-4m74 38 29-43 34-18" stroke="currentColor" strokeWidth="13" strokeLinecap="round" />
      <path d="m98 147-27 61-42 29m104-60 31 50 42 12" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 241h-7m194-2 12 4" stroke="currentColor" strokeWidth="11" strokeLinecap="round" />
      <path d="M52 94c-18 14-27 32-25 53m137-88c21 3 37 13 49 31" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".45" />
    </svg>
  );
}

const BRANCH_OPTIONS = [
  'Computer Engineering (CE)',
  'Computer Science & Engineering (CSE)',
  'Information Technology (IT)',
  'AI & Data Science (AIDS)',
  'Other Engineering Branch',
];

const YEAR_OPTIONS = ['First Year (FE)', 'Second Year (SE)', 'Third Year (TE)', 'Final Year (BE)'];

function EventAtmosphere({ isAarambh }) {
  const reduceMotion = useReducedMotion();
  const sparks = Array.from({ length: 18 }, (_, index) => index);

  if (isAarambh) {
    return (
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
        <div className="arch-grid-dark absolute inset-0 opacity-65" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_12%,rgba(217,130,43,0.08),transparent_46%),radial-gradient(ellipse_at_18%_88%,rgba(180,83,9,0.07),transparent_42%)]" />
        {sparks.slice(0, 10).map((spark) => (
          <motion.span
            key={spark}
            className={`absolute rounded-full ${
              spark % 3 === 0
                ? 'h-1 w-1.5 bg-stone-300/25'
                : 'h-1 w-1 bg-amber-300/55 shadow-[0_0_8px_rgba(245,158,11,0.5)]'
            }`}
            style={{ left: `${(spark * 29 + 6) % 94}%`, bottom: '-10px' }}
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [0, -(380 + (spark % 4) * 120)],
                    x: [0, (spark % 2 === 0 ? 1 : -1) * 24, 0],
                    opacity: [0, 0.55, 0],
                  }
            }
            transition={{
              duration: 6 + (spark % 4) * 1.1,
              delay: spark * 0.4,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_34%,rgba(217,70,239,0.13),transparent_35%),radial-gradient(ellipse_at_26%_62%,rgba(56,189,248,0.1),transparent_38%)]" />
      <motion.div
        className="absolute -top-[18vh] left-[18%] h-[135vh] w-[24vw] min-w-32 bg-gradient-to-b from-fuchsia-200/20 via-purple-400/8 to-transparent blur-xl"
        style={{ clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)', transformOrigin: 'top center' }}
        animate={reduceMotion ? undefined : { rotate: [14, -12, 14], opacity: [0.12, 0.34, 0.12] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -top-[14vh] right-[16%] h-[125vh] w-[20vw] min-w-28 bg-gradient-to-b from-cyan-100/20 via-sky-300/8 to-transparent blur-xl"
        style={{ clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)', transformOrigin: 'top center' }}
        animate={reduceMotion ? undefined : { rotate: [-12, 15, -12], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      {sparks.map((spark) => (
        <motion.span
          key={spark}
          className={`absolute rounded-full blur-[1px] ${spark % 3 === 0 ? 'h-2 w-2 bg-fuchsia-200 shadow-[0_0_20px_rgba(232,121,249,0.95)]' : 'h-1 w-1 bg-cyan-100 shadow-[0_0_15px_rgba(103,232,249,0.9)]'}`}
          style={{ left: `${(spark * 37 + 9) % 100}%`, top: `${(spark * 23 + 8) % 100}%` }}
          animate={reduceMotion ? undefined : { x: [0, 42 - (spark % 4) * 20, 0], y: [0, -38 - (spark % 5) * 12, 0], opacity: [0.15, 0.95, 0.15], scale: [0.6, 1.25, 0.6] }}
          transition={{ duration: 3.2 + (spark % 6) * 0.5, delay: spark * 0.12, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

function AarambhIntro({ isOpen, onEnter }) {
  return <AarambhIgnitionIntro isOpen={isOpen} onEnter={onEnter} />;
}

function DiscoStageHeader({ event }) {
  const eqBars = [0.6, 1, 0.45, 0.85, 0.5, 0.95, 0.4, 0.8, 0.65, 1, 0.55, 0.9];
  const reduceMotion = useReducedMotion();

  return (
    <div className="freshers-stage relative overflow-hidden rounded-3xl border border-fuchsia-400/35 bg-[#070414] p-8 sm:p-12">
      {/* Sweeping Disco Spotlight Beams */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-beam-left absolute -top-10 left-1/2 h-[540px] w-44 -translate-x-1/2 bg-gradient-to-b from-amber-100/25 via-rose-200/10 to-transparent blur-xl"
          style={{ clipPath: 'polygon(40% 0%, 60% 0%, 100% 100%, 0% 100%)' }}
        />
        <div
          className="animate-beam-right absolute -top-10 left-1/2 h-[540px] w-44 -translate-x-1/2 bg-gradient-to-b from-sky-100/25 via-slate-200/10 to-transparent blur-xl"
          style={{ clipPath: 'polygon(40% 0%, 60% 0%, 100% 100%, 0% 100%)' }}
        />
        {/* Floating Bokeh Orbs */}
        <motion.div
          animate={{ y: [0, -18, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 4.5, repeat: Infinity }}
          className="absolute top-12 left-14 h-20 w-20 rounded-full bg-amber-200/15 blur-2xl"
        />
        <motion.div
          animate={{ y: [0, 16, 0], opacity: [0.3, 0.75, 0.3] }}
          transition={{ duration: 5.2, repeat: Infinity }}
          className="absolute right-16 bottom-12 h-24 w-24 rounded-full bg-sky-200/15 blur-2xl"
        />
      </div>

      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/40 bg-fuchsia-500/15 px-4 py-1.5 font-mono text-xs font-bold tracking-[0.2em] text-fuchsia-200 uppercase">
            <Disc3 className="h-4 w-4 animate-spin text-fuchsia-300" />
            Official Welcome Celebration · Music, lights & a new-batch welcome
          </div>
          <h1 className="event-display mt-5 text-5xl leading-[0.95] text-white sm:text-7xl">
            {event.title}
          </h1>
          <p className="mt-3 font-[family-name:var(--font-event-display)] text-2xl italic text-fuchsia-100 sm:text-3xl">
            &ldquo;{event.tagline}&rdquo;
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {event.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-slate-200">
            <span className="inline-flex items-center gap-2 rounded-xl border border-fuchsia-400/30 bg-black/40 px-4 py-2">
              <Clock className="h-4 w-4 text-fuchsia-300" />
              {event.time_label}
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-black/40 px-4 py-2">
              <MapPin className="h-4 w-4 text-cyan-300" />
              {event.venue}
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl border border-amber-400/30 bg-black/40 px-4 py-2">
              <Sparkles className="h-4 w-4 text-amber-300" />
              Dress Code: {event.dress_code}
            </span>
          </div>

          {/* Animated Disco Equalizer */}
          <div className="mt-7 flex items-end gap-1.5">
            {eqBars.map((scale, i) => (
              <span
                key={i}
                className="h-8 w-1.5 origin-bottom rounded-full bg-gradient-to-t from-amber-500 via-rose-300 to-white"
                style={{
                  animation: reduceMotion ? 'none' : `equalizerBar ${0.65 + (i % 4) * 0.18}s ease-in-out infinite`,
                  animationDelay: `${i * 0.08}s`,
                  opacity: 0.65 + scale * 0.35,
                }}
              />
            ))}
            <span className="ml-3 font-mono text-[11px] tracking-widest text-fuchsia-300/90 uppercase">
              Disco Floor Active
            </span>
          </div>
        </div>

        {/* Spinning Mirror Disco Ball Rig */}
        <div className="flex flex-col items-center justify-center lg:col-span-4">
          <div className="h-12 w-[2px] bg-gradient-to-b from-slate-400 to-slate-100/70" />
          <div className="relative isolate">
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-20 -top-24 -bottom-12 bg-[linear-gradient(155deg,rgba(220,240,255,0.24),rgba(125,211,252,0.07)_48%,transparent_75%)] blur-[3px] [clip-path:polygon(8%_0%,19%_0%,69%_73%,55%_77%)]"
              animate={reduceMotion ? undefined : { rotate: [-5, 5, -5], opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-20 -top-16 -bottom-12 bg-[linear-gradient(205deg,rgba(251,207,232,0.23),rgba(244,114,182,0.06)_48%,transparent_75%)] blur-[4px] [clip-path:polygon(81%_0%,94%_0%,44%_77%,32%_73%)]"
              animate={reduceMotion ? undefined : { rotate: [4, -4, 4], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-48%] rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,255,255,0.12)_18deg,transparent_42deg,rgba(244,114,182,0.16)_78deg,transparent_112deg,rgba(103,232,249,0.18)_158deg,transparent_198deg,rgba(255,255,255,0.12)_238deg,transparent_280deg,rgba(251,191,36,0.13)_318deg,transparent_350deg)] blur-2xl"
              animate={reduceMotion ? undefined : { rotate: 360, opacity: [0.35, 0.8, 0.35] }}
              transition={{ rotate: { duration: 24, repeat: Infinity, ease: 'linear' }, opacity: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
            />
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-20%] rounded-full bg-cyan-100/20 blur-3xl"
              animate={reduceMotion ? undefined : { opacity: [0.32, 0.72, 0.32], scale: [0.94, 1.08, 0.94] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <DiscoBall />
            <div className="pointer-events-none absolute inset-[12%] z-10 overflow-hidden rounded-full">
              <motion.div
                aria-hidden="true"
                className="absolute -inset-y-8 left-0 w-[38%] -skew-x-[24deg] bg-gradient-to-r from-transparent via-white/45 to-cyan-100/10 blur-md"
                animate={reduceMotion ? undefined : { x: ['-140%', '360%'], opacity: [0, 0.85, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 0.5, ease: 'easeInOut' }}
              />
            </div>
            <div className="pointer-events-none absolute -bottom-3 left-1/2 h-6 w-40 -translate-x-1/2 rounded-full bg-sky-100/20 blur-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

function AarambhStageHeader({ event }) {
  return (
    <div className="aarambh-stage arch-grid-dark relative overflow-hidden rounded-[1.75rem] border border-amber-200/18 bg-[linear-gradient(155deg,#14110e_0%,#0d0b09_60%,#0a0807_100%)] p-8 text-white shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:p-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(ellipse_at_50%_100%,rgba(217,119,6,0.16),transparent_70%)]"
      />
      <AarambhEmberDrift count={12} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-2%] bottom-[-8%] select-none font-[family-name:var(--font-display)] font-extrabold leading-none tracking-[-0.04em] text-amber-100/[0.03]"
        style={{ fontSize: 'clamp(4.5rem, 15vw, 13rem)' }}
      >
        AARAMBH
      </div>

      <div className="relative z-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-amber-200/90 uppercase backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400/90" />
          ACES Annual Conclave · 9 Arenas
        </span>
        <h1
          className="aarambh-refined-text mt-5 max-w-full font-[family-name:var(--font-display)] leading-[0.98] font-extrabold tracking-[-0.035em] break-words"
          style={{ fontSize: 'clamp(2.5rem, 8.5vw, 4.8rem)' }}
        >
          {event.title}
        </h1>
        <p className="mt-3 font-[family-name:var(--font-serif-accent)] text-2xl italic text-amber-100/85 sm:text-3xl">
          &ldquo;{event.tagline}&rdquo;
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm font-medium text-stone-300 sm:text-base">
          <Sparkles className="h-4 w-4 shrink-0 text-amber-300" />
          <span>For the</span>
          <RotatingText
            texts={['artists', 'players', 'performers', 'builders', 'creators']}
            effect="slide"
            direction="up"
            highlight
            highlightColor="#d6ad55"
            staggerFrom="last"
            staggerDuration={0.025}
            splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1"
            rotationInterval={2200}
            mainClassName="inline-flex min-w-[6.8rem] align-middle font-bold"
          />
          <span>who make ideas happen.</span>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-stone-400 sm:text-base">
          {event.description}
        </p>

        <div className="mt-7 flex flex-wrap gap-3 text-xs font-medium text-stone-200">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-400/10 px-4 py-2 text-amber-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            Coming Soon
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-stone-300">
            <MapPin className="h-3.5 w-3.5 text-amber-300/85" />
            {event.venue}
          </span>
        </div>
      </div>
    </div>
  );
}

function CompetitionStageHeader({ competition, onBack, onRegister }) {
  const reduceMotion = useReducedMotion();
  const Icon = competition.icon;
  return (
    <motion.section
      key={competition.id}
      initial={{ opacity: 0, y: 20, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="arch-grid-dark relative isolate overflow-hidden rounded-[1.75rem] border border-amber-200/20 bg-[linear-gradient(155deg,#14110e_0%,#0c0a08_65%,#090807_100%)] p-6 text-white shadow-[0_24px_64px_rgba(0,0,0,0.52)] sm:p-10 lg:p-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_38%,rgba(217,155,67,0.14),transparent_48%)]"
      />
      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.25fr_.75fr] lg:gap-12">
        <div>
          <motion.button
            whileHover={reduceMotion ? undefined : { x: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            type="button"
            onClick={onBack}
            className="mb-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/18 bg-white/8 px-4 py-2 text-xs font-semibold text-white/90 transition hover:border-[#c3a160] hover:text-[#e5d1a4]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All AARAMBH arenas
          </motion.button>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c3a160]/40 bg-[#c3a160]/15 px-3.5 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#f0dcb1] uppercase">
            <Icon className="h-3.5 w-3.5 text-[#d7c090]" /> {competition.subtitle}
          </div>
          <h1
            className="gold-text-gradient-dark mt-5 max-w-full font-[family-name:var(--font-display)] leading-[0.95] font-extrabold tracking-[-0.03em] break-words"
            style={{ fontSize: 'clamp(2.2rem, 8vw, 5rem)' }}
          >
            {competition.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[#d4d1c9] sm:text-lg sm:leading-8">
            {competition.description}
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/12 bg-white/5 p-4">
              <div className="font-mono text-[10px] font-bold tracking-[0.17em] text-[#a6a39a] uppercase">
                The experience
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/90">{competition.details}</p>
            </div>
            <div className="rounded-2xl border border-[#c3a160]/35 bg-[#c3a160]/10 p-4">
              <div className="font-mono text-[10px] font-bold tracking-[0.17em] text-[#e5d1a4] uppercase">
                Entry format
              </div>
              <p className="mt-2 text-sm font-semibold text-white">{competition.participation}</p>
            </div>
          </div>
          <motion.button
            whileHover={reduceMotion ? undefined : { y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            type="button"
            onClick={onRegister}
            className="antra-btn-gold mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white"
          >
            Register for {competition.title} <Ticket className="h-4 w-4" />
          </motion.button>
        </div>

        <div className="relative mx-auto flex aspect-square w-full max-w-xs items-center justify-center lg:max-w-md">
          <motion.div
            aria-hidden="true"
            className="absolute inset-[10%] rounded-full border border-[#c3a160]/35 shadow-[0_0_60px_rgba(195,161,96,0.16)]"
            animate={reduceMotion ? undefined : { rotate: 360, scale: [0.97, 1.03, 0.97] }}
            transition={{ rotate: { duration: 32, repeat: Infinity, ease: 'linear' }, scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute inset-[22%] rounded-full border border-dashed border-[#d7c090]/40"
            animate={reduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          />
          {competition.id === 'NRITYA' ? (
            <motion.div
              className="relative z-10 h-[66%] w-[54%] text-[#e5d1a4]"
              animate={reduceMotion ? undefined : { rotate: [-6, 6, -3, 6], y: [0, -8, 4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <DancingFigure className="h-full w-full" />
            </motion.div>
          ) : (
            <motion.div
              className="relative z-10 flex h-[54%] w-[54%] items-center justify-center text-[#e5d1a4]"
              animate={reduceMotion ? undefined : { y: [0, -7, 0], scale: [0.98, 1.03, 0.98] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Icon className="h-full w-full" strokeWidth={0.85} />
            </motion.div>
          )}
        </div>
      </div>
    </motion.section>
  );
}

export default function EventDetailPage({ event, activeArenaId = null, onSelectArena, onBackToArenas, onBack, onRegistered }) {
  const isDisco = event.accent === 'disco';
  const isAarambh = event.id === 'aces-aarambh';
  const visibleCustomFields = (event.custom_fields || []).filter(
    (field) => !(event.id === 'aces-freshers-party' && field.name === 'refreshment_preference')
  );

  const [showAarambhIntro, setShowAarambhIntro] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [branch, setBranch] = useState(BRANCH_OPTIONS[0]);
  const [yearOfStudy, setYearOfStudy] = useState(YEAR_OPTIONS[0]);
  const [extraDetails, setExtraDetails] = useState({});
  const selectedCompetition = AARAMBH_COMPETITIONS.find(
    (competition) => competition.selectValue === extraDetails.competition
  );
  const activeFormAccent = isAarambh ? '#c3a160' : selectedCompetition?.accent || (isDisco ? '#e879f9' : '#c3a160');
  const activeFormAccentRgb = hexToRgbTuple(activeFormAccent);
  const reduceMotion = useReducedMotion();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(null);
  const [confirmationModalOpen, setConfirmationModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const defaults = {};
    visibleCustomFields.forEach((f) => {
      defaults[f.name] = f.type === 'select' && f.options?.length ? f.options[0] : '';
    });
    if (event.id === 'aces-aarambh') defaults.competition = '';
    setExtraDetails(defaults);
    setConfirmed(null);
    setConfirmationModalOpen(false);
    setError('');
    setShowAarambhIntro(event.id === 'aces-aarambh');
    const introTimer = event.id === 'aces-aarambh'
      ? window.setTimeout(() => setShowAarambhIntro(false), 5200)
      : undefined;
    return () => window.clearTimeout(introTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event.id]);

  useEffect(() => {
    if (!isAarambh) return;
    const arena = AARAMBH_COMPETITIONS.find((competition) => competition.id === activeArenaId);
    setExtraDetails((previous) => {
      const next = { ...previous, competition: arena?.selectValue || '' };
      if (arena) {
        const allowedModes = getEntryModes(arena);
        if (!allowedModes.includes(next.entry_mode)) next.entry_mode = allowedModes[0];
      } else {
        next.entry_mode = 'Solo Entry';
      }
      return next;
    });
  }, [activeArenaId, isAarambh]);

  const handleSelectAarambhCompetition = (comp) => {
    const allowedModes = getEntryModes(comp);
    setExtraDetails((previous) => {
      const next = {
        ...previous,
        competition: comp.selectValue,
        entry_mode: allowedModes.includes(previous.entry_mode) ? previous.entry_mode : allowedModes[0],
      };
      for (let number = 2; number <= 4; number += 1) {
        delete next[`participant_${number}_name`];
        delete next[`participant_${number}_roll_number`];
      }
      return next;
    });
    onSelectArena?.(comp.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToAarambhArenas = () => {
    if (onBackToArenas) {
      onBackToArenas();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setExtraDetails((previous) => ({ ...previous, competition: '', entry_mode: 'Solo Entry' }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEventFieldChange = (fieldName, value) => {
    setExtraDetails((previous) => {
      const next = { ...previous, [fieldName]: value };
      if (fieldName === 'competition') {
        const competition = AARAMBH_COMPETITIONS.find((item) => item.selectValue === value);
        const allowedModes = getEntryModes(competition);
        if (!allowedModes.includes(next.entry_mode)) next.entry_mode = allowedModes[0];
      }
      if (fieldName === 'entry_mode' || fieldName === 'competition') {
        delete next.participant_2_name;
        delete next.participant_2_roll_number;
        delete next.participant_3_name;
        delete next.participant_3_roll_number;
        delete next.participant_4_name;
        delete next.participant_4_roll_number;
      }
      return next;
    });
  };

  const participantCount = getParticipantCount(extraDetails.entry_mode);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await authorizedRegistrationFetch('/api/registrations', {
        method: 'POST',
        body: JSON.stringify({
          eventId: event.id,
          fullName,
          email,
          phone,
          rollNumber,
          branch,
          yearOfStudy,
          extraDetails,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Registration failed.');
        return;
      }
      const payload = { registration: data.registration, passToken: data.passToken };
      setConfirmed(payload);
      setConfirmationModalOpen(true);
      setFullName('');
      setEmail('');
      setPhone('');
      setRollNumber('');
      onRegistered?.(payload);
    } catch {
      setError('Unable to reach ACES registration server.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative z-10 mx-auto max-w-7xl px-4 pt-28 pb-24 sm:px-6 lg:px-8"
    >
      {/* Back Button */}
      <button
        type="button"
        onClick={onBack}
        className={`mb-6 inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
          isDisco
            ? 'border-slate-700/80 bg-slate-900/75 text-slate-200 hover:border-fuchsia-400/60 hover:text-fuchsia-200'
            : 'theme-filter-inactive shadow-sm hover:border-[#c3a160]'
        }`}
      >
        <ArrowLeft className="h-4 w-4" />
        {selectedCompetition ? 'Back to AARAMBH Arenas' : 'Back to ACES Home'}
      </button>

      {/* Dedicated Full-Page Themed Stage */}
      <EventAtmosphere isAarambh={isAarambh} competition={selectedCompetition} />
      <AarambhIntro isOpen={showAarambhIntro} onEnter={() => setShowAarambhIntro(false)} />
      {isDisco ? (
        <DiscoStageHeader event={event} />
      ) : selectedCompetition ? (
        <CompetitionStageHeader
          competition={selectedCompetition}
          onBack={handleBackToAarambhArenas}
          onRegister={() => document.getElementById('event-page-registration-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        />
      ) : (
        <AarambhStageHeader event={event} />
      )}

      {/* AARAMBH 9 Competitions Arena — Matched to Website Antra Theme */}
      {isAarambh && !selectedCompetition && (
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="antra-pill">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c3a160]" />
                9 Flagship Competitions
              </span>
              <h2 className="theme-ink mt-3 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-[-0.025em] sm:text-4xl">
                Choose Your <span className="gold-text-gradient">AARAMBH</span> Arena
              </h2>
            </div>
            <span className="theme-muted text-xs font-medium">
              Open a competition to read its brief and begin registration
            </span>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AARAMBH_COMPETITIONS.map((comp, idx) => {
              const Icon = comp.icon;
              const isSelected = extraDetails.competition === comp.selectValue;
              return (
                <motion.div
                  key={comp.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={reduceMotion ? undefined : { y: -5 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                  transition={{ delay: idx * 0.05, type: 'spring', stiffness: 280, damping: 24 }}
                  onClick={() => handleSelectAarambhCompetition(comp)}
                  onKeyDown={(keyboardEvent) => {
                    if (keyboardEvent.key === 'Enter' || keyboardEvent.key === ' ') {
                      keyboardEvent.preventDefault();
                      handleSelectAarambhCompetition(comp);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className="antra-card flex cursor-pointer flex-col justify-between rounded-[1.75rem] border p-6 transition-colors sm:p-7"
                  style={{
                    borderColor: `${comp.accent}55`,
                    boxShadow: isSelected ? `0 0 0 2px ${comp.accent}88` : undefined,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-bold tracking-wider uppercase"
                        style={{ color: comp.accent, borderColor: `${comp.accent}66`, backgroundColor: `${comp.accent}18` }}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {comp.subtitle}
                      </span>
                      <span className="font-mono text-xs font-bold" style={{ color: comp.accent }}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="theme-ink mt-5 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight sm:text-[1.7rem]">
                      {comp.title}
                    </h3>
                    <p className="theme-muted mt-2 text-[13.5px] leading-relaxed">
                      {comp.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="theme-divider-subtle theme-subtle border-t pt-3.5 font-mono text-[11px]">
                      {comp.details}
                    </div>
                    <div className="mt-3 flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold" style={{ color: comp.accent, borderColor: `${comp.accent}44`, backgroundColor: `${comp.accent}12` }}>
                      <span>{comp.participation}</span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white" style={{ backgroundColor: comp.accent }}>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.25} />
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Highlights + Embedded Full PostgreSQL Registration Section */}
      {(!isAarambh || selectedCompetition) ? (
      <div className={isAarambh ? 'mt-6' : 'mt-12 grid gap-8 lg:grid-cols-12'}>
        {!isAarambh && <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-5">
          <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
            Event Highlights
          </h3>
          <ul className="mt-5 space-y-3.5">
            {event.highlights?.slice(isDisco ? 1 : 0).map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-slate-200">
                <CheckCircle2
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isDisco ? 'text-fuchsia-400' : 'text-cyan-400'
                  }`}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

        </div>}

        {/* Embedded Registration Form */}
        <motion.div
          key={selectedCompetition?.id || event.id}
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          id="event-page-registration-form"
          style={{
            '--ev-accent': activeFormAccent,
            '--ev-accent-rgb': activeFormAccentRgb,
          }}
          className={`${isAarambh ? 'event-form-shell-light' : 'event-form-shell'} rounded-3xl border p-6 backdrop-blur-xl sm:p-8 ${isAarambh ? 'w-full' : 'lg:col-span-7'}`}
        >
          {confirmed ? (
            <DigitalPassCard
              registration={confirmed.registration}
              passToken={confirmed.passToken}
              onRegisterAnother={() => {
                setConfirmed(null);
                setConfirmationModalOpen(false);
              }}
            />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className={`flex flex-wrap items-end justify-between gap-3 border-b pb-5 ${isAarambh ? 'theme-divider' : 'border-white/10'}`}>
                <div>
                  <div
                    className={`font-mono text-[11px] font-bold tracking-[0.2em] uppercase ${isAarambh ? 'theme-gold-text' : ''}`}
                    style={isAarambh ? undefined : { color: activeFormAccent }}
                  >
                    {selectedCompetition ? `${selectedCompetition.subtitle} · Registration` : 'Official Registration'}
                  </div>
                  <h3 className={`mt-1.5 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight sm:text-[1.75rem] ${isAarambh ? 'theme-ink' : 'text-white'}`}>
                    Register for {selectedCompetition ? selectedCompetition.title : event.title}
                  </h3>
                  <p className={`mt-1 text-xs ${isAarambh ? 'theme-muted' : 'text-slate-400'}`}>
                    Enter your verified student details to receive an instant QR E-Pass.
                  </p>
                </div>
                {selectedCompetition && (
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase ${
                      isAarambh ? 'theme-chip' : ''
                    }`}
                    style={
                      isAarambh
                        ? undefined
                        : {
                            borderColor: `rgba(${activeFormAccentRgb}, 0.4)`,
                            backgroundColor: `rgba(${activeFormAccentRgb}, 0.1)`,
                            color: activeFormAccent,
                          }
                    }
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: isAarambh ? '#c3a160' : activeFormAccent }}
                    />
                    {selectedCompetition.title}
                  </span>
                )}
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-xl border px-4 py-3 text-xs font-medium ${
                    isAarambh
                      ? 'border-rose-300 bg-rose-50 text-rose-700'
                      : 'border-rose-500/40 bg-rose-500/12 text-rose-100'
                  }`}
                >
                  {error}
                </motion.div>
              )}

              <div>
                <div className={`mb-3 font-mono text-[10px] font-bold tracking-[0.2em] uppercase ${isAarambh ? 'theme-gold-text' : 'text-slate-400'}`}>
                  01 · Participant Details
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={isAarambh ? 'event-label-light' : 'event-label'}>
                      {isAarambh && selectedCompetition && participantCount > 1 ? 'Participant 1 full name *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className={isAarambh ? 'event-field-light' : 'event-field'}
                    />
                  </div>
                  <div>
                    <label className={isAarambh ? 'event-label-light' : 'event-label'}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@college.edu"
                      className={isAarambh ? 'event-field-light' : 'event-field'}
                    />
                  </div>
                  <div>
                    <label className={isAarambh ? 'event-label-light' : 'event-label'}>
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className={isAarambh ? 'event-field-light' : 'event-field'}
                    />
                  </div>
                  <div>
                    <label className={isAarambh ? 'event-label-light' : 'event-label'}>
                      {isAarambh && selectedCompetition && participantCount > 1 ? 'Participant 1 roll number / PRN *' : 'Roll No. / PRN *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={rollNumber}
                      onChange={(e) => setRollNumber(e.target.value)}
                      placeholder="e.g. CE2026-042"
                      className={`${isAarambh ? 'event-field-light' : 'event-field'} font-mono uppercase placeholder:font-sans placeholder:normal-case`}
                    />
                  </div>
                  <div>
                    <label className={isAarambh ? 'event-label-light' : 'event-label'}>
                      Branch *
                    </label>
                    <select
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      className={`${isAarambh ? 'event-field-light' : 'event-field'} cursor-pointer`}
                    >
                      {BRANCH_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={isAarambh ? 'event-label-light' : 'event-label'}>
                      Academic Year *
                    </label>
                    <select
                      value={yearOfStudy}
                      onChange={(e) => setYearOfStudy(e.target.value)}
                      className={`${isAarambh ? 'event-field-light' : 'event-field'} cursor-pointer`}
                    >
                      {YEAR_OPTIONS.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {visibleCustomFields.length > 0 && (
                <div
                  className={`space-y-4 rounded-2xl border p-4 sm:p-5 ${
                    isAarambh ? 'theme-chip' : ''
                  }`}
                  style={
                    isAarambh
                      ? undefined
                      : {
                          borderColor: `rgba(${activeFormAccentRgb}, 0.24)`,
                          backgroundColor: `rgba(${activeFormAccentRgb}, 0.055)`,
                        }
                  }
                >
                  <div
                    className={`font-mono text-[10px] font-bold tracking-[0.2em] uppercase ${isAarambh ? 'theme-gold-text' : ''}`}
                    style={isAarambh ? undefined : { color: activeFormAccent }}
                  >
                    02 · {selectedCompetition ? `${selectedCompetition.title} Preferences` : 'Event Preferences'}
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {visibleCustomFields.map((field) => {
                      const fieldOptions = field.name === 'entry_mode' && selectedCompetition
                        ? getEntryModes(selectedCompetition)
                        : field.options;
                      return (
                        <div
                          key={field.name}
                          className={visibleCustomFields.length === 1 || field.type === 'text' ? 'sm:col-span-2' : ''}
                        >
                          <label className={isAarambh ? 'event-label-light' : 'event-label'}>
                            {field.label} {field.required ? '*' : ''}
                          </label>
                          {field.type === 'select' ? (
                            <select
                              required={field.required}
                              value={extraDetails[field.name] || ''}
                              onChange={(e) => handleEventFieldChange(field.name, e.target.value)}
                              className={`${isAarambh ? 'event-field-light' : 'event-field'} cursor-pointer`}
                            >
                              {field.name === 'competition' && <option value="">Choose a competition</option>}
                              {fieldOptions?.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <input
                              type="text"
                              required={field.required}
                              value={extraDetails[field.name] || ''}
                              onChange={(e) => handleEventFieldChange(field.name, e.target.value)}
                              placeholder={field.placeholder || ''}
                              className={isAarambh ? 'event-field-light' : 'event-field'}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <AnimatePresence initial={false}>
                    {isAarambh && selectedCompetition && participantCount > 1 && (
                      <motion.div
                        key={`squad-${participantCount}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-4 border-t border-[#c3a160]/25 pt-4 sm:grid-cols-2">
                          {Array.from({ length: participantCount - 1 }, (_, index) => index + 2).map((participantNumber) => (
                            <fieldset
                              key={participantNumber}
                              className="antra-card-sub rounded-xl p-4"
                            >
                              <legend className="theme-gold-text px-1.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase">
                                Participant {participantNumber}
                              </legend>
                              <label className="event-label-light mt-1" htmlFor={`participant-${participantNumber}-name`}>Full name *</label>
                              <input
                                id={`participant-${participantNumber}-name`}
                                required
                                value={extraDetails[`participant_${participantNumber}_name`] || ''}
                                onChange={(changeEvent) => handleEventFieldChange(`participant_${participantNumber}_name`, changeEvent.target.value)}
                                className="event-field-light"
                                placeholder={`Participant ${participantNumber} name`}
                              />
                              <label className="event-label-light mt-3" htmlFor={`participant-${participantNumber}-roll`}>Roll number / PRN *</label>
                              <input
                                id={`participant-${participantNumber}-roll`}
                                required
                                value={extraDetails[`participant_${participantNumber}_roll_number`] || ''}
                                onChange={(changeEvent) => handleEventFieldChange(`participant_${participantNumber}_roll_number`, changeEvent.target.value)}
                                className="event-field-light font-mono uppercase placeholder:font-sans placeholder:normal-case"
                                placeholder="e.g. CE2026-043"
                              />
                            </fieldset>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              <div className={`flex flex-wrap items-center justify-between gap-4 border-t pt-5 ${isAarambh ? 'theme-divider' : 'border-white/10'}`}>
                <div className={`flex items-center gap-2 text-xs ${isAarambh ? 'theme-muted' : 'text-slate-300'}`}>
                  <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: isAarambh ? '#c3a160' : activeFormAccent }} />
                  <span>Instant verified pass saved &amp; emailed automatically</span>
                </div>
                {(isAarambh || event.id === 'aces-freshers-party') ? (
                  <SpecularButton
                    type="submit"
                    disabled={submitting}
                    size="md"
                    radius={999}
                    tint="#c5a65a"
                    tintOpacity={0.16}
                    textColor="#fffaf0"
                    lineColor="#f7d98a"
                    baseColor="#8c6d34"
                    intensity={1.15}
                    idleIntensity={0.32}
                    shineSize={12}
                    shineFade={38}
                    thickness={1.4}
                    glow={0.8}
                    followMouse
                    proximity={250}
                    className="min-w-[220px] px-6 py-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? <><Loader2 className="h-4 w-4 animate-spin" /><span>Registering...</span></> : <span>Complete Registration</span>}
                  </SpecularButton>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`${isAarambh ? 'antra-btn-gold text-white' : 'event-cta-btn'} inline-flex min-w-[200px] cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-60`}
                  >
                    {submitting ? <><Loader2 className="h-4 w-4 animate-spin" /><span>Registering...</span></> : <span>Complete Registration</span>}
                  </button>
                )}
              </div>
            </form>
          )}
        </motion.div>
      </div>
      ) : (
        <div className="antra-card theme-muted mt-8 rounded-2xl border-dashed border-[#c3a160]/50 px-5 py-4 text-sm font-medium">
          Choose an AARAMBH arena above. Its registration form will appear after you review the competition brief.
        </div>
      )}

      <AnimatePresence>
        {confirmationModalOpen && confirmed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setConfirmationModalOpen(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Registration confirmation"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(evt) => evt.stopPropagation()}
              className="registration-panel relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-emerald-400/40 p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setConfirmationModalOpen(false)}
                aria-label="Close confirmation modal"
                className="absolute top-5 right-5 rounded-full border border-slate-700 bg-slate-900/80 p-2 text-slate-300 transition hover:border-emerald-400/50 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <DigitalPassCard
                registration={confirmed.registration}
                passToken={confirmed.passToken}
                onRegisterAnother={() => {
                  setConfirmationModalOpen(false);
                  setConfirmed(null);
                }}
                onDone={() => setConfirmationModalOpen(false)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
