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
    accent: '#ff7a1a',
    accentSecondary: '#c81d06',
    buttonGradient: 'linear-gradient(105deg, #c81d06 0%, #ff6a00 58%, #ffa64d 100%)',
    buttonText: '#ffffff',
    cardBg: 'linear-gradient(160deg, rgba(143, 10, 2, 0.92) 0%, rgba(196, 45, 4, 0.72) 48%, rgba(255, 106, 0, 0.38) 100%)',
    stageBg: 'linear-gradient(155deg, #6e0801 0%, #b81e04 38%, #eb5505 76%, #ff7d1a 100%)',
    icon: Palette,
    gradient: 'from-[#8f0a02] via-[#c93104] to-[#1a0503]',
    border: 'border-orange-400/50',
    badge: 'text-orange-100 bg-black/35 border-orange-300/45',
    description:
      'KALAKRITI is AARAMBH’s live art arena. Create an original canvas piece, respond to the announced theme, and let composition, technique, and visual storytelling speak for you. Bring your own point of view; the finished work will be presented for judging.',
    details: 'Individual canvas · theme announced at the event',
  },
  {
    id: 'KURUKSHETRA',
    selectValue: 'KURUKSHETRA - Gaming Competition',
    title: 'KURUKSHETRA',
    subtitle: 'Gaming Competition',
    accent: '#ef233c',
    accentSecondary: '#e2e8f0',
    buttonGradient: 'linear-gradient(105deg, #991b1b 0%, #ef233c 62%, #fb7185 100%)',
    buttonText: '#ffffff',
    cardBg: 'linear-gradient(155deg, rgba(9, 14, 26, 0.96) 0%, rgba(22, 16, 32, 0.92) 55%, rgba(136, 19, 39, 0.72) 100%)',
    stageBg: 'linear-gradient(135deg, #070c17 0%, #101727 52%, #590d1b 84%, #9e1427 100%)',
    participation: 'Solo · Duo (2 players) · Quad (4 players)',
    icon: Gamepad2,
    gradient: 'from-[#090e1a] via-[#1c1020] to-[#6b0f1a]',
    border: 'border-rose-500/50',
    badge: 'text-rose-100 bg-rose-950/75 border-rose-400/45',
    description:
      'KURUKSHETRA turns the gaming floor into a focused esports arena. Players compete through organized rounds where quick reactions, calm decision-making, and smart teamwork carry each match toward the final bracket.',
    details: 'Solo & Squad Brackets · Knockout & Grand Finals',
  },
  {
    id: 'NRITYA',
    selectValue: 'NRITYA - Dancing Competition',
    title: 'NRITYA',
    subtitle: 'Dancing Competition',
    accent: '#f5b700',
    accentSecondary: '#f43f9e',
    buttonGradient: 'linear-gradient(105deg, #b0166c 0%, #e11d74 42%, #f5b700 100%)',
    buttonText: '#1a0616',
    cardBg: 'linear-gradient(155deg, rgba(22, 4, 28, 0.95) 0%, rgba(126, 18, 82, 0.72) 58%, rgba(217, 145, 0, 0.42) 100%)',
    stageBg: 'linear-gradient(135deg, #16041c 0%, #4d0a48 45%, #a11761 78%, #d99100 100%)',
    participation: 'Solo · Duo (2 dancers) · Quad (4 dancers)',
    icon: DancingFigure,
    gradient: 'from-[#24062f] via-[#7f1253] to-[#1a0912]',
    border: 'border-amber-400/45',
    badge: 'text-amber-100 bg-fuchsia-950/65 border-amber-300/45',
    description:
      'NRITYA brings the main stage to life with performances across classical, hip-hop, contemporary, and fusion styles. Shape a clear concept, build a routine around the music, and perform for the live audience under the AARAMBH lights.',
    details: 'Solo, Duet & Group Crews · Stage Lighting & Live Audio',
  },
  {
    id: 'KALPA',
    selectValue: 'KALPA - Hackathon',
    title: 'KALPA',
    subtitle: 'Hackathon',
    accent: '#00e5ff',
    accentSecondary: '#3b82f6',
    buttonGradient: 'linear-gradient(105deg, #1d4ed8 0%, #0ea5e9 55%, #00e5ff 100%)',
    buttonText: '#031224',
    cardBg: 'linear-gradient(155deg, rgba(3, 10, 24, 0.96) 0%, rgba(15, 48, 128, 0.72) 58%, rgba(0, 184, 217, 0.36) 100%)',
    stageBg: 'linear-gradient(135deg, #030a18 0%, #0b245e 48%, #0c5f9b 82%, #00a8cc 100%)',
    participation: 'Solo · Duo (2 builders) · Quad (4 builders)',
    icon: Code2,
    gradient: 'from-[#030a18] via-[#0d2d70] to-[#04172b]',
    border: 'border-cyan-400/50',
    badge: 'text-cyan-100 bg-blue-950/75 border-cyan-300/45',
    description:
      'KALPA is a timed build-and-pitch challenge. Choose a real problem, plan a practical solution, develop a working software prototype, and explain the idea to mentors and judges. The review considers usefulness, execution, and how clearly the team presents its work.',
    details: 'Teams of 2–4 · Problem Statements · Mentor & Jury Pitch',
  },
  {
    id: 'YANTRA',
    selectValue: 'YANTRA - Hardware Model Exhibition',
    title: 'YANTRA',
    subtitle: 'Hardware Model Exhibition',
    accent: '#10f5a0',
    accentSecondary: '#f59e0b',
    buttonGradient: 'linear-gradient(105deg, #047857 0%, #10b981 55%, #10f5a0 100%)',
    buttonText: '#031a13',
    cardBg: 'linear-gradient(155deg, rgba(4, 17, 13, 0.96) 0%, rgba(6, 78, 59, 0.76) 58%, rgba(217, 119, 6, 0.28) 100%)',
    stageBg: 'linear-gradient(135deg, #030e0b 0%, #063d2d 48%, #047857 82%, #0fa968 100%)',
    participation: 'Solo · Duo (2 makers) · Quad (4 makers)',
    icon: Cpu,
    gradient: 'from-[#04110d] via-[#064e3b] to-[#071f18]',
    border: 'border-emerald-400/50',
    badge: 'text-emerald-100 bg-emerald-950/75 border-emerald-300/45',
    description:
      'YANTRA is the hardware and physical-computing showcase. Present an IoT prototype, robot, embedded system, or engineered model, then walk visitors and judges through its design, components, and a live demonstration of what it can do.',
    details: 'Live Demo Booths · Working Circuit & Model Judging',
  },
  {
    id: 'DRISHTI',
    selectValue: 'DRISHTI - Photography Competition',
    title: 'DRISHTI',
    subtitle: 'Mobile Photography & Visual Storytelling',
    accent: '#f2a93b',
    accentSecondary: '#7dd3fc',
    buttonGradient: 'linear-gradient(105deg, #1e3a5f 0%, #b46914 55%, #f2a93b 100%)',
    buttonText: '#090e14',
    cardBg: 'linear-gradient(155deg, rgba(8, 12, 18, 0.96) 0%, rgba(26, 52, 82, 0.80) 58%, rgba(194, 122, 26, 0.44) 100%)',
    stageBg: 'linear-gradient(135deg, #070b11 0%, #152b46 48%, #32495e 74%, #a86415 100%)',
    participation: 'Solo participation only',
    icon: Camera,
    gradient: 'from-[#080c12] via-[#1c3654] to-[#2e2010]',
    border: 'border-amber-400/45',
    badge: 'text-amber-100 bg-slate-900/75 border-amber-300/45',
    description: 'DRISHTI is a solo photography challenge. Use your own phone or camera to capture an original image around the event prompt. Then present the photograph and explain the moment, idea, or feeling behind the click. Judges will look at composition, clarity, and how well the image communicates its meaning.',
    details: 'One original photo · captured on your own device · explain the story behind the click',
  },
  {
    id: 'DRISHYA',
    selectValue: 'DRISHYA - Short Film Making Competition',
    title: 'DRISHYA',
    subtitle: 'Short Film Making Competition',
    accent: '#fb923c',
    accentSecondary: '#2dd4bf',
    buttonGradient: 'linear-gradient(105deg, #0f4c5c 0%, #d94e0c 60%, #fb923c 100%)',
    buttonText: '#ffffff',
    cardBg: 'linear-gradient(155deg, rgba(11, 8, 7, 0.96) 0%, rgba(15, 76, 92, 0.78) 54%, rgba(234, 88, 12, 0.46) 100%)',
    stageBg: 'linear-gradient(135deg, #091d24 0%, #0f4c5c 45%, #8a3412 78%, #ea580c 100%)',
    participation: 'Solo · Duo (2 participants) · Trio (maximum 3 participants)',
    icon: Clapperboard,
    gradient: 'from-[#091c22] via-[#0f4c5c] to-[#4a1c08]',
    border: 'border-orange-400/50',
    badge: 'text-orange-100 bg-teal-950/75 border-orange-300/45',
    description: 'DRISHYA is a short-film storytelling challenge. Create and edit a concise original film using your own devices, then introduce the work and explain its idea, choices, and message. Entries are judged on storytelling, visual craft, sound, and how clearly the film leaves its meaning with the audience.',
    details: 'Original short film · device-based production · screening and creator explanation',
  },
];

