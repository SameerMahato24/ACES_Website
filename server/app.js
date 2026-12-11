
import express from 'express';
import crypto from 'node:crypto';
import { pool, getEventsWithCounts } from './db.js';

export function createApiRouter() {
  const router = express.Router();
  router.use(express.json());

  const ADMIN_COOKIE = 'aces_admin_session';
  const SESSION_TTL_SECONDS = 8 * 60 * 60;

  const secret = () => process.env.ACES_ADMIN_TOKEN || '';

  const safeEqual = (left, right) => {
    const a = Buffer.from(String(left));
    const b = Buffer.from(String(right));

    return (
      a.length === b.length &&
      a.length > 0 &&
      crypto.timingSafeEqual(a, b)
    );
  };

  const sessionSignature = (issuedAt) =>
    crypto
      .createHmac('sha256', secret())
      .update(`aces-admin:${issuedAt}`)
      .digest('hex');

  const hasAdminSession = (req) => {
    if (!secret()) return false;

    const cookie = req.headers.cookie
      ?.split(';')
      .map((part) => part.trim())
      .find((part) => part.startsWith(`${ADMIN_COOKIE}=`));

    if (!cookie) return false;

    const [issuedAt, signature] = decodeURIComponent(
      cookie.slice(ADMIN_COOKIE.length + 1)
    ).split('.');

    const issuedAtNumber = Number(issuedAt);

    if (!Number.isInteger(issuedAtNumber) || !signature) {
      return false;
    }

    const ageSeconds =
      Math.floor(Date.now() / 1000) - issuedAtNumber;

    return (
      ageSeconds >= 0 &&
      ageSeconds <= SESSION_TTL_SECONDS &&
      safeEqual(signature, sessionSignature(issuedAt))
    );
  };

  const requireAdmin = (req, res, next) => {
    if (!hasAdminSession(req)) {
      return res.status(401).json({
        error: 'Admin sign-in required.',
      });
    }

    return next();
  };

  // ADMIN SESSION CHECK
  router.get('/admin/session', (req, res) => {
    res.set('Cache-Control', 'no-store');

    res.json({
      authenticated: hasAdminSession(req),
      configured: Boolean(secret()),
    });
  });

  // ADMIN LOGIN
  router.post('/admin/session', (req, res) => {
    if (!secret()) {
      return res.status(503).json({
        error: 'Admin access is not configured. Set ACES_ADMIN_TOKEN on the server.',
      });
    }

    if (!safeEqual(req.body?.token || '', secret())) {
      return res.status(401).json({
        error: 'That admin token is not correct.',
      });
    }

    const issuedAt = String(Math.floor(Date.now() / 1000));
    const signature = sessionSignature(issuedAt);

    const secure =
      process.env.NODE_ENV === 'production' ? '; Secure' : '';

    res.set(
      'Set-Cookie',
      `${ADMIN_COOKIE}=${issuedAt}.${signature}; HttpOnly; SameSite=Strict; Path=/api; Max-Age=${SESSION_TTL_SECONDS}${secure}`
    );

    res.set('Cache-Control', 'no-store');

    return res.json({ authenticated: true });
  });

  // ADMIN LOGOUT
  router.delete('/admin/session', (req, res) => {
    res.set(
      'Set-Cookie',
      `${ADMIN_COOKIE}=; HttpOnly; SameSite=Strict; Path=/api; Max-Age=0${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`
    );

    return res.json({ authenticated: false });
  });

  // HEALTH CHECK
  router.get('/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'ACES Portal API',
      timestamp: new Date().toISOString(),
    });
  });

  // GET EVENTS
  router.get('/events', async (_req, res) => {
    try {
      const rows = await getEventsWithCounts();

      const events = rows.map(({ registered_count, ...event }) => (
        event.id === 'aces-aarambh'
          ? {
            ...event,
            date_label: 'Coming Soon',
            event_iso: '',
            time_label: 'Coming Soon',
            status: 'Coming Soon',
          }
          : event
      ));

      return res.json({ events });
    } catch (err) {
      console.error('Error fetching events:', err);

      return res.status(500).json({
        error: 'Failed to load events.',
      });
    }
  });

  // CREATE REGISTRATION
  router.post('/registrations', async (req, res) => {
    let client;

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
          error: 'Please fill in all required student and contact fields.',
        });
      }

      const emailNorm = email.trim().toLowerCase();

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNorm)) {
        return res.status(400).json({
          error: 'Please enter a valid email address.',
        });
      }

      // Clone details so validation does not mutate the request body.
      const details =
        extraDetails &&
          typeof extraDetails === 'object' &&
          !Array.isArray(extraDetails)
          ? { ...extraDetails }
          : {};

      client = await pool.connect();

      await client.query('BEGIN');

      // Lock the event row so simultaneous registrations cannot
      // exceed the event capacity.
      const eventResult = await client.query(
        'SELECT * FROM events WHERE id = $1 FOR UPDATE',
        [eventId]
      );

      const event = eventResult.rows[0];

      if (!event) {
        await client.query('ROLLBACK');

        return res.status(404).json({
          error: 'Selected event was not found.',
        });
      }

      // AARAMBH-specific validation
      if (event.id === 'aces-aarambh') {
        const competition = String(details.competition || '');
        const mode = String(details.entry_mode || '');

        const competitionOptions =
          (event.custom_fields || [])
            .find((field) => field.name === 'competition')
            ?.options || [];

        if (!competitionOptions.includes(competition)) {
          await client.query('ROLLBACK');

          return res.status(400).json({
            error: 'Choose an AARAMBH competition before registering.',
          });
        }

        const allowedModes =
          competition.startsWith('KALAKRITI') ||
            competition.startsWith('DRISHTI')
            ? ['Solo Entry']
            : competition.startsWith('DRISHYA')
              ? [
                'Solo Entry',
                'Duo (2 participants)',
                'Trio (3 participants)',
              ]
              : [
                'Solo Entry',
                'Duo (2 participants)',
                'Quad (4 participants)',
              ];

        if (!allowedModes.includes(mode)) {
          await client.query('ROLLBACK');

          return res.status(400).json({
            error: 'Choose a participation format available for this competition.',
          });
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
            !String(details[`participant_${number}_name`] || '').trim() ||
            !String(
              details[`participant_${number}_roll_number`] || ''
            ).trim()
          ) {
            await client.query('ROLLBACK');

            return res.status(400).json({
              error: `Enter a name and roll number for participant ${number}.`,
            });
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

      // Check capacity
      const countResult = await client.query(
        'SELECT COUNT(*)::int AS total FROM registrations WHERE event_id = $1',
        [eventId]
      );

      if (countResult.rows[0].total >= event.capacity) {
        await client.query('ROLLBACK');

        return res.status(409).json({
          error: `Registrations for ${event.title} have reached full capacity (${event.capacity}).`,
        });
      }

      // Check duplicate email
      const existing = await client.query(
        `SELECT registration_code
         FROM registrations
         WHERE event_id = $1 AND email = $2`,
        [eventId, emailNorm]
      );

      if (existing.rows.length > 0) {
        await client.query('ROLLBACK');

        return res.status(409).json({
          error: `This email is already registered for ${event.title}.`,
        });
      }

      // Generate registration code
      const prefix = eventId.includes('freshers')
        ? 'FR27'
        : eventId.includes('aarambh')
          ? 'AA27'
          : 'EV27';

      const registrationCode =
        `ACES-${prefix}-${crypto.randomInt(1000, 9999)}`;

      // Save registration
      const insertResult = await client.query(
        `
          INSERT INTO registrations (
            registration_code,
            event_id,
            event_title,
            full_name,
            email,
            phone,
            roll_number,
            branch,
            year_of_study,
            extra_details
          )
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb)
          RETURNING *
        `,
        [
          registrationCode,
          event.id,
          event.title,
          fullName.trim(),
          emailNorm,
          phone.trim(),
          rollNumber.trim().toUpperCase(),
          branch.trim(),
          yearOfStudy.trim(),
          JSON.stringify(details),
        ]
      );

      const saved = insertResult.rows[0];

      await client.query('COMMIT');

      return res.status(201).json({
        message: 'Registration confirmed!',
        registration: {
          registration_code: saved.registration_code,
          event_title: saved.event_title,
          full_name: saved.full_name,
          roll_number: saved.roll_number,
          branch: saved.branch,
          year_of_study: saved.year_of_study,
        },
      });
    } catch (err) {
      if (client) {
        try {
          await client.query('ROLLBACK');
        } catch (rollbackError) {
          console.error('Registration rollback failed:', rollbackError);
        }
      }

      if (err.code === '23505') {
        return res.status(409).json({
          error: 'This email is already registered for this event.',
        });
      }

      console.error('Error creating registration:', err);

      return res.status(500).json({
        error: 'Unable to save registration. Please try again.',
      });
    } finally {
      client?.release();
    }
  });

  // GET ALL REGISTRATIONS (ADMIN ONLY)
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
          )
        `);
      }

      if (conditions.length > 0) {
        query += ' WHERE ' + conditions.join(' AND ');
      }

      query += ' ORDER BY id DESC';

      const result = await pool.query(query, params);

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

  // DELETE REGISTRATION (ADMIN ONLY)
  router.delete('/registrations/:id', requireAdmin, async (req, res) => {
    try {
      const id = req.params.id;

      if (!/^\d+$/.test(id)) {
        return res.status(400).json({
          error: 'Invalid registration ID.',
        });
      }

      const result = await pool.query(
        'DELETE FROM registrations WHERE id = $1',
        [id]
      );

      if (result.rowCount === 0) {
        return res.status(404).json({
          error: 'Registration record not found.',
        });
      }

      return res.json({ ok: true });
    } catch (err) {
      console.error('Error deleting registration:', err);

      return res.status(500).json({
        error: 'Failed to delete registration.',
      });
    }
  });

  return router;
}
