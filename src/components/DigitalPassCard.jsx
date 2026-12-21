import { useRef, useState } from 'react';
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
      <svg aria-hidden="true" viewBox="0 0 640 360" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="klk-sweep" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.accentSecondary} stopOpacity="0.45" />
            <stop offset="55%" stopColor={palette.accent} stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFD8B8" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <path d="M-20 270 C 120 120, 290 310, 490 90 C 560 15, 620 40, 660 -10" fill="none" stroke="url(#klk-sweep)" strokeWidth="42" strokeLinecap="round" opacity="0.22" />
        <path d="M-10 318 C 160 220, 310 330, 660 175" fill="none" stroke={palette.accent} strokeWidth="2.2" opacity="0.32" />
        <path d="M24 22 L24 44 M24 22 L46 22 M616 22 L616 44 M616 22 L594 22 M24 338 L24 316 M24 338 L46 338 M616 338 L616 316 M616 338 L594 338" stroke="#FFD8B8" strokeWidth="1.2" opacity="0.35" />
        <circle cx="515" cy="95" r="78" fill="none" stroke="#FFD8B8" strokeWidth="0.9" strokeDasharray="3 5" opacity="0.22" />
      </svg>
    );
  }
  if (motif === 'katana') {
    return (
      <svg aria-hidden="true" viewBox="0 0 640 360" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="krk-blade" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.accent} stopOpacity="0" />
            <stop offset="48%" stopColor={palette.accent} stopOpacity="0.65" />
            <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0.7" />
            <stop offset="56%" stopColor={palette.accent} stopOpacity="0.55" />
            <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points="300,360 355,360 565,0 520,0" fill="url(#krk-blade)" opacity="0.34" />
        <line x1="286" y1="360" x2="545" y2="0" stroke="#F8FAFC" strokeWidth="1.2" opacity="0.28" />
        <path d="M18 46 L18 18 L52 18 M588 18 L622 18 L622 46 M18 314 L18 342 L52 342 M588 342 L622 342 L622 314" fill="none" stroke={palette.accent} strokeWidth="2" opacity="0.65" />
        <polygon points="512,56 558,82 558,134 512,160 466,134 466,82" fill="none" stroke={palette.accentSecondary} strokeWidth="1" opacity="0.18" />
      </svg>
    );
  }
  if (motif === 'grid') {
    return (
      <svg aria-hidden="true" viewBox="0 0 640 360" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
        <defs>
          <pattern id="klp-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke={palette.accent} strokeWidth="0.6" opacity="0.18" />
          </pattern>
        </defs>
        <rect width="640" height="360" fill="url(#klp-grid)" />
        <path d="M472 72 L452 72 L452 152 L472 152 M552 72 L572 72 L572 152 L552 152 M524 58 L500 166" fill="none" stroke={palette.accent} strokeWidth="2.5" strokeLinecap="round" opacity="0.2" />
        <path d="M16 32 L16 16 L32 16 M624 32 L624 16 L608 16 M16 328 L16 344 L32 344" fill="none" stroke={palette.accent} strokeWidth="1.5" opacity="0.55" />
      </svg>
    );
  }
  if (motif === 'circuit') {
    return (
      <svg aria-hidden="true" viewBox="0 0 640 360" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
        <g stroke={palette.accent} strokeWidth="1.2" fill="none" opacity="0.26">
          <path d="M0 64 H120 L146 90 H255" />
          <path d="M420 28 H510 L536 54 H640" />
          <path d="M360 310 H470 L500 280 H640" />
          <path d="M0 296 H80 L106 270 H190" />
        </g>
        <g stroke={palette.accentSecondary} strokeWidth="1.2" fill="none" opacity="0.32">
          <path d="M490 0 V70 L520 100 V165" />
          <circle cx="255" cy="90" r="4" fill={palette.accentSecondary} />
          <circle cx="520" cy="165" r="4" fill={palette.accent} />
          <circle cx="190" cy="270" r="3.5" fill={palette.accentSecondary} />
        </g>
        <rect x="498" y="88" width="44" height="44" rx="5" fill="none" stroke={palette.accent} strokeWidth="1" opacity="0.25" />
      </svg>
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
      <svg aria-hidden="true" viewBox="0 0 640 360" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="nrt-spot" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor={palette.accent} stopOpacity="0.24" />
            <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points="480,0 530,0 640,360 360,360" fill="url(#nrt-spot)" opacity="0.55" />
        <path d="M-10 265 Q 110 190, 230 255 T 470 235 T 650 260" fill="none" stroke={palette.accent} strokeWidth="1.6" opacity="0.34" />
        <path d="M-10 288 Q 130 230, 250 282 T 490 260 T 650 290" fill="none" stroke={palette.accentSecondary} strokeWidth="1.3" opacity="0.34" />
        <path d="M-10 312 Q 120 268, 240 308 T 480 288 T 650 318" fill="none" stroke="#FFFBEF" strokeWidth="0.7" opacity="0.18" />
      </svg>
    );
  }
  if (motif === 'aperture') {
    return (
      <svg aria-hidden="true" viewBox="0 0 640 360" className="pointer-events-none absolute inset-0 h-full w-full">
        <g stroke={palette.accent} fill="none" opacity="0.28">
          <circle cx="515" cy="128" r="96" strokeWidth="1.2" />
          <circle cx="515" cy="128" r="72" strokeWidth="0.9" strokeDasharray="5 5" />
          <circle cx="515" cy="128" r="46" strokeWidth="1" stroke={palette.accentSecondary} />
          <line x1="402" y1="128" x2="430" y2="128" strokeWidth="1" />
          <line x1="600" y1="128" x2="628" y2="128" strokeWidth="1" />
          <line x1="515" y1="16" x2="515" y2="44" strokeWidth="1" />
          <line x1="515" y1="212" x2="515" y2="240" strokeWidth="1" />
        </g>
        <path d="M22 44 L22 22 L44 22 M618 44 L618 22 L596 22 M22 316 L22 338 L44 338 M618 316 L618 338 L596 338" fill="none" stroke={palette.accentSecondary} strokeWidth="1.4" opacity="0.45" />
      </svg>
    );
  }
  if (motif === 'reel') {
    return (
      <svg aria-hidden="true" viewBox="0 0 640 360" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
        <g fill={palette.accent} opacity="0.25">
          {Array.from({ length: 18 }, (_, i) => (
            <g key={i}>
              <rect x={16 + i * 35} y="10" width="16" height="9" rx="2" />
              <rect x={16 + i * 35} y="341" width="16" height="9" rx="2" />
            </g>
          ))}
        </g>
        <rect x="0" y="28" width="640" height="0.8" fill={palette.accentSecondary} opacity="0.25" />
        <rect x="0" y="331" width="640" height="0.8" fill={palette.accent} opacity="0.25" />
        <line x1="0" y1="120" x2="640" y2="120" stroke={palette.accentSecondary} strokeWidth="0.9" opacity="0.16" />
      </svg>
    );
  }
  return null;
}

