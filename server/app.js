
import express from 'express';
import { withEventVenue } from './eventVenues.js';
import {
  pool,
  getEventsWithCounts,
  withAuthorizedTransaction,
} from './db.js';

import {
  clearAdminCookie,
  createRateLimiter,
  extractBearerToken,
  getAdminAuth,
  getAdminSecret,
  isAllowedOrigin,
  issueAdminCookie,
  issuePassDownloadToken,
  issuePortalSession,
  requireAdmin,
  requireRegistrationAuth,
  safeEqual,
  signPassVerificationCode,
  verifyPassTokenForDownload,
} from './auth.js';

import {
  generateUniquePassNumber,
  resolveCompetitionKey,
} from './passGenerator.js';

import {
  generatePassArtifacts,
  sendRegistrationPassEmail,
} from './emailService.js';

function getRequestOrigin(req, env) {
  if (env?.PUBLIC_APP_URL?.trim()) {
    return env.PUBLIC_APP_URL.trim().replace(/\/+$/, '');
  }

  const proto = String(
    req.headers['x-forwarded-proto'] || req.protocol || 'http'
  ).split(',')[0].trim();

  const host = req.get('host');

  return host ? `${proto}://${host}` : '';
}

/**
 * database:
 *   Node: defaults to the existing PostgreSQL pool.
 *   Cloudflare: pass a connected pg Client using Hyperdrive.
 *
 * env:
 *   Runtime environment configuration.
 *
 * executionContext:
 *   Cloudflare execution context, used for background tasks.
 */
