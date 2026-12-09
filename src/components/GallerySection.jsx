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
        const cover = items.find((item) => item.cover) || items.find((item) => item.coverLoop) || items[0];
        return {
          ...cover,
          id: `album-${fest}`,
          fest,
          title: fest,
          caption: `${items.length} ${items.length === 1 ? 'item' : 'photos and videos'} · Open to view the collection`,
          albumCount: items.length,
          isAlbumCover: true,
          videoUrl: cover.coverLoop ? cover.videoUrl : undefined,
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
    <section id="gallery" className="relative z-10 py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Photo Gallery Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.24em] text-cyan-300 uppercase">
              <Camera className="h-3.5 w-3.5" />
              ACES Moments &amp; Memories
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {activeAlbum || 'Club Photo Gallery'}
              </h2>
              {activeAlbum && (
                <button
                  type="button"
                  onClick={() => setActiveAlbum(null)}
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-300/25 bg-slate-900/75 px-3.5 py-2 text-xs font-semibold text-cyan-100 transition hover:border-cyan-300/60 hover:bg-cyan-950/50"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> All event albums
                </button>
              )}
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              {activeAlbum
                ? `Explore ${activeAlbumItems.length} photos and videos from this event.`
                : 'Capturing workshops, council installations, festive celebrations, and team unity across academic years.'}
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
                  className={`rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-cyan-300 to-sky-400 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.35)]'
                      : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200'
                  }`}
                >
                  {year}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sub-filter */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-medium text-slate-500">Event filter:</span>
          {festOptions.map((fest) => {
            const active = activeFest === fest;
            return (
              <button
                key={fest}
                type="button"
              onClick={() => handleFestSelect(fest)}
                className={`rounded-full px-3.5 py-1 text-xs font-medium transition cursor-pointer ${
                  active
                    ? 'border border-cyan-400/50 bg-cyan-500/15 text-cyan-200'
                    : 'border border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {fest}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-flow-dense auto-rows-[250px] grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3"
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
                onClick={() => item.isAlbumCover ? openAlbum(item.fest) : setLightboxIndex(idx)}
                className={`group glass-panel relative cursor-pointer overflow-hidden rounded-3xl border border-slate-800/90 transition hover:border-cyan-400/50 ${item.span}`}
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
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/25 bg-slate-950/50 text-cyan-300/80">
                      <ImagePlus className="h-5 w-5" />
                    </div>
                    <span className="mt-3 rounded-full border border-white/10 bg-black/40 px-3 py-0.5 text-[10px] font-semibold tracking-[0.2em] text-slate-300 uppercase">
                      {item.year} · Archive Slot
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/90 via-black/25 to-transparent p-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-cyan-400/35 bg-slate-950/75 px-3 py-1 text-[10px] font-bold tracking-wider text-cyan-200 uppercase backdrop-blur-md">
                      {item.fest}
                    </span>
                    <span className="flex items-center gap-2">
                      {item.isAlbumCover ? (
                        <span className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/25 bg-black/60 px-2.5 text-[10px] font-bold text-white shadow-[0_0_20px_rgba(255,255,255,.18)]">
                          <Images className="h-3.5 w-3.5" /> {item.albumCount}
                        </span>
                      ) : item.videoUrl && (
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white shadow-[0_0_20px_rgba(255,255,255,.18)]">
                          <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                        </span>
                      )}
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white opacity-0 transition group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] text-cyan-300/90">
                      <Calendar className="h-3 w-3" />
                      <span>{item.date}</span>
                    </div>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-xs text-slate-200/90">{item.caption}</p>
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
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/92 p-4 backdrop-blur-lg"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-4xl overflow-hidden rounded-3xl border border-cyan-400/35"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 z-10 rounded-full border border-white/15 bg-black/70 p-2 text-white hover:border-cyan-400 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative flex h-[420px] items-center justify-center bg-slate-950 sm:h-[520px]">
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
                    <ImagePlus className="h-12 w-12 text-cyan-300/80" />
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
                        setLightboxIndex((prev) => (prev - 1 + lightboxItems.length) % lightboxItems.length)
                      }
                      className="absolute left-3 rounded-full border border-white/15 bg-black/65 p-2.5 text-white hover:border-cyan-400 cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex((prev) => (prev + 1) % lightboxItems.length)}
                      className="absolute right-3 rounded-full border border-white/15 bg-black/65 p-2.5 text-white hover:border-cyan-400 cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 bg-slate-950/90 p-5">
                <div>
                  <div className="text-xs font-semibold text-cyan-300">
                    {activeLightboxItem.year} · {activeLightboxItem.fest}
                  </div>
                  <h4 className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                    {activeLightboxItem.title}
                  </h4>
                  <p className="mt-1 text-xs text-slate-400">{activeLightboxItem.caption}</p>
                </div>
                <div className="font-mono text-xs text-slate-500">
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
