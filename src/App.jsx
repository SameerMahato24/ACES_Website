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
import StatsSection from './components/StatsSection';
import AboutPage from './components/AboutPage';
import FarewellPage from './components/FarewellPage';
import { farewellEvent } from './farewellEvent';
import RegistrationModal from './components/RegistrationModal';
import RegistrationsAdminModal from './components/RegistrationsAdminModal';
import RegistrationSuccessPage from './components/RegistrationSuccessPage';
import VerifiedEPassPage from './components/VerifiedEPassPage';
import Footer from './components/Footer';
import ScrollReveal from './components/ScrollReveal';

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
  const [activeEventPageId, setActiveEventPageId] = useState(() =>
    typeof window === 'undefined' ? null : window.history.state?.acesEventId || null
  );
  const [activeArenaId, setActiveArenaId] = useState(() =>
    typeof window === 'undefined' ? null : window.history.state?.acesArenaId || null
  );
  const [aboutPageOpen, setAboutPageOpen] = useState(() =>
    typeof window !== 'undefined' && window.history.state?.acesPage === 'about'
  );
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
        setEvents([...data.events.filter((event) => event.id !== farewellEvent.id), farewellEvent]);
      }
    } catch (err) {
      console.error('Failed to load events:', err);
      setEvents((current) => current.length ? current : [farewellEvent]);
    } finally {
      setLoadingEvents(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  useEffect(() => {
    if (initialEPass) return;
    const currentState = window.history.state || {};
    if (!currentState.acesPage && !currentState.acesEventId) {
      window.history.replaceState(
        { ...currentState, acesPage: 'home', acesSection: window.location.hash || '#top' },
        '',
        window.location.href
      );
    }
  }, [initialEPass]);

  useEffect(() => {
    const onPopState = () => {
      const routeState = window.history.state || {};
      setEpassView(readEPassFromUrl());
      setActiveEventPageId(routeState.acesEventId || null);
      setActiveArenaId(routeState.acesArenaId || null);
      setAboutPageOpen(routeState.acesPage === 'about');
      if (!routeState.acesEventId) setRegistrationSuccess(null);

      if (!routeState.acesEventId && routeState.acesPage !== 'about' && !readEPassFromUrl()) {
        window.requestAnimationFrame(() => {
          const section = document.querySelector(routeState.acesSection || '#top');
          if (section) section.scrollIntoView({ behavior: 'auto', block: 'start' });
          else window.scrollTo({ top: 0, behavior: 'auto' });
        });
      }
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

  const clearEPassQuery = () => {
    if (typeof window !== 'undefined' && window.location.search.includes('epass=')) {
      window.history.replaceState(window.history.state || {}, '', window.location.pathname);
    }
    setEpassView(null);
  };

  const openEventPage = (eventItem) => {
    if (!eventItem) return;
    if (eventItem.id === 'aces-aarambh') playAarambhIntroSound();
    clearEPassQuery();
    window.history.pushState({ acesPage: 'event', acesEventId: eventItem.id }, '', window.location.pathname);
    setRegistrationSuccess(null);
    setAboutPageOpen(false);
    setActiveEventPageId(eventItem.id);
    setActiveArenaId(null);
  };

  const openQuickRegister = (eventItem) => {
    const target = eventItem || events[0] || null;
    if (target?.id === 'aces-aarambh' || target?.id === 'aces-freshers-party' || target?.id === farewellEvent.id) {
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
    window.history.pushState({ acesPage: 'epass' }, '', nextUrl);
    setRegistrationSuccess(null);
    setActiveEventPageId(null);
    setEpassView({ passNumber, signature });
  };

  const handleBackHome = () => {
    clearEPassQuery();
    setRegistrationSuccess(null);
    setActiveEventPageId(null);
    setEpassView(null);
    setAboutPageOpen(false);
    setActiveArenaId(null);
    window.history.replaceState({ acesPage: 'home', acesSection: '#top' }, '', window.location.pathname);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    });
  };

  const openAboutPage = () => {
    clearEPassQuery();
    window.history.pushState({ acesPage: 'about' }, '', window.location.pathname);
    setRegistrationSuccess(null);
    setActiveEventPageId(null);
    setActiveArenaId(null);
    setAboutPageOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackAbout = () => {
    if (window.history.state?.acesPage === 'about') {
      window.history.back();
      return;
    }
    setAboutPageOpen(false);
  };

  const handleNavigateSection = (href) => {
    if (href === '#about') {
      openAboutPage();
      return;
    }
    clearEPassQuery();
    setRegistrationSuccess(null);
    setActiveEventPageId(null);
    setActiveArenaId(null);
    setAboutPageOpen(false);
    window.history.pushState({ acesPage: 'home', acesSection: href }, '', window.location.pathname);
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
      {!isFreshersLocked && <CircuitCanvas darkMode={isDarkLocked || theme === 'dark'} />}
      <IntroOverlay show={showIntro} onFinish={() => setShowIntro(false)} />

      <Navbar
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
      ) : aboutPageOpen ? (
        <AboutPage
          onBack={handleBackAbout}
          onNavigateSection={handleNavigateSection}
          onOpenEventPage={openEventPage}
          events={events}
        />
      ) : activeEventPage?.id === farewellEvent.id ? (
        <FarewellPage onBack={handleBackHome} />
      ) : activeEventPage ? (
        <EventDetailPage
          event={activeEventPage}
          activeArenaId={activeArenaId}
          onSelectArena={(arenaId) => {
            window.history.pushState(
              { acesPage: 'event', acesEventId: activeEventPage.id, acesArenaId: arenaId },
              '',
              window.location.pathname
            );
            setActiveArenaId(arenaId);
          }}
          onBackToArenas={() => {
            if (window.history.state?.acesArenaId) window.history.back();
            else setActiveArenaId(null);
          }}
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

          <StatsSection />

          <RepresentativesSection />

          {/* Compact Antra "Stay Up To Date" Band (sec_035) */}
          <section className="theme-surface-cta arch-grid-bg relative z-10 border-t py-20 text-center sm:py-24">
            <ScrollReveal className="mx-auto max-w-3xl px-5 sm:px-8">
              <span className="antra-pill">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c3a160]" />
                Be Part Of ACES 2026–27
              </span>
              <h2 className="theme-ink mt-5 font-[family-name:var(--font-display)] text-4xl leading-[1.1] font-extrabold tracking-[-0.03em] sm:text-6xl">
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
            </ScrollReveal>
          </section>
        </main>
      )}

      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenRegister={() => openQuickRegister(activeEventPage || events[0])}
        onOpenAdmin={() => setAdminModalOpen(true)}
      />


      <RegistrationModal
        isOpen={registerModalOpen}
        events={events.filter((event) => event.id !== farewellEvent.id)}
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
