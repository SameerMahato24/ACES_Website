import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, Sparkles, ShieldCheck } from 'lucide-react';
import DigitalPassCard from './DigitalPassCard';
import { authorizedRegistrationFetch } from '../utils/apiAuth';

const BRANCH_OPTIONS = [
  'Computer Engineering (CE)',
  'Computer Science & Engineering (CSE)',
  'Information Technology (IT)',
  'AI & Data Science (AIDS)',
  'Electronics & Computer',
  'Other Engineering Branch',
];

const YEAR_OPTIONS = ['First Year (FE)', 'Second Year (SE)', 'Third Year (TE)', 'Final Year (BE)'];

function getEntryModes(competition) {
  if (competition === 'KALAKRITI' || competition === 'DRISHTI' || competition === 'VIJAYPATH') return ['Solo Entry'];
  if (['KURUKSHETRA', 'KALPA', 'NRITYA', 'YANTRA'].includes(competition)) {
    return ['Solo Entry', 'Duo (2 participants)', 'Trio (3 participants)', 'Quad (4 participants)'];
  }
  if (competition === 'DRISHYA') return ['Solo Entry', 'Duo (2 participants)', 'Trio (3 participants)'];
  if (competition === 'CHAKRAVYUH') return ['Duo (2 participants)', 'Trio (3 participants)', 'Quad (4 participants)'];
  return ['Solo Entry', 'Duo (2 participants)', 'Quad (4 participants)'];
}

function getParticipantCount(mode) {
  if (mode?.startsWith('Duo')) return 2;
  if (mode?.startsWith('Trio')) return 3;
  if (mode?.startsWith('Quad')) return 4;
  return 1;
}

