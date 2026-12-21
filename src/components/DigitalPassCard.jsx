import { useState } from 'react';
import {
  CheckCircle2,
  Download,
  MapPin,
  Calendar,
  Sparkles,
  ShieldCheck,
  Copy,
  Check,
  ExternalLink,
  Users,
} from 'lucide-react';
import { getPassTheme } from '../config/passThemes';

function ThemeMotifSvg({ motif, palette }) {
  if (motif === 'canvas') {
    return (
      <svg aria-hidden="true" viewBox="0 0 400 120" className="pointer-events-none absolute inset-0 h-full w-full opacity-25">
        <path d="M18 24 C 110 8, 220 42, 375 18" fill="none" stroke={palette.accentSecondary} strokeWidth="1.2" />
        <path d="M24 98 C 140 82, 240 112, 382 90" fill="none" stroke={palette.accent} strokeWidth="0.9" strokeDasharray="4 4" />
        <rect x="10" y="10" width="380" height="100" fill="none" stroke={palette.border} strokeWidth="0.8" />
      </svg>
    );
  }
  if (motif === 'grid' || motif === 'circuit') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: `linear-gradient(${palette.accent}33 1px, transparent 1px), linear-gradient(90deg, ${palette.accent}33 1px, transparent 1px)`,
          backgroundSize: '26px 26px',
        }}
      />
    );
  }
  if (motif === 'disco') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          background: `radial-gradient(circle at 85% 18%, ${palette.accent}44, transparent 42%), radial-gradient(circle at 12% 88%, ${palette.accentSecondary}38, transparent 42%)`,
        }}
      />
    );
  }
  if (motif === 'wave') {
    return (
      <svg aria-hidden="true" viewBox="0 0 400 120" className="pointer-events-none absolute inset-0 h-full w-full opacity-20">
        <path d="M0 95 Q 100 55, 200 92 T 400 84" fill="none" stroke={palette.accent} strokeWidth="1.5" />
        <path d="M0 105 Q 110 72, 210 102 T 400 96" fill="none" stroke={palette.accentSecondary} strokeWidth="1" />
      </svg>
    );
  }
  if (motif === 'aperture') {
    return (
      <svg aria-hidden="true" viewBox="0 0 200 200" className="pointer-events-none absolute -top-6 -right-6 h-40 w-40 opacity-15">
        <circle cx="100" cy="100" r="78" fill="none" stroke={palette.accent} strokeWidth="1.5" />
        <circle cx="100" cy="100" r="52" fill="none" stroke={palette.accentSecondary} strokeWidth="1" strokeDasharray="6 4" />
      </svg>
    );
  }
  return null;
}

function MinimalBarcode({ passNumber, color }) {
  const code = String(passNumber || 'ACES-2026-0000');
  const bars = [];
  for (let i = 0; i < 38; i += 1) {
    const ch = code.charCodeAt(i % code.length);
    const width = ((ch + i * 3) % 3) + 1;
    bars.push({ x: i * 4.5, width });
  }

  return (
    <svg viewBox="0 0 172 24" className="h-6 w-40" aria-hidden="true">
      {bars.map((bar, idx) => (
        <rect key={idx} x={bar.x} y={0} width={bar.width} height={24} fill={color} opacity={0.85} />
      ))}
    </svg>
  );
}

function getSquadMembers(registration) {
  const details = registration.extra_details || {};
  const list = [];
  for (let i = 2; i <= 4; i += 1) {
    const name = String(details[`participant_${i}_name`] || '').trim();
    const roll = String(details[`participant_${i}_roll_number`] || '').trim();
    if (name) list.push({ number: i, name, roll });
  }
  return list;
}

function getExtraPreferences(registration) {
  const details = registration.extra_details || {};
  const ignore = new Set([
    'competition',
    'entry_mode',
    'participation_track',
    'refreshment_preference',
    'participant_2_name',
    'participant_2_roll_number',
    'participant_3_name',
    'participant_3_roll_number',
    'participant_4_name',
    'participant_4_roll_number',
  ]);
  return Object.entries(details)
    .filter(([k, v]) => !ignore.has(k) && String(v || '').trim())
    .map(([k, v]) => ({
      label: k.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      value: String(v).trim(),
    }));
}

