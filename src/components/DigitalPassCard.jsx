import { lazy, Suspense, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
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

const Lanyard = lazy(() => import('./Lanyard'));

function ThemeMotifSvg({ motif, palette, isLight }) {
  const lineAlpha = isLight ? 0.22 : 0.16;

  if (motif === 'canvas') {
    return (
      <svg aria-hidden="true" viewBox="0 0 480 280" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
        <rect x="14" y="14" width="452" height="252" rx="8" fill="none" stroke={palette.border} strokeWidth="0.9" opacity="0.55" />
        <path d="M18 38 C 140 16, 290 54, 462 24" fill="none" stroke={palette.accentSecondary} strokeWidth="1" opacity="0.4" />
        <path d="M18 242 C 160 220, 310 258, 462 232" fill="none" stroke={palette.accent} strokeWidth="0.9" strokeDasharray="4 4" opacity="0.32" />
      </svg>
    );
  }
  if (motif === 'grid') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: lineAlpha,
          backgroundImage: `linear-gradient(${palette.accent}44 1px, transparent 1px), linear-gradient(90deg, ${palette.accent}44 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 80% 75% at 85% 20%, black, transparent 78%)',
        }}
      />
    );
  }
  if (motif === 'circuit') {
    return (
      <svg aria-hidden="true" viewBox="0 0 480 280" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" opacity="0.22">
        <g stroke={palette.accent} strokeWidth="1" fill="none">
          <path d="M310 26 H380 L402 48 H480" />
          <path d="M360 248 H420 L444 224 H480" />
          <circle cx="310" cy="26" r="3" fill={palette.accentSecondary} />
          <circle cx="360" cy="248" r="3" fill={palette.accent} />
        </g>
      </svg>
    );
  }
  if (motif === 'reticle') {
    return (
      <svg aria-hidden="true" viewBox="0 0 480 280" className="pointer-events-none absolute inset-0 h-full w-full" opacity="0.24">
        <path d="M18 40 V18 H40 M440 18 H462 V40 M18 240 V262 H40 M440 262 H462 V240" fill="none" stroke={palette.accent} strokeWidth="1.4" />
        <circle cx="426" cy="54" r="24" fill="none" stroke={palette.accentSecondary} strokeWidth="0.9" strokeDasharray="3 4" />
      </svg>
    );
  }
  if (motif === 'disco') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          background: `radial-gradient(circle at 86% 16%, ${palette.accent}42, transparent 44%), radial-gradient(circle at 12% 88%, ${palette.accentSecondary}36, transparent 44%)`,
        }}
      />
    );
  }
  if (motif === 'wave') {
    return (
      <svg aria-hidden="true" viewBox="0 0 480 280" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" opacity="0.22">
        <path d="M0 226 Q 120 184, 240 222 T 480 212" fill="none" stroke={palette.accent} strokeWidth="1.2" />
        <path d="M0 244 Q 130 212, 255 242 T 480 232" fill="none" stroke={palette.accentSecondary} strokeWidth="0.9" />
      </svg>
    );
  }
  if (motif === 'aperture') {
    return (
      <svg aria-hidden="true" viewBox="0 0 240 240" className="pointer-events-none absolute -top-10 -right-10 h-52 w-52 opacity-18">
        <circle cx="120" cy="120" r="88" fill="none" stroke={palette.accent} strokeWidth="1.2" />
        <circle cx="120" cy="120" r="60" fill="none" stroke={palette.accentSecondary} strokeWidth="0.9" strokeDasharray="5 4" />
        <circle cx="120" cy="120" r="32" fill="none" stroke={palette.accent} strokeWidth="0.8" opacity="0.6" />
      </svg>
    );
  }
  if (motif === 'reel') {
    return (
      <svg aria-hidden="true" viewBox="0 0 480 280" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" opacity="0.22">
        <g fill={palette.accent}>
          {Array.from({ length: 14 }, (_, i) => (
            <g key={i}>
              <rect x={16 + i * 33} y="10" width="14" height="7" rx="1.5" />
              <rect x={16 + i * 33} y="263" width="14" height="7" rx="1.5" />
            </g>
          ))}
        </g>
      </svg>
    );
  }
  if (motif === 'compass') {
    return (
      <svg aria-hidden="true" viewBox="0 0 480 280" preserveAspectRatio="xMidYMid meet" className="pointer-events-none absolute inset-0 h-full w-full" opacity="0.09">
        <circle cx="408" cy="76" r="54" fill="none" stroke={palette.accent} strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="408" cy="76" r="32" fill="none" stroke={palette.accentSecondary} strokeWidth="0.9" />
        <path d="M408 32 L416 76 L408 120 L400 76 Z" fill="none" stroke={palette.accent} strokeWidth="0.9" />
        <path d="M36 244 Q 140 198, 224 226 T 426 154" fill="none" stroke={palette.accent} strokeWidth="1" strokeDasharray="5 5" />
        <circle cx="36" cy="244" r="3" fill={palette.accentSecondary} />
        <circle cx="224" cy="226" r="3" fill={palette.accent} />
        <circle cx="426" cy="154" r="3.5" fill={palette.accentSecondary} />
      </svg>
    );
  }
  if (motif === 'steps') {
    return (
      <svg aria-hidden="true" viewBox="0 0 480 280" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" opacity="0.2">
        <path d="M270 258 H320 V222 H370 V186 H420 V150 H470" fill="none" stroke={palette.accent} strokeWidth="1.2" />
        <circle cx="320" cy="222" r="3" fill={palette.accent} />
        <circle cx="370" cy="186" r="3" fill={palette.accent} />
        <circle cx="420" cy="150" r="3" fill={palette.accent} />
        <circle cx="470" cy="150" r="3" fill={palette.accentSecondary} />
      </svg>
    );
  }
  return null;
}

function MinimalBarcode({ passNumber, color }) {
  const code = String(passNumber || 'ACES-2026-0000');
  const bars = [];
  let cursor = 0;
  for (let i = 0; i < 40; i += 1) {
    const ch = code.charCodeAt(i % code.length);
    const width = ((ch + i * 3) % 3) + 1;
    bars.push({ x: cursor, width });
    cursor += width + ((ch + i) % 2 === 0 ? 1.5 : 2.3);
  }

  return (
    <svg viewBox={`0 0 ${Math.ceil(cursor)} 24`} className="h-6 w-36 sm:w-44" aria-hidden="true">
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

function lanyardPassImage(registration) {
  const escapeXml = (value) => String(value || '').replace(/[<>&"']/g, (char) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    '"': '&quot;',
    "'": '&apos;',
  })[char]);
  const passNumber = registration.pass_number || registration.registration_code || 'ACES PASS';
  const eventName = registration.extra_details?.competition || registration.event_title || 'ACES Event';
  const qr = registration.qr_data_url
    ? `<image href="${escapeXml(registration.qr_data_url)}" x="438" y="653" width="142" height="142" preserveAspectRatio="xMidYMid meet" />`
    : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="900" viewBox="0 0 640 900">
    <defs><linearGradient id="bg" x2="0.9" y2="1"><stop stop-color="#10232c"/><stop offset="1" stop-color="#071116"/></linearGradient><linearGradient id="edge"><stop stop-color="#55e4f2"/><stop offset="1" stop-color="#c9a75e"/></linearGradient></defs>
    <rect width="640" height="900" rx="42" fill="url(#bg)"/><rect x="12" y="12" width="616" height="876" rx="34" fill="none" stroke="url(#edge)" stroke-width="5"/>
    <circle cx="320" cy="166" r="70" fill="#0d1c23" stroke="#55dce8" stroke-width="3"/><text x="320" y="177" fill="#7de8f0" font-family="Arial,sans-serif" font-size="42" font-weight="700" text-anchor="middle">ACES</text>
    <text x="320" y="291" fill="#80e9ee" font-family="Arial,sans-serif" font-size="24" font-weight="700" letter-spacing="5" text-anchor="middle">OFFICIAL E-PASS</text>
    <text x="320" y="359" fill="#ffffff" font-family="Arial,sans-serif" font-size="34" font-weight="700" text-anchor="middle">${escapeXml(eventName)}</text>
    <text x="320" y="414" fill="#a8bec2" font-family="Arial,sans-serif" font-size="18" letter-spacing="3" text-anchor="middle">PASS HOLDER</text>
    <text x="320" y="468" fill="#ffffff" font-family="Arial,sans-serif" font-size="31" font-weight="700" text-anchor="middle">${escapeXml(registration.full_name)}</text>
    <rect x="52" y="522" width="536" height="2" fill="#2a4147"/>
    <text x="62" y="577" fill="#89a0a6" font-family="Arial,sans-serif" font-size="16" letter-spacing="2">PASS ID</text>
    <text x="62" y="614" fill="#e4c779" font-family="Arial,sans-serif" font-size="23" font-weight="700">${escapeXml(passNumber)}</text>
    ${qr}
    <text x="508" y="823" fill="#7de8f0" font-family="Arial,sans-serif" font-size="15" letter-spacing="3" text-anchor="middle">ACES · VERIFIED</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export default function DigitalPassCard({
  registration,
  passToken,
  mode = 'success',
  onRegisterAnother,
  onDone,
  onOpenEPass,
  presentation = 'flat',
}) {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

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

  const dividerColor = theme.isLight ? 'rgba(31, 27, 24, 0.14)' : 'rgba(255, 255, 255, 0.12)';
  const subtleSurface = theme.isLight ? 'rgba(31, 27, 24, 0.045)' : 'rgba(255, 255, 255, 0.035)';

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
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 3.8,
      ry: (px - 0.5) * 3.8,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div className="py-2 text-center">
      {mode === 'success' ? (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={reduceMotion ? false : { scale: 0.72, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.06 }}
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/45 bg-emerald-500/12 text-emerald-300 shadow-[0_0_28px_rgba(52,211,153,0.22)]"
          >
            <CheckCircle2 className="h-7 w-7" />
          </motion.div>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Successfully Registered
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
            Your official ACES E-Pass (<strong className="font-mono text-cyan-200">{passNumber}</strong>) is ready. Download the PDF below or scan the QR code with Google Lens to verify.
          </p>
        </motion.div>
      ) : (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/12 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-emerald-200 uppercase"
        >
          <ShieldCheck className="h-4 w-4 text-emerald-300" />
          Verified Official ACES E-Pass · Anti-Tamper
        </motion.div>
      )}

      {/* Minimal Architectural Two-Panel Event Pass */}
      {presentation === 'lanyard' ? (
        <div className="mx-auto mt-5 h-[390px] w-full max-w-[520px] overflow-hidden rounded-2xl sm:h-[480px]">
          <Suspense fallback={<div className="h-full animate-pulse rounded-2xl bg-cyan-950/35" />}>
            <Lanyard
              frontImage={lanyardPassImage(registration)}
              imageFit="contain"
              cardColor="#071116"
              orientation="portrait"
              finish="holographic"
              size={0.7}
              strapColor="#12242a"
              metal="silver"
              gravity={0.95}
              damping={0.58}
              breeze={0.22}
              interactive
              intro
              className="h-full w-full"
            />
          </Suspense>
        </div>
      ) : (
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        style={{ perspective: '1100px' }}
        className="mt-6"
      >
        <div
          ref={cardRef}
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
          className="relative mx-auto overflow-hidden rounded-[22px] border text-left transition-transform duration-200 ease-out"
          style={{
            backgroundColor: p.bg,
            borderColor: theme.isLight ? p.border : `${p.border}88`,
            color: p.textPrimary,
            fontFamily: theme.typography.fontStack,
            boxShadow: theme.isLight
              ? '0 24px 60px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255,255,255,0.65)'
              : '0 28px 68px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255,255,255,0.08)',
            transform: tilt.active
              ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
              : 'rotateX(0deg) rotateY(0deg)',
          }}
        >
          {/* Subtle top accent rail with gentle shimmer sweep */}
          <div
            className="relative h-1.5 w-full overflow-hidden"
            style={{
              background: `linear-gradient(90deg, ${p.accent}, ${p.accentSecondary})`,
            }}
          >
            {!reduceMotion && (
              <div
                aria-hidden="true"
                className="pass-sheen-sweep absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent"
              />
            )}
          </div>

          {/* Subtle pointer specular sheen */}
          {tilt.active && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
              style={{
                background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, ${
                  theme.isLight ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.10)'
                }, transparent 72%)`,
              }}
            />
          )}

          <div className="relative grid md:grid-cols-[1fr_214px]">
            {/* Die-cut ticket notches along perforation seam */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-[214px] z-20 hidden h-5 w-5 translate-x-1/2 -translate-y-1/2 rounded-full border md:block"
              style={{
                backgroundColor: '#050a18',
                borderColor: theme.isLight ? p.border : `${p.border}77`,
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-[214px] z-20 hidden h-5 w-5 translate-x-1/2 translate-y-1/2 rounded-full border md:block"
              style={{
                backgroundColor: '#050a18',
                borderColor: theme.isLight ? p.border : `${p.border}77`,
              }}
            />

            {/* LEFT MAIN CREDENTIAL BODY */}
            <div className="relative overflow-hidden p-5 sm:p-7">
              <ThemeMotifSvg motif={theme.motif} palette={p} isLight={theme.isLight} />

              <div className="relative z-10 flex h-full flex-col justify-between gap-5">
                {/* Header */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2">
                      <div
                        className="flex h-7 w-7 items-center justify-center rounded-full border bg-black p-0.5"
                        style={{ borderColor: theme.isLight ? p.border : 'rgba(255,255,255,0.22)' }}
                      >
                        <img
                          src="/images/aces-logo.jpg"
                          alt="ACES"
                          className="aces-logo-blend h-full w-full rounded-full object-contain"
                        />
                      </div>
                      <span
                        className="font-mono text-[9.5px] font-semibold tracking-[0.2em] uppercase"
                        style={{ color: p.textMuted }}
                      >
                        ACES · Official Credential
                      </span>
                    </div>

                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9.5px] font-bold tracking-[0.14em] uppercase"
                      style={{
                        backgroundColor: p.badgeBg,
                        color: p.badgeText,
                        borderColor: theme.isLight ? p.border : `${p.border}66`,
                      }}
                    >
                      <Sparkles className="h-2.5 w-2.5" />
                      {theme.eventCategoryLabel}
                    </span>
                  </div>

                  <h3
                    className="mt-4 break-words text-2xl font-bold leading-tight tracking-tight sm:text-[1.95rem]"
                    style={{ fontFamily: theme.typography.accentFont, color: p.textPrimary }}
                  >
                    {competitionName}
                  </h3>
                  <p className="mt-1 text-xs sm:text-[13px]" style={{ color: p.textMuted }}>
                    {theme.subtitle}
                  </p>
                </div>

                {/* Primary Holder Strip */}
                <div
                  className="flex flex-wrap items-end justify-between gap-3 rounded-xl border px-4 py-3"
                  style={{ backgroundColor: subtleSurface, borderColor: dividerColor }}
                >
                  <div>
                    <div className="font-mono text-[9px] font-semibold tracking-[0.18em] uppercase" style={{ color: p.textMuted }}>
                      Pass Holder
                    </div>
                    <div className="mt-0.5 text-base font-bold tracking-tight sm:text-lg" style={{ color: p.textPrimary }}>
                      {registration.full_name}
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="font-mono text-[9px] font-semibold tracking-[0.16em] uppercase" style={{ color: p.textMuted }}>
                      Roll No. / PRN
                    </div>
                    <div className="mt-0.5 font-mono text-xs font-bold tracking-wider tabular-nums sm:text-sm" style={{ color: p.accent }}>
                      {registration.roll_number}
                    </div>
                  </div>
                </div>

                {/* Clean Metadata Grid */}
                <div className="grid gap-x-5 gap-y-4 text-sm sm:grid-cols-2">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: p.textMuted }}>
                      Department &amp; Year
                    </div>
                    <div className="mt-0.5 font-medium" style={{ color: p.textPrimary }}>
                      {registration.branch} · {registration.year_of_study}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: p.textMuted }}>
                      Participation Format
                    </div>
                    <div className="mt-0.5 font-semibold" style={{ color: p.accent }}>
                      {entryMode}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: p.textMuted }}>
                      Registered Email
                    </div>
                    <div className="mt-0.5 break-all" style={{ color: p.textPrimary }}>
                      {registration.email}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: p.textMuted }}>
                      Phone / WhatsApp
                    </div>
                    <div className="mt-0.5 tabular-nums" style={{ color: p.textPrimary }}>
                      {registration.phone || '—'}
                    </div>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: p.accent }} />
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: p.textMuted }}>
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
                      <div className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: p.textMuted }}>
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
                    className="rounded-xl border px-3.5 py-2.5 text-xs"
                    style={{ backgroundColor: subtleSurface, borderColor: dividerColor }}
                  >
                    <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase" style={{ color: p.accent }}>
                      <Users className="h-3.5 w-3.5" />
                      Co-Participants
                    </div>
                    <div className="grid gap-1 sm:grid-cols-2">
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
                        className="rounded-lg border px-2.5 py-1"
                        style={{ backgroundColor: subtleSurface, borderColor: dividerColor }}
                      >
                        <span style={{ color: p.textMuted }}>{pref.label}: </span>
                        <span className="font-semibold" style={{ color: p.textPrimary }}>{pref.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Minimal Barcode Footer */}
                <div
                  className="flex flex-wrap items-center justify-between gap-3 border-t pt-3.5"
                  style={{ borderColor: dividerColor }}
                >
                  <MinimalBarcode passNumber={passNumber} color={p.accent} />
                  <span className="font-mono text-[9.5px] tracking-[0.14em] uppercase" style={{ color: p.textMuted }}>
                    Non-Transferable · Official Pass
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT PERFORATED TEAR-OFF QR STUB */}
            <div
              className="relative flex flex-col items-center justify-between border-t border-dashed p-5 text-center md:border-t-0 md:border-l"
              style={{
                backgroundColor: p.bgSecondary,
                borderColor: theme.isLight ? p.border : `${p.border}66`,
              }}
            >
              <div className="w-full">
                <div className="font-mono text-[9px] font-semibold tracking-[0.18em] uppercase" style={{ color: p.textMuted }}>
                  Unique Pass ID
                </div>
                <div
                  className="mt-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-bold tracking-wider tabular-nums"
                  style={{
                    backgroundColor: p.bg,
                    borderColor: theme.isLight ? p.border : `${p.border}66`,
                    color: p.accent,
                  }}
                >
                  {passNumber}
                </div>
                {typeof registration.checked_in === 'boolean' && (
                  <div
                    className="mt-2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase"
                    style={{
                      borderColor: dividerColor,
                      color: registration.checked_in ? '#10b981' : p.textMuted,
                    }}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${registration.checked_in ? 'bg-emerald-400' : 'animate-pulse'}`}
                      style={registration.checked_in ? undefined : { backgroundColor: p.accent }}
                    />
                    {registration.checked_in ? 'Checked In' : 'Valid Entry'}
                  </div>
                )}
              </div>

              {registration.qr_data_url && (
                <motion.div
                  initial={reduceMotion ? false : { scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.45, delay: 0.22 }}
                  className="my-4 flex flex-col items-center"
                >
                  <div
                    className="relative rounded-xl border p-2 shadow-sm"
                    style={{
                      backgroundColor: p.qrLight || '#FFFFFF',
                      borderColor: theme.isLight ? p.border : `${p.border}77`,
                    }}
                  >
                    <img
                      src={registration.qr_data_url}
                      alt={`QR code for ${passNumber}`}
                      className="h-32 w-32 rounded-md"
                    />
                  </div>
                  <span className="mt-2.5 font-mono text-[9.5px] font-bold tracking-[0.14em] uppercase" style={{ color: p.accent }}>
                    Scan with Lens
                  </span>
                  <span className="mt-0.5 text-[10px]" style={{ color: p.textMuted }}>
                    Opens verified E-Pass
                  </span>
                </motion.div>
              )}

              <div className="w-full border-t pt-3" style={{ borderColor: dividerColor }}>
                <div className="flex items-center justify-center gap-1 font-mono text-[8.5px] font-semibold tracking-[0.14em] uppercase" style={{ color: p.textMuted }}>
                  <ShieldCheck className="h-3 w-3" style={{ color: p.accent }} />
                  Verified Seal
                </div>
                <div className="mt-0.5 break-all font-mono text-[9px]" style={{ color: p.textMuted }}>
                  SIG:{registration.pass_signature || 'VERIFIED'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      )}

      {/* Crisp Action Bar */}
      <div className="mt-7 flex flex-wrap justify-center gap-2.5">
        {pdfUrl && (
          <motion.a
            whileHover={reduceMotion ? undefined : { y: -1.5 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            href={pdfUrl}
            download={`ACES-Pass-${passNumber}.pdf`}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-300 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-[0_10px_28px_rgba(52,211,153,0.25)] transition hover:brightness-105"
          >
            <Download className="h-4 w-4" />
            Download Official E-Pass (PDF)
          </motion.a>
        )}
        {epassHref && mode === 'success' && (
          <motion.button
            whileHover={reduceMotion ? undefined : { y: -1.5 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            type="button"
            onClick={() => (onOpenEPass ? onOpenEPass(passNumber, registration.pass_signature) : window.open(epassHref, '_blank'))}
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/12 px-4 py-2.5 text-xs font-semibold text-cyan-200 transition hover:border-cyan-300/70 hover:bg-cyan-500/20 cursor-pointer"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Preview E-Pass
          </motion.button>
        )}
        {epassHref && (
          <motion.button
            whileHover={reduceMotion ? undefined : { y: -1.5 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/90 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-white/35 cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="copied"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  className="inline-flex items-center gap-1.5 text-emerald-300"
                >
                  <Check className="h-3.5 w-3.5" />
                  Link Copied
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy E-Pass Link
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        )}
        {onRegisterAnother && (
          <motion.button
            whileHover={reduceMotion ? undefined : { y: -1.5 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            type="button"
            onClick={onRegisterAnother}
            className="rounded-xl border border-white/15 bg-slate-900/90 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-white/35 cursor-pointer"
          >
            Register Another Event
          </motion.button>
        )}
        {onDone && (
          <motion.button
            whileHover={reduceMotion ? undefined : { y: -1.5 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            type="button"
            onClick={onDone}
            className="rounded-xl border border-white/12 bg-slate-900/75 px-5 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-white/30 hover:text-white cursor-pointer"
          >
            Back to Home
          </motion.button>
        )}
      </div>
    </div>
  );
}
