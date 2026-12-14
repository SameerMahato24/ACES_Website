import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, ShieldAlert } from 'lucide-react';
import DigitalPassCard from './DigitalPassCard';

export default function VerifiedEPassPage({ passNumber, signature, onBackHome }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [registration, setRegistration] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    let cancelled = false;

    async function verify() {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(
          `/api/epass/${encodeURIComponent(passNumber)}?sig=${encodeURIComponent(signature)}`,
          { cache: 'no-store' }
        );
        const data = await res.json();
        if (cancelled) return;
        if (!res.ok || !data.valid) {
          setError(data.error || 'This E-Pass is invalid or has been tampered with.');
          setRegistration(null);
          return;
        }
        setRegistration(data.registration);
      } catch {
        if (!cancelled) {
          setError('Unable to reach the ACES E-Pass verification server.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    if (passNumber && signature) {
      verify();
    } else {
      setLoading(false);
      setError('Missing pass number or cryptographic signature.');
    }

    return () => {
      cancelled = true;
    };
  }, [passNumber, signature]);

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
        Back to ACES Website
      </button>

      <div className="registration-panel rounded-3xl border border-cyan-400/30 p-6 sm:p-10">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-cyan-300" />
            <p className="mt-4 text-sm text-slate-300">
              Verifying cryptographic E-Pass signature...
            </p>
          </div>
        ) : error ? (
          <div className="py-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-rose-400/45 bg-rose-500/15 text-rose-300">
              <ShieldAlert className="h-8 w-8" />
            </div>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
              Invalid or Tampered E-Pass
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-rose-200">
              {error}
            </p>
            <p className="mt-3 text-xs text-slate-400">
              Official ACES E-Passes are cryptographically signed and cannot be edited or duplicated.
            </p>
          </div>
        ) : (
          <DigitalPassCard
            registration={registration}
            mode="epass"
            onDone={onBackHome}
          />
        )}
      </div>
    </motion.main>
  );
}
