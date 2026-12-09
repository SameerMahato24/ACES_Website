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
import Footer from './components/Footer';

const aarambhIntroAudio = typeof Audio === 'undefined' ? null : new Audio('/audio/aarambh-intro.mp3');
if (aarambhIntroAudio) aarambhIntroAudio.preload = 'auto';

function playAarambhIntroSound() {
  if (!aarambhIntroAudio) return;
  aarambhIntroAudio.pause();
  aarambhIntroAudio.currentTime = 0;
  aarambhIntroAudio.volume = 0.85;
  void aarambhIntroAudio.play().catch(() => {});
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [events, setEvents] = useState([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [activeEventPageId, setActiveEventPageId] = useState(null);
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [selectedEventForModal, setSelectedEventForModal] = useState(null);
  const [adminModalOpen, setAdminModalOpen] = useState(false);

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

  const activeEventPage = useMemo(
    () => events.find((e) => e.id === activeEventPageId) || null,
    [events, activeEventPageId]
  );

  const openEventPage = (eventItem) => {
    if (!eventItem) return;
    if (eventItem.id === 'aces-aarambh') playAarambhIntroSound();
    setActiveEventPageId(eventItem.id);
  };

  const openQuickRegister = (eventItem) => {
    const target = eventItem || events[0] || null;
    if (target?.id === 'aces-aarambh') {
      openEventPage(target);
      return;
    }
    setSelectedEventForModal(target);
    setRegisterModalOpen(true);
  };

  const handleNavigateSection = (href) => {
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
    <div className="aces-site relative min-h-screen bg-[#020614] text-slate-100">
      <CircuitCanvas />
      <IntroOverlay show={showIntro} onFinish={() => setShowIntro(false)} />

      <Navbar
        onOpenAdmin={() => setAdminModalOpen(true)}
        onOpenRegister={() => openQuickRegister(activeEventPage || events[0])}
        onNavigateSection={handleNavigateSection}
      />

      {activeEventPage ? (
        <EventDetailPage
          event={activeEventPage}
          onBack={() => setActiveEventPageId(null)}
          onRegistered={fetchEvents}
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
        onRegistered={fetchEvents}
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