export default function DigitalPassCard({
  registration,
  passToken,
  mode = 'success',
  onRegisterAnother,
  onDone,
  onOpenEPass,
}) {
  const [copied, setCopied] = useState(false);

  if (!registration) return null;

  const theme = getPassTheme(
    registration.event_id,
    registration.extra_details,
    registration.competition_key
  );
  const p = theme.palette;
  const passNumber = registration.pass_number || registration.registration_code;
  const competitionName = registration.extra_details?.competition || registration.event_title;
  const entryMode =
    registration.extra_details?.entry_mode ||
    registration.extra_details?.participation_track ||
    'Official Entry';
  const squadMembers = getSquadMembers(registration);
  const extraPrefs = getExtraPreferences(registration);

  const pdfUrl = passToken
    ? `/api/passes/${encodeURIComponent(passNumber)}/pdf?token=${encodeURIComponent(passToken)}`
    : registration.pass_signature
      ? `/api/passes/${encodeURIComponent(passNumber)}/pdf?sig=${encodeURIComponent(registration.pass_signature)}`
      : null;

  const epassHref =
    registration.epass_url ||
    (registration.pass_signature
      ? `${window.location.origin}/?epass=${encodeURIComponent(passNumber)}&sig=${encodeURIComponent(registration.pass_signature)}`
      : '');

  const handleCopyLink = async () => {
    if (!epassHref) return;
    try {
      await navigator.clipboard.writeText(epassHref);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div className="py-2 text-center">
      {mode === 'success' ? (
        <>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/45 bg-emerald-500/15 text-emerald-300 shadow-[0_0_32px_rgba(52,211,153,0.3)]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-extrabold text-white sm:text-4xl">
            Successfully Registered
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300">
            Your official ACES E-Pass (<strong className="font-mono text-cyan-200">{passNumber}</strong>) has been generated with all your verified details. Download the PDF pass below to keep or send via Gmail — scanning the QR code with Google Lens opens this tamper-proof E-Pass.
          </p>
        </>
      ) : (
        <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/45 bg-emerald-500/15 px-4 py-2 text-xs font-bold tracking-[0.14em] text-emerald-200 uppercase">
          <ShieldCheck className="h-4 w-4 text-emerald-300" />
          Verified Official ACES E-Pass · Read-Only Anti-Tamper
        </div>
      )}

      {/* Themed Minimalistic Digital Pass Card */}
      <div
        className="relative mt-6 overflow-hidden rounded-3xl border text-left shadow-2xl"
        style={{
          backgroundColor: p.bg,
          borderColor: p.border,
          color: p.textPrimary,
          fontFamily: theme.typography.fontStack,
        }}
      >
        <div
          className="h-2 w-full"
          style={{
            background: `linear-gradient(90deg, ${p.accent}, ${p.accentSecondary})`,
          }}
        />
        <ThemeMotifSvg motif={theme.motif} palette={p} />

        <div className="relative z-10 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold tracking-[0.16em] uppercase"
                style={{
                  backgroundColor: p.badgeBg,
                  color: p.badgeText,
                  borderColor: p.border,
                }}
              >
                <Sparkles className="h-3 w-3" />
                {theme.eventCategoryLabel}
              </span>
              <h3
                className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ fontFamily: theme.typography.accentFont, color: p.textPrimary }}
              >
                {competitionName}
              </h3>
              <p className="mt-0.5 text-xs sm:text-sm" style={{ color: p.textMuted }}>
                {theme.subtitle}
              </p>
            </div>

            <div className="text-left sm:text-right">
              <div className="text-[10px] font-semibold tracking-[0.16em] uppercase" style={{ color: p.textMuted }}>
                Unique Pass ID
              </div>
              <div
                className="mt-1 inline-block rounded-xl border px-3.5 py-2 font-mono text-base font-bold tracking-wider"
                style={{
                  backgroundColor: p.bgSecondary,
                  borderColor: p.border,
                  color: p.accent,
                }}
              >
                {passNumber}
              </div>
              {typeof registration.checked_in === 'boolean' && (
                <div className="mt-1.5 font-mono text-[10px] font-semibold uppercase" style={{ color: registration.checked_in ? '#34D399' : p.textMuted }}>
                  {registration.checked_in ? 'Checked In at Venue' : 'Valid for Entry'}
                </div>
              )}
            </div>
          </div>

          <div
            className="my-5 border-t border-dashed"
            style={{ borderColor: theme.isLight ? '#D7C8B3' : 'rgba(255,255,255,0.16)' }}
          />

          <div className="grid items-start gap-6 md:grid-cols-[1fr_auto]">
            <div className="space-y-4">
              <div className="grid gap-x-5 gap-y-3.5 text-xs sm:grid-cols-2">
                <div>
                  <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>
                    Participant Name
                  </div>
                  <div className="mt-0.5 text-sm font-bold" style={{ color: p.textPrimary }}>
                    {registration.full_name}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>
                    Roll No. / PRN
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-semibold" style={{ color: p.textPrimary }}>
                    {registration.roll_number}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>
                    Registered Email
                  </div>
                  <div className="mt-0.5 break-all text-xs sm:text-sm" style={{ color: p.textPrimary }}>
                    {registration.email}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>
                    Phone / WhatsApp
                  </div>
                  <div className="mt-0.5 text-xs sm:text-sm" style={{ color: p.textPrimary }}>
                    {registration.phone || '—'}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>
                    Department &amp; Year
                  </div>
                  <div className="mt-0.5 text-xs sm:text-sm" style={{ color: p.textPrimary }}>
                    {registration.branch} · {registration.year_of_study}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>
                    Participation Format
                  </div>
                  <div className="mt-0.5 text-xs font-semibold sm:text-sm" style={{ color: p.accent }}>
                    {entryMode}
                  </div>
                </div>
                <div className="flex items-start gap-1.5">
                  <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: p.accent }} />
                  <div>
                    <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>
                      Date &amp; Time
                    </div>
                    <div className="mt-0.5" style={{ color: p.textPrimary }}>
                      {registration.date_label} · {registration.time_label}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-1.5">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: p.accent }} />
                  <div>
                    <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>
                      Venue
                    </div>
                    <div className="mt-0.5" style={{ color: p.textPrimary }}>
                      {registration.venue}
                    </div>
                  </div>
                </div>
              </div>

              {squadMembers.length > 0 && (
                <div
                  className="rounded-xl border p-3 text-xs"
                  style={{
                    backgroundColor: p.bgSecondary,
                    borderColor: theme.isLight ? '#E0D2BE' : 'rgba(255,255,255,0.1)',
                  }}
                >
                  <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase" style={{ color: p.accent }}>
                    <Users className="h-3.5 w-3.5" />
                    Co-Participants
                  </div>
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {squadMembers.map((m) => (
                      <div key={m.number} style={{ color: p.textPrimary }}>
                        <span style={{ color: p.textMuted }}>P{m.number}:</span>{' '}
                        <strong>{m.name}</strong> ({m.roll})
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {extraPrefs.length > 0 && (
                <div className="flex flex-wrap gap-2 text-xs">
                  {extraPrefs.map((pref) => (
                    <div
                      key={pref.label}
                      className="rounded-lg border px-3 py-1.5"
                      style={{
                        backgroundColor: p.bgSecondary,
                        borderColor: theme.isLight ? '#E0D2BE' : 'rgba(255,255,255,0.1)',
                      }}
                    >
                      <span style={{ color: p.textMuted }}>{pref.label}: </span>
                      <span className="font-semibold" style={{ color: p.textPrimary }}>{pref.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {registration.qr_data_url && (
              <div
                className="mx-auto flex flex-col items-center justify-center rounded-2xl border p-3.5 md:mx-0"
                style={{ backgroundColor: p.bgSecondary, borderColor: p.border }}
              >
                <img
                  src={registration.qr_data_url}
                  alt={`QR code for ${passNumber}`}
                  className="h-32 w-32 rounded-xl"
                />
                <span className="mt-2 font-mono text-[10px] font-bold tracking-wider uppercase" style={{ color: p.accent }}>
                  Scan with Google Lens
                </span>
                <span className="mt-0.5 text-[10px]" style={{ color: p.textMuted }}>
                  Opens verified E-Pass
                </span>
              </div>
            )}
          </div>

          <div
            className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
            style={{ borderColor: theme.isLight ? '#D7C8B3' : 'rgba(255,255,255,0.1)' }}
          >
            <MinimalBarcode passNumber={passNumber} color={p.accent} />
            <span className="font-mono text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>
              ACES · SIG:{registration.pass_signature || 'VERIFIED'}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        {pdfUrl && (
          <a
            href={pdfUrl}
            download={`ACES-Pass-${passNumber}.pdf`}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-300 px-5 py-3 text-xs font-bold text-slate-950 shadow-[0_0_25px_rgba(52,211,153,0.3)] transition hover:brightness-110"
          >
            <Download className="h-4 w-4" />
            Download Official E-Pass (PDF)
          </a>
        )}
        {epassHref && mode === 'success' && (
          <button
            type="button"
            onClick={() => (onOpenEPass ? onOpenEPass(passNumber, registration.pass_signature) : window.open(epassHref, '_blank'))}
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-3 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25 cursor-pointer"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Preview Scannable E-Pass
          </button>
        )}
        {epassHref && (
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'E-Pass Link Copied' : 'Copy Verified E-Pass Link'}
          </button>
        )}
        {onRegisterAnother && (
          <button
            type="button"
            onClick={onRegisterAnother}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-xs font-semibold text-slate-200 hover:border-sky-400/50 cursor-pointer"
          >
            Register Another Event
          </button>
        )}
        {onDone && (
          <button
            type="button"
            onClick={onDone}
            className="rounded-xl border border-slate-700 bg-slate-900/90 px-5 py-3 text-xs font-semibold text-slate-200 hover:border-slate-500 cursor-pointer"
          >
            Back to Home
          </button>
        )}
      </div>
    </div>
  );
}