export function createApiRouter({
  database = pool,
  env = process.env,
  executionContext = null,
} = {}) {
  const router = express.Router();

  // IMPORTANT: Attach the runtime environment BEFORE authentication
  // middleware and route handlers execute.
  router.use((req, _res, next) => {
    req.runtimeEnv = env;
    next();
  });

  router.use(express.json({ limit: '64kb' }));

  // BASELINE API SECURITY HEADERS
  router.use((_req, res, next) => {
    res.set('X-Content-Type-Options', 'nosniff');
    res.set('X-Frame-Options', 'DENY');
    res.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  const adminLoginLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 15,
    message:
      'Too many sign-in attempts. Please wait a few minutes and try again.',
  });

  const registrationLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 25,
    message:
      'Too many registration requests from this network. Please try again shortly.',
  });

  // PORTAL PARTICIPANT SESSION
  router.post('/auth/session', (req, res) => {
    if (!isAllowedOrigin(req, env)) {
      return res.status(403).json({
        error: 'Cross-origin session request rejected.',
      });
    }

    res.set('Cache-Control', 'no-store');

    const session = issuePortalSession(res, req, env);

    return res.json({
      authenticated: true,
      role: 'portal',
      ...session,
    });
  });

  // ADMIN SESSION CHECK
  const handleAdminSessionCheck = (req, res) => {
    res.set('Cache-Control', 'no-store');

    const claims = getAdminAuth(req, env);

    return res.json({
      authenticated: Boolean(claims),
      configured: Boolean(getAdminSecret(env)),
    });
  };

  router.get('/admin/session', handleAdminSessionCheck);
  router.get('/auth/admin/session', handleAdminSessionCheck);

  // ADMIN LOGIN
  const handleAdminLogin = (req, res) => {
    res.set('Cache-Control', 'no-store');

    const adminSecret = getAdminSecret(env);

    if (!adminSecret) {
      return res.status(503).json({
        error:
          'Admin access is not configured. Set ACES_ADMIN_TOKEN in environment variables.',
      });
    }

    if (!safeEqual(req.body?.token || '', adminSecret)) {
      return res.status(401).json({
        error: 'Invalid administrator credentials.',
      });
    }

    issueAdminCookie(res, req, env);

    return res.json({
      authenticated: true,
      role: 'admin',
    });
  };

  router.post('/admin/session', adminLoginLimiter, handleAdminLogin);
  router.post('/auth/admin/login', adminLoginLimiter, handleAdminLogin);

  // ADMIN LOGOUT
  const handleAdminLogout = (req, res) => {
    clearAdminCookie(res, req);

    res.set('Cache-Control', 'no-store');

    return res.json({
      authenticated: false,
    });
  };

  router.delete('/admin/session', handleAdminLogout);
  router.post('/auth/admin/logout', handleAdminLogout);

  // HEALTH CHECK
  router.get('/health', (_req, res) => {
    return res.json({
      ok: true,
      service: 'ACES Portal API',
      timestamp: new Date().toISOString(),
    });
  });

  const EXTRA_AARAMBH_COMPETITIONS = [
    'CHAKRAVYUH - Code & Clue Hunt',
    'VIJAYPATH - Placement Preparation Series',
  ];

  const EXTRA_AARAMBH_HIGHLIGHTS = [
    'CHAKRAVYUH - Code & Clue Hunt (Team trail; solve codes & clues across spots)',
    'VIJAYPATH - Placement Preparation Series (Solo; Aptitude, GD, Coding & Interview)',
  ];

  // GET EVENTS
  router.get('/events', async (_req, res) => {
    try {
      const rows = await getEventsWithCounts(database);

      const events = rows.map(({ registered_count, ...storedEvent }) => {
        const event = withEventVenue(storedEvent);
        if (event.id === 'aces-aarambh') {
          const customFields = Array.isArray(event.custom_fields)
            ? event.custom_fields.map((field) => {
                if (field?.name !== 'competition' || !Array.isArray(field.options)) {
                  return field;
                }
                const mergedOptions = [...field.options];
                for (const opt of EXTRA_AARAMBH_COMPETITIONS) {
                  if (!mergedOptions.includes(opt)) mergedOptions.push(opt);
                }
                return { ...field, options: mergedOptions };
              })
            : event.custom_fields;

          const highlights = Array.isArray(event.highlights)
            ? [...event.highlights]
            : [];
          for (const item of EXTRA_AARAMBH_HIGHLIGHTS) {
            const prefix = item.split(' - ')[0];
            if (!highlights.some((h) => String(h).startsWith(prefix))) {
              highlights.push(item);
            }
          }

          return {
            ...event,
            date_label: 'Coming Soon',
            event_iso: '',
            time_label: 'Coming Soon',
            status: 'Coming Soon',
            highlights,
            custom_fields: customFields,
          };
        }
        if (event.id === 'aces-freshers-party' && Array.isArray(event.custom_fields)) {
          return {
            ...event,
            custom_fields: event.custom_fields.filter(
              (field) => field?.name !== 'refreshment_preference'
            ),
          };
        }
        return event;
      });

      return res.json({ events });
    } catch (err) {
      console.error('Error fetching events:', err);

      return res.status(500).json({
        error: 'Failed to load events.',
      });
    }
  });

  // CREATE REGISTRATION
  router.post(
    '/registrations',
    requireRegistrationAuth,
    registrationLimiter,
    async (req, res) => {
      try {
        const {
          eventId,
          fullName,
          email,
          phone,
          rollNumber,
          branch,
          yearOfStudy,
          extraDetails = {},
        } = req.body || {};

        if (
          !eventId ||
          !fullName?.trim() ||
          !email?.trim() ||
          !phone?.trim() ||
          !rollNumber?.trim() ||
          !branch?.trim() ||
          !yearOfStudy?.trim()
        ) {
          return res.status(400).json({
            error:
              'Please fill in all required student and contact fields.',
          });
        }

        const emailNorm = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNorm)) {
          return res.status(400).json({
            error: 'Please enter a valid email address.',
          });
        }

        const details =
          extraDetails &&
            typeof extraDetails === 'object' &&
            !Array.isArray(extraDetails)
            ? { ...extraDetails }
            : {};

        if (eventId === 'aces-freshers-party') {
          delete details.refreshment_preference;
        }

        // DATABASE TRANSACTION
        const { saved, event } = await withAuthorizedTransaction(
          req.auth.role,
          async (client) => {
            const eventResult = await client.query(
              'SELECT * FROM events WHERE id = $1 FOR UPDATE',
              [eventId]
            );

            const targetEvent = withEventVenue(eventResult.rows[0]);

            if (!targetEvent) {
              const err = new Error('Selected event was not found.');
              err.status = 404;
              throw err;
            }

            // AARAMBH VALIDATION
            if (targetEvent.id === 'aces-aarambh') {
              const competition = String(details.competition || '');
              const mode = String(details.entry_mode || '');

              const dbCompetitionOptions =
                (targetEvent.custom_fields || []).find(
                  (field) => field.name === 'competition'
                )?.options || [];
              const competitionOptions = [...dbCompetitionOptions];
              for (const opt of EXTRA_AARAMBH_COMPETITIONS) {
                if (!competitionOptions.includes(opt)) competitionOptions.push(opt);
              }

              if (!competitionOptions.includes(competition)) {
                const err = new Error(
                  'Choose an AARAMBH competition before registering.'
                );
                err.status = 400;
                throw err;
              }

              const allowedModes =
                competition.startsWith('KALAKRITI') ||
                  competition.startsWith('DRISHTI') ||
                  competition.startsWith('VIJAYPATH')
                  ? ['Solo Entry']
                  : competition.startsWith('DRISHYA')
                    ? [
                      'Solo Entry',
                      'Duo (2 participants)',
                      'Trio (3 participants)',
                    ]
                    : competition.startsWith('CHAKRAVYUH')
                      ? [
                        'Duo (2 participants)',
                        'Trio (3 participants)',
                        'Quad (4 participants)',
                      ]
                      : [
                        'Solo Entry',
                        'Duo (2 participants)',
                        'Quad (4 participants)',
                      ];

              if (!allowedModes.includes(mode)) {
                const err = new Error(
                  'Choose a participation format available for this competition.'
                );
                err.status = 400;
                throw err;
              }

              const participantCount = mode.startsWith('Duo')
                ? 2
                : mode.startsWith('Trio')
                  ? 3
                  : mode.startsWith('Quad')
                    ? 4
                    : 1;

              for (
                let number = 2;
                number <= participantCount;
                number += 1
              ) {
                if (
                  !String(
                    details[`participant_${number}_name`] || ''
                  ).trim() ||
                  !String(
                    details[`participant_${number}_roll_number`] || ''
                  ).trim()
                ) {
                  const err = new Error(
                    `Enter a name and roll number for participant ${number}.`
                  );
                  err.status = 400;
                  throw err;
                }
              }

              for (
                let number = participantCount + 1;
                number <= 4;
                number += 1
              ) {
                delete details[`participant_${number}_name`];
                delete details[`participant_${number}_roll_number`];
              }
            }

            const competitionKey = resolveCompetitionKey(
              targetEvent.id,
              details
            );

            // CAPACITY CHECK
            const countResult = await client.query(
              'SELECT COUNT(*)::int AS total FROM registrations WHERE event_id = $1',
              [eventId]
            );

            if (countResult.rows[0].total >= targetEvent.capacity) {
              const err = new Error(
                `Registrations for ${targetEvent.title} have reached full capacity (${targetEvent.capacity}).`
              );
              err.status = 409;
              throw err;
            }

            // DUPLICATE REGISTRATION CHECK
            const existing = await client.query(
              `SELECT pass_number
               FROM registrations
               WHERE event_id = $1
                 AND competition_key = $2
                 AND email = $3`,
              [eventId, competitionKey, emailNorm]
            );

            if (existing.rows.length > 0) {
              const label = details.competition || targetEvent.title;

              const err = new Error(
                `This email is already registered for ${label}.`
              );
              err.status = 409;
              throw err;
            }

            // GENERATE UNIQUE PASS NUMBER
            const passNumber = await generateUniquePassNumber(
              client,
              targetEvent.id,
              competitionKey
            );

            const passSignature = signPassVerificationCode(
              passNumber,
              competitionKey,
              emailNorm,
              env
            );

            // SAVE REGISTRATION
            const insertResult = await client.query(
              `
                INSERT INTO registrations (
                  registration_code,
                  pass_number,
                  competition_key,
                  pass_signature,
                  event_id,
                  event_title,
                  full_name,
                  email,
                  phone,
                  roll_number,
                  branch,
                  year_of_study,
                  extra_details,
                  email_status
                )
                VALUES (
                  $1, $2, $3, $4, $5, $6, $7,
                  $8, $9, $10, $11, $12, $13::jsonb, 'pending'
                )
                RETURNING *
              `,
              [
                passNumber,
                passNumber,
                competitionKey,
                passSignature,
                targetEvent.id,
                targetEvent.title,
                fullName.trim(),
                emailNorm,
                phone.trim(),
                rollNumber.trim().toUpperCase(),
                branch.trim(),
                yearOfStudy.trim(),
                JSON.stringify(details),
              ]
            );

            return {
              saved: insertResult.rows[0],
              event: targetEvent,
            };
          },
          database
        );

        // GENERATE PASS ARTIFACTS
        const appOrigin = getRequestOrigin(req, env);

        const artifacts = await generatePassArtifacts(
          saved,
          event,
          appOrigin,
          env
        );

        const passToken = issuePassDownloadToken(
          saved.pass_number,
          saved.id,
          env
        );

        // RETURN REGISTRATION SUCCESS
        res.set('Cache-Control', 'no-store');

        res.status(201).json({
          message: 'Successfully Registered',
          passToken,

          registration: {
            id: saved.id,
            pass_number: saved.pass_number,
            registration_code: saved.registration_code,
            competition_key: saved.competition_key,
            pass_signature: saved.pass_signature,
            epass_url: artifacts.epassUrl,
            event_id: saved.event_id,
            event_title: saved.event_title,
            full_name: saved.full_name,
            email: saved.email,
            phone: saved.phone,
            roll_number: saved.roll_number,
            branch: saved.branch,
            year_of_study: saved.year_of_study,
            extra_details: saved.extra_details,
            email_status: 'pending',
            email_provider: null,
            venue: event.venue,
            date_label:
              event.id === 'aces-aarambh'
                ? 'Coming Soon'
                : event.date_label,
            time_label:
              event.id === 'aces-aarambh'
                ? 'Schedule TBA'
                : event.time_label,
            qr_data_url: artifacts.qrDataUrl,
          },
        });

        // BACKGROUND EMAIL DELIVERY
        const emailTask = (async () => {
          try {
            const emailResult = await sendRegistrationPassEmail({
              registration: saved,
              event,
              artifacts,
              env,
              appOrigin,
            });

            await database.query(
              `
                UPDATE registrations
                SET email_status = $1,
                    email_provider = $2,
                    email_error = $3,
                    email_sent_at = CASE
                      WHEN $1 = 'sent' THEN NOW()
                      ELSE NULL
                    END
                WHERE id = $4
              `,
              [
                emailResult.status,
                emailResult.provider,
                emailResult.error || null,
                saved.id,
              ]
            );

            console.log(
              `Pass email for ${saved.pass_number}: ${emailResult.status}`
            );
          } catch (emailError) {
            console.error(
              'Background pass email error:',
              emailError?.message || emailError
            );

            try {
              await database.query(
                `
                  UPDATE registrations
                  SET email_status = 'failed',
                      email_error = $1
                  WHERE id = $2
                `,
                [
                  String(
                    emailError?.message || 'Email delivery failed.'
                  ).slice(0, 300),
                  saved.id,
                ]
              );
            } catch (dbError) {
              console.error(
                'Failed to update email status:',
                dbError?.message || dbError
              );
            }
          }
        })();

        if (executionContext?.waitUntil) {
          executionContext.waitUntil(emailTask);
        } else {
          void emailTask;
        }

        return;
      } catch (err) {
        if (err.status) {
          return res.status(err.status).json({
            error: err.message,
          });
        }

        if (err.code === '23505') {
          return res.status(409).json({
            error:
              'This email is already registered for this competition/event.',
          });
        }

        console.error('Error creating registration:', err);

        return res.status(500).json({
          error: 'Unable to save registration. Please try again.',
        });
      }
    }
  );

  // PUBLIC SIGNED E-PASS VIEW
  router.get('/epass/:passNumber', async (req, res) => {
    try {
      res.set('Cache-Control', 'no-store');

      const passNumber = String(req.params.passNumber || '')
        .trim()
        .toUpperCase();

      const sig = String(req.query?.sig || '')
        .trim()
        .toUpperCase();

      if (!passNumber || !sig) {
        return res.status(401).json({
          valid: false,
          error:
            'Missing pass signature. This QR pass cannot be verified.',
        });
      }

      const hasAnyCredential = Boolean(
        getAdminAuth(req, env) ||
        extractBearerToken(req) ||
        req.query?.token ||
        req.query?.sig
      );

      if (!hasAnyCredential) {
        return res.status(401).json({
          error:
            'Unauthorized pass download. Valid pass or admin credentials required.',
        });
      }

      const regRes = await database.query(
        `SELECT *
         FROM registrations
         WHERE UPPER(pass_number) = $1
            OR UPPER(registration_code) = $1
         LIMIT 1`,
        [passNumber]
      );

      const reg = regRes.rows[0];

      if (!reg) {
        return res.status(404).json({
          valid: false,
          error: 'No official registration matches this pass number.',
        });
      }

      const expectedSig = signPassVerificationCode(
        reg.pass_number || reg.registration_code,
        reg.competition_key ||
        resolveCompetitionKey(reg.event_id, reg.extra_details),
        reg.email,
        env
      );

      if (!safeEqual(sig, expectedSig)) {
        return res.status(403).json({
          valid: false,
          error:
            'Tampered or invalid pass signature detected. Access denied.',
        });
      }

      const evRes = await database.query(
        'SELECT * FROM events WHERE id = $1 LIMIT 1',
        [reg.event_id]
      );

      const event = withEventVenue(evRes.rows[0] || null);

      const artifacts = await generatePassArtifacts(
        reg,
        event,
        getRequestOrigin(req, env),
        env
      );

      return res.json({
        valid: true,
        readOnly: true,
        registration: {
          pass_number: reg.pass_number || reg.registration_code,
          competition_key: reg.competition_key,
          pass_signature: expectedSig,
          epass_url: artifacts.epassUrl,
          event_id: reg.event_id,
          event_title: reg.event_title,
          full_name: reg.full_name,
          email: reg.email,
          phone: reg.phone,
          roll_number: reg.roll_number,
          branch: reg.branch,
          year_of_study: reg.year_of_study,
          extra_details: reg.extra_details,
          checked_in: reg.checked_in,
          checked_in_at: reg.checked_in_at,
          created_at: reg.created_at,
          venue: event?.venue || 'Sinhgad Campus',
          date_label:
            reg.event_id === 'aces-aarambh'
              ? 'Coming Soon'
              : event?.date_label || 'Upcoming Flagship',
          time_label:
            reg.event_id === 'aces-aarambh'
              ? 'Schedule TBA'
              : event?.time_label || 'Schedule TBA',
          qr_data_url: artifacts.qrDataUrl,
        },
      });
    } catch (err) {
      console.error('Error verifying signed e-pass:', err);

      return res.status(500).json({
        valid: false,
        error: 'Unable to verify E-Pass.',
      });
    }
  });

  // DOWNLOAD PASS PDF
  router.get('/passes/:passNumber/pdf', async (req, res) => {
    try {
      const passNumber = String(req.params.passNumber || '').trim();

      if (!passNumber) {
        return res.status(400).json({
          error: 'Pass number is required.',
        });
      }

      const hasAnyCredential = Boolean(
        getAdminAuth(req, env) ||
        extractBearerToken(req) ||
        req.query?.token ||
        req.query?.sig
      );

      if (!hasAnyCredential) {
        return res.status(401).json({
          error:
            'Unauthorized pass download. Valid pass or admin credentials required.',
        });
      }

      const regRes = await database.query(
        `SELECT *
         FROM registrations
         WHERE pass_number = $1 OR registration_code = $1
         LIMIT 1`,
        [passNumber]
      );

      const registration = regRes.rows[0];

      if (!registration) {
        return res.status(404).json({
          error: 'Event pass not found.',
        });
      }

      const authClaims = verifyPassTokenForDownload(
        req,
        passNumber,
        registration,
        env
      );

      if (!authClaims) {
        return res.status(401).json({
          error:
            'Unauthorized pass download. Valid pass or admin credentials required.',
        });
      }

      const evRes = await database.query(
        'SELECT * FROM events WHERE id = $1 LIMIT 1',
        [registration.event_id]
      );

      const event = withEventVenue(evRes.rows[0] || null);

      const artifacts = await generatePassArtifacts(
        registration,
        event,
        getRequestOrigin(req, env),
        env
      );

      res.set('Cache-Control', 'no-store');
      res.set('Content-Type', 'application/pdf');
      res.set(
        'Content-Disposition',
        `attachment; filename="ACES-Pass-${registration.pass_number}.pdf"`
      );

      return res.send(artifacts.pdfBuffer);
    } catch (err) {
      console.error('Error generating pass PDF:', err);

      return res.status(500).json({
        error: 'Failed to generate pass PDF.',
      });
    }
  });

  // VERIFY PASS - ADMIN ONLY
  const handleVerifyPass = async (req, res) => {
    try {
      res.set('Cache-Control', 'no-store');

      const passNumber = String(
        req.params.passNumber || req.body?.passNumber || ''
      )
        .trim()
        .toUpperCase();

      const checkIn = Boolean(req.body?.checkIn);

      if (!passNumber) {
        return res.status(400).json({
          valid: false,
          error: 'Pass number is required for verification.',
        });
      }

      const result = await database.query(
        `SELECT *
         FROM registrations
         WHERE UPPER(pass_number) = $1
            OR UPPER(registration_code) = $1
         LIMIT 1`,
        [passNumber]
      );

      const reg = result.rows[0];

      if (!reg) {
        return res.status(404).json({
          valid: false,
          error: `No registration found for pass ${passNumber}.`,
        });
      }

      const expectedSig = signPassVerificationCode(
        reg.pass_number || reg.registration_code,
        reg.competition_key ||
        resolveCompetitionKey(reg.event_id, reg.extra_details),
        reg.email,
        env
      );

      const signatureMatch =
        !reg.pass_signature ||
        safeEqual(reg.pass_signature, expectedSig);

      if (!signatureMatch) {
        return res.status(400).json({
          valid: false,
          error: 'Pass signature verification failed.',
        });
      }

      let updated = reg;

      if (checkIn && !reg.checked_in) {
        const updateRes = await withAuthorizedTransaction(
          'admin',
          async (client) =>
            client.query(
              `UPDATE registrations
               SET checked_in = TRUE,
                   checked_in_at = NOW()
               WHERE id = $1
               RETURNING *`,
              [reg.id]
            ),
          database
        );

        updated = updateRes.rows[0] || reg;
      }

      return res.json({
        valid: true,
        registration: {
          id: updated.id,
          pass_number:
            updated.pass_number || updated.registration_code,
          competition_key: updated.competition_key,
          event_title: updated.event_title,
          full_name: updated.full_name,
          email: updated.email,
          roll_number: updated.roll_number,
          branch: updated.branch,
          year_of_study: updated.year_of_study,
          extra_details: updated.extra_details,
          email_status: updated.email_status,
          checked_in: updated.checked_in,
          checked_in_at: updated.checked_in_at,
        },
      });
    } catch (err) {
      console.error('Pass verification error:', err);

      return res.status(500).json({
        error: 'Unable to verify pass.',
      });
    }
  };

  router.get(
    '/passes/verify/:passNumber',
    requireAdmin,
    handleVerifyPass
  );

  router.post(
    '/passes/verify',
    requireAdmin,
    handleVerifyPass
  );

  // RESEND PASS EMAIL - ADMIN ONLY
  router.post(
    '/registrations/:id/resend-pass',
    requireAdmin,
    async (req, res) => {
      try {
        res.set('Cache-Control', 'no-store');

        const id = req.params.id;

        if (!/^\d+$/.test(id)) {
          return res.status(400).json({
            error: 'Invalid registration ID.',
          });
        }

        const regRes = await database.query(
          'SELECT * FROM registrations WHERE id = $1 LIMIT 1',
          [id]
        );

        const reg = regRes.rows[0];

        if (!reg) {
          return res.status(404).json({
            error: 'Registration record not found.',
          });
        }

        const evRes = await database.query(
          'SELECT * FROM events WHERE id = $1 LIMIT 1',
          [reg.event_id]
        );

        const event = withEventVenue(evRes.rows[0] || null);

        const appOrigin = getRequestOrigin(req, env);

        const emailResult = await sendRegistrationPassEmail({
          registration: reg,
          event,
          env,
          appOrigin,
        });

        const updated = await withAuthorizedTransaction(
          'admin',
          async (client) => {
            const up = await client.query(
              `
                UPDATE registrations
                SET email_status = $1,
                    email_provider = $2,
                    email_error = $3,
                    email_sent_at = CASE
                      WHEN $1 = 'sent' THEN NOW()
                      ELSE email_sent_at
                    END
                WHERE id = $4
                RETURNING *
              `,
              [
                emailResult.status,
                emailResult.provider,
                emailResult.error || null,
                reg.id,
              ]
            );

            return up.rows[0];
          },
          database
        );

        return res.json({
          ok: emailResult.status === 'sent',
          emailResult,
          registration: updated,
        });
      } catch (err) {
        console.error('Resend pass email error:', err);

        return res.status(500).json({
          error: 'Failed to resend pass email.',
        });
      }
    }
  );

  // GET ALL REGISTRATIONS - ADMIN ONLY
  router.get('/registrations', requireAdmin, async (req, res) => {
    try {
      res.set('Cache-Control', 'no-store');

      const { eventId, search } = req.query;

      let query = 'SELECT * FROM registrations';

      const conditions = [];
      const params = [];

      if (eventId && eventId !== 'all') {
        params.push(eventId);
        conditions.push(`event_id = $${params.length}`);
      }

      if (search && String(search).trim()) {
        const like = `%${String(search).trim()}%`;

        params.push(like);

        const searchParam = `$${params.length}`;

        conditions.push(`
          (
            full_name ILIKE ${searchParam}
            OR email ILIKE ${searchParam}
            OR roll_number ILIKE ${searchParam}
            OR registration_code ILIKE ${searchParam}
            OR pass_number ILIKE ${searchParam}
          )
        `);
      }

      if (conditions.length > 0) {
        query += ' WHERE ' + conditions.join(' AND ');
      }

      query += ' ORDER BY id DESC';

      const result = await database.query(query, params);

      return res.json({
        registrations: result.rows,
      });
    } catch (err) {
      console.error('Error listing registrations:', err);

      return res.status(500).json({
        error: 'Failed to retrieve registrations.',
      });
    }
  });

  // DELETE REGISTRATION - ADMIN ONLY
  router.delete('/registrations/:id', requireAdmin, async (req, res) => {
    try {
      const id = req.params.id;

      if (!/^\d+$/.test(id)) {
        return res.status(400).json({
          error: 'Invalid registration ID.',
        });
      }

      const result = await withAuthorizedTransaction(
        'admin',
        async (client) =>
          client.query(
            'DELETE FROM registrations WHERE id = $1',
            [id]
          ),
        database
      );

      if (result.rowCount === 0) {
        return res.status(404).json({
          error: 'Registration record not found.',
        });
      }

      return res.json({
        ok: true,
      });
    } catch (err) {
      console.error('Error deleting registration:', err);

      return res.status(500).json({
        error: 'Failed to delete registrations.',
      });
    }
  });

  return router;
}
