import { useCallback, useEffect, useMemo, useState } from 'react';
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
    try {
      return window.localStorage.getItem('aces-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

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

  const isFreshersLocked = activeEventPage?.id === 'aces-freshers-party' && !registrationSuccess && !epassView;

  useEffect(() => {
    const root = document.documentElement;
    const effectiveTheme = isFreshersLocked ? 'dark' : theme;
    root.setAttribute('data-theme', theme);
    if (isFreshersLocked) {
      root.setAttribute('data-freshers-locked', 'true');
    } else {
      root.removeAttribute('data-freshers-locked');
    }
    root.classList.toggle('dark', effectiveTheme === 'dark');
    try {
      window.localStorage.setItem('aces-theme', theme);
    } catch {
      // ignore storage quota / privacy restrictions
    }
  }, [theme, isFreshersLocked]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      if (isFreshersLocked) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      applyScrollThemeProgress(theme, progress);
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
  }, [theme, isFreshersLocked, activeEventPageId, registrationSuccess, epassView]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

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
    if (target?.id === 'aces-aarambh') {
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

  return (
    <div
      className={`aces-site relative min-h-screen overflow-x-clip ${
        isFreshersLocked ? 'bg-[#020614] text-slate-100' : 'aces-scroll-themed'
      }`}
    >
      {!isFreshersLocked && (
        <>
          <div aria-hidden="true" className="scroll-theme-backdrop pointer-events-none fixed inset-0 z-0" />
          <div aria-hidden="true" className="scroll-progress-bar pointer-events-none fixed top-0 left-0 right-0 z-[60]" />
        </>
      )}
      <CircuitCanvas />
      <IntroOverlay show={showIntro} onFinish={() => setShowIntro(false)} />

      <Navbar
        theme={theme}
        isFreshersLocked={isFreshersLocked}
        onToggleTheme={toggleTheme}
        onOpenAdmin={() => setAdminModalOpen(true)}
        onOpenRegister={() => openQuickRegister(activeEventPage || events[0])}
        onNavigateSection={handleNavigateSection}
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
          />

          <EventsSection
            events={events}
            loading={loadingEvents}
            onOpenEventPage={openEventPage}
            onQuickRegister={openQuickRegister}
          />

          <GallerySection />

          <RepresentativesSection />
        </main>
      )}

      <Footer />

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
