
import crypto from 'node:crypto';
import QRCode from 'qrcode';
import PDFDocument, { registerStdFonts } from 'pdfkit';

import Helvetica from 'pdfkit/standard-fonts/Helvetica';
import HelveticaBold from 'pdfkit/standard-fonts/HelveticaBold';
import TimesBold from 'pdfkit/standard-fonts/TimesBold';
import CourierBold from 'pdfkit/standard-fonts/CourierBold';

// Register the standard fonts explicitly for Cloudflare Workers.
registerStdFonts(
  Helvetica,
  HelveticaBold,
  TimesBold,
  CourierBold
);
import { getPassTheme, resolveCompetitionKey } from '../src/config/passThemes.js';
import { signPassVerificationCode } from './auth.js';

export { resolveCompetitionKey, getPassTheme };

export async function generateUniquePassNumber(client, eventId, competitionKey) {
  const theme = getPassTheme(eventId, {}, competitionKey);
  const prefix = theme.prefix || 'ACES-2026';

  for (let attempt = 0; attempt < 15; attempt += 1) {
    const num = crypto.randomInt(1000, 9999);
    const candidate = `${prefix}-${num}`;

    const existing = await client.query(
      'SELECT 1 FROM registrations WHERE pass_number = $1 OR registration_code = $1 LIMIT 1',
      [candidate]
    );

    if (existing.rowCount === 0) {
      return candidate;
    }
  }

  const fallbackNum = crypto.randomInt(10000, 99999);
  return `${prefix}-${fallbackNum}`;
}

/**
 * Creates the public E-Pass URL.
 * Accepts an explicit Cloudflare Worker environment.
 */
export function buildEPassUrl({ passNumber, signature, appOrigin, env }) {
  const publicUrl = String(
    env?.PUBLIC_APP_URL || process.env.PUBLIC_APP_URL || ''
  ).trim();

  const base = (publicUrl || appOrigin || '')
    .trim()
    .replace(/\/+$/, '');

  const query = `epass=${encodeURIComponent(passNumber)}&sig=${encodeURIComponent(signature)}`;

  return base ? `${base}/?${query}` : `/?${query}`;
}

/**
 * Generates the signed QR payload.
 * The explicit env argument is required for Cloudflare Worker signing.
 */
export function buildPassQrPayload({
  passNumber,
  eventId,
  competitionKey,
  email,
  appOrigin,
  env,
}) {
  const signature = signPassVerificationCode(
    passNumber,
    competitionKey,
    email,
    env
  );

  const epassUrl = buildEPassUrl({
    passNumber,
    signature,
    appOrigin,
    env,
  });

  return {
    signature,
    epassUrl,

    // Encode a clean HTTP/HTTPS URL so phone cameras open the E-Pass directly.
    qrString: epassUrl.startsWith('http')
      ? epassUrl
      : JSON.stringify({
        org: 'ACES',
        pass: passNumber,
        event: eventId,
        arena: competitionKey,
        sig: signature,
      }),
  };
}

