import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import CircuitCanvas from './components/CircuitCanvas';
import IntroOverlay from './components/IntroOverlay';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EventsSection from './components/EventsSection';
import EventDetailPage from './components/EventDetailPage';
import GallerySection from './components/GallerySection';
import RepresentativesSection from './components/RepresentativesSection';
import RegistrationModal from './components/RegistrationModal';
import RegistrationsAdminModal from './components/RegistrationsAdminModal';
import RegistrationSuccessPage from './components/RegistrationSuccessPage';
import VerifiedEPassPage from './components/VerifiedEPassPage';
import ScrollProgressBadge from './components/ScrollProgressBadge';
import Footer from './components/Footer';
import { applyScrollThemeProgress } from './utils/scrollTheme';

const aarambhIntroAudio = typeof Audio === 'undefined' ? null : new Audio('/audio/aarambh-intro.mp3');
if (aarambhIntroAudio) aarambhIntroAudio.preload = 'auto';

function playAarambhIntroSound() {
  if (!aarambhIntroAudio) return;
  aarambhIntroAudio.pause();
  aarambhIntroAudio.currentTime = 0;
  aarambhIntroAudio.volume = 0.85;
  void aarambhIntroAudio.play().catch(() => {});
}

function readEPassFromUrl() {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const passNumber = params.get('epass');
  const signature = params.get('sig');
  if (passNumber && signature) {
    return { passNumber, signature };
  }
  return null;
}

