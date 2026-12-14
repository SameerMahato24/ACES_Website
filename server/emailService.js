import nodemailer from 'nodemailer';
import {
  buildPassQrPayload,
  generatePassQrAssets,
  getPassTheme,
  renderPassEmailHtml,
  renderPassPdfBuffer,
} from './passGenerator.js';

const ACES_EMAIL = 'acesclub2425@gmail.com';

function detectEmailProvider() {
  const forced = (process.env.EMAIL_PROVIDER || '').trim().toLowerCase();
  if (forced && ['resend', 'sendgrid', 'smtp'].includes(forced)) {
    return forced;
  }
  if (process.env.RESEND_API_KEY?.trim()) return 'resend';
  if (process.env.SENDGRID_API_KEY?.trim()) return 'sendgrid';
  if (
    process.env.SMTP_HOST?.trim() ||
    process.env.GMAIL_APP_PASSWORD?.trim() ||
    process.env.ACES_GMAIL_APP_PASSWORD?.trim()
  ) {
    return 'smtp';
  }
  return null;
}

function getFromAddress() {
  const configuredFrom = process.env.EMAIL_FROM?.trim();
  if (configuredFrom) return configuredFrom;
  const user =
    process.env.SMTP_USER?.trim() ||
    process.env.GMAIL_USER?.trim() ||
    ACES_EMAIL;
  return `ACES Sinhgad <${user}>`;
}

function getReplyToAddress() {
  return process.env.EMAIL_REPLY_TO?.trim() || ACES_EMAIL;
}

