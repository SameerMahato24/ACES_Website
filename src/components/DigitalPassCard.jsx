import { CheckCircle2, Download, Mail, MapPin, Calendar, Sparkles } from 'lucide-react';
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

export default function DigitalPassCard({
  registration,
  passToken,
  onRegisterAnother,
  onDone,
}) {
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

  const emailSent = registration.email_status === 'sent';
  const pdfUrl = passToken
    ? `/api/passes/${encodeURIComponent(passNumber)}/pdf?token=${encodeURIComponent(passToken)}`
    : null;

  return (
    <div className="py-2 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/45 bg-emerald-500/15 text-emerald-300 shadow-[0_0_28px_rgba(52,211,153,0.28)]">
        <CheckCircle2 className="h-7 w-7" />
      </div>

      <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
        Successfully Registered
      </h3>

      <div className="mx-auto mt-2.5 flex max-w-lg items-center justify-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-2.5 text-xs leading-relaxed text-emerald-100">
        <Mail className="h-4 w-4 shrink-0 text-emerald-300" />
        <span>
          {emailSent ? (
            <>
              Your event pass (<strong className="font-mono">{passNumber}</strong>) has been sent to{' '}
              <strong className="underline decoration-emerald-300/60">{registration.email}</strong>.
            </>
          ) : (
            <>
              Your pass (<strong className="font-mono">{passNumber}</strong>) is ready for{' '}
              <strong>{registration.email}</strong>. Download your official PDF pass below.
            </>
          )}
        </span>
      </div>

      {/* Themed Minimalistic Pass Card */}
      <div
        className="relative mt-6 overflow-hidden rounded-2xl border text-left shadow-2xl"
        style={{
          backgroundColor: p.bg,
          borderColor: p.border,
          color: p.textPrimary,
          fontFamily: theme.typography.fontStack,
        }}
      >
        <div
          className="h-1.5 w-full"
          style={{
            background: `linear-gradient(90deg, ${p.accent}, ${p.accentSecondary})`,
          }}
        />
        <ThemeMotifSvg motif={theme.motif} palette={p} />

        <div className="relative z-10 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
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
              <h4
                className="mt-2.5 text-xl font-bold tracking-tight sm:text-2xl"
                style={{ fontFamily: theme.typography.accentFont, color: p.textPrimary }}
              >
                {competitionName}
              </h4>
              <p className="text-xs" style={{ color: p.textMuted }}>
                {theme.subtitle}
              </p>
            </div>

            <div className="text-left sm:text-right">
              <div className="text-[10px] font-semibold tracking-[0.16em] uppercase" style={{ color: p.textMuted }}>
                Unique Pass ID
              </div>
              <div
                className="mt-1 inline-block rounded-lg border px-3 py-1.5 font-mono text-sm font-bold tracking-wider"
                style={{
                  backgroundColor: p.bgSecondary,
                  borderColor: p.border,
                  color: p.accent,
                }}
              >
                {passNumber}
              </div>
            </div>
          </div>

          <div
            className="my-4 border-t border-dashed"
            style={{ borderColor: theme.isLight ? '#D7C8B3' : 'rgba(255,255,255,0.14)' }}
          />

          <div className="grid items-center gap-5 sm:grid-cols-[1fr_auto]">
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
              <div>
                <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>
                  Participant
                </div>
                <div className="mt-0.5 text-sm font-bold" style={{ color: p.textPrimary }}>
                  {registration.full_name}
                </div>
              </div>
              <div>
                <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>
                  Roll / PRN
                </div>
                <div className="mt-0.5 font-mono font-semibold" style={{ color: p.textPrimary }}>
                  {registration.roll_number}
                </div>
              </div>
              <div>
                <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>
                  Department &amp; Year
                </div>
                <div className="mt-0.5" style={{ color: p.textPrimary }}>
                  {registration.branch} · {registration.year_of_study}
                </div>
              </div>
              <div>
                <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>
                  Format
                </div>
                <div className="mt-0.5 font-semibold" style={{ color: p.accent }}>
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

            {registration.qr_data_url && (
              <div
                className="flex flex-col items-center justify-center rounded-xl border p-2.5"
                style={{ backgroundColor: p.bgSecondary, borderColor: p.border }}
              >
                <img
                  src={registration.qr_data_url}
                  alt={`QR code for ${passNumber}`}
                  className="h-24 w-24 rounded-lg"
                />
                <span className="mt-1.5 font-mono text-[9px] font-bold tracking-widest uppercase" style={{ color: p.accent }}>
                  Scan at Entry
                </span>
              </div>
            )}
          </div>

          <div
            className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3"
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
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {pdfUrl && (
          <a
            href={pdfUrl}
            download={`ACES-Pass-${passNumber}.pdf`}
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/25"
          >
            <Download className="h-3.5 w-3.5" />
            Download Pass PDF
          </a>
        )}
        {onRegisterAnother && (
          <button
            type="button"
            onClick={onRegisterAnother}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-sky-400/50 cursor-pointer"
          >
            Register Another Event / Student
          </button>
        )}
        {onDone && (
          <button
            type="button"
            onClick={onDone}
            className="rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300 px-6 py-2.5 text-xs font-bold text-slate-950 cursor-pointer"
          >
            Done
          </button>
        )}
      </div>
    </div>
  );
}