export default function App() {
  const initialEPass = useMemo(() => readEPassFromUrl(), []);
  const [showIntro, setShowIntro] = useState(!initialEPass);
  const [events, setEvents] = useState([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [activeEventPageId, setActiveEventPageId] = useState(null);
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [selectedEventForModal, setSelectedEventForModal] = useState(null);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(null);
  const [epassView, setEpassView] = useState(initialEPass);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return window.localStorage.getItem('aces-theme') === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('aces-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const fetchEvents = useCallback(async () => {
    try {
      const res = await fetch('/api/events');
      const data = await res.json();
      if (data.events) {
        setEvents(data.events);
      }
    } catch (err) {
      console.error('Failed to load events:', err);
    } finally {
      setLoadingEvents(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  useEffect(() => {
    const onPopState = () => {
      setEpassView(readEPassFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const activeEventPage = useMemo(
    () => events.find((e) => e.id === activeEventPageId) || null,
    [events, activeEventPageId]
  );

  // Freshers' Party & AARAMBH both lock into their dedicated dark themes (no light mode switch).
  const isFreshersLocked =
    activeEventPage?.id === 'aces-freshers-party' && !registrationSuccess && !epassView;
  const isAarambhLocked =
    activeEventPage?.id === 'aces-aarambh' && !registrationSuccess && !epassView;
  const isDarkLocked = isFreshersLocked || isAarambhLocked;

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      applyScrollThemeProgress(progress);
    };

    const onScrollOrResize = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isFreshersLocked, isAarambhLocked, activeEventPageId, registrationSuccess, epassView]);

  const clearEPassQuery = () => {
    if (typeof window !== 'undefined' && window.location.search.includes('epass=')) {
      window.history.pushState({}, '', window.location.pathname);
    }
    setEpassView(null);
  };

  const openEventPage = (eventItem) => {
    if (!eventItem) return;
    if (eventItem.id === 'aces-aarambh') playAarambhIntroSound();
    clearEPassQuery();
    setRegistrationSuccess(null);
    setActiveEventPageId(eventItem.id);
  };

  const openQuickRegister = (eventItem) => {
    const target = eventItem || events[0] || null;
    if (target?.id === 'aces-aarambh' || target?.id === 'aces-freshers-party') {
      openEventPage(target);
      return;
    }
    clearEPassQuery();
    setSelectedEventForModal(target);
    setRegisterModalOpen(true);
  };

  const handleRegistrationSuccess = useCallback(
    ({ registration, passToken }) => {
      setRegisterModalOpen(false);
      setActiveEventPageId(null);
      clearEPassQuery();
      setRegistrationSuccess({ registration, passToken });
      fetchEvents();
    },
    [fetchEvents]
  );

  const handleOpenEPass = (passNumber, signature) => {
    if (!passNumber || !signature) return;
    const nextUrl = `/?epass=${encodeURIComponent(passNumber)}&sig=${encodeURIComponent(signature)}`;
    window.history.pushState({}, '', nextUrl);
    setRegistrationSuccess(null);
    setActiveEventPageId(null);
    setEpassView({ passNumber, signature });
  };

  const handleBackHome = () => {
    clearEPassQuery();
    setRegistrationSuccess(null);
    setActiveEventPageId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (href) => {
    clearEPassQuery();
    setRegistrationSuccess(null);
    setActiveEventPageId(null);
    setTimeout(() => {
      if (href === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  const isOverDarkHero = !activeEventPage && !registrationSuccess && !epassView;

  return (
    <div
      className={`aces-site relative min-h-screen overflow-x-clip ${
        isFreshersLocked
          ? 'bg-[#020614] text-slate-100'
          : isAarambhLocked
            ? 'aarambh-dark-lock'
            : 'theme-surface'
      }`}
    >
      {/* Top golden hairline scroll progress bar */}
      {!isFreshersLocked && (
        <div
          aria-hidden="true"
          className="scroll-progress-bar pointer-events-none fixed top-0 right-0 left-0 z-[60]"
        />
      )}

      <CircuitCanvas darkMode={isDarkLocked || theme === 'dark'} />
      <IntroOverlay show={showIntro} onFinish={() => setShowIntro(false)} />

      <Navbar
        onOpenAdmin={() => setAdminModalOpen(true)}
        onOpenRegister={() => openQuickRegister(activeEventPage || events[0])}
        onNavigateSection={handleNavigateSection}
        isOverDarkHero={isOverDarkHero}
        isFreshersLocked={isFreshersLocked}
        isAarambhLocked={isAarambhLocked}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {epassView ? (
        <VerifiedEPassPage
          passNumber={epassView.passNumber}
          signature={epassView.signature}
          onBackHome={handleBackHome}
        />
      ) : registrationSuccess ? (
        <RegistrationSuccessPage
          registration={registrationSuccess.registration}
          passToken={registrationSuccess.passToken}
          onBackHome={handleBackHome}
          onOpenEPass={handleOpenEPass}
          onRegisterAnother={() => {
            const prevEvent = events.find(
              (ev) => ev.id === registrationSuccess.registration?.event_id
            );
            setRegistrationSuccess(null);
            if (prevEvent) {
              openEventPage(prevEvent);
            } else {
              handleNavigateSection('#events');
            }
          }}
        />
      ) : activeEventPage ? (
        <EventDetailPage
          event={activeEventPage}
          onBack={handleBackHome}
          onRegistered={handleRegistrationSuccess}
        />
      ) : (
        <main className="relative z-10">
      <HeroSection
            events={events}
            onOpenEventPage={openEventPage}
            onQuickRegister={() => openQuickRegister(events[0])}
            theme={theme}
          />

      <EventsSection
            events={events}
            loading={loadingEvents}
            onOpenEventPage={openEventPage}
            onQuickRegister={openQuickRegister}
            theme={theme}
          />

          <GallerySection />

          <RepresentativesSection />

          {/* Compact Antra "Stay Up To Date" Band (sec_035) */}
          <section className="theme-surface-cta arch-grid-bg relative z-10 border-t py-20 text-center sm:py-24">
            <div className="mx-auto max-w-3xl px-5 sm:px-8">
              <span className="antra-pill">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c3a160]" />
                Be Part Of ACES 2026–27
              </span>
              <h2 className="theme-ink mt-5 font-[family-name:var(--font-display)] text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] sm:text-5xl">
                Join Our Community <br className="hidden sm:inline" />
                <span className="gold-text-gradient">Stay Up To Date</span>
              </h2>
              <p className="theme-muted mx-auto mt-4 max-w-xl text-sm leading-relaxed sm:text-base">
                Reserve your pass for upcoming workshops, competitions, and campus celebrations —
                or follow us on Instagram for live highlights.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openQuickRegister(events[0])}
                  className="antra-btn-gold inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white"
                >
                  <span>Register For An Event</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href="https://www.instagram.com/aces_official_._?evlk=MTl2bHN4ejA0czF1Zw=="
                  target="_blank"
                  rel="noreferrer"
                  className="antra-btn-outline-light inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
                >
                  <span>Follow on Instagram</span>
                </a>
              </div>
            </div>
          </section>
        </main>
      )}

      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenRegister={() => openQuickRegister(activeEventPage || events[0])}
        onOpenAdmin={() => setAdminModalOpen(true)}
      />

      {!isFreshersLocked && <ScrollProgressBadge />}

      <RegistrationModal
        isOpen={registerModalOpen}
        events={events}
        selectedEvent={selectedEventForModal}
        onClose={() => setRegisterModalOpen(false)}
        onRegistered={handleRegistrationSuccess}
        onSelectAarambh={(eventItem) => {
          setRegisterModalOpen(false);
          openEventPage(eventItem);
        }}
      />

      <RegistrationsAdminModal
        isOpen={adminModalOpen}
        events={events}
        onClose={() => setAdminModalOpen(false)}
        onChanged={fetchEvents}
      />
    </div>
  );
}