async function sendViaResend({ to, subject, html, qrBuffer, pdfBuffer, passNumber, qrCid }) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not configured.');
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: getFromAddress(),
      reply_to: getReplyToAddress(),
      to: [to],
      subject,
      html,
      attachments: [
        {
          filename: `ACES-Pass-${passNumber}.pdf`,
          content: pdfBuffer.toString('base64'),
        },
        {
          filename: 'pass-qr.png',
          content: qrBuffer.toString('base64'),
          content_id: qrCid,
        },
      ],
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Resend error (${res.status})`);
  }
  return { messageId: data.id || null };
}

async function sendViaSendGrid({ to, subject, html, qrBuffer, pdfBuffer, passNumber, qrCid }) {
  const apiKey = process.env.SENDGRID_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('SENDGRID_API_KEY is not configured.');
  }

  const fromRaw = getFromAddress();
  const match = fromRaw.match(/^(.*)<([^>]+)>$/);
  const from = match
    ? { name: match[1].trim().replace(/^"|"$/g, ''), email: match[2].trim() }
    : { email: fromRaw };

  const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: to }] }],
      from,
      reply_to: { email: getReplyToAddress(), name: 'ACES Sinhgad' },
      subject,
      content: [{ type: 'text/html', value: html }],
      attachments: [
        {
          content: pdfBuffer.toString('base64'),
          filename: `ACES-Pass-${passNumber}.pdf`,
          type: 'application/pdf',
          disposition: 'attachment',
        },
        {
          content: qrBuffer.toString('base64'),
          filename: 'pass-qr.png',
          type: 'image/png',
          disposition: 'inline',
          content_id: qrCid,
        },
      ],
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`SendGrid error (${res.status}): ${errText.slice(0, 200)}`);
  }

  return { messageId: res.headers.get('x-message-id') || null };
}

async function sendViaSmtp({ to, subject, html, qrBuffer, pdfBuffer, passNumber, qrCid }) {
  const gmailUser = process.env.GMAIL_USER?.trim() || ACES_EMAIL;
  const gmailPass =
    process.env.GMAIL_APP_PASSWORD?.trim() ||
    process.env.ACES_GMAIL_APP_PASSWORD?.trim();

  const transportConfig = gmailPass && !process.env.SMTP_HOST
    ? {
      service: 'gmail',
      auth: { user: gmailUser, pass: gmailPass },
    }
    : {
      host: process.env.SMTP_HOST?.trim(),
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true' || Number(process.env.SMTP_PORT) === 465,
      auth: process.env.SMTP_USER
        ? {
          user: process.env.SMTP_USER.trim(),
          pass: process.env.SMTP_PASS || '',
        }
        : undefined,
    };

  if (!transportConfig.service && !transportConfig.host) {
    throw new Error('SMTP_HOST or GMAIL_APP_PASSWORD is not configured.');
  }

  const transporter = nodemailer.createTransport(transportConfig);
  const info = await transporter.sendMail({
    from: getFromAddress(),
    replyTo: getReplyToAddress(),
    to,
    subject,
    html,
    attachments: [
      {
        filename: `ACES-Pass-${passNumber}.pdf`,
        content: pdfBuffer,
        contentType: 'application/pdf',
      },
      {
        filename: 'pass-qr.png',
        content: qrBuffer,
        cid: qrCid,
        contentType: 'image/png',
      },
    ],
  });

  return { messageId: info.messageId || null };
}

export async function generatePassArtifacts(registration, event, appOrigin = '') {
  const theme = getPassTheme(
    registration.event_id,
    registration.extra_details,
    registration.competition_key
  );
  const { signature, epassUrl, qrString } = buildPassQrPayload({
    passNumber: registration.pass_number,
    eventId: registration.event_id,
    competitionKey: registration.competition_key,
    email: registration.email,
    appOrigin,
  });

  const enrichedRegistration = {
    ...registration,
    pass_signature: registration.pass_signature || signature,
  };

  const qrAssets = await generatePassQrAssets(qrString, theme);
  const pdfBuffer = await renderPassPdfBuffer({
    registration: enrichedRegistration,
    event,
    theme,
    qrBuffer: qrAssets.pngBuffer,
  });

  return {
    theme,
    signature: enrichedRegistration.pass_signature,
    epassUrl,
    qrBuffer: qrAssets.pngBuffer,
    qrDataUrl: qrAssets.dataUrl,
    pdfBuffer,
  };
}

export async function sendRegistrationPassEmail({ registration, event, artifacts }) {
  const provider = detectEmailProvider();
  if (!provider) {
    return {
      status: 'not_configured',
      provider: 'none',
      error: 'No email service credentials configured (RESEND_API_KEY, SENDGRID_API_KEY, or SMTP_*).',
    };
  }

  try {
    const built = artifacts || (await generatePassArtifacts(registration, event));
    const qrCid = 'aces-pass-qr@aces.org';
    const html = renderPassEmailHtml({
      registration: { ...registration, pass_signature: built.signature },
      event,
      theme: built.theme,
      qrCid,
      epassUrl: built.epassUrl,
    });

    const competitionTitle = registration.extra_details?.competition || event?.title || registration.event_title;
    const subject = `Your ACES Pass (${registration.pass_number}) — ${competitionTitle}`;

    let result;
    if (provider === 'resend') {
      result = await sendViaResend({
        to: registration.email,
        subject,
        html,
        qrBuffer: built.qrBuffer,
        pdfBuffer: built.pdfBuffer,
        passNumber: registration.pass_number,
        qrCid,
      });
    } else if (provider === 'sendgrid') {
      result = await sendViaSendGrid({
        to: registration.email,
        subject,
        html,
        qrBuffer: built.qrBuffer,
        pdfBuffer: built.pdfBuffer,
        passNumber: registration.pass_number,
        qrCid,
      });
    } else {
      result = await sendViaSmtp({
        to: registration.email,
        subject,
        html,
        qrBuffer: built.qrBuffer,
        pdfBuffer: built.pdfBuffer,
        passNumber: registration.pass_number,
        qrCid,
      });
    }

    return {
      status: 'sent',
      provider,
      messageId: result?.messageId || null,
      error: null,
    };
  } catch (err) {
    console.error('Pass email delivery error:', err?.message || err);
    return {
      status: 'failed',
      provider,
      error: String(err?.message || 'Email delivery failed.').slice(0, 300),
    };
  }
}
