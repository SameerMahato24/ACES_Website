
import {
  buildPassQrPayload,
  generatePassQrAssets,
  getPassTheme,
  renderPassEmailHtml,
  renderPassPdfBuffer,
} from './passGenerator.js';

const ACES_EMAIL = 'acesclub2425@gmail.com';

/**
 * Read configuration from the Cloudflare Worker environment.
 * Falls back to process.env for the existing Node.js deployment.
 */
function getConfig(name, env) {
  const value = env?.[name] ?? process.env[name];
  return typeof value === 'string' ? value.trim() : '';
}

function detectEmailProvider(env) {
  const forced = getConfig('EMAIL_PROVIDER', env).toLowerCase();

  // Cloudflare Workers cannot use SMTP.
  if (env) {
    if (forced === 'resend') return 'resend';
    if (forced === 'sendgrid') return 'sendgrid';

    // Ignore an SMTP setting and prefer an available HTTP provider.
    if (getConfig('RESEND_API_KEY', env)) return 'resend';
    if (getConfig('SENDGRID_API_KEY', env)) return 'sendgrid';

    return null;
  }

  // Existing Node.js deployment: preserve provider selection.
  if (forced && ['resend', 'sendgrid', 'smtp'].includes(forced)) {
    return forced;
  }

  if (getConfig('RESEND_API_KEY')) return 'resend';
  if (getConfig('SENDGRID_API_KEY')) return 'sendgrid';

  if (
    getConfig('SMTP_HOST') ||
    getConfig('GMAIL_APP_PASSWORD') ||
    getConfig('ACES_GMAIL_APP_PASSWORD')
  ) {
    return 'smtp';
  }

  return null;
}


function getFromAddress(env) {
  const configuredFrom = getConfig('EMAIL_FROM', env);

  if (configuredFrom) {
    return configuredFrom;
  }

  const user =
    getConfig('SMTP_USER', env) ||
    getConfig('GMAIL_USER', env) ||
    ACES_EMAIL;

  return `ACES Sinhgad <${user}>`;
}

function getReplyToAddress(env) {
  return getConfig('EMAIL_REPLY_TO', env) || ACES_EMAIL;
}

/**
 * Send email through Resend HTTP API.
 * Compatible with Cloudflare Workers.
 */
async function sendViaResend({
  to,
  subject,
  html,
  qrBuffer,
  pdfBuffer,
  passNumber,
  qrCid,
  env,
}) {
  const apiKey = getConfig('RESEND_API_KEY', env);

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
      from: getFromAddress(env),
      reply_to: getReplyToAddress(env),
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

  return {
    messageId: data.id || null,
  };
}

/**
 * Send email through SendGrid HTTP API.
 * Compatible with Cloudflare Workers.
 */
async function sendViaSendGrid({
  to,
  subject,
  html,
  qrBuffer,
  pdfBuffer,
  passNumber,
  qrCid,
  env,
}) {
  const apiKey = getConfig('SENDGRID_API_KEY', env);

  if (!apiKey) {
    throw new Error('SENDGRID_API_KEY is not configured.');
  }

  const fromRaw = getFromAddress(env);
  const match = fromRaw.match(/^(.*)<([^>]+)>$/);

  const from = match
    ? {
      name: match[1].trim().replace(/^"|"$/g, ''),
      email: match[2].trim(),
    }
    : {
      email: fromRaw,
    };

  const replyTo = getReplyToAddress(env);

  const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      personalizations: [
        {
          to: [{ email: to }],
        },
      ],
      from,
      reply_to: {
        email: replyTo,
        name: 'ACES Sinhgad',
      },
      subject,
      content: [
        {
          type: 'text/html',
          value: html,
        },
      ],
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

    throw new Error(
      `SendGrid error (${res.status}): ${errText.slice(0, 200)}`
    );
  }

  return {
    messageId: res.headers.get('x-message-id') || null,
  };
}

/**
 * SMTP is supported only in the Node.js deployment.
 * Cloudflare Workers should use Resend or SendGrid.
 */
