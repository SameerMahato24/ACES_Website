import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import DiscoBall from './DiscoBall';
import DigitalPassCard from './DigitalPassCard';
import { authorizedRegistrationFetch } from '../utils/apiAuth';
import {
  ArrowLeft,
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
  Flame,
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
    participation: 'Solo · Duo (2 players) · Quad (4 players)',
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
    participation: 'Solo · Duo (2 dancers) · Quad (4 dancers)',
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
    participation: 'Solo · Duo (2 builders) · Quad (4 builders)',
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
    participation: 'Solo · Duo (2 makers) · Quad (4 makers)',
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

function EventAtmosphere({ isAarambh, competition }) {
  const reduceMotion = useReducedMotion();
  const sparks = Array.from({ length: 18 }, (_, index) => index);
  const selectedTheme = competition && {
    KALAKRITI: {
      Icon: Palette,
      accent: '#fb7185',
      background: 'radial-gradient(ellipse at 18% 28%, rgba(244,63,94,.19), transparent 34%), radial-gradient(ellipse at 78% 24%, rgba(250,204,21,.15), transparent 34%), radial-gradient(ellipse at 70% 80%, rgba(45,212,191,.14), transparent 35%)',
    },
    KURUKSHETRA: {
      Icon: Gamepad2,
      accent: '#a78bfa',
      background: 'linear-gradient(rgba(129,140,248,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(129,140,248,.06) 1px, transparent 1px), radial-gradient(ellipse at 72% 36%, rgba(168,85,247,.2), transparent 38%), radial-gradient(ellipse at 22% 72%, rgba(34,211,238,.12), transparent 36%)',
    },
    NRITYA: {
      Icon: DancingFigure,
      accent: '#fb7185',
      background: 'radial-gradient(ellipse at 52% 38%, rgba(236,72,153,.18), transparent 34%), radial-gradient(ellipse at 18% 74%, rgba(251,146,60,.14), transparent 36%), radial-gradient(ellipse at 88% 74%, rgba(34,211,238,.13), transparent 35%)',
    },
    KALPA: {
      Icon: Code2,
      accent: '#22d3ee',
      background: 'linear-gradient(rgba(34,211,238,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,.045) 1px, transparent 1px), radial-gradient(ellipse at 75% 32%, rgba(6,182,212,.2), transparent 38%), radial-gradient(ellipse at 18% 78%, rgba(99,102,241,.14), transparent 35%)',
    },
    YANTRA: {
      Icon: Cpu,
      accent: '#34d399',
      background: 'linear-gradient(45deg, rgba(52,211,153,.04) 1px, transparent 1px), radial-gradient(ellipse at 76% 28%, rgba(16,185,129,.2), transparent 35%), radial-gradient(ellipse at 22% 76%, rgba(251,191,36,.14), transparent 36%)',
    },
    DRISHTI: {
      Icon: Camera,
      accent: '#38bdf8',
      background: 'radial-gradient(ellipse at 78% 24%, rgba(56,189,248,.2), transparent 34%), radial-gradient(ellipse at 25% 70%, rgba(251,191,36,.13), transparent 36%), linear-gradient(135deg, rgba(15,23,42,.2), rgba(2,6,23,.35))',
    },
    DRISHYA: {
      Icon: Clapperboard,
      accent: '#fb923c',
      background: 'linear-gradient(90deg, rgba(251,146,60,.045) 1px, transparent 1px), radial-gradient(ellipse at 70% 24%, rgba(249,115,22,.19), transparent 36%), radial-gradient(ellipse at 25% 78%, rgba(190,24,93,.14), transparent 36%)',
    },
    CHAKRAVYUH: {
      Icon: Compass,
      accent: '#14b8a6',
      background: 'linear-gradient(rgba(20,184,166,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(20,184,166,.05) 1px, transparent 1px), radial-gradient(ellipse at 74% 30%, rgba(20,184,166,.2), transparent 38%), radial-gradient(ellipse at 22% 76%, rgba(251,191,36,.12), transparent 36%)',
    },
    VIJAYPATH: {
      Icon: Briefcase,
      accent: '#eab308',
      background: 'linear-gradient(135deg, rgba(234,179,8,.045) 1px, transparent 1px), radial-gradient(ellipse at 76% 28%, rgba(234,179,8,.19), transparent 36%), radial-gradient(ellipse at 24% 74%, rgba(250,204,21,.1), transparent 36%)',
    },
  }[competition.id];

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {selectedTheme ? (
        <>
          <div className="absolute inset-0" style={{ backgroundImage: selectedTheme.background, backgroundSize: '46px 46px, 46px 46px, auto, auto' }} />
          <motion.div
            className="absolute top-[12%] right-[5%] flex h-[44vw] w-[44vw] items-center justify-center sm:top-[15%] sm:right-[12%] sm:h-[34vw] sm:w-[34vw]"
            animate={reduceMotion ? undefined : competition.id === 'NRITYA'
              ? { rotate: [-9, 8, -5, 9], y: [0, -16, 4, 0], scale: [0.94, 1.04, 0.98] }
              : { rotate: [0, 7, -4, 0], scale: [0.96, 1.04, 0.96], opacity: [0.045, 0.13, 0.045] }}
            transition={{ duration: competition.id === 'NRITYA' ? 4.8 : 8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ color: selectedTheme.accent, filter: `drop-shadow(0 0 42px ${selectedTheme.accent})` }}
          >
            <selectedTheme.Icon className="h-full w-full" strokeWidth={0.55} />
          </motion.div>
          {competition.id === 'DRISHTI' && (
            <motion.div
              className="absolute top-[25%] right-[14%] h-52 w-52 rounded-full border border-sky-200/20 sm:top-[24%] sm:right-[21%] sm:h-72 sm:w-72"
              animate={reduceMotion ? undefined : { scale: [0.86, 1.1, 0.86], opacity: [0.12, 0.44, 0.12] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-100 shadow-[0_0_20px_rgba(186,230,253,.9)]" />
              <span className="absolute inset-[18%] rounded-full border border-sky-200/15" />
            </motion.div>
          )}
          {competition.id === 'DRISHYA' && (
            <motion.div
              className="absolute top-[30%] right-[12%] h-56 w-72 rounded-3xl border border-orange-200/15 sm:top-[30%] sm:right-[17%] sm:h-72 sm:w-96"
              animate={reduceMotion ? undefined : { opacity: [0.08, 0.3, 0.08], scale: [0.98, 1.02, 0.98] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="absolute inset-3 rounded-2xl border border-dashed border-orange-200/15" />
              <span className="absolute top-1/2 left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-100/70 shadow-[0_0_20px_rgba(253,186,116,.9)]" />
              <span className="absolute -bottom-3 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-orange-200/50 to-transparent" />
            </motion.div>
          )}
          {sparks.slice(0, 14).map((spark) => (
            <motion.span
              key={spark}
              className="absolute h-1.5 w-1.5 rounded-full"
              style={{ left: `${(spark * 31 + 6) % 100}%`, top: `${(spark * 19 + 7) % 100}%`, backgroundColor: selectedTheme.accent, boxShadow: `0 0 18px ${selectedTheme.accent}` }}
              animate={reduceMotion ? undefined : { x: [0, (spark % 2 ? 24 : -24), 0], y: [12, -50 - (spark % 5) * 15, 12], opacity: [0, 0.9, 0], scale: [0.6, 1.3, 0.6] }}
              transition={{ duration: 3.4 + (spark % 5) * 0.4, delay: spark * 0.17, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </>
      ) : isAarambh ? (
        <>
          <motion.div
            className="absolute top-[18%] right-[8%] text-orange-300/20 sm:right-[14%]"
            animate={reduceMotion ? undefined : { y: [0, -12, 0], scale: [0.94, 1.08, 0.94], opacity: [0.32, 0.7, 0.32] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Flame className="h-32 w-32 drop-shadow-[0_0_35px_rgba(251,146,60,0.9)] sm:h-48 sm:w-48" strokeWidth={1.2} />
          </motion.div>
          <div className="absolute top-[22%] right-[8%] h-44 w-44 rounded-full bg-orange-500/10 blur-[90px] sm:right-[14%] sm:h-64 sm:w-64" />
          {sparks.slice(0, 10).map((spark) => (
            <motion.span
              key={spark}
              className="absolute h-1 w-1 rounded-full bg-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.9)]"
              style={{ left: `${55 + ((spark * 17) % 39)}%`, top: `${34 + ((spark * 11) % 48)}%` }}
              animate={reduceMotion ? undefined : { y: [20, -90 - (spark % 4) * 18], x: [0, (spark % 2 ? 1 : -1) * 18], opacity: [0, 0.9, 0] }}
              transition={{ duration: 2.4 + (spark % 4) * 0.45, delay: spark * 0.23, repeat: Infinity, ease: 'easeOut' }}
            />
          ))}
        </>
      ) : (
        <>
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
        </>
      )}
    </div>
  );
}

function AarambhIntro({ isOpen, onEnter }) {
  const reduceMotion = useReducedMotion();
  const embers = Array.from({ length: 12 }, (_, index) => index);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="ACES AARAMBH festival introduction"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.55 } }}
          className="fixed inset-0 z-[70] flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#030712]/95 px-4 text-center backdrop-blur-xl sm:px-6"
        >
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_70%,rgba(249,115,22,0.18),transparent_38%),radial-gradient(ellipse_at_50%_30%,rgba(34,211,238,0.14),transparent_42%)]"
            animate={reduceMotion ? undefined : { opacity: [0.5, 1, 0.55] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-orange-200/80 to-transparent shadow-[0_0_35px_rgba(251,146,60,.9)]" />
          {embers.map((ember) => (
            <motion.span
              key={ember}
              aria-hidden="true"
              className="absolute bottom-[15%] h-1.5 w-1.5 rounded-full bg-amber-200 shadow-[0_0_16px_rgba(251,191,36,.95)]"
              style={{ left: `${8 + ((ember * 37) % 84)}%` }}
              animate={reduceMotion ? undefined : { y: [0, '-75vh'], opacity: [0, 1, 0], scale: [0.5, 1.2, 0.4] }}
              transition={{ duration: 1.8 + (ember % 4) * 0.35, delay: ember * 0.08, repeat: Infinity, ease: 'easeOut' }}
            />
          ))}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.94, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: reduceMotion ? 0.01 : 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-full flex-col items-center px-2"
          >
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -8, 0], scale: [0.94, 1.06, 0.94] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="mb-5 text-orange-300 drop-shadow-[0_0_38px_rgba(251,146,60,.85)]"
            >
              <Flame className="h-14 w-14 sm:h-20 sm:w-20" strokeWidth={1.1} />
            </motion.div>
            <p className="font-mono text-[10px] font-semibold tracking-[0.34em] text-cyan-100/75 uppercase sm:text-xs sm:tracking-[0.42em]">ACES presents</p>
            <h2
              className="mt-3 max-w-full whitespace-nowrap font-[family-name:var(--font-display)] leading-none font-extrabold tracking-[0.05em] text-white sm:tracking-[0.1em]"
              style={{ fontSize: 'clamp(1.85rem, 9.2vw, 6rem)' }}
            >
              AARAMBH
            </h2>
            <p className="mt-4 font-[family-name:var(--font-serif-accent)] text-xl italic tracking-wide text-amber-100 sm:text-2xl">Where ideas ignite</p>
            <button
              type="button"
              onClick={onEnter}
              className="mt-9 rounded-full border border-amber-200/40 bg-amber-300/10 px-6 py-3 font-mono text-[10px] font-bold tracking-[0.2em] text-amber-50 uppercase transition hover:bg-amber-300/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
            >
              Enter the festival
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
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
    <div className="aarambh-stage relative overflow-hidden rounded-3xl border border-cyan-400/35 bg-[#040b1d] p-8 sm:p-12">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(34,211,238,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.16) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute top-8 right-8 hidden items-center gap-3 rounded-full border border-orange-300/20 bg-orange-950/25 px-4 py-2 text-orange-100/80 shadow-[0_0_55px_rgba(249,115,22,0.22)] sm:flex">
        <Flame className="h-7 w-7 animate-pulse text-orange-300 drop-shadow-[0_0_18px_rgba(251,146,60,0.95)]" />
        <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase">The ignition begins</span>
      </div>

      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-4 py-1.5 font-mono text-xs font-bold tracking-[0.22em] text-cyan-200 uppercase">
          <Sparkles className="h-4 w-4 text-cyan-300" />
          ACES Annual Mega Festival · 9 Flagship Arenas
        </div>
        <h1
          className="event-display mt-5 max-w-full leading-[0.95] break-words text-white"
          style={{ fontSize: 'clamp(2.35rem, 10vw, 4.5rem)' }}
        >
          {event.title}
        </h1>
        <p className="mt-3 font-[family-name:var(--font-event-display)] text-2xl italic text-cyan-100 sm:text-3xl">
          &ldquo;{event.tagline}&rdquo;
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {event.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-slate-200">
          <span className="inline-flex items-center gap-2 rounded-xl border border-amber-400/30 bg-black/40 px-4 py-2 text-amber-100">
            <Sparkles className="h-4 w-4 text-amber-300" />
            Coming Soon
          </span>
          <span className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/30 bg-black/40 px-4 py-2">
            <MapPin className="h-4 w-4 text-indigo-300" />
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
      initial={{ opacity: 0, y: 24, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative isolate overflow-hidden rounded-[2rem] border bg-[#050b18]/90 p-6 shadow-[0_30px_100px_rgba(0,0,0,.46)] backdrop-blur-xl sm:p-10 lg:p-14"
      style={{ borderColor: `${competition.accent}66` }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-80" style={{ background: `radial-gradient(ellipse at 76% 40%, ${competition.accent}24, transparent 42%), linear-gradient(125deg, ${competition.accent}0c, transparent 55%)` }} />
      <div className="pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: `linear-gradient(${competition.accent}12 1px, transparent 1px), linear-gradient(90deg, ${competition.accent}12 1px, transparent 1px)`, backgroundSize: '54px 54px', maskImage: 'linear-gradient(to right, transparent, black)' }} />
      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.25fr_.75fr] lg:gap-12">
        <div>
          <motion.button
            whileHover={reduceMotion ? undefined : { x: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            type="button"
            onClick={onBack}
            className="mb-8 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-black/25 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-white/40 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" /> All AARAMBH arenas
          </motion.button>
          <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase ${competition.badge}`}>
            <Icon className="h-4 w-4" /> {competition.subtitle}
          </div>
          <h1
            className="event-display mt-5 max-w-full leading-[.92] break-words text-white"
            style={{ fontSize: 'clamp(2.2rem, 9vw, 5.5rem)' }}
          >
            {competition.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">{competition.description}</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
              <div className="font-mono text-[10px] font-bold tracking-[.17em] text-slate-400 uppercase">The experience</div>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">{competition.details}</p>
            </div>
            <div className="rounded-2xl border bg-black/25 p-4" style={{ borderColor: `${competition.accent}55` }}>
              <div className="font-mono text-[10px] font-bold tracking-[.17em] uppercase" style={{ color: competition.accent }}>Entry format</div>
              <p className="mt-2 text-sm font-semibold text-white">{competition.participation}</p>
            </div>
          </div>
          <motion.button
            whileHover={reduceMotion ? undefined : { y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            type="button"
            onClick={onRegister}
            className="event-cta-btn mt-7 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm cursor-pointer"
            style={{
              '--ev-accent': competition.accent,
              '--ev-accent-rgb': hexToRgbTuple(competition.accent),
              color: '#060a14',
            }}
          >
            Register for {competition.title} <Ticket className="h-4 w-4" />
          </motion.button>
        </div>
        <div className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center lg:max-w-lg">
          <motion.div
            aria-hidden="true"
            className="absolute inset-[12%] rounded-full border"
            style={{ borderColor: `${competition.accent}44`, boxShadow: `0 0 70px ${competition.accent}22, inset 0 0 50px ${competition.accent}12` }}
            animate={reduceMotion ? undefined : { rotate: 360, scale: [0.96, 1.04, 0.96] }}
            transition={{ rotate: { duration: 32, repeat: Infinity, ease: 'linear' }, scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute inset-[23%] rounded-full border border-dashed"
            style={{ borderColor: `${competition.accent}55` }}
            animate={reduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          />
          {competition.id === 'NRITYA' ? (
            <motion.div
              className="relative z-10 h-[72%] w-[58%]"
              style={{ color: competition.accent, filter: `drop-shadow(0 0 28px ${competition.accent}88)` }}
              animate={reduceMotion ? undefined : { rotate: [-7, 8, -3, 7], y: [0, -10, 4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <DancingFigure className="h-full w-full" />
            </motion.div>
          ) : (
            <motion.div
              className="relative z-10 flex h-[62%] w-[62%] items-center justify-center"
              style={{ color: competition.accent, filter: `drop-shadow(0 0 30px ${competition.accent}99)` }}
              animate={reduceMotion ? undefined : { y: [0, -8, 0], rotate: competition.id === 'DRISHTI' ? [-2, 2, -2] : [0, 0, 0], scale: [0.98, 1.035, 0.98] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Icon className="h-full w-full" strokeWidth={0.8} />
            </motion.div>
          )}
          {competition.id === 'DRISHTI' && <div className="absolute inset-[30%] rounded-full border border-sky-100/30" />}
          {competition.id === 'DRISHYA' && <div className="absolute bottom-[18%] flex gap-2 opacity-60">{Array.from({ length: 7 }, (_, index) => <span key={index} className="h-1.5 w-5 rounded-sm bg-orange-100/70" />)}</div>}
          {competition.id === 'NRITYA' && <motion.div className="absolute bottom-[18%] h-10 w-2/3 rounded-full blur-xl" style={{ backgroundColor: `${competition.accent}66` }} animate={{ opacity: [0.35, 0.8, 0.35], scaleX: [0.85, 1.08, 0.85] }} transition={{ duration: 3.5, repeat: Infinity }} />}
        </div>
      </div>
    </motion.section>
  );
}

export default function EventDetailPage({ event, onBack, onRegistered }) {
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
  const activeFormAccent = selectedCompetition?.accent || (isDisco ? '#e879f9' : '#22d3ee');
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
      ? window.setTimeout(() => setShowAarambhIntro(false), 3200)
      : undefined;
    return () => window.clearTimeout(introTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event.id]);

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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToAarambhArenas = () => {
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
        className="mb-6 inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-200 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to ACES Home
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

      {/* AARAMBH 9 Competitions Arena */}
      {isAarambh && !selectedCompetition && (
        <div className="mt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs font-bold tracking-[0.22em] text-cyan-300 uppercase">
                9 Flagship Competitions
              </div>
              <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-extrabold text-white sm:text-3xl">
                Choose Your ACES AARAMBH Arena
              </h2>
            </div>
            <span className="text-xs text-slate-400">
              Open a competition to read its brief and begin registration
            </span>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AARAMBH_COMPETITIONS.map((comp, idx) => {
              const Icon = comp.icon;
              const isSelected = extraDetails.competition === comp.selectValue;
              return (
                <motion.div
                  key={comp.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={reduceMotion ? undefined : { y: -5, scale: 1.01 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                  transition={{ delay: idx * 0.06, type: 'spring', stiffness: 280, damping: 24 }}
                  onClick={() => handleSelectAarambhCompetition(comp)}
                  onKeyDown={(keyboardEvent) => {
                    if (keyboardEvent.key === 'Enter' || keyboardEvent.key === ' ') {
                      keyboardEvent.preventDefault();
                      handleSelectAarambhCompetition(comp);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className={`glass-panel glass-card-hover cursor-pointer rounded-3xl border bg-gradient-to-br ${comp.gradient} p-6 ${
                    isSelected
                      ? 'border-cyan-300 ring-2 ring-cyan-400/40'
                      : comp.border
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase ${comp.badge}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {comp.subtitle}
                    </span>
                    {isSelected && (
                      <span className="font-mono text-[10px] font-bold text-cyan-300 uppercase">
                        Selected ✓
                      </span>
                    )}
                  </div>
                  <h3 className="event-display mt-4 text-3xl text-white">
                    {comp.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Open the full competition brief, participation options, and registration.
                  </p>
                  <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-slate-300">
                    {comp.details}
                  </div>
                  <div className="mt-3 rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-xs font-semibold text-cyan-100">
                    Participation: {comp.participation}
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
          className={`event-form-shell rounded-3xl border p-6 backdrop-blur-xl sm:p-8 ${isAarambh ? 'w-full' : 'lg:col-span-7'}`}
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
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-5">
                <div>
                  <div
                    className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase"
                    style={{ color: activeFormAccent }}
                  >
                    {selectedCompetition ? `${selectedCompetition.subtitle} · Registration` : 'Official Registration'}
                  </div>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white sm:text-[1.75rem]">
                    Register for {selectedCompetition ? selectedCompetition.title : event.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Enter your verified student details to receive an instant QR E-Pass.
                  </p>
                </div>
                {selectedCompetition && (
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase"
                    style={{
                      borderColor: `rgba(${activeFormAccentRgb}, 0.4)`,
                      backgroundColor: `rgba(${activeFormAccentRgb}, 0.1)`,
                      color: activeFormAccent,
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: activeFormAccent }}
                    />
                    {selectedCompetition.title}
                  </span>
                )}
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-rose-500/40 bg-rose-500/12 px-4 py-3 text-xs font-medium text-rose-100"
                >
                  {error}
                </motion.div>
              )}

              <div>
                <div className="mb-3 font-mono text-[10px] font-semibold tracking-[0.2em] text-slate-400 uppercase">
                  01 · Participant Details
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="event-label">
                      {isAarambh && selectedCompetition && participantCount > 1 ? 'Participant 1 full name *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="event-field"
                    />
                  </div>
                  <div>
                    <label className="event-label">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@college.edu"
                      className="event-field"
                    />
                  </div>
                  <div>
                    <label className="event-label">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="event-field"
                    />
                  </div>
                  <div>
                    <label className="event-label">
                      {isAarambh && selectedCompetition && participantCount > 1 ? 'Participant 1 roll number / PRN *' : 'Roll No. / PRN *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={rollNumber}
                      onChange={(e) => setRollNumber(e.target.value)}
                      placeholder="e.g. CE2026-042"
                      className="event-field font-mono uppercase placeholder:font-sans placeholder:normal-case"
                    />
                  </div>
                  <div>
                    <label className="event-label">
                      Branch *
                    </label>
                    <select
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      className="event-field cursor-pointer"
                    >
                      {BRANCH_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="event-label">
                      Academic Year *
                    </label>
                    <select
                      value={yearOfStudy}
                      onChange={(e) => setYearOfStudy(e.target.value)}
                      className="event-field cursor-pointer"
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
                  className="space-y-4 rounded-2xl border p-4 sm:p-5"
                  style={{
                    borderColor: `rgba(${activeFormAccentRgb}, 0.24)`,
                    backgroundColor: `rgba(${activeFormAccentRgb}, 0.055)`,
                  }}
                >
                  <div
                    className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase"
                    style={{ color: activeFormAccent }}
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
                          <label className="event-label">
                            {field.label} {field.required ? '*' : ''}
                          </label>
                          {field.type === 'select' ? (
                            <select
                              required={field.required}
                              value={extraDetails[field.name] || ''}
                              onChange={(e) => handleEventFieldChange(field.name, e.target.value)}
                              className="event-field cursor-pointer"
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
                              className="event-field"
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
                        <div
                          className="grid gap-4 border-t pt-4 sm:grid-cols-2"
                          style={{ borderColor: `rgba(${activeFormAccentRgb}, 0.2)` }}
                        >
                          {Array.from({ length: participantCount - 1 }, (_, index) => index + 2).map((participantNumber) => (
                            <fieldset
                              key={participantNumber}
                              className="rounded-xl border bg-slate-950/65 p-4"
                              style={{ borderColor: `rgba(${activeFormAccentRgb}, 0.22)` }}
                            >
                              <legend
                                className="px-1.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase"
                                style={{ color: activeFormAccent }}
                              >
                                Participant {participantNumber}
                              </legend>
                              <label className="event-label mt-1" htmlFor={`participant-${participantNumber}-name`}>Full name *</label>
                              <input
                                id={`participant-${participantNumber}-name`}
                                required
                                value={extraDetails[`participant_${participantNumber}_name`] || ''}
                                onChange={(changeEvent) => handleEventFieldChange(`participant_${participantNumber}_name`, changeEvent.target.value)}
                                className="event-field"
                                placeholder={`Participant ${participantNumber} name`}
                              />
                              <label className="event-label mt-3" htmlFor={`participant-${participantNumber}-roll`}>Roll number / PRN *</label>
                              <input
                                id={`participant-${participantNumber}-roll`}
                                required
                                value={extraDetails[`participant_${participantNumber}_roll_number`] || ''}
                                onChange={(changeEvent) => handleEventFieldChange(`participant_${participantNumber}_roll_number`, changeEvent.target.value)}
                                className="event-field font-mono uppercase placeholder:font-sans placeholder:normal-case"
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

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: activeFormAccent }} />
                  <span>Instant verified pass saved &amp; emailed automatically</span>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="event-cta-btn inline-flex min-w-[200px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Registering...</span>
                    </>
                  ) : (
                    <span>Complete Registration</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-cyan-300/25 bg-cyan-950/15 px-5 py-4 text-sm text-slate-300">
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
