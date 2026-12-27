import { motion, useReducedMotion } from 'framer-motion';
import { useEffect } from 'react';
import { ArrowLeft, GraduationCap, Sparkles } from 'lucide-react';

export default function FarewellPage({ onBack }) {
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);
  return (
    <main className="relative z-10 flex min-h-[85dvh] items-center justify-center overflow-hidden bg-[#171316] px-5 pt-28 pb-16 text-[#fff6e8]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(155,72,89,0.28),transparent_48%),radial-gradient(ellipse_at_85%_75%,rgba(182,130,65,0.23),transparent_45%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-25" style={{ backgroundImage: 'linear-gradient(45deg, transparent 49.7%, #c19c67 50%, transparent 50.3%), linear-gradient(-45deg, transparent 49.7%, #c19c67 50%, transparent 50.3%)', backgroundSize: '140px 140px' }} />
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        className="relative w-full max-w-2xl rounded-[2rem] border border-[#c7a775]/35 bg-[#21191b]/95 px-6 py-10 text-center shadow-[0_24px_90px_rgba(0,0,0,0.35)] sm:px-12 sm:py-14"
      >
        <button type="button" onClick={onBack} className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-[#c7a775]/35 px-3 py-2 text-xs font-semibold text-[#ead7ba] transition hover:bg-white/10">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <div className="mx-auto mt-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#c7a775]/50 bg-[#c7a775]/10 text-[#e7c58d]">
          <GraduationCap className="h-8 w-8" strokeWidth={1.5} />
        </div>
        <p className="mt-6 font-mono text-xs font-semibold tracking-[0.26em] text-[#e7c58d] uppercase">ACES · Class of 2027</p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-5xl font-extrabold tracking-tight sm:text-7xl">Farewell</h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[#ddcec4] sm:text-lg">A celebration of the memories, friendships and milestones that shaped our graduating batch.</p>
        <div className="mx-auto mt-7 inline-flex items-center gap-2 rounded-full border border-[#c7a775]/45 bg-[#c7a775]/12 px-5 py-2.5 text-sm font-semibold text-[#f3d59e]">
          <Sparkles className="h-4 w-4" /> Happening soon
        </div>
        <p className="mt-3 text-sm text-[#bcaea5]">Details will be announced soon.</p>
      </motion.div>
    </main>
  );
}
