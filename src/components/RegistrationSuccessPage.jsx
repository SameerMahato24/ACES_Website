import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import DigitalPassCard from './DigitalPassCard';

export default function RegistrationSuccessPage({
  registration,
  passToken,
  onBackHome,
  onRegisterAnother,
  onOpenEPass,
}) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [registration?.pass_number]);

  if (!registration) return null;

  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative z-10 mx-auto max-w-4xl px-4 pt-28 pb-24 sm:px-6 lg:px-8"
    >
      <button
        type="button"
        onClick={onBackHome}
        className="mb-6 inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-200 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to ACES Home
      </button>

      <div className="registration-panel rounded-3xl border border-emerald-400/35 p-6 sm:p-10">
        <DigitalPassCard
          registration={registration}
          passToken={passToken}
          mode="success"
          onRegisterAnother={onRegisterAnother}
          onDone={onBackHome}
          onOpenEPass={onOpenEPass}
        />
      </div>
    </motion.main>
  );
}