function MinimalBarcode({ passNumber, color }) {
  const code = String(passNumber || 'ACES-2026-0000');
  const bars = [];
  let cursor = 0;
  for (let i = 0; i < 42; i += 1) {
    const ch = code.charCodeAt(i % code.length);
    const width = ((ch + i * 3) % 3) + 1;
    bars.push({ x: cursor, width });
    cursor += width + (((ch + i) % 2) + 1.4);
  }

  return (
    <svg viewBox={`0 0 ${Math.max(172, Math.ceil(cursor))} 28`} className="h-7 w-40 sm:w-48" aria-hidden="true">
      {bars.map((bar, idx) => (
        <rect key={idx} x={bar.x} y={0} width={bar.width} height={28} fill={color} opacity={0.9} />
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
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 50, active: false });
  const cardRef = useRef(null);

  if (!registration) return null;

  const theme = getPassTheme(
    registration.event_id,
    registration.extra_details,
    registration.competition_key
  );
  const p = theme.palette;
  const isFreshers = theme.key === 'FRESHERS';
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

  const handlePointerMove = (e) => {
    if (isFreshers || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (0.5 - py) * 5,
      y: (px - 0.5) * 5,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0, gx: 50, gy: 50, active: false });
  };

  const aarambhCardBg =
    p.bgGradientStart && p.bgGradientMid && p.bgGradientEnd
      ? `linear-gradient(142deg, ${p.bgGradientStart} 0%, ${p.bgGradientMid} 52%, ${p.bgGradientEnd} 118%)`
      : p.bg;

  const mainTitleParts = String(competitionName || '').split(/\s+-\s+/);
  const heroPassTitle = mainTitleParts[0] || competitionName;
  const heroPassSubtitle = mainTitleParts[1] || theme.subtitle;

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

      {isFreshers ? (
        /* Classic Freshers' Party Digital Pass — intentionally preserved */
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
              style={{ borderColor: 'rgba(255,255,255,0.16)' }}
            />

            <div className="grid items-start gap-6 md:grid-cols-[1fr_auto]">
              <div className="space-y-4">
                <div className="grid gap-x-5 gap-y-3.5 text-xs sm:grid-cols-2">
                  <div>
                    <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>Participant Name</div>
                    <div className="mt-0.5 text-sm font-bold" style={{ color: p.textPrimary }}>{registration.full_name}</div>
                  </div>
                  <div>
                    <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>Roll No. / PRN</div>
                    <div className="mt-0.5 font-mono text-sm font-semibold" style={{ color: p.textPrimary }}>{registration.roll_number}</div>
                  </div>
                  <div>
                    <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>Registered Email</div>
                    <div className="mt-0.5 break-all text-xs sm:text-sm" style={{ color: p.textPrimary }}>{registration.email}</div>
                  </div>
                  <div>
                    <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>Phone / WhatsApp</div>
                    <div className="mt-0.5 text-xs sm:text-sm" style={{ color: p.textPrimary }}>{registration.phone || '—'}</div>
                  </div>
                  <div>
                    <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>Department &amp; Year</div>
                    <div className="mt-0.5 text-xs sm:text-sm" style={{ color: p.textPrimary }}>{registration.branch} · {registration.year_of_study}</div>
                  </div>
                  <div>
                    <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>Participation Format</div>
                    <div className="mt-0.5 text-xs font-semibold sm:text-sm" style={{ color: p.accent }}>{entryMode}</div>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: p.accent }} />
                    <div>
                      <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>Date &amp; Time</div>
                      <div className="mt-0.5" style={{ color: p.textPrimary }}>{registration.date_label} · {registration.time_label}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: p.accent }} />
                    <div>
                      <div className="text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>Venue</div>
                      <div className="mt-0.5" style={{ color: p.textPrimary }}>{registration.venue}</div>
                    </div>
                  </div>
                </div>

                {extraPrefs.length > 0 && (
                  <div className="flex flex-wrap gap-2 text-xs">
                    {extraPrefs.map((pref) => (
                      <div
                        key={pref.label}
                        className="rounded-lg border px-3 py-1.5"
                        style={{ backgroundColor: p.bgSecondary, borderColor: 'rgba(255,255,255,0.1)' }}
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
                  <img src={registration.qr_data_url} alt={`QR code for ${passNumber}`} className="h-32 w-32 rounded-xl" />
                  <span className="mt-2 font-mono text-[10px] font-bold tracking-wider uppercase" style={{ color: p.accent }}>Scan with Google Lens</span>
                  <span className="mt-0.5 text-[10px]" style={{ color: p.textMuted }}>Opens verified E-Pass</span>
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
              <MinimalBarcode passNumber={passNumber} color={p.accent} />
              <span className="font-mono text-[10px] tracking-wider uppercase" style={{ color: p.textMuted }}>
                ACES · SIG:{registration.pass_signature || 'VERIFIED'}
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Upgraded Two-Panel Editorial Ticket Credential for AARAMBH Events */
        <div
          style={{ perspective: '1200px' }}
          className="mt-7"
        >
          <div
            ref={cardRef}
            data-pass-card="true"
            onMouseMove={handlePointerMove}
            onMouseLeave={handlePointerLeave}
            className="relative mx-auto overflow-hidden rounded-[22px] border text-left transition-transform duration-200 ease-out"
            style={{
              borderColor: `${p.border}77`,
              boxShadow: `0 28px 70px rgba(0,0,0,0.58), 0 0 42px ${p.glow || 'rgba(255,255,255,0.08)'}`,
              color: p.textPrimary,
              fontFamily: theme.typography.fontStack,
              transform: tilt.active
                ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
                : 'rotateX(0deg) rotateY(0deg)',
            }}
          >
            {/* Dynamic foil sheen overlay */}
            {tilt.active && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30 opacity-30"
                style={{
                  background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.38), transparent 70%)`,
                }}
              />
            )}

            {/* Top precision foil strip */}
            <div
              className="h-1.5 w-full"
              style={{
                background: `linear-gradient(90deg, ${p.accentSecondary}, ${p.accent}, ${p.accentSecondary})`,
              }}
            />

            <div className="relative grid md:grid-cols-[1fr_218px]">
              {/* Die-cut ticket perforation notches */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-[218px] z-20 hidden h-5 w-5 translate-x-1/2 -translate-y-1/2 rounded-full border md:block"
                style={{ backgroundColor: 'var(--pass-notch-bg, #050814)', borderColor: `${p.border}55` }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-[218px] z-20 hidden h-5 w-5 translate-x-1/2 translate-y-1/2 rounded-full border md:block"
                style={{ backgroundColor: 'var(--pass-notch-bg, #050814)', borderColor: `${p.border}55` }}
              />

              {/* LEFT MAIN CREDENTIAL PANEL */}
              <div
                className="relative overflow-hidden p-5 sm:p-8"
                style={{ background: aarambhCardBg }}
              >
                {/* Micro-dot editorial paper/metal texture */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage: 'radial-gradient(#ffffff 0.75px, transparent 0.75px)',
                    backgroundSize: '10px 10px',
                  }}
                />
                <ThemeMotifSvg motif={theme.motif} palette={p} />

                <div className="relative z-10 flex h-full flex-col justify-between gap-5">
                  {/* Top Credential Header */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/45 p-0.5">
                          <img src="/images/aces-logo.jpg" alt="ACES" className="aces-logo-blend h-full w-full rounded-full object-contain" />
                        </div>
                        <div className="leading-tight">
                          <div className="font-mono text-[9.5px] font-bold tracking-[0.22em] text-white/95 uppercase">
                            ACES · AARAMBH &apos;26
                          </div>
                          <div className="font-mono text-[8.5px] tracking-[0.18em] uppercase" style={{ color: p.textMuted }}>
                            {theme.editionTag || 'OFFICIAL CREDENTIAL'}
                          </div>
                        </div>
                      </div>

                      <span
                        className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase backdrop-blur-sm"
                        style={{
                          backgroundColor: 'rgba(0,0,0,0.38)',
                          borderColor: `${p.border}88`,
                          color: p.badgeText,
                        }}
                      >
                        {theme.serialLabel || theme.eventCategoryLabel}
                      </span>
                    </div>

                    {/* Oversized Editorial Event Title */}
                    <div className="mt-5">
                      <div className="font-mono text-[9.5px] font-semibold tracking-[0.26em] uppercase" style={{ color: p.textMuted }}>
                        {theme.eventCategoryLabel}
                      </div>
                      <h3
                        className="mt-1 break-words font-extrabold tracking-tight text-white"
                        style={{
                          fontFamily: theme.typography.accentFont,
                          fontSize: 'clamp(1.65rem, 4.4vw, 2.5rem)',
                          lineHeight: 1.02,
                        }}
                      >
                        {heroPassTitle}
                      </h3>
                      <p className="mt-1 text-xs font-medium tracking-wide text-white/80">
                        {heroPassSubtitle}
                      </p>
                    </div>
                  </div>

                  {/* Hero Holder Name Strip */}
                  <div
                    className="rounded-xl border px-4 py-3 backdrop-blur-sm"
                    style={{
                      backgroundColor: 'rgba(0,0,0,0.30)',
                      borderColor: 'rgba(255,255,255,0.16)',
                    }}
                  >
                    <div className="flex flex-wrap items-end justify-between gap-2">
                      <div>
                        <div className="font-mono text-[9px] font-semibold tracking-[0.2em] uppercase" style={{ color: p.textMuted }}>
                          Issued To · Pass Holder
                        </div>
                        <div className="mt-0.5 text-lg font-extrabold tracking-tight text-white sm:text-xl">
                          {registration.full_name}
                        </div>
                      </div>
                      <div className="text-left sm:text-right">
                        <div className="font-mono text-[9px] font-semibold tracking-[0.18em] uppercase" style={{ color: p.textMuted }}>
                          Roll / PRN
                        </div>
                        <div className="mt-0.5 font-mono text-sm font-bold tracking-wider" style={{ color: p.accent }}>
                          {registration.roll_number}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Crisp Metadata Grid */}
                  <div className="grid gap-x-5 gap-y-3 text-xs sm:grid-cols-2">
                    <div>
                      <div className="font-mono text-[9px] tracking-[0.18em] uppercase" style={{ color: p.textMuted }}>
                        Department &amp; Year
                      </div>
                      <div className="mt-0.5 font-medium text-white/95">
                        {registration.branch} · {registration.year_of_study}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[9px] tracking-[0.18em] uppercase" style={{ color: p.textMuted }}>
                        Entry Format
                      </div>
                      <div className="mt-0.5 font-bold" style={{ color: p.badgeText }}>
                        {entryMode}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[9px] tracking-[0.18em] uppercase" style={{ color: p.textMuted }}>
                        Registered Email
                      </div>
                      <div className="mt-0.5 break-all text-white/90">
                        {registration.email}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[9px] tracking-[0.18em] uppercase" style={{ color: p.textMuted }}>
                        Contact
                      </div>
                      <div className="mt-0.5 text-white/90">
                        {registration.phone || '—'}
                      </div>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: p.accent }} />
                      <div>
                        <div className="font-mono text-[9px] tracking-[0.18em] uppercase" style={{ color: p.textMuted }}>
                          Schedule
                        </div>
                        <div className="mt-0.5 text-white/95">
                          {registration.date_label} · {registration.time_label}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: p.accent }} />
                      <div>
                        <div className="font-mono text-[9px] tracking-[0.18em] uppercase" style={{ color: p.textMuted }}>
                          Venue
                        </div>
                        <div className="mt-0.5 text-white/95">
                          {registration.venue}
                        </div>
                      </div>
                    </div>
                  </div>

                  {squadMembers.length > 0 && (
                    <div
                      className="rounded-xl border px-3.5 py-2.5 text-xs backdrop-blur-sm"
                      style={{
                        backgroundColor: 'rgba(0,0,0,0.32)',
                        borderColor: `${p.border}44`,
                      }}
                    >
                      <div className="mb-1 flex items-center gap-1.5 font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase" style={{ color: p.accent }}>
                        <Users className="h-3.5 w-3.5" />
                        Registered Squad
                      </div>
                      <div className="grid gap-1 sm:grid-cols-2">
                        {squadMembers.map((m) => (
                          <div key={m.number} className="text-white/95">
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
                          className="rounded-lg border px-2.5 py-1 backdrop-blur-sm"
                          style={{
                            backgroundColor: 'rgba(0,0,0,0.28)',
                            borderColor: 'rgba(255,255,255,0.16)',
                          }}
                        >
                          <span style={{ color: p.textMuted }}>{pref.label}: </span>
                          <span className="font-semibold text-white">{pref.value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Barcode Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                    <MinimalBarcode passNumber={passNumber} color="#FFFFFF" />
                    <div className="text-left sm:text-right">
                      <div className="font-mono text-[10px] font-bold tracking-[0.16em] text-white">
                        {passNumber}
                      </div>
                      <div className="font-mono text-[8.5px] tracking-[0.14em] uppercase" style={{ color: p.textMuted }}>
                        Non-Transferable · Official Pass
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT PERFORATED TEAR-OFF QR STUB */}
              <div
                className="relative flex flex-col items-center justify-between border-t border-dashed p-5 text-center md:border-t-0 md:border-l"
                style={{
                  backgroundColor: p.stubBg || p.bgSecondary,
                  borderColor: `${p.border}66`,
                }}
              >
                <div className="w-full">
                  <div className="font-mono text-[9px] font-bold tracking-[0.22em] uppercase" style={{ color: p.textMuted }}>
                    Official Pass ID
                  </div>
                  <div
                    className="mt-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-extrabold tracking-widest"
                    style={{
                      borderColor: `${p.border}66`,
                      backgroundColor: `${p.accent}18`,
                      color: p.accent,
                    }}
                  >
                    {passNumber}
                  </div>
                  {typeof registration.checked_in === 'boolean' && (
                    <div
                      className="mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase"
                      style={{
                        backgroundColor: registration.checked_in ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.08)',
                        color: registration.checked_in ? '#34D399' : p.badgeText,
                      }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: registration.checked_in ? '#34D399' : p.accent }}
                      />
                      {registration.checked_in ? 'Checked In' : 'Valid Entry'}
                    </div>
                  )}
                </div>

                {registration.qr_data_url && (
                  <div className="relative my-4 flex flex-col items-center">
                    <div
                      className="relative rounded-xl border-2 p-2 shadow-lg"
                      style={{
                        backgroundColor: p.qrLight || '#FFFFFF',
                        borderColor: p.border,
                      }}
                    >
                      <img
                        src={registration.qr_data_url}
                        alt={`QR code for ${passNumber}`}
                        className="h-32 w-32 rounded-md"
                      />
                    </div>
                    <span className="mt-2.5 font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase" style={{ color: p.accent }}>
                      Scan to Verify
                    </span>
                    <span className="mt-0.5 text-[10px]" style={{ color: p.textMuted }}>
                      Google Lens E-Pass
                    </span>
                  </div>
                )}

                <div className="w-full border-t border-white/10 pt-3">
                  <div className="flex items-center justify-center gap-1 font-mono text-[8.5px] font-semibold tracking-[0.16em] uppercase" style={{ color: p.badgeText }}>
                    <ShieldCheck className="h-3 w-3" style={{ color: p.accent }} />
                    Cryptographic Seal
                  </div>
                  <div className="mt-1 font-mono text-[9px] break-all tracking-wider" style={{ color: p.textMuted }}>
                    SIG:{registration.pass_signature || 'VERIFIED'}
                  </div>
                  <div className="mt-2 font-mono text-[8px] tracking-[0.18em] text-white/45 uppercase">
                    Sinhgad · ACES
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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