export default function RegistrationModal({ isOpen, events, selectedEvent, onClose, onRegistered, onSelectAarambh }) {
  const [eventId, setEventId] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [branch, setBranch] = useState(BRANCH_OPTIONS[0]);
  const [yearOfStudy, setYearOfStudy] = useState(YEAR_OPTIONS[0]);
  const [extraDetails, setExtraDetails] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(null);

  const activeEvent = events.find((e) => e.id === eventId) || selectedEvent || events[0];
  const activeCustomFields = (activeEvent?.custom_fields || []).filter(
    (field) => !(activeEvent?.id === 'aces-freshers-party' && field.name === 'refreshment_preference')
  );
  const selectedCompetition = activeEvent?.id === 'aces-aarambh'
    ? extraDetails.competition?.split(' ')[0]
    : '';
  const participantCount = getParticipantCount(extraDetails.entry_mode);

  const updateExtraField = (fieldName, value) => {
    setExtraDetails((previous) => {
      const next = { ...previous, [fieldName]: value };
      if (fieldName === 'competition') {
        const competition = value.split(' ')[0];
        const allowedModes = getEntryModes(competition);
        if (!allowedModes.includes(next.entry_mode)) next.entry_mode = allowedModes[0];
      }
      if (fieldName === 'entry_mode' || fieldName === 'competition') {
        for (let number = 2; number <= 4; number += 1) {
          delete next[`participant_${number}_name`];
          delete next[`participant_${number}_roll_number`];
        }
      }
      return next;
    });
  };

  useEffect(() => {
    if (isOpen) {
      const target = selectedEvent || events[0];
      if (target) {
        setEventId(target.id);
        const defaults = {};
        (target.custom_fields || [])
          .filter((f) => !(target.id === 'aces-freshers-party' && f.name === 'refreshment_preference'))
          .forEach((f) => {
          if (f.type === 'select' && f.options?.length) {
            defaults[f.name] = f.options[0];
          } else {
            defaults[f.name] = '';
          }
        });
        if (target.id === 'aces-aarambh') defaults.competition = '';
        setExtraDetails(defaults);
      }
      setError('');
      setConfirmed(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, selectedEvent?.id]);

  const handleEventChange = (nextId) => {
    setEventId(nextId);
    const nextEv = events.find((e) => e.id === nextId);
    if (nextEv?.id === 'aces-aarambh') {
      onClose();
      onSelectAarambh?.(nextEv);
      return;
    }
    const defaults = {};
    (nextEv?.custom_fields || [])
      .filter((f) => !(nextEv?.id === 'aces-freshers-party' && f.name === 'refreshment_preference'))
      .forEach((f) => {
      defaults[f.name] = f.type === 'select' && f.options?.length ? f.options[0] : '';
    });
    if (nextEv?.id === 'aces-aarambh') defaults.competition = '';
    setExtraDetails(defaults);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await authorizedRegistrationFetch('/api/registrations', {
        method: 'POST',
        body: JSON.stringify({
          eventId: activeEvent.id,
          fullName,
          email,
          phone,
          rollNumber,
          branch,
          yearOfStudy,
          extraDetails,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Registration failed. Please check your inputs.');
        return;
      }

      const payload = { registration: data.registration, passToken: data.passToken };
      setConfirmed(payload);
      setFullName('');
      setEmail('');
      setPhone('');
      setRollNumber('');
      onRegistered?.(payload);
    } catch {
      setError('Network error while connecting to ACES registration database.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3 }}
            className="registration-panel relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-sky-400/40 p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 rounded-full border border-slate-700 bg-slate-900/80 p-2 text-slate-300 transition hover:border-sky-400/50 hover:text-white cursor-pointer"
              aria-label="Close registration modal"
            >
              <X className="h-4 w-4" />
            </button>

            {confirmed ? (
              <DigitalPassCard
                registration={confirmed.registration}
                passToken={confirmed.passToken}
                onRegisterAnother={() => setConfirmed(null)}
                onDone={onClose}
              />
            ) : (
              /* Registration Form */
              <form onSubmit={handleSubmit}>
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-sky-400 uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  ACES Event Registration Portal
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-bold text-white">
                  Reserve Your Entry Pass
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Data is saved securely to the ACES PostgreSQL database and your event pass is emailed automatically.
                </p>

                {error && (
                  <div className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-200">
                    {error}
                  </div>
                )}

                <div className="mt-5 space-y-4">
                  {/* Event Selector */}
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Select Event *
                    </label>
                    <select
                      value={activeEvent?.id || ''}
                      onChange={(e) => handleEventChange(e.target.value)}
                      className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-400"
                    >
                      {events.map((ev) => (
                        <option key={ev.id} value={ev.id}>
                          {ev.title} — {ev.date_label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Student Core Info */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                        {activeEvent?.id === 'aces-aarambh' && participantCount > 1 ? 'Participant 1 full name *' : 'Full Name *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Aarav Sharma"
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-sky-400"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                        College Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="aarav@college.edu"
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-sky-400"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-sky-400"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                        {activeEvent?.id === 'aces-aarambh' && participantCount > 1 ? 'Participant 1 roll number / PRN *' : 'Roll No. / PRN *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={rollNumber}
                        onChange={(e) => setRollNumber(e.target.value)}
                        placeholder="e.g. CE2026-042"
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white uppercase placeholder:normal-case placeholder:text-slate-500 outline-none focus:border-sky-400"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                        Department / Branch *
                      </label>
                      <select
                        value={branch}
                        onChange={(e) => setBranch(e.target.value)}
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-400"
                      >
                        {BRANCH_OPTIONS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                        Academic Year *
                      </label>
                      <select
                        value={yearOfStudy}
                        onChange={(e) => setYearOfStudy(e.target.value)}
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-400"
                      >
                        {YEAR_OPTIONS.map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Dynamic Event-Specific Fields */}
                  {activeCustomFields.length > 0 && (
                    <div className="rounded-2xl border border-sky-400/20 bg-sky-950/20 p-4">
                      <div className="mb-3 text-[11px] font-bold tracking-[0.18em] text-sky-300 uppercase">
                        {activeEvent.title} Preferences
                      </div>
                      <div className="space-y-3">
                        {activeCustomFields.map((field) => {
                          const fieldOptions = field.name === 'entry_mode' && selectedCompetition
                            ? getEntryModes(selectedCompetition)
                            : field.options;
                          return (
                          <div key={field.name}>
                            <label className="mb-1 block text-xs font-medium text-slate-300">
                              {field.label} {field.required ? '*' : ''}
                            </label>
                            {field.type === 'select' ? (
                              <select
                                required={field.required}
                                value={extraDetails[field.name] || ''}
                                onChange={(e) => updateExtraField(field.name, e.target.value)}
                                className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2 text-sm text-white outline-none focus:border-sky-400"
                              >
                                {field.name === 'competition' && <option value="">Choose a competition</option>}
                                {fieldOptions?.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <input
                                type="text"
                                required={field.required}
                                value={extraDetails[field.name] || ''}
                                onChange={(e) => updateExtraField(field.name, e.target.value)}
                                placeholder={field.placeholder || ''}
                                className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 outline-none focus:border-sky-400"
                              />
                            )}
                          </div>
                          );
                        })}
                        {activeEvent.id === 'aces-aarambh' && selectedCompetition && !['KALAKRITI', 'DRISHTI', 'VIJAYPATH'].includes(selectedCompetition) && participantCount > 1 && (
                          <div className="grid gap-3 border-t border-sky-300/15 pt-4 sm:grid-cols-2">
                            {Array.from({ length: participantCount - 1 }, (_, index) => index + 2).map((participantNumber) => (
                              <fieldset key={participantNumber} className="rounded-xl border border-sky-300/15 bg-slate-950/25 p-4">
                                <legend className="px-1 text-xs font-bold text-sky-100">Participant {participantNumber}</legend>
                                <label className="mt-1 block text-[11px] text-slate-300" htmlFor={`modal-participant-${participantNumber}-name`}>Full name *</label>
                                <input
                                  id={`modal-participant-${participantNumber}-name`}
                                  required
                                  value={extraDetails[`participant_${participantNumber}_name`] || ''}
                                  onChange={(event) => updateExtraField(`participant_${participantNumber}_name`, event.target.value)}
                                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-sky-400"
                                />
                                <label className="mt-3 block text-[11px] text-slate-300" htmlFor={`modal-participant-${participantNumber}-roll`}>Roll number / PRN *</label>
                                <input
                                  id={`modal-participant-${participantNumber}-roll`}
                                  required
                                  value={extraDetails[`participant_${participantNumber}_roll_number`] || ''}
                                  onChange={(event) => updateExtraField(`participant_${participantNumber}_roll_number`, event.target.value)}
                                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-sky-400"
                                />
                              </fieldset>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                    <ShieldCheck className="h-4 w-4 text-sky-400" />
                    <span>Instant verified ACES pass stored securely</span>
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(56,189,248,0.35)] transition hover:scale-[1.01] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      <span>Confirm Registration</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