export async function generatePassQrAssets(qrString, theme) {
  const options = {
    errorCorrectionLevel: 'M',
    margin: 2,
    width: 260,
    color: {
      dark: theme.palette.qrDark,
      light: theme.palette.qrLight,
    },
  };

  const [pngBuffer, dataUrl] = await Promise.all([
    QRCode.toBuffer(qrString, options),
    QRCode.toDataURL(qrString, options),
  ]);

  return { pngBuffer, dataUrl };
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatEventDateAndVenue(event, competitionKey) {
  const isFreshers = competitionKey === 'FRESHERS';

  const dateText = isFreshers
    ? (event?.event_iso
      ? new Date(event.event_iso).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
      : event?.date_label || 'Upcoming Flagship')
    : (event?.date_label && event.date_label !== 'Coming Soon'
      ? event.date_label
      : 'Date to be announced');

  const timeText = event?.time_label || 'Schedule TBA';
  const venueText = event?.venue || 'Sinhgad Campus';

  return { dateText, timeText, venueText };
}

export function extractParticipantsList(registration) {
  const details = registration.extra_details || {};

  const list = [
    {
      name: registration.full_name,
      roll: registration.roll_number,
    },
  ];

  for (let i = 2; i <= 4; i += 1) {
    const pName = String(details[`participant_${i}_name`] || '').trim();
    const pRoll = String(details[`participant_${i}_roll_number`] || '').trim();

    if (pName) {
      list.push({
        name: pName,
        roll: pRoll,
      });
    }
  }

  return list;
}

export function extractExtraPreferences(registration) {
  const details = registration.extra_details || {};

  const ignoredKeys = new Set([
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

  const items = [];

  for (const [key, val] of Object.entries(details)) {
    if (ignoredKeys.has(key) || !String(val || '').trim()) {
      continue;
    }

    const label = key
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

    items.push({
      label,
      value: String(val).trim(),
    });
  }

  return items;
}

function getCompetitionDisplayTitle(registration, event, theme) {
  const details = registration.extra_details || {};

  if (details.competition) {
    return String(details.competition);
  }

  return event?.title || registration.event_title || theme.subtitle;
}

export function renderPassEmailHtml({
  registration,
  event,
  theme,
  qrCid = 'aces-pass-qr@aces.org',
  epassUrl = '',
}) {
  const p = theme.palette;

  const { dateText, timeText, venueText } = formatEventDateAndVenue(
    event,
    registration.competition_key
  );

  const displayEventTitle = getCompetitionDisplayTitle(
    registration,
    event,
    theme
  );

  const participants = extractParticipantsList(registration);
  const extraPrefs = extractExtraPreferences(registration);

  const entryMode =
    registration.extra_details?.entry_mode ||
    registration.extra_details?.participation_track ||
    'Official Entry';

  const outerBg = theme.isLight ? '#EFE9DF' : '#030712';
  const dividerColor = theme.isLight ? '#E2D6C5' : '#1E293B';

  const topAccentGradient =
    theme.key === 'FRESHERS'
      ? `linear-gradient(90deg, ${p.accent}, ${p.accentSecondary}, #A855F7)`
      : `linear-gradient(90deg, ${p.accent}, ${p.accentSecondary})`;

  const teamRowsHtml = participants.length > 1
    ? `
      <tr>
        <td colspan="2" style="padding: 10px 0 0 0; border-top: 1px dashed ${dividerColor};">
          <div style="font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: ${p.textMuted}; margin-bottom: 4px;">
            Registered Squad (${participants.length} Participants)
          </div>
          <div style="font-size: 12px; color: ${p.textPrimary}; line-height: 1.6;">
            ${participants.map((pt, idx) => `${idx + 1}. <strong>${escapeHtml(pt.name)}</strong> (${escapeHtml(pt.roll)})`).join('<br/>')}
          </div>
        </td>
      </tr>
    `
    : '';

  const prefsHtml = extraPrefs.length > 0
    ? `
      <tr>
        <td colspan="2" style="padding: 10px 0 0 0;">
          ${extraPrefs.map((item) => `<div style="font-size:11px; color:${p.textPrimary};"><span style="color:${p.textMuted};">${escapeHtml(item.label)}:</span> ${escapeHtml(item.value)}</div>`).join('')}
        </td>
      </tr>
    `
    : '';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ACES Event Pass — ${escapeHtml(registration.pass_number)}</title>
</head>
<body style="margin:0; padding:0; background-color:${outerBg}; font-family:${theme.typography.fontStack}; color:${p.textPrimary};">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:${outerBg}; padding:32px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px; width:100%; border-collapse:collapse;">
          <tr>
            <td style="padding-bottom:18px; text-align:center;">
              <div style="font-size:11px; letter-spacing:3px; text-transform:uppercase; color:${p.accent}; font-weight:700;">
                ACES · ASSOCIATION OF COMPUTER ENGINEERING STUDENTS
              </div>
              <div style="font-size:12px; color:${p.textMuted}; margin-top:4px;">
                Successfully Registered · Official Digital Event Pass
              </div>
            </td>
          </tr>

          <tr>
            <td style="background-color:${p.bg};${p.bgGradientStart && p.bgGradientEnd && theme.key !== 'FRESHERS' ? ` background-image:linear-gradient(142deg, ${p.bgGradientStart} 0%, ${p.bgGradientMid || p.bg} 55%, ${p.bgGradientEnd} 100%);` : ''} border:1px solid ${p.border}; border-radius:18px; overflow:hidden;">
              <div style="height:5px; background:${p.accent}; background-image:${topAccentGradient};"></div>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:28px 28px 22px 28px;">
                <tr>
                  <td style="vertical-align:top;">
                    <span style="display:inline-block; background-color:${p.badgeBg}; color:${p.badgeText}; border:1px solid ${p.border}; border-radius:999px; padding:5px 12px; font-size:10px; font-weight:700; letter-spacing:1.6px; text-transform:uppercase;">
                      ${escapeHtml(theme.eventCategoryLabel)}
                    </span>
                    <h1 style="margin:14px 0 4px 0; font-size:26px; line-height:1.2; font-weight:700; color:${p.textPrimary}; font-family:${theme.typography.accentFont};">
                      ${escapeHtml(displayEventTitle)}
                    </h1>
                    <div style="font-size:13px; color:${p.textMuted};">
                      ${escapeHtml(theme.subtitle)}
                    </div>
                  </td>
                  <td align="right" style="vertical-align:top; white-space:nowrap;">
                    <div style="font-size:10px; letter-spacing:1.4px; text-transform:uppercase; color:${p.textMuted};">Pass ID</div>
                    <div style="margin-top:4px; display:inline-block; background-color:${p.bgSecondary}; border:1px solid ${p.border}; border-radius:8px; padding:7px 12px; font-family:'Courier New', monospace; font-size:14px; font-weight:700; color:${p.accent}; letter-spacing:1px;">
                      ${escapeHtml(registration.pass_number)}
                    </div>
                  </td>
                </tr>

                <tr>
                  <td colspan="2" style="padding:18px 0;">
                    <div style="border-top:1px dashed ${dividerColor};"></div>
                  </td>
                </tr>

                <tr>
                  <td style="vertical-align:top; padding-right:16px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <td width="50%" style="padding-bottom:12px; vertical-align:top;">
                          <div style="font-size:10px; letter-spacing:1.4px; text-transform:uppercase; color:${p.textMuted};">Participant</div>
                          <div style="margin-top:3px; font-size:15px; font-weight:700; color:${p.textPrimary};">${escapeHtml(registration.full_name)}</div>
                        </td>
                        <td width="50%" style="padding-bottom:12px; vertical-align:top;">
                          <div style="font-size:10px; letter-spacing:1.4px; text-transform:uppercase; color:${p.textMuted};">Roll / PRN</div>
                          <div style="margin-top:3px; font-size:14px; font-family:'Courier New', monospace; font-weight:600; color:${p.textPrimary};">${escapeHtml(registration.roll_number)}</div>
                        </td>
                      </tr>
                      <tr>
                        <td width="50%" style="padding-bottom:12px; vertical-align:top;">
                          <div style="font-size:10px; letter-spacing:1.4px; text-transform:uppercase; color:${p.textMuted};">Email</div>
                          <div style="margin-top:3px; font-size:12px; color:${p.textPrimary};">${escapeHtml(registration.email)}</div>
                        </td>
                        <td width="50%" style="padding-bottom:12px; vertical-align:top;">
                          <div style="font-size:10px; letter-spacing:1.4px; text-transform:uppercase; color:${p.textMuted};">Phone</div>
                          <div style="margin-top:3px; font-size:12px; color:${p.textPrimary};">${escapeHtml(registration.phone || '—')}</div>
                        </td>
                      </tr>
                      <tr>
                        <td width="50%" style="padding-bottom:12px; vertical-align:top;">
                          <div style="font-size:10px; letter-spacing:1.4px; text-transform:uppercase; color:${p.textMuted};">Department &amp; Year</div>
                          <div style="margin-top:3px; font-size:12px; color:${p.textPrimary};">${escapeHtml(registration.branch)} · ${escapeHtml(registration.year_of_study)}</div>
                        </td>
                        <td width="50%" style="padding-bottom:12px; vertical-align:top;">
                          <div style="font-size:10px; letter-spacing:1.4px; text-transform:uppercase; color:${p.textMuted};">Entry Format</div>
                          <div style="margin-top:3px; font-size:12px; font-weight:600; color:${p.accent};">${escapeHtml(entryMode)}</div>
                        </td>
                      </tr>
                      <tr>
                        <td width="50%" style="padding-bottom:10px; vertical-align:top;">
                          <div style="font-size:10px; letter-spacing:1.4px; text-transform:uppercase; color:${p.textMuted};">Date &amp; Time</div>
                          <div style="margin-top:3px; font-size:12px; color:${p.textPrimary};">${escapeHtml(dateText)}<br/>${escapeHtml(timeText)}</div>
                        </td>
                        <td width="50%" style="padding-bottom:10px; vertical-align:top;">
                          <div style="font-size:10px; letter-spacing:1.4px; text-transform:uppercase; color:${p.textMuted};">Venue</div>
                          <div style="margin-top:3px; font-size:12px; color:${p.textPrimary};">${escapeHtml(venueText)}</div>
                        </td>
                      </tr>
                      ${prefsHtml}
                      ${teamRowsHtml}
                    </table>
                  </td>
                  <td width="136" align="center" style="vertical-align:top; background-color:${p.bgSecondary}; border:1px solid ${p.border}; border-radius:12px; padding:12px;">
                    <img src="cid:${escapeHtml(qrCid)}" alt="Pass QR Code" width="110" height="110" style="display:block; border-radius:8px; background:${p.qrLight};" />
                    <div style="margin-top:8px; font-family:'Courier New', monospace; font-size:10px; font-weight:700; letter-spacing:1px; color:${p.accent};">
                      SCAN WITH LENS
                    </div>
                    <div style="margin-top:3px; font-family:'Courier New', monospace; font-size:9px; color:${p.textMuted};">
                      SIG:${escapeHtml(registration.pass_signature || '')}
                    </div>
                    ${epassUrl && epassUrl.startsWith('http') ? `<a href="${escapeHtml(epassUrl)}" style="display:inline-block; margin-top:8px; font-size:10px; color:${p.accent}; text-decoration:underline;">Open Verified E-Pass</a>` : ''}
                  </td>
                </tr>
              </table>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:${p.bgSecondary}; border-top:1px solid ${dividerColor}; padding:14px 28px;">
                <tr>
                  <td style="font-size:11px; color:${p.textMuted};">
                    Scan the QR code with Google Lens or present the attached PDF at the ACES desk.
                  </td>
                  <td align="right" style="font-family:'Courier New', monospace; font-size:10px; color:${p.accent}; font-weight:700;">
                    VERIFIED · ACES
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function drawMotifOnPdf(doc, theme, width, height) {
  const p = theme.palette;
  doc.save();

  if (theme.motif === 'canvas') {
    doc.lineWidth(0.75).strokeColor(p.border).opacity(0.45).rect(14, 14, width - 28, height - 28).stroke();
    doc.lineWidth(16).strokeColor(p.accent).opacity(0.14);
    doc.moveTo(-10, height - 60).bezierCurveTo(130, height - 180, 260, height - 20, 460, 40).stroke();
    doc.lineWidth(1).strokeColor(p.accentSecondary).opacity(0.45);
    doc.moveTo(22, 42).bezierCurveTo(130, 18, 220, 56, 390, 26).stroke();
  } else if (theme.motif === 'katana') {
    doc.opacity(0.28).fillColor(p.accent);
    doc.polygon([230, height], [268, height], [420, 0], [390, 0]).fill();
    doc.opacity(0.32).lineWidth(1.2).strokeColor('#F8FAFC');
    doc.moveTo(222, height).lineTo(398, 0).stroke();
    doc.opacity(0.7).lineWidth(1.8).strokeColor(p.accent);
    doc.moveTo(16, 38).lineTo(16, 16).lineTo(42, 16).stroke();
    doc.moveTo(16, height - 38).lineTo(16, height - 16).lineTo(42, height - 16).stroke();
  } else if (theme.motif === 'grid' || theme.motif === 'circuit') {
    doc.lineWidth(0.4).strokeColor(p.accent).opacity(0.12);

    for (let x = 24; x < width; x += 28) {
      doc.moveTo(x, 0).lineTo(x, height).stroke();
    }

    for (let y = 24; y < height; y += 28) {
      doc.moveTo(0, y).lineTo(width, y).stroke();
    }

    if (theme.motif === 'circuit') {
      doc.opacity(0.4).lineWidth(1).strokeColor(p.accentSecondary);
      doc.circle(38, height - 26, 3).stroke();
      doc.moveTo(41, height - 26).lineTo(96, height - 26).lineTo(112, height - 38).stroke();
    }
  } else if (theme.motif === 'disco') {
    doc.opacity(0.18).fillColor(p.accent).circle(width - 70, 34, 90).fill();
    doc.opacity(0.14).fillColor(p.accentSecondary).circle(70, height - 20, 80).fill();
    doc.opacity(0.85).fillColor(p.accent).rect(0, 0, width * 0.55, 5).fill();
    doc.opacity(0.85).fillColor(p.accentSecondary).rect(width * 0.55, 0, width * 0.45, 5).fill();
  } else if (theme.motif === 'wave') {
    doc.opacity(0.22).lineWidth(1.2).strokeColor(p.accent);
    doc.moveTo(0, height - 48).bezierCurveTo(150, height - 80, 280, height - 15, 430, height - 46).stroke();
    doc.opacity(0.16).strokeColor(p.accentSecondary);
    doc.moveTo(0, height - 36).bezierCurveTo(140, height - 12, 290, height - 74, 430, height - 30).stroke();
  } else if (theme.motif === 'aperture') {
    doc.opacity(0.28).lineWidth(1).strokeColor(p.accent);
    doc.circle(width - 96, height / 2, 76).stroke();
    doc.opacity(0.14).circle(width - 96, height / 2, 54).stroke();
  } else if (theme.motif === 'reel') {
    doc.opacity(0.28).fillColor(p.accent);

    for (let x = 22; x < width - 190; x += 24) {
      doc.roundedRect(x, 12, 12, 6, 1.5).fill();
      doc.roundedRect(x, height - 18, 12, 6, 1.5).fill();
    }
  } else if (theme.motif === 'reticle') {
    doc.opacity(0.45).lineWidth(1.2).strokeColor(p.accent);
    doc.moveTo(16, 36).lineTo(16, 16).lineTo(36, 16).stroke();
    doc.moveTo(16, height - 36).lineTo(16, height - 16).lineTo(36, height - 16).stroke();
  }

  doc.restore();
}

function drawMinimalBarcode(doc, passNumber, x, y, width, height, color) {
  doc.save();
  doc.fillColor(color).opacity(0.85);

  const seed = passNumber.split('').map((ch) => ch.charCodeAt(0));

  let cursor = x;
  let i = 0;

  while (cursor < x + width - 3) {
    const val = seed[i % seed.length] + i * 7;
    const barW = (val % 3) + 1;
    const gap = ((val >> 2) % 2) + 1.5;

    if (cursor + barW <= x + width) {
      doc.rect(cursor, y, barW, height).fill();
    }

    cursor += barW + gap;
    i += 1;
  }

  doc.restore();
}

export async function renderPassPdfBuffer({
  registration,
  event,
  theme,
  qrBuffer,
}) {
  return new Promise((resolve, reject) => {
    const width = 640;
    const participants = extractParticipantsList(registration);
    const extraPrefs = extractExtraPreferences(registration);
    const hasExtraSection = participants.length > 1 || extraPrefs.length > 0;
    const height = hasExtraSection ? 425 : 375;

    const doc = new PDFDocument({
      size: [width, height],
      margin: 0,
      info: {
        Title: `ACES Official E-Pass - ${registration.pass_number}`,
        Author: 'ACES — Association of Computer Engineering Students',
        Subject: registration.event_title,
      },
    });

    const chunks = [];

    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const p = theme.palette;

    const { dateText, timeText, venueText } = formatEventDateAndVenue(
      event,
      registration.competition_key
    );

    const displayTitle = getCompetitionDisplayTitle(
      registration,
      event,
      theme
    );

    const entryMode =
      registration.extra_details?.entry_mode ||
      registration.extra_details?.participation_track ||
      'Official Entry';

    // Right stub coordinate (declared before gradient fills)
    const stubX = 446;

    // Base surface (rich gradient for AARAMBH credentials, flat classic for Freshers)
    if (theme.motif !== 'disco' && p.bgGradientStart && p.bgGradientEnd) {
      const grad = doc.linearGradient(0, 0, stubX, height);
      grad.stop(0, p.bgGradientStart)
        .stop(0.55, p.bgGradientMid || p.bg)
        .stop(1, p.bgGradientEnd);
      doc.rect(0, 0, stubX, height).fill(grad);
    } else {
      doc.rect(0, 0, width, height).fill(p.bg);
    }

    if (theme.motif !== 'disco') {
      const foil = doc.linearGradient(0, 0, width, 0);
      foil.stop(0, p.accentSecondary || p.accent)
        .stop(0.5, p.accent)
        .stop(1, p.accentSecondary || p.accent);
      doc.rect(0, 0, width, 6).fill(foil);
    }

    drawMotifOnPdf(doc, theme, width, height);

    doc.save();
    doc.rect(stubX, 0, width - stubX, height).fill(p.stubBg || p.bgSecondary);
    doc.lineWidth(1)
      .dash(4, { space: 4 })
      .strokeColor(p.border)
      .moveTo(stubX, 16)
      .lineTo(stubX, height - 16)
      .stroke();

    doc.undash();
    doc.restore();

    // Ticket notches
    doc.fillColor(theme.isLight ? '#E7DEC9' : '#020614');
    doc.circle(stubX, 0, 9).fill();
    doc.circle(stubX, height, 9).fill();

    // Left main section
    const leftX = 30;
    const isSerif = theme.typography.displayStyle === 'editorial';
    const headingFont = isSerif ? 'Times-Bold' : 'Helvetica-Bold';
    const bodyFont = 'Helvetica';
    const boldFont = 'Helvetica-Bold';
    const monoFont = 'Courier-Bold';

    doc.fillColor(p.accent)
      .font(boldFont)
      .fontSize(8.2)
      .text('ACES · ASSOCIATION OF COMPUTER ENGINEERING STUDENTS', leftX, 24, {
        characterSpacing: 1.2,
      });

    // Category pill
    doc.save();
    doc.roundedRect(leftX, 43, 232, 19, 9.5).fill(p.badgeBg);

    doc.fillColor(p.badgeText)
      .font(boldFont)
      .fontSize(7.5)
      .text(theme.eventCategoryLabel, leftX + 10, 49, {
        width: 212,
        characterSpacing: 1,
      });

    doc.restore();

    // Event title
    doc.fillColor(p.textPrimary)
      .font(headingFont)
      .fontSize(20)
      .text(displayTitle, leftX, 72, {
        width: 396,
        ellipsis: true,
      });

    doc.fillColor(p.textMuted)
      .font(bodyFont)
      .fontSize(9.5)
      .text(theme.subtitle, leftX, 100, {
        width: 396,
      });

    doc.lineWidth(0.75)
      .strokeColor(p.border)
      .opacity(0.6)
      .moveTo(leftX, 118)
      .lineTo(stubX - 22, 118)
      .stroke()
      .opacity(1);

    // Full valid info grid
    const col1X = leftX;
    const col2X = 242;

    doc.fillColor(p.textMuted).font(boldFont).fontSize(7.2)
      .text('PARTICIPANT NAME', col1X, 129, { characterSpacing: 0.9 });

    doc.fillColor(p.textPrimary).font(boldFont).fontSize(12)
      .text(registration.full_name, col1X, 140, {
        width: 196,
        ellipsis: true,
      });

    doc.fillColor(p.textMuted).font(boldFont).fontSize(7.2)
      .text('ROLL NO. / PRN', col2X, 129, { characterSpacing: 0.9 });

    doc.fillColor(p.textPrimary).font(monoFont).fontSize(11)
      .text(registration.roll_number, col2X, 140, {
        width: 185,
        ellipsis: true,
      });

    doc.fillColor(p.textMuted).font(boldFont).fontSize(7.2)
      .text('REGISTERED EMAIL', col1X, 168, { characterSpacing: 0.9 });

    doc.fillColor(p.textPrimary).font(bodyFont).fontSize(9.2)
      .text(registration.email, col1X, 179, {
        width: 196,
        ellipsis: true,
      });

    doc.fillColor(p.textMuted).font(boldFont).fontSize(7.2)
      .text('PHONE / WHATSAPP', col2X, 168, { characterSpacing: 0.9 });

    doc.fillColor(p.textPrimary).font(bodyFont).fontSize(9.2)
      .text(registration.phone || '—', col2X, 179, {
        width: 185,
        ellipsis: true,
      });

    doc.fillColor(p.textMuted).font(boldFont).fontSize(7.2)
      .text('DEPARTMENT & YEAR', col1X, 206, { characterSpacing: 0.9 });

    doc.fillColor(p.textPrimary).font(bodyFont).fontSize(9.2)
      .text(`${registration.branch} · ${registration.year_of_study}`, col1X, 217, {
        width: 196,
        ellipsis: true,
      });

    doc.fillColor(p.textMuted).font(boldFont).fontSize(7.2)
      .text('ENTRY FORMAT', col2X, 206, { characterSpacing: 0.9 });

    doc.fillColor(p.accent).font(boldFont).fontSize(9.2)
      .text(entryMode, col2X, 217, {
        width: 185,
        ellipsis: true,
      });

    doc.fillColor(p.textMuted).font(boldFont).fontSize(7.2)
      .text('DATE & TIME', col1X, 244, { characterSpacing: 0.9 });

    doc.fillColor(p.textPrimary).font(bodyFont).fontSize(9.2)
      .text(`${dateText} · ${timeText}`, col1X, 255, {
        width: 196,
        ellipsis: true,
      });

    doc.fillColor(p.textMuted).font(boldFont).fontSize(7.2)
      .text('VENUE', col2X, 244, { characterSpacing: 0.9 });

    doc.fillColor(p.textPrimary).font(bodyFont).fontSize(9.2)
      .text(venueText, col2X, 255, {
        width: 185,
        ellipsis: true,
      });

    // Optional co-participants / extra preferences
    if (hasExtraSection) {
      let yCursor = 286;

      doc.lineWidth(0.5)
        .strokeColor(p.border)
        .opacity(0.4)
        .moveTo(leftX, yCursor - 4)
        .lineTo(stubX - 22, yCursor - 4)
        .stroke()
        .opacity(1);

      if (participants.length > 1) {
        const squadLine = participants
          .slice(1)
          .map((pt, i) => `P${i + 2}: ${pt.name} (${pt.roll})`)
          .join('  |  ');

        doc.fillColor(p.textMuted).font(boldFont).fontSize(7)
          .text('TEAM MEMBERS', leftX, yCursor, {
            characterSpacing: 0.8,
          });

        doc.fillColor(p.textPrimary).font(bodyFont).fontSize(8.5)
          .text(squadLine, leftX, yCursor + 10, {
            width: 396,
            ellipsis: true,
          });

        yCursor += 28;
      }

      if (extraPrefs.length > 0) {
        const prefSummary = extraPrefs
          .map((it) => `${it.label}: ${it.value}`)
          .join('  ·  ');

        doc.fillColor(p.textMuted).font(boldFont).fontSize(7)
          .text('REGISTRATION DETAILS', leftX, yCursor, {
            characterSpacing: 0.8,
          });

        doc.fillColor(p.textPrimary).font(bodyFont).fontSize(8.5)
          .text(prefSummary, leftX, yCursor + 10, {
            width: 396,
            ellipsis: true,
          });
      }
    }

    // Barcode strip bottom left
    const barcodeY = height - 52;

    drawMinimalBarcode(
      doc,
      registration.pass_number,
      leftX,
      barcodeY,
      220,
      20,
      p.accent
    );

    doc.fillColor(p.textMuted)
      .font(monoFont)
      .fontSize(7.8)
      .text(
        `PASS ${registration.pass_number} · TAMPER-PROOF VERIFIED`,
        leftX,
        height - 24
      );

    // Right stub: QR code + pass ID
    const stubCenterX = stubX + (width - stubX) / 2;

    doc.fillColor(p.textMuted)
      .font(boldFont)
      .fontSize(7.8)
      .text('OFFICIAL PASS ID', stubX + 14, 28, {
        width: width - stubX - 28,
        align: 'center',
        characterSpacing: 1.2,
      });

    doc.fillColor(p.accent)
      .font(monoFont)
      .fontSize(12.5)
      .text(registration.pass_number, stubX + 10, 42, {
        width: width - stubX - 20,
        align: 'center',
      });

    const qrSize = 136;
    const qrX = stubCenterX - qrSize / 2;
    const qrY = 74;

    doc.save();
    doc.roundedRect(qrX - 8, qrY - 8, qrSize + 16, qrSize + 16, 10)
      .fill(p.qrLight);

    doc.image(qrBuffer, qrX, qrY, {
      width: qrSize,
      height: qrSize,
    });

    doc.restore();

    doc.fillColor(p.textPrimary)
      .font(boldFont)
      .fontSize(8.2)
      .text('SCAN WITH GOOGLE LENS', stubX + 14, 232, {
        width: width - stubX - 28,
        align: 'center',
        characterSpacing: 0.8,
      });

    doc.fillColor(p.textMuted)
      .font(bodyFont)
      .fontSize(7.2)
      .text('Opens live verified E-Pass', stubX + 14, 245, {
        width: width - stubX - 28,
        align: 'center',
      });

    doc.fillColor(p.textMuted)
      .font(monoFont)
      .fontSize(7.5)
      .text(`SIG: ${registration.pass_signature || ''}`, stubX + 14, 266, {
        width: width - stubX - 28,
        align: 'center',
      });

    doc.fillColor(p.textMuted)
      .font(bodyFont)
      .fontSize(7.2)
      .text('Sinhgad Institutes · ACES\nNon-Transferable Pass', stubX + 14, height - 38, {
        width: width - stubX - 28,
        align: 'center',
      });

    doc.end();
  });
}
