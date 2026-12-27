import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Database,
  Search,
  Download,
  Trash2,
  RefreshCw,
  LockKeyhole,
  ShieldCheck,
  Mail,
  Send,
  FileDown,
  CheckCircle2,
} from 'lucide-react';

const registrationDate = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit', month: 'short', year: 'numeric',
  hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata',
});

function formatRegistrationDate(value) {
  if (!value) return 'Unavailable';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Unavailable' : `${registrationDate.format(date)} IST`;
}

function EmailStatusBadge({ status }) {
  const styles = {
    sent: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
    failed: 'border-rose-400/35 bg-rose-500/15 text-rose-200',
    not_configured: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
    pending: 'border-slate-600 bg-slate-800/80 text-slate-300',
  };
  const labels = {
    sent: 'Email Sent',
    failed: 'Email Failed',
    not_configured: 'SMTP Unset',
    pending: 'Pending',
  };
  const key = status || 'pending';
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${styles[key] || styles.pending}`}>
      <Mail className="h-2.5 w-2.5" />
      {labels[key] || key}
    </span>
  );
}

export default function RegistrationsAdminModal({ isOpen, events, onClose, onChanged }) {
  const [registrations, setRegistrations] = useState([]);
  const [filterEvent, setFilterEvent] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminToken, setAdminToken] = useState('');
  const [authError, setAuthError] = useState('');
  const loadingRef = useRef(false);
  const pendingDeletesRef = useRef(new Set());

  const [verifyCode, setVerifyCode] = useState('');
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [verifyResult, setVerifyResult] = useState(null);
  const [verifyError, setVerifyError] = useState('');
  const [resendingId, setResendingId] = useState(null);

  const checkSession = async () => {
    try {
      const res = await fetch('/api/admin/session', { cache: 'no-store' });
      const data = await res.json();
      setAuthenticated(Boolean(data.authenticated));
      if (!data.configured) {
        setAuthError('Admin access is not configured on the server yet. Set ACES_ADMIN_TOKEN to enable it.');
      }
      return Boolean(data.authenticated);
    } catch {
      setAuthError('Unable to reach the ACES admin service.');
      return false;
    }
  };

  const handleAdminSignIn = async (event) => {
    event.preventDefault();
    setAuthError('');
    try {
      const res = await fetch('/api/admin/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: adminToken }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Admin sign-in failed.');
        return;
      }
      setAdminToken('');
      setAuthenticated(true);
      await loadRegistrations();
    } catch {
      setAuthError('Unable to reach the ACES admin service.');
    }
  };

  const handleAdminSignOut = async () => {
    await fetch('/api/admin/session', { method: 'DELETE' }).catch(() => {});
    setAuthenticated(false);
    setRegistrations([]);
    setVerifyResult(null);
  };

  const loadRegistrations = async () => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filterEvent !== 'all') params.set('eventId', filterEvent);
      if (search.trim()) params.set('search', search.trim());
      const res = await fetch(`/api/registrations?${params.toString()}`);
      const data = await res.json();
      if (res.status === 401) {
        setAuthenticated(false);
        setRegistrations([]);
        setAuthError('Your admin session has expired. Sign in again to view registrations.');
        return;
      }
      setRegistrations(
        (data.registrations || []).filter((row) => !pendingDeletesRef.current.has(row.id))
      );
    } catch (err) {
      console.error('Failed to fetch registrations:', err);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      checkSession().then((active) => {
        if (active) loadRegistrations();
      });
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && authenticated) loadRegistrations();
  }, [filterEvent]);

  useEffect(() => {
    if (!isOpen || !authenticated) return undefined;
    const refreshId = window.setInterval(() => {
      if (document.visibilityState === 'visible') loadRegistrations();
    }, 4000);
    return () => window.clearInterval(refreshId);
  }, [isOpen, authenticated, filterEvent, search]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadRegistrations();
  };

  const handleVerifyPass = async (e, checkIn = false) => {
    if (e) e.preventDefault();
    if (!verifyCode.trim()) return;
    setVerifyLoading(true);
    setVerifyError('');
    setVerifyResult(null);
    try {
      const res = await fetch('/api/passes/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passNumber: verifyCode.trim(), checkIn }),
      });
      const data = await res.json();
      if (!res.ok) {
        setVerifyError(data.error || 'Pass verification failed.');
        return;
      }
      setVerifyResult(data.registration);
      if (checkIn) {
        await loadRegistrations();
      }
    } catch {
      setVerifyError('Unable to reach pass verification service.');
    } finally {
      setVerifyLoading(false);
    }
  };

  const handleResendPass = async (id) => {
    setResendingId(id);
    try {
      const res = await fetch(`/api/registrations/${id}/resend-pass`, {
        method: 'POST',
      });
      const data = await res.json();
      if (res.ok && data.registration) {
        setRegistrations((prev) =>
          prev.map((row) => (row.id === id ? data.registration : row))
        );
      } else {
        await loadRegistrations();
      }
    } catch (err) {
      console.error('Failed to resend pass:', err);
    } finally {
      setResendingId(null);
    }
  };

  const handleDelete = async (id) => {
    const deletedRow = registrations.find((row) => row.id === id);
    if (!deletedRow) return;
    pendingDeletesRef.current.add(id);
    setRegistrations((prev) => prev.filter((row) => row.id !== id));

    try {
      const res = await fetch(`/api/registrations/${id}`, { method: 'DELETE' });
      if (res.ok) {
        pendingDeletesRef.current.delete(id);
        onChanged?.();
      } else {
        pendingDeletesRef.current.delete(id);
        setRegistrations((prev) =>
          [...prev, deletedRow].sort((a, b) => Number(b.id) - Number(a.id))
        );
      }
    } catch (err) {
      console.error('Failed to delete registration:', err);
      pendingDeletesRef.current.delete(id);
      setRegistrations((prev) =>
        [...prev, deletedRow].sort((a, b) => Number(b.id) - Number(a.id))
      );
    }
  };

  const handleExportCsv = () => {
    if (registrations.length === 0) return;
    const headers = [
      'Pass ID',
      'Event',
      'Arena Key',
      'Full Name',
      'Email',
      'Phone',
      'Roll Number',
      'Branch',
      'Year',
      'Email Status',
      'Checked In',
      'Extra Details',
      'Registered At',
    ];
    const rows = registrations.map((r) => [
      r.pass_number || r.registration_code,
      r.event_title,
      r.competition_key || '',
      r.full_name,
      r.email,
      r.phone,
      r.roll_number,
      r.branch,
      r.year_of_study,
      r.email_status || 'pending',
      r.checked_in ? 'Yes' : 'No',
      JSON.stringify(r.extra_details || {}),
      r.created_at,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aces-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="glass-panel relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-sky-400/30"
          >
            {!authenticated && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#020614]/95 p-6 backdrop-blur-xl">
                <button type="button" onClick={onClose} aria-label="Close admin sign-in" className="absolute top-5 right-5 rounded-xl border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:text-white cursor-pointer">
                  <X className="h-4 w-4" />
                </button>
                <form onSubmit={handleAdminSignIn} className="w-full max-w-md rounded-3xl border border-sky-400/25 bg-slate-950/90 p-7 shadow-2xl sm:p-9">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/10 text-sky-200">
                    <LockKeyhole className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-center font-[family-name:var(--font-heading)] text-2xl font-bold text-white">Admin sign-in</h3>
                  <p className="mt-2 text-center text-sm leading-relaxed text-slate-400">Registration records and pass verification are restricted to authorized ACES administrators.</p>
                  <label htmlFor="aces-admin-token" className="mt-6 block text-xs font-semibold text-slate-300">Admin access token</label>
                  <input
                    id="aces-admin-token"
                    type="password"
                    autoComplete="current-password"
                    value={adminToken}
                    onChange={(event) => setAdminToken(event.target.value)}
                    required
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-sky-400"
                  />
                  {authError && <p role="alert" className="mt-3 text-xs leading-relaxed text-amber-200">{authError}</p>}
                  <button type="submit" className="mt-5 w-full rounded-xl bg-gradient-to-r from-cyan-300 to-sky-400 px-4 py-3 text-sm font-bold text-slate-950 transition hover:brightness-110 cursor-pointer">Unlock registrations</button>
                </form>
              </div>
            )}

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300">
                  <Database className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">
                    ACES Event Registration Database
                  </h3>
                  <p className="text-xs text-slate-400">
                    Protected PostgreSQL Database · JWT Authenticated · {registrations.length} matching records
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {authenticated && (
                  <button type="button" onClick={handleAdminSignOut} className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-300 hover:border-amber-300/50 hover:text-amber-100 cursor-pointer">
                    Sign out
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={registrations.length === 0}
                  className="flex items-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-200 transition hover:bg-sky-500/20 disabled:opacity-40 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export CSV
                </button>
                <button
                  type="button"
                  onClick={loadRegistrations}
                  className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:border-sky-400/50 cursor-pointer"
                  title="Refresh"
                >
                  <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:border-sky-400/50 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Pass Verification Bar */}
            <div className="border-b border-slate-800/80 bg-slate-900/50 px-6 py-3">
              <form onSubmit={(e) => handleVerifyPass(e, false)} className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Pass Verification:</span>
                </div>
                <input
                  type="text"
                  value={verifyCode}
                  onChange={(e) => setVerifyCode(e.target.value)}
                  placeholder="Enter pass ID (e.g. AAR-KLK-8492 or FRS-2026-3910)"
                  className="min-w-[240px] flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-xs text-white uppercase placeholder:normal-case placeholder:text-slate-500 outline-none focus:border-cyan-400"
                />
                <button
                  type="submit"
                  disabled={verifyLoading}
                  className="rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 cursor-pointer"
                >
                  Verify Pass
                </button>
                <button
                  type="button"
                  disabled={verifyLoading}
                  onClick={() => handleVerifyPass(null, true)}
                  className="rounded-xl bg-emerald-400/20 border border-emerald-400/40 px-3.5 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-400/30 cursor-pointer"
                >
                  Verify &amp; Check In
                </button>
              </form>

              {verifyError && (
                <div className="mt-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                  {verifyError}
                </div>
              )}

              {verifyResult && (
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-100">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                    <span>
                      Valid Pass <strong className="font-mono">{verifyResult.pass_number}</strong> ·{' '}
                      <strong>{verifyResult.full_name}</strong> ({verifyResult.roll_number}) ·{' '}
                      {verifyResult.extra_details?.competition || verifyResult.event_title}
                    </span>
                  </div>
                  <span className="rounded-full border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase">
                    {verifyResult.checked_in ? 'Checked In' : 'Not Checked In Yet'}
                  </span>
                </div>
              )}
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 bg-slate-950/60 px-6 py-3.5">
              <select
                value={filterEvent}
                onChange={(e) => setFilterEvent(e.target.value)}
                className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
              >
                <option value="all">All Events</option>
                {events.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.title}
                  </option>
                ))}
              </select>

              <form onSubmit={handleSearchSubmit} className="flex flex-1 max-w-md items-center gap-2">
                <div className="relative flex-1">
                  <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search name, roll no., email, or pass ID..."
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 py-2 pr-3 pl-9 text-xs text-white placeholder:text-slate-500 outline-none focus:border-sky-400"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-sky-400/20 px-3.5 py-2 text-xs font-semibold text-sky-200 hover:bg-sky-400/30 cursor-pointer"
                >
                  Search
                </button>
              </form>
            </div>

            {/* Table */}
            <div className="flex-1 overflow-auto p-6">
              {registrations.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-800 py-16 text-center text-sm text-slate-400">
                  No registrations found yet. Submit an event registration form to populate the database!
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-slate-800">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900/90 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                      <tr>
                        <th className="px-4 py-3">Pass ID</th>
                        <th className="px-4 py-3">Student</th>
                        <th className="px-4 py-3">Event</th>
                        <th className="px-4 py-3">Registered on</th>
                        <th className="px-4 py-3">Roll / Branch</th>
                        <th className="px-4 py-3">Pass &amp; Email</th>
                        <th className="px-4 py-3">Preferences</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70 bg-slate-950/60">
                      {registrations.map((row) => {
                        const passNo = row.pass_number || row.registration_code;
                        return (
                          <tr key={row.id} className="hover:bg-sky-500/5">
                            <td className="px-4 py-3 font-mono font-bold text-sky-300">
                              <div>{passNo}</div>
                              {row.checked_in && (
                                <span className="mt-1 inline-block rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 text-[9px] font-semibold text-emerald-200 uppercase">
                                  Checked In
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              <div className="font-semibold text-white">{row.full_name}</div>
                              <div className="text-[11px] text-slate-400">
                                {row.email} · {row.phone}
                              </div>
                            </td>
                            <td className="px-4 py-3 text-slate-200">{row.event_title}</td>
                            <td className="px-4 py-3 whitespace-nowrap text-slate-300">
                              {formatRegistrationDate(row.created_at)}
                            </td>
                            <td className="px-4 py-3">
                              <div className="font-mono text-slate-200">{row.roll_number}</div>
                              <div className="text-[11px] text-slate-400">
                                {row.branch} · {row.year_of_study}
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <EmailStatusBadge status={row.email_status} />
                            </td>
                            <td className="px-4 py-3 text-[11px] text-slate-300">
                              {Object.entries(row.extra_details || {})
                                .filter(([, val]) => Boolean(val))
                                .map(([key, val]) => (
                                  <div key={key}>
                                    <span className="text-slate-500">{key.replace(/_/g, ' ')}:</span>{' '}
                                    {String(val)}
                                  </div>
                                ))}
                            </td>
                            <td className="px-4 py-3 text-right">
                              <div className="inline-flex items-center gap-1">
                                <a
                                  href={`/api/passes/${encodeURIComponent(passNo)}/pdf`}
                                  download={`ACES-Pass-${passNo}.pdf`}
                                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-sky-500/15 hover:text-sky-300"
                                  title="Download Pass PDF"
                                >
                                  <FileDown className="h-3.5 w-3.5" />
                                </a>
                                <button
                                  type="button"
                                  disabled={resendingId === row.id}
                                  onClick={() => handleResendPass(row.id)}
                                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-emerald-500/15 hover:text-emerald-300 disabled:opacity-40 cursor-pointer"
                                  title="Resend Pass Email"
                                >
                                  <Send className={`h-3.5 w-3.5 ${resendingId === row.id ? 'animate-pulse' : ''}`} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDelete(row.id)}
                                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-500/15 hover:text-rose-300 cursor-pointer"
                                  title="Delete entry"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