function getEntryModes(competition) {
  if (competition?.id === 'KALAKRITI' || competition?.id === 'DRISHTI') return ['Solo Entry'];
  if (competition?.id === 'DRISHYA') return ['Solo Entry', 'Duo (2 participants)', 'Trio (3 participants)'];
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
      accent: '#ff7a1a',
      background: 'radial-gradient(ellipse at 20% 20%, rgba(183,28,4,.36), transparent 44%), radial-gradient(ellipse at 78% 82%, rgba(255,106,0,.30), transparent 46%), linear-gradient(160deg, rgba(110,8,1,.22), rgba(255,106,0,.08))',
    },
    KURUKSHETRA: {
      Icon: Gamepad2,
      accent: '#ef233c',
      background: 'linear-gradient(132deg, transparent 42%, rgba(239,35,60,.16) 49%, transparent 56%), linear-gradient(rgba(226,232,240,.04) 1px, transparent 1px), radial-gradient(ellipse at 74% 38%, rgba(225,29,72,.28), transparent 42%), radial-gradient(ellipse at 18% 72%, rgba(15,23,42,.38), transparent 48%)',
    },
    NRITYA: {
      Icon: DancingFigure,
      accent: '#f5b700',
      background: 'radial-gradient(ellipse at 52% 28%, rgba(244,63,158,.28), transparent 42%), radial-gradient(ellipse at 20% 78%, rgba(245,183,0,.22), transparent 42%), radial-gradient(ellipse at 86% 74%, rgba(168,85,247,.2), transparent 40%)',
    },
    KALPA: {
      Icon: Code2,
      accent: '#00e5ff',
      background: 'linear-gradient(rgba(0,229,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,.05) 1px, transparent 1px), radial-gradient(ellipse at 75% 28%, rgba(37,99,235,.28), transparent 44%), radial-gradient(ellipse at 18% 78%, rgba(0,229,255,.2), transparent 40%)',
    },
    YANTRA: {
      Icon: Cpu,
      accent: '#10f5a0',
      background: 'linear-gradient(45deg, rgba(16,245,160,.045) 1px, transparent 1px), radial-gradient(ellipse at 74% 28%, rgba(16,185,129,.26), transparent 42%), radial-gradient(ellipse at 22% 76%, rgba(245,158,11,.18), transparent 42%)',
    },
    DRISHTI: {
      Icon: Camera,
      accent: '#f2a93b',
      background: 'radial-gradient(ellipse at 76% 24%, rgba(242,169,59,.24), transparent 40%), radial-gradient(ellipse at 22% 72%, rgba(56,189,248,.18), transparent 42%), linear-gradient(135deg, rgba(15,23,42,.26), rgba(8,12,18,.4))',
    },
    DRISHYA: {
      Icon: Clapperboard,
      accent: '#fb923c',
      background: 'linear-gradient(90deg, rgba(251,146,60,.045) 1px, transparent 1px), radial-gradient(ellipse at 18% 30%, rgba(15,76,92,.36), transparent 44%), radial-gradient(ellipse at 78% 74%, rgba(234,88,12,.26), transparent 44%)',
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
          className="aarambh-intro-overlay fixed inset-0 z-[70] flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#06030a]/96 px-4 text-center backdrop-blur-xl sm:px-6"
        >
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_72%,rgba(234,88,12,0.28),transparent_42%),radial-gradient(ellipse_at_50%_26%,rgba(183,28,4,0.22),transparent_45%)]"
            animate={reduceMotion ? undefined : { opacity: [0.55, 1, 0.6] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-orange-200/80 to-transparent shadow-[0_0_35px_rgba(251,146,60,.9)]" />
          {embers.map((ember) => (
            <motion.span
              key={ember}
              aria-hidden="true"
              className="absolute bottom-[12%] h-1.5 w-1.5 rounded-full bg-amber-200 shadow-[0_0_16px_rgba(251,191,36,.95)]"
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
              className="mb-4 text-orange-300 drop-shadow-[0_0_38px_rgba(251,146,60,.85)] sm:mb-5"
            >
              <Flame className="h-14 w-14 sm:h-20 sm:w-20" strokeWidth={1.1} />
            </motion.div>
            <p className="font-mono text-[10px] font-semibold tracking-[0.34em] text-orange-100/80 uppercase sm:text-xs sm:tracking-[0.42em]">ACES presents</p>
            <h2
              className="mt-3 max-w-full whitespace-nowrap font-[family-name:var(--font-display)] leading-none font-extrabold tracking-[0.05em] text-white sm:tracking-[0.1em]"
              style={{ fontSize: 'clamp(1.85rem, 9.2vw, 6rem)' }}
            >
              AARAMBH
            </h2>
            <p className="mt-4 font-[family-name:var(--font-serif-accent)] text-lg italic tracking-wide text-amber-100 sm:text-2xl">Where ideas ignite</p>
            <button
              type="button"
              onClick={onEnter}
              className="mt-8 rounded-full border border-orange-200/45 bg-gradient-to-r from-orange-500/25 to-red-600/25 px-6 py-3 font-mono text-[10px] font-bold tracking-[0.2em] text-amber-50 uppercase transition hover:border-orange-200/75 hover:from-orange-500/40 hover:to-red-600/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200 sm:mt-9"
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
    <div
      className="aarambh-stage relative overflow-hidden rounded-3xl border border-orange-400/40 p-6 sm:p-12"
      style={{
        background: 'linear-gradient(145deg, #2b0704 0%, #631105 42%, #18080b 100%)',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(251,146,60,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(251,146,60,0.18) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-orange-500/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-red-600/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute top-8 right-8 hidden items-center gap-3 rounded-full border border-orange-300/25 bg-black/30 px-4 py-2 text-orange-100/90 shadow-[0_0_55px_rgba(249,115,22,0.25)] sm:flex">
        <Flame className="h-7 w-7 animate-pulse text-orange-300 drop-shadow-[0_0_18px_rgba(251,146,60,0.95)]" />
        <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase">The ignition begins</span>
      </div>

      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-orange-300/45 bg-black/30 px-4 py-1.5 font-mono text-[10px] font-bold tracking-[0.18em] text-orange-100 uppercase sm:text-xs sm:tracking-[0.22em]">
          <Sparkles className="h-4 w-4 text-orange-300" />
          ACES Annual Mega Festival · 7 Flagship Arenas
        </div>
        <h1
          className="event-display mt-5 max-w-full leading-[0.96] break-words text-white"
          style={{ fontSize: 'clamp(2.35rem, 10vw, 4.5rem)' }}
        >
          {event.title}
        </h1>
        <p className="mt-3 font-[family-name:var(--font-event-display)] text-xl italic text-orange-100 sm:text-3xl">
          &ldquo;{event.tagline}&rdquo;
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-orange-50/85 sm:text-base">
          {event.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-orange-50 sm:gap-4">
          <span className="inline-flex items-center gap-2 rounded-xl border border-amber-300/35 bg-black/40 px-4 py-2 text-amber-100">
            <Sparkles className="h-4 w-4 text-amber-300" />
            Coming Soon
          </span>
          <span className="inline-flex items-center gap-2 rounded-xl border border-orange-300/30 bg-black/40 px-4 py-2">
            <MapPin className="h-4 w-4 text-orange-300" />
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
      className="aarambh-comp-stage relative isolate overflow-hidden rounded-[2rem] border p-5 shadow-[0_30px_100px_rgba(0,0,0,.52)] backdrop-blur-xl sm:p-10 lg:p-14"
      style={{
        borderColor: `${competition.accent}70`,
        background: competition.stageBg || '#050b18',
      }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-70" style={{ background: `radial-gradient(ellipse at 78% 36%, ${competition.accent}30, transparent 48%)` }} />
      {competition.id === 'KURUKSHETRA' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-10 left-[44%] w-28 -rotate-[24deg] bg-gradient-to-r from-transparent via-[#ef233c]/25 to-transparent blur-md"
        />
      )}
      <div className="pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: `linear-gradient(${competition.accent}18 1px, transparent 1px), linear-gradient(90deg, ${competition.accent}18 1px, transparent 1px)`, backgroundSize: '54px 54px', maskImage: 'linear-gradient(to right, transparent, black)' }} />
      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.25fr_.75fr] lg:gap-12">
        <div className="min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="mb-6 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-black/30 px-4 py-2.5 text-xs font-semibold text-white/90 transition hover:border-white/50 hover:bg-white/10 hover:text-white cursor-pointer sm:mb-8"
          >
            <ArrowLeft className="h-4 w-4" /> All AARAMBH arenas
          </button>
          <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase ${competition.badge}`}>
            <Icon className="h-4 w-4 shrink-0" /> {competition.subtitle}
          </div>
          <h1
            className="event-display mt-5 max-w-full leading-[.94] break-words text-white"
            style={{ fontSize: 'clamp(2.2rem, 9vw, 5.5rem)' }}
          >
            {competition.title}
          </h1>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-white/90 sm:text-lg sm:leading-8">{competition.description}</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-black/30 p-4 backdrop-blur-sm">
              <div className="font-mono text-[10px] font-bold tracking-[.17em] text-white/70 uppercase">The experience</div>
              <p className="mt-2 text-sm leading-relaxed text-white/95">{competition.details}</p>
            </div>
            <div className="rounded-2xl border bg-black/30 p-4 backdrop-blur-sm" style={{ borderColor: `${competition.accent}66` }}>
              <div className="font-mono text-[10px] font-bold tracking-[.17em] uppercase" style={{ color: competition.accent }}>Entry format</div>
              <p className="mt-2 text-sm font-semibold text-white">{competition.participation}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onRegister}
            className="mt-7 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow-[0_12px_30px_rgba(0,0,0,.32)] transition hover:-translate-y-0.5 hover:brightness-110 cursor-pointer"
            style={{
              background: competition.buttonGradient || `linear-gradient(100deg, ${competition.accent}, #f8fafc)`,
              color: competition.buttonText || '#0f172a',
            }}
          >
            Register for {competition.title} <Ticket className="h-4 w-4" />
          </button>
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
    setExtraDetails((previous) => {
      const next = {
        ...previous,
        competition: comp.selectValue,
        entry_mode: getEntryModes(comp).includes(previous.entry_mode) ? previous.entry_mode : 'Solo Entry',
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
        if (!allowedModes.includes(next.entry_mode)) next.entry_mode = 'Solo Entry';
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
        className="aces-back-btn mb-6 inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-200 cursor-pointer"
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

      {/* AARAMBH 7 Competitions Arena */}
      {isAarambh && !selectedCompetition && (
        <div className="mt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs font-bold tracking-[0.22em] text-orange-400 uppercase">
                7 Flagship Competitions
              </div>
              <h2 className="aces-aarambh-heading mt-1 font-[family-name:var(--font-display)] text-2xl font-extrabold text-white sm:text-3xl">
                Choose Your ACES AARAMBH Arena
              </h2>
            </div>
            <span className="aces-aarambh-sub text-xs text-slate-400">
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
                  transition={{ delay: idx * 0.08 }}
                  onClick={() => handleSelectAarambhCompetition(comp)}
                  onKeyDown={(keyboardEvent) => {
                    if (keyboardEvent.key === 'Enter' || keyboardEvent.key === ' ') {
                      keyboardEvent.preventDefault();
                      handleSelectAarambhCompetition(comp);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  style={{
                    background: comp.cardBg,
                    borderColor: isSelected ? comp.accent : `${comp.accent}55`,
                  }}
                  className={`aarambh-comp-card glass-card-hover relative cursor-pointer overflow-hidden rounded-3xl border p-6 shadow-[0_20px_50px_rgba(0,0,0,0.38)] ${
                    isSelected ? 'ring-2 ring-white/40' : ''
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full blur-2xl opacity-45"
                    style={{ backgroundColor: comp.accent }}
                  />
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase ${comp.badge}`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      {comp.subtitle}
                    </span>
                    {isSelected && (
                      <span className="font-mono text-[10px] font-bold text-white uppercase">
                        Selected ✓
                      </span>
                    )}
                  </div>
                  <h3 className="event-display relative z-10 mt-4 text-2xl break-words text-white sm:text-3xl">
                    {comp.title}
                  </h3>
                  <p className="relative z-10 mt-2 text-sm leading-relaxed text-white/85">
                    Open the full competition brief, participation options, and registration.
                  </p>
                  <div className="relative z-10 mt-4 border-t border-white/15 pt-3 font-mono text-[11px] text-white/85">
                    {comp.details}
                  </div>
                  <div className="relative z-10 mt-3 rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-xs font-semibold text-white">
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
        <div
          id="event-page-registration-form"
          className={`registration-panel rounded-3xl border p-6 sm:p-8 ${selectedCompetition ? selectedCompetition.border : 'border-cyan-400/25'} ${isAarambh ? 'w-full' : 'lg:col-span-7'}`}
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
            <form onSubmit={handleSubmit}>
              <div
                className="font-mono text-xs font-bold tracking-[0.2em] uppercase"
                style={selectedCompetition ? { color: selectedCompetition.accent } : undefined}
              >
                {selectedCompetition ? 'In-Built Database Registration' : <span className="text-cyan-300">In-Built Database Registration</span>}
              </div>
              <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                Register for {selectedCompetition ? selectedCompetition.title : event.title}
              </h3>

              {error && (
                <div className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-200">
                  {error}
                </div>
              )}

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    {isAarambh && selectedCompetition && participantCount > 1 ? 'Participant 1 full name *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@college.edu"
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    {isAarambh && selectedCompetition && participantCount > 1 ? 'Participant 1 roll number / PRN *' : 'Roll No. / PRN *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={rollNumber}
                    onChange={(e) => setRollNumber(e.target.value)}
                    placeholder="e.g. CE2026-042"
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white uppercase placeholder:normal-case outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Branch *
                  </label>
                  <select
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
                  >
                    {BRANCH_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Academic Year *
                  </label>
                  <select
                    value={yearOfStudy}
                    onChange={(e) => setYearOfStudy(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
                  >
                    {YEAR_OPTIONS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {visibleCustomFields.length > 0 && (
                <div
                  className="mt-4 space-y-3 rounded-2xl border p-4"
                  style={selectedCompetition
                    ? { borderColor: `${selectedCompetition.accent}3d`, backgroundColor: `${selectedCompetition.accent}12` }
                    : { borderColor: 'rgba(34,211,238,0.2)', backgroundColor: 'rgba(8,51,68,0.2)' }}
                >
                  {visibleCustomFields.map((field) => {
                    const fieldOptions = field.name === 'entry_mode' && selectedCompetition
                      ? getEntryModes(selectedCompetition)
                      : field.options;
                    return (
                    <div key={field.name}>
                      <label
                        className="mb-1 block text-xs font-semibold"
                        style={selectedCompetition ? { color: selectedCompetition.accent } : undefined}
                      >
                        <span className={selectedCompetition ? '' : 'text-cyan-200'}>
                          {field.label} {field.required ? '*' : ''}
                        </span>
                      </label>
                      {field.type === 'select' ? (
                        <select
                          required={field.required}
                          value={extraDetails[field.name] || ''}
                          onChange={(e) => handleEventFieldChange(field.name, e.target.value)}
                          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm text-white outline-none focus:border-cyan-400"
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
                          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm text-white outline-none focus:border-cyan-400"
                        />
                      )}
                    </div>
                    );
                  })}
                  {isAarambh && selectedCompetition && participantCount > 1 && (
                    <div className="grid gap-4 border-t border-cyan-300/15 pt-4 sm:grid-cols-2">
                      {Array.from({ length: participantCount - 1 }, (_, index) => index + 2).map((participantNumber) => (
                        <fieldset key={participantNumber} className="rounded-xl border border-sky-300/20 bg-slate-950/75 p-4">
                          <legend className="px-1 text-xs font-bold text-cyan-100">Participant {participantNumber}</legend>
                          <label className="mt-1 block text-[11px] text-slate-300" htmlFor={`participant-${participantNumber}-name`}>Full name *</label>
                          <input
                            id={`participant-${participantNumber}-name`}
                            required
                            value={extraDetails[`participant_${participantNumber}_name`] || ''}
                            onChange={(changeEvent) => handleEventFieldChange(`participant_${participantNumber}_name`, changeEvent.target.value)}
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                          />
                          <label className="mt-3 block text-[11px] text-slate-300" htmlFor={`participant-${participantNumber}-roll`}>Roll number / PRN *</label>
                          <input
                            id={`participant-${participantNumber}-roll`}
                            required
                            value={extraDetails[`participant_${participantNumber}_roll_number`] || ''}
                            onChange={(changeEvent) => handleEventFieldChange(`participant_${participantNumber}_roll_number`, changeEvent.target.value)}
                            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-cyan-400"
                          />
                        </fieldset>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <ShieldCheck className="h-4 w-4 text-cyan-400" />
                  <span>Instant pass saved &amp; emailed automatically</span>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  style={selectedCompetition ? {
                    background: selectedCompetition.buttonGradient,
                    color: selectedCompetition.buttonText || '#0f172a',
                    boxShadow: `0 8px 28px ${selectedCompetition.accent}44`,
                  } : undefined}
                  className={`flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold transition hover:scale-[1.01] disabled:opacity-60 cursor-pointer ${
                    selectedCompetition
                      ? ''
                      : isDisco
                        ? 'bg-gradient-to-r from-fuchsia-400 via-pink-300 to-cyan-300 text-slate-950 shadow-[0_0_24px_rgba(232,121,249,0.35)]'
                        : 'bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-300 text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.35)]'
                  }`}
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
        </div>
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