async function sendViaSmtp({
  to,
  subject,
  html,
  qrBuffer,
  pdfBuffer,
  passNumber,
  qrCid,
  env,
}) {
  if (env) {
    throw new Error(
      'SMTP is not supported in Cloudflare Workers. Configure RESEND_API_KEY or SENDGRID_API_KEY instead.'
    );
  }

  // Import Nodemailer only when using the Node.js SMTP path.
  const nodemailerModule = await import('nodemailer');
  const nodemailer = nodemailerModule.default || nodemailerModule;

  const gmailUser =
    getConfig('GMAIL_USER') || ACES_EMAIL;

  const gmailPass =
    getConfig('GMAIL_APP_PASSWORD') ||
    getConfig('ACES_GMAIL_APP_PASSWORD');

  const smtpHost = getConfig('SMTP_HOST');
  const smtpPort = Number(getConfig('SMTP_PORT') || 587);

  const transportConfig = gmailPass && !smtpHost
    ? {
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    }
    : {
      host: smtpHost,
      port: smtpPort,
      secure:
        getConfig('SMTP_SECURE') === 'true' ||
        smtpPort === 465,
      auth: getConfig('SMTP_USER')
        ? {
          user: getConfig('SMTP_USER'),
          pass: getConfig('SMTP_PASS'),
        }
        : undefined,
    };

  if (!transportConfig.service && !transportConfig.host) {
    throw new Error(
      'SMTP_HOST or GMAIL_APP_PASSWORD is not configured.'
    );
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

  return {
    messageId: info.messageId || null,
  };
}

/**
 * Generate all registration pass assets:
 * - Signed QR payload
 * - QR image
 * - QR data URL
 * - PDF pass
 *
 * env is optional for backward compatibility with Node.js.
 */
export async function generatePassArtifacts(
  registration,
  event,
  appOrigin = '',
  env
) {
  const theme = getPassTheme(
    registration.event_id,
    registration.extra_details,
    registration.competition_key
  );

  const {
    signature,
    epassUrl,
    qrString,
  } = buildPassQrPayload({
    passNumber: registration.pass_number,
    eventId: registration.event_id,
    competitionKey: registration.competition_key,
    email: registration.email,
    appOrigin,
    env,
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

/**
 * Send the official ACES registration pass email.
 *
 * Cloudflare Worker:
 * sendRegistrationPassEmail({ registration, event, artifacts, env })
 *
 * Node.js:
 * sendRegistrationPassEmail({ registration, event, artifacts })
 */
export async function sendRegistrationPassEmail({
  registration,
  event,
  artifacts,
  env,
  appOrigin = '',
}) {
  const provider = detectEmailProvider(env);

  if (!provider) {
    return {
      status: 'not_configured',
      provider: 'none',
      error:
        'No email service credentials configured (RESEND_API_KEY, SENDGRID_API_KEY, or SMTP_*).',
    };
  }

  try {
    const built =
      artifacts ||
      await generatePassArtifacts(
        registration,
        event,
        appOrigin,
        env
      );

    const qrCid = 'aces-pass-qr@aces.org';

    const html = renderPassEmailHtml({
      registration: {
        ...registration,
        pass_signature: built.signature,
      },
      event,
      theme: built.theme,
      qrCid,
      epassUrl: built.epassUrl,
    });

    const competitionTitle =
      registration.extra_details?.competition ||
      event?.title ||
      registration.event_title;

    const subject =
      `Your ACES Pass (${registration.pass_number}) — ${competitionTitle}`;

    const emailArguments = {
      to: registration.email,
      subject,
      html,
      qrBuffer: built.qrBuffer,
      pdfBuffer: built.pdfBuffer,
      passNumber: registration.pass_number,
      qrCid,
      env,
    };

    let result;

    if (provider === 'resend') {
      result = await sendViaResend(emailArguments);
    } else if (provider === 'sendgrid') {
      result = await sendViaSendGrid(emailArguments);
    } else {
      result = await sendViaSmtp(emailArguments);
    }

    return {
      status: 'sent',
      provider,
      messageId: result?.messageId || null,
      error: null,
    };
  } catch (err) {
    console.error(
      'Pass email delivery error:',
      err?.message || err
    );

    return {
      status: 'failed',
      provider,
      error: String(
        err?.message || 'Email delivery failed.'
      ).slice(0, 300),
    };
  }
}
