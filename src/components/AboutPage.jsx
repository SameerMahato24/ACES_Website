import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import {
  ArrowLeft,
  ArrowRight,
  Cpu,
  Flame,
  GraduationCap,
  HeartHandshake,
  Music,
  PartyPopper,
  Trophy,
} from 'lucide-react';

const EXPERIENCES = [
  {
    num: '01', title: 'Induction Program', category: 'Orientation',
    desc: 'Welcoming incoming Computer Engineering students with orientation, council installation, and faculty mentorship.',
    icon: GraduationCap,
  },
  {
    num: '02', title: 'Engineers Day', category: 'Celebration',
    desc: 'Honoring engineering excellence and faculty mentors through lamp lighting, awards, and heartfelt tributes.',
    icon: Trophy,
  },
  {
    num: '03', title: 'Technical Events', category: 'Innovation',
    desc: 'Hands-on GENESIS workshops, generative AI labs, coding sprints, and engineering bootcamps for real-world skills.',
    icon: Cpu,
  },
  {
    num: '04', title: 'Cultural Events', category: 'Campus Life',
    desc: 'Vibrant traditional days, music, dance, and festive gatherings uniting every Computer Engineering batch.',
    icon: Music,
  },
  {
    num: '05', title: 'Freshers', category: 'Flagship Night',
    desc: 'Disco lights, live DJ beats, spotlight beams, and an unforgettable welcome evening for the newest ACES batch.',
    icon: PartyPopper,
    action: 'freshers',
  },
  {
    num: '06', title: 'Farewell', category: 'Tradition',
    desc: 'A warm send-off celebrating graduating seniors, shared milestones, memories, and lifelong ACES bonds. Happening soon.',
    icon: HeartHandshake,
    action: 'soon',
  },
  {
    num: '07', title: 'AARAMBH', category: 'Annual Conclave',
    desc: 'Our flagship 9-arena festival spanning art, esports, dance, hackathons, hardware, photography, film & placements.',
    icon: Flame,
    action: 'aarambh',
  },
];

export default function AboutPage({ onBack, onNavigateSection, onOpenEventPage, events }) {
  const openExperience = (item) => {
    if (item.action === 'soon') {
      window.alert('Farewell is happening soon. Stay tuned for updates!');
      return;
    }
    if (item.action === 'freshers' || item.action === 'aarambh') {
      const id = item.action === 'freshers' ? 'aces-freshers-party' : 'aces-aarambh';
      const event = events.find((candidate) => candidate.id === id);
      if (event) onOpenEventPage(event);
      return;
    }
    onNavigateSection('#gallery');
  };

  return (
    <main className="theme-surface relative z-10 min-h-[80vh] overflow-hidden pt-28 pb-20 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <ScrollReveal className="mb-10">
          <button
            type="button"
            onClick={onBack}
            className="theme-ink inline-flex items-center gap-2 rounded-full border border-[var(--aces-border)] px-4 py-2 text-sm font-semibold transition hover:border-[#c3a160] hover:text-[#c3a160]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </button>
        </ScrollReveal>

        <ScrollReveal className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="antra-pill">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c3a160]" />
              What We Host
            </span>
          </div>
          <div className="lg:col-span-8">
            <h1 className="theme-ink font-[family-name:var(--font-display)] text-4xl leading-[1.12] font-extrabold tracking-[-0.03em] sm:text-6xl">
              Explore Our <span className="gold-text-gradient">Signature Campus</span> Experiences
            </h1>
            <p className="theme-muted mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">
              Seven flagship pillars shaping the ACES academic year — from welcoming new talent to
              celebrating innovation, culture, and farewells.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCES.map((item, index) => {
            const Icon = item.icon;
            const featured = index === EXPERIENCES.length - 1;
            return (
              <motion.button
                key={item.num}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.48, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => openExperience(item)}
                className={`host-shimmer-card group flex cursor-pointer flex-col justify-between rounded-[1.5rem] p-6 text-left sm:p-7 ${featured ? 'sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-10' : ''}`}
              >
                <div className={`relative z-10 ${featured ? 'lg:flex lg:flex-1 lg:items-center lg:gap-8' : ''}`}>
                  <div className="flex items-center justify-between gap-4 lg:shrink-0">
                    <div className="flex items-center gap-3.5">
                      <div className="theme-chip flex h-11 w-11 items-center justify-center rounded-xl transition group-hover:scale-105 group-hover:border-[#f4c84a]">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </div>
                      <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#c3a160]">{item.num}</span>
                    </div>
                    {!featured && <span className="theme-subtle rounded-full border border-[var(--aces-border-subtle)] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase">{item.category}</span>}
                  </div>
                  <div className={featured ? 'mt-4 lg:mt-0' : 'mt-5'}>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="theme-ink font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight transition-colors group-hover:text-[#c3a160] sm:text-2xl">{item.title}</h2>
                      {featured && <span className="theme-chip rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider uppercase">{item.category}</span>}
                    </div>
                    <p className="theme-muted mt-2 max-w-2xl text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
                <div className={`relative z-10 flex items-center justify-between ${featured ? 'mt-5 shrink-0 gap-4 lg:mt-0 lg:border-l lg:border-[var(--aces-border-subtle)] lg:pl-8' : 'theme-divider-subtle mt-6 border-t pt-4'}`}>
                  <span className="theme-subtle font-mono text-[10px] font-semibold tracking-[0.16em] uppercase transition-colors group-hover:text-[#c3a160]">
                    {item.action === 'aarambh' ? 'Open AARAMBH' : item.action === 'freshers' ? "Open Freshers'" : item.action === 'soon' ? 'Coming Soon' : 'View Highlights'}
                  </span>
                  <span className="theme-filter-inactive flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all group-hover:border-[#f4c84a] group-hover:bg-[#f4c84a] group-hover:text-[#0f172a]">
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </main>
  );
}
