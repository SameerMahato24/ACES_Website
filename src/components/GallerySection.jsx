import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Calendar,
  Expand,
  X,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Play,
  Images,
  ArrowLeft,
} from 'lucide-react';
import { GALLERY_ITEMS, GALLERY_YEARS } from '../data/galleryData';
import ScrollReveal from './ScrollReveal';

export default function GallerySection() {
  const [activeYear, setActiveYear] = useState('2026–27 (Current)');
  const [activeFest, setActiveFest] = useState('All Fests');
  const [activeAlbum, setActiveAlbum] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const festOptions = useMemo(() => {
    const scoped =
      activeYear === 'All Years'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.year === activeYear);
    return ['All Fests', ...Array.from(new Set(scoped.map((item) => item.fest)))];
  }, [activeYear]);

  const filteredItems = useMemo(() => {
    return GALLERY_ITEMS.filter((item) => {
      const matchYear = activeYear === 'All Years' || item.year === activeYear;
      const matchFest = activeFest === 'All Fests' || item.fest === activeFest;
      return matchYear && matchFest;
    });
  }, [activeYear, activeFest]);

  const albums = useMemo(() => {
    const grouped = new Map();
    filteredItems.forEach((item) => {
      if (!grouped.has(item.fest)) grouped.set(item.fest, []);
      grouped.get(item.fest).push(item);
    });
    const displayOrder = ['GENESIS Gen AI Workshop', 'Team Bonding Session 2026', 'Engineers Day'];
    return Array.from(grouped, ([fest, items]) => ({ fest, items })).sort((a, b) => {
      const aOrder = displayOrder.indexOf(a.fest);
      const bOrder = displayOrder.indexOf(b.fest);
      if (aOrder === -1 && bOrder === -1) return 0;
      if (aOrder === -1) return 1;
      if (bOrder === -1) return -1;
      return aOrder - bOrder;
    });
  }, [filteredItems]);

  const activeAlbumItems = useMemo(
    () => (activeAlbum ? filteredItems.filter((item) => item.fest === activeAlbum) : []),
    [activeAlbum, filteredItems]
  );
  const lightboxItems = activeAlbum ? activeAlbumItems : filteredItems;
  const displayItems = activeAlbum
    ? activeAlbumItems.map((item) => ({ ...item, isAlbumCover: false }))
    : albums.map(({ fest, items }) => {
        const cover =
          items.find((item) => item.cover) || items.find((item) => item.coverLoop) || items[0];
        return {
          ...cover,
          id: `album-${fest}`,
          fest,
          title: fest,
          caption: `${items.length} ${items.length === 1 ? 'item' : 'photos and videos'} · Open to view the collection`,
          albumCount: items.length,
          isAlbumCover: true,
          videoUrl: cover.videoUrl,
        };
      });

  const handleYearSelect = (year) => {
    setActiveYear(year);
    setActiveFest('All Fests');
    setActiveAlbum(null);
    setLightboxIndex(null);
  };

  const handleFestSelect = (fest) => {
    setActiveFest(fest);
    setActiveAlbum(null);
    setLightboxIndex(null);
  };

  const openAlbum = (fest) => {
    setActiveAlbum(fest);
    setLightboxIndex(null);
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeLightboxItem =
    lightboxIndex !== null && lightboxItems[lightboxIndex] ? lightboxItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="theme-surface-alt relative z-10 overflow-hidden border-t border-[var(--aces-border)] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/45 to-transparent"
      />
      {/* Signature giant gradient "gallery" background watermark */}
      <div
        aria-hidden="true"
        className="section-watermark-text pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 select-none font-[family-name:var(--font-display)] font-extrabold leading-none tracking-[-0.04em]"
        style={{ fontSize: 'clamp(5.5rem, 21vw, 19rem)' }}
      >
        gallery
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="antra-pill">
              <Camera className="h-3 w-3 text-[#c3a160]" />
              ACES Moments &amp; Memories
            </span>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <h2 className="theme-ink font-[family-name:var(--font-display)] text-4xl leading-[1.1] font-extrabold tracking-[-0.03em] sm:text-6xl">
                {activeAlbum ? (
                  activeAlbum
                ) : (
                  <>
                    Memories That <span className="gold-text-gradient">Define Us</span>
                  </>
                )}
              </h2>
              {activeAlbum && (
                <button
                  type="button"
                  onClick={() => setActiveAlbum(null)}
                  className="theme-filter-inactive inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold shadow-sm transition"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> All event albums
                </button>
              )}
            </div>
            <p className="theme-muted mt-3 max-w-2xl text-sm leading-relaxed sm:text-base">
              {activeAlbum
                ? `Explore ${activeAlbumItems.length} photos and videos from this event.`
                : 'Capturing workshops, council installations, festive celebrations, and team unity across academic years — with live autoplay video reels.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {GALLERY_YEARS.map((year) => {
              const active = activeYear === year;
              return (
                <button
                  key={year}
                  type="button"
                  onClick={() => handleYearSelect(year)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold tracking-wide transition ${
                    active ? 'theme-filter-active' : 'theme-filter-inactive'
                  }`}
                >
                  {year}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Event Sub-filter */}
        <ScrollReveal className="mt-7 flex flex-wrap items-center gap-2" delay={0.08}>
          <span className="theme-subtle mr-1 text-xs font-semibold">Event filter:</span>
          {festOptions.map((fest) => {
            const active = activeFest === fest;
            return (
              <button
                key={fest}
                type="button"
                onClick={() => handleFestSelect(fest)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#c3a160] text-white shadow-[0_4px_14px_rgba(195,161,96,0.35)]'
                    : 'theme-filter-inactive'
                }`}
              >
                {fest}
              </button>
            );
          })}
        </ScrollReveal>

        {/* Gallery Grid — Preserves ALL photos, videos & autoplay loops */}
        <motion.div
          layout
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.08 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid grid-flow-dense auto-rows-[260px] grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {displayItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                onClick={() => (item.isAlbumCover ? openAlbum(item.fest) : setLightboxIndex(idx))}
                className={`group relative cursor-pointer overflow-hidden rounded-[1.5rem] border border-[#141513]/10 bg-[#141513] shadow-[0_12px_34px_rgba(20,21,19,0.08)] transition-all duration-400 hover:-translate-y-1 hover:border-[#c3a160]/70 hover:shadow-[0_24px_50px_rgba(20,21,19,0.16)] ${item.span}`}
              >
                {item.videoUrl && (item.coverLoop || item.autoplayPreview) ? (
                  <video
                    src={item.videoUrl}
                    poster={item.imageUrl || undefined}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload={item.autoplayPreview ? 'auto' : 'metadata'}
                    aria-label={`${item.title} muted looping preview`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className={`relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${item.palette} p-6`}
                  >
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d7c090]/35 bg-[#141513]/65 text-[#e5d1a4]">
                      <ImagePlus className="h-5 w-5" />
                    </div>
                    <span className="mt-3 rounded-full border border-white/15 bg-black/45 px-3 py-0.5 text-[10px] font-semibold tracking-[0.2em] text-white/85 uppercase">
                      {item.videoUrl ? 'Video Collection' : `${item.year} · Archive Slot`}
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#141513]/90 via-[#141513]/20 to-transparent p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/25 bg-[#141513]/55 px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-md">
                      {item.fest}
                    </span>
                    <span className="flex items-center gap-2">
                      {item.isAlbumCover ? (
                        <span className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#d7c090]/50 bg-[#c3a160]/90 px-2.5 text-[10px] font-bold text-white shadow-sm">
                          <Images className="h-3.5 w-3.5" /> {item.albumCount}
                        </span>
                      ) : (
                        item.videoUrl && (
                          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-[#141513]/65 text-white backdrop-blur-sm">
                            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                          </span>
                        )
                      )}
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/90 text-[#141513] opacity-0 transition group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#e5d1a4]">
                      <Calendar className="h-3 w-3" />
                      <span>{item.date}</span>
                    </div>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-extrabold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-xs text-white/82">{item.caption}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0e0f0d]/92 p-4 backdrop-blur-lg"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[1.75rem] border border-[#c3a160]/35 bg-[#141513] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 z-10 cursor-pointer rounded-full border border-white/20 bg-black/70 p-2 text-white transition hover:border-[#c3a160] hover:bg-[#c3a160]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative flex h-[420px] items-center justify-center bg-black sm:h-[520px]">
                {activeLightboxItem.videoUrl ? (
                  <video
                    src={activeLightboxItem.videoUrl}
                    poster={activeLightboxItem.imageUrl || undefined}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={`${activeLightboxItem.title} video with original audio`}
                    className="h-full w-full bg-black object-contain"
                  />
                ) : activeLightboxItem.imageUrl ? (
                  <img
                    src={activeLightboxItem.imageUrl}
                    alt={activeLightboxItem.title}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${activeLightboxItem.palette} p-8 text-center`}
                  >
                    <ImagePlus className="h-12 w-12 text-[#e5d1a4]" />
                    <div className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                      {activeLightboxItem.title}
                    </div>
                  </div>
                )}

                {lightboxItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (prev) => (prev - 1 + lightboxItems.length) % lightboxItems.length
                        )
                      }
                      className="absolute left-3 cursor-pointer rounded-full border border-white/20 bg-black/65 p-2.5 text-white transition hover:border-[#c3a160] hover:bg-[#c3a160]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex((prev) => (prev + 1) % lightboxItems.length)}
                      className="absolute right-3 cursor-pointer rounded-full border border-white/20 bg-black/65 p-2.5 text-white transition hover:border-[#c3a160] hover:bg-[#c3a160]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#141513] p-5">
                <div>
                  <div className="text-xs font-semibold text-[#e5d1a4]">
                    {activeLightboxItem.year} · {activeLightboxItem.fest}
                  </div>
                  <h4 className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-extrabold text-white">
                    {activeLightboxItem.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#bab7ae]">{activeLightboxItem.caption}</p>
                </div>
                <div className="font-mono text-xs text-[#9c9990]">
                  {lightboxIndex + 1} / {lightboxItems.length}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
