import crypto from 'node:crypto';
import QRCode from 'qrcode';
import PDFDocument from 'pdfkit';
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

  // Fallback with 5 digits if 4-digit space gets crowded
  const fallbackNum = crypto.randomInt(10000, 99999);
  return `${prefix}-${fallbackNum}`;
}

export function buildPassQrPayload({ passNumber, eventId, competitionKey, email }) {
  const signature = signPassVerificationCode(passNumber, competitionKey, email);
  return {
    signature,
    qrString: JSON.stringify({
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
    width: 240,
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

function extractParticipantsList(registration) {
  const details = registration.extra_details || {};
  const list = [
    { name: registration.full_name, roll: registration.roll_number },
  ];
  for (let i = 2; i <= 4; i += 1) {
    const pName = String(details[`participant_${i}_name`] || '').trim();
    const pRoll = String(details[`participant_${i}_roll_number`] || '').trim();
    if (pName) {
      list.push({ name: pName, roll: pRoll });
    }
  }
  return list;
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
}) {
  const p = theme.palette;
  const { dateText, timeText, venueText } = formatEventDateAndVenue(event, registration.competition_key);
  const displayEventTitle = getCompetitionDisplayTitle(registration, event, theme);
  const participants = extractParticipantsList(registration);
  const entryMode = registration.extra_details?.entry_mode || registration.extra_details?.participation_track || 'Official Entry';

  const outerBg = theme.isLight ? '#EFE9DF' : '#030712';
  const dividerColor = theme.isLight ? '#E2D6C5' : '#1E293B';
  const topAccentGradient =
    theme.key === 'FRESHERS'
      ? `linear-gradient(90deg, ${p.accent}, ${p.accentSecondary}, #A855F7)`
      : `linear-gradient(90deg, ${p.accent}, ${p.accentSecondary})`;

  const teamRowsHtml = participants.length > 1
    ? `
      <tr>
        <td colspan="2" style="padding: 12px 0 0 0; border-top: 1px dashed ${dividerColor};">
          <div style="font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: ${p.textMuted}; margin-bottom: 6px;">
            Registered Squad (${participants.length} Participants)
          </div>
          <div style="font-size: 12px; color: ${p.textPrimary}; line-height: 1.6;">
            ${participants.map((pt, idx) => `${idx + 1}. <strong>${escapeHtml(pt.name)}</strong> (${escapeHtml(pt.roll)})`).join('<br/>')}
          </div>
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

          <!-- Pass Card -->
          <tr>
            <td style="background-color:${p.bg}; border:1px solid ${p.border}; border-radius:18px; overflow:hidden;">
              <!-- Accent Top Strip -->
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

                <!-- Details + QR Grid -->
                <tr>
                  <td style="vertical-align:top; padding-right:16px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <td width="50%" style="padding-bottom:14px; vertical-align:top;">
                          <div style="font-size:10px; letter-spacing:1.4px; text-transform:uppercase; color:${p.textMuted};">Participant</div>
                          <div style="margin-top:3px; font-size:15px; font-weight:700; color:${p.textPrimary};">${escapeHtml(registration.full_name)}</div>
                        </td>
                        <td width="50%" style="padding-bottom:14px; vertical-align:top;">
                          <div style="font-size:10px; letter-spacing:1.4px; text-transform:uppercase; color:${p.textMuted};">Roll / PRN</div>
                          <div style="margin-top:3px; font-size:14px; font-family:'Courier New', monospace; font-weight:600; color:${p.textPrimary};">${escapeHtml(registration.roll_number)}</div>
                        </td>
                      </tr>
                      <tr>
                        <td width="50%" style="padding-bottom:14px; vertical-align:top;">
                          <div style="font-size:10px; letter-spacing:1.4px; text-transform:uppercase; color:${p.textMuted};">Department &amp; Year</div>
                          <div style="margin-top:3px; font-size:12px; color:${p.textPrimary};">${escapeHtml(registration.branch)} · ${escapeHtml(registration.year_of_study)}</div>
                        </td>
                        <td width="50%" style="padding-bottom:14px; vertical-align:top;">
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
                      ${teamRowsHtml}
                    </table>
                  </td>
                  <td width="136" align="center" style="vertical-align:top; background-color:${p.bgSecondary}; border:1px solid ${p.border}; border-radius:12px; padding:12px;">
                    <img src="cid:${escapeHtml(qrCid)}" alt="Pass QR Code" width="110" height="110" style="display:block; border-radius:8px; background:${p.qrLight};" />
                    <div style="margin-top:8px; font-family:'Courier New', monospace; font-size:10px; font-weight:700; letter-spacing:1px; color:${p.accent};">
                      SCAN AT ENTRY
                    </div>
                    <div style="margin-top:3px; font-family:'Courier New', monospace; font-size:9px; color:${p.textMuted};">
                      SIG:${escapeHtml(registration.pass_signature || '')}
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Minimal Footer Strip -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:${p.bgSecondary}; border-top:1px solid ${dividerColor}; padding:14px 28px;">
                <tr>
                  <td style="font-size:11px; color:${p.textMuted};">
                    Present this digital pass or the attached PDF at the ACES check-in desk.
                  </td>
                  <td align="right" style="font-family:'Courier New', monospace; font-size:10px; color:${p.accent}; font-weight:700;">
                    VERIFIED · ACES
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding-top:18px; text-align:center; font-size:11px; color:${p.textMuted}; line-height:1.6;">
              Sinhgad Institutes · Department of Computer Engineering<br/>
              Questions? Reply to <a href="mailto:acesclub2425@gmail.com" style="color:${p.accent}; text-decoration:none;">acesclub2425@gmail.com</a>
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
    // Kalakriti gallery minimalism: delicate double gallery border & warm brushstroke curves
    doc.lineWidth(0.75).strokeColor(p.border).rect(14, 14, width - 28, height - 28).stroke();
    doc.lineWidth(0.5).strokeColor(p.accentSecondary).opacity(0.45);
    doc.moveTo(22, 42).bezierCurveTo(130, 18, 220, 56, 360, 26).stroke();
    doc.moveTo(22, height - 24).lineTo(140, height - 24).stroke();
  } else if (theme.motif === 'grid' || theme.motif === 'circuit') {
    // Tech / Hardware subtle coordinate grid lines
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
    // Freshers VIP celebration: subtle spotlight glow & neon dual-bar accent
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
    // Corner HUD brackets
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

export async function renderPassPdfBuffer({ registration, event, theme, qrBuffer }) {
  return new Promise((resolve, reject) => {
    const width = 620;
    const height = 340;
    const doc = new PDFDocument({
      size: [width, height],
      margin: 0,
      info: {
        Title: `ACES Event Pass - ${registration.pass_number}`,
        Author: 'ACES — Association of Computer Engineering Students',
        Subject: registration.event_title,
      },
    });

    const chunks = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const p = theme.palette;
    const { dateText, timeText, venueText } = formatEventDateAndVenue(event, registration.competition_key);
    const displayTitle = getCompetitionDisplayTitle(registration, event, theme);
    const entryMode = registration.extra_details?.entry_mode || registration.extra_details?.participation_track || 'Official Entry';

    // Base surface
    doc.rect(0, 0, width, height).fill(p.bg);
    if (theme.motif !== 'disco') {
      doc.rect(0, 0, width, 5).fill(p.accent);
    }

    // Subtle aesthetic motif
    drawMotifOnPdf(doc, theme, width, height);

    // Right stub surface
    const stubX = 432;
    doc.save();
    doc.rect(stubX, 0, width - stubX, height).fill(p.bgSecondary);
    doc.lineWidth(1).dash(4, { space: 4 }).strokeColor(p.border).moveTo(stubX, 16).lineTo(stubX, height - 16).stroke();
    doc.undash();
    doc.restore();

    // Ticket notches
    doc.fillColor(theme.isLight ? '#E7DEC9' : '#020614');
    doc.circle(stubX, 0, 9).fill();
    doc.circle(stubX, height, 9).fill();

    // Left main section
    const leftX = 32;
    const isSerif = theme.typography.displayStyle === 'editorial';
    const headingFont = isSerif ? 'Times-Bold' : 'Helvetica-Bold';
    const bodyFont = 'Helvetica';
    const boldFont = 'Helvetica-Bold';
    const monoFont = 'Courier-Bold';

    doc.fillColor(p.accent).font(boldFont).fontSize(8.5).text('ACES · ASSOCIATION OF COMPUTER ENGINEERING STUDENTS', leftX, 26, {
      characterSpacing: 1.3,
    });

    // Category pill
    doc.save();
    doc.roundedRect(leftX, 46, 224, 20, 10).fill(p.badgeBg);
    doc.fillColor(p.badgeText).font(boldFont).fontSize(7.8).text(theme.eventCategoryLabel, leftX + 10, 52, {
      width: 204,
      characterSpacing: 1,
    });
    doc.restore();

    // Event Title
    doc.fillColor(p.textPrimary).font(headingFont).fontSize(22).text(displayTitle, leftX, 78, {
      width: 380,
      ellipsis: true,
    });
    doc.fillColor(p.textMuted).font(bodyFont).fontSize(10).text(theme.subtitle, leftX, 110, {
      width: 380,
    });

    // Subtle horizontal rule
    doc.lineWidth(0.75).strokeColor(p.border).opacity(0.6).moveTo(leftX, 132).lineTo(stubX - 24, 132).stroke().opacity(1);

    // Info Grid (2 columns)
    const col1X = leftX;
    const col2X = 232;

    doc.fillColor(p.textMuted).font(boldFont).fontSize(7.5).text('PARTICIPANT', col1X, 146, { characterSpacing: 1 });
    doc.fillColor(p.textPrimary).font(boldFont).fontSize(13).text(registration.full_name, col1X, 158, { width: 185, ellipsis: true });

    doc.fillColor(p.textMuted).font(boldFont).fontSize(7.5).text('ROLL NO. / PRN', col2X, 146, { characterSpacing: 1 });
    doc.fillColor(p.textPrimary).font(monoFont).fontSize(11.5).text(registration.roll_number, col2X, 159, { width: 180, ellipsis: true });

    doc.fillColor(p.textMuted).font(boldFont).fontSize(7.5).text('DEPARTMENT & YEAR', col1X, 192, { characterSpacing: 1 });
    doc.fillColor(p.textPrimary).font(bodyFont).fontSize(9.5).text(`${registration.branch} · ${registration.year_of_study}`, col1X, 204, { width: 185, ellipsis: true });

    doc.fillColor(p.textMuted).font(boldFont).fontSize(7.5).text('PARTICIPATION FORMAT', col2X, 192, { characterSpacing: 1 });
    doc.fillColor(p.accent).font(boldFont).fontSize(9.5).text(entryMode, col2X, 204, { width: 185, ellipsis: true });

    doc.fillColor(p.textMuted).font(boldFont).fontSize(7.5).text('DATE & TIME', col1X, 238, { characterSpacing: 1 });
    doc.fillColor(p.textPrimary).font(bodyFont).fontSize(9.5).text(`${dateText} · ${timeText}`, col1X, 250, { width: 185, ellipsis: true });

    doc.fillColor(p.textMuted).font(boldFont).fontSize(7.5).text('VENUE', col2X, 238, { characterSpacing: 1 });
    doc.fillColor(p.textPrimary).font(bodyFont).fontSize(9.5).text(venueText, col2X, 250, { width: 185, ellipsis: true });

    // Barcode strip bottom left
    drawMinimalBarcode(doc, registration.pass_number, leftX, 286, 220, 22, p.accent);
    doc.fillColor(p.textMuted).font(monoFont).fontSize(8).text(`PASS ${registration.pass_number} · VERIFIED`, leftX, 314);

    // Right stub: QR Code + Pass ID
    const stubCenterX = stubX + (width - stubX) / 2;
    doc.fillColor(p.textMuted).font(boldFont).fontSize(8).text('OFFICIAL PASS ID', stubX + 16, 28, {
      width: width - stubX - 32,
      align: 'center',
      characterSpacing: 1.2,
    });
    doc.fillColor(p.accent).font(monoFont).fontSize(13).text(registration.pass_number, stubX + 12, 43, {
      width: width - stubX - 24,
      align: 'center',
    });

    // QR frame
    const qrSize = 132;
    const qrX = stubCenterX - qrSize / 2;
    const qrY = 74;
    doc.save();
    doc.roundedRect(qrX - 8, qrY - 8, qrSize + 16, qrSize + 16, 10).fill(p.qrLight);
    doc.image(qrBuffer, qrX, qrY, { width: qrSize, height: qrSize });
    doc.restore();

    doc.fillColor(p.textPrimary).font(boldFont).fontSize(8.5).text('SCAN FOR CHECK-IN', stubX + 16, 228, {
      width: width - stubX - 32,
      align: 'center',
      characterSpacing: 1,
    });
    doc.fillColor(p.textMuted).font(monoFont).fontSize(8).text(`SIG: ${registration.pass_signature || ''}`, stubX + 16, 244, {
      width: width - stubX - 32,
      align: 'center',
    });
    doc.fillColor(p.textMuted).font(bodyFont).fontSize(7.5).text('Sinhgad Institutes\nCatalyst for Growth', stubX + 16, 286, {
      width: width - stubX - 32,
      align: 'center',
    });

    doc.end();
  });
}
