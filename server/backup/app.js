import express from 'express';
import crypto from 'node:crypto';
import { db, getEventsWithCounts } from './db.js';

export function createApiRouter() {
  const router = express.Router();
  router.use(express.json());

  const ADMIN_COOKIE = 'aces_admin_session';
  const SESSION_TTL_SECONDS = 8 * 60 * 60;
  const secret = () => process.env.ACES_ADMIN_TOKEN || '';
  const safeEqual = (left, right) => {
    const a = Buffer.from(String(left));
    const b = Buffer.from(String(right));
    return a.length === b.length && a.length > 0 && crypto.timingSafeEqual(a, b);
  };
  const sessionSignature = (issuedAt) =>
    crypto.createHmac('sha256', secret()).update(`aces-admin:${issuedAt}`).digest('hex');
  const hasAdminSession = (req) => {
    if (!secret()) return false;
    const cookie = req.headers.cookie?.split(';').map((part) => part.trim())
      .find((part) => part.startsWith(`${ADMIN_COOKIE}=`));
    if (!cookie) return false;
    const [issuedAt, signature] = decodeURIComponent(cookie.slice(ADMIN_COOKIE.length + 1)).split('.');
    const issuedAtNumber = Number(issuedAt);
    if (!Number.isInteger(issuedAtNumber) || !signature) return false;
    const ageSeconds = Math.floor(Date.now() / 1000) - issuedAtNumber;
    return ageSeconds >= 0 && ageSeconds <= SESSION_TTL_SECONDS &&
      safeEqual(signature, sessionSignature(issuedAt));
  };
  const requireAdmin = (req, res, next) => {
    if (!hasAdminSession(req)) return res.status(401).json({ error: 'Admin sign-in required.' });
    return next();
  };

  router.get('/admin/session', (req, res) => {
    res.set('Cache-Control', 'no-store');
    res.json({ authenticated: hasAdminSession(req), configured: Boolean(secret()) });
  });

  router.post('/admin/session', (req, res) => {
    if (!secret()) {
      return res.status(503).json({ error: 'Admin access is not configured. Set ACES_ADMIN_TOKEN on the server.' });
    }
    if (!safeEqual(req.body?.token || '', secret())) {
      return res.status(401).json({ error: 'That admin token is not correct.' });
    }
    const issuedAt = String(Math.floor(Date.now() / 1000));
    const signature = sessionSignature(issuedAt);
    const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
    res.set('Set-Cookie', `${ADMIN_COOKIE}=${issuedAt}.${signature}; HttpOnly; SameSite=Strict; Path=/api; Max-Age=${SESSION_TTL_SECONDS}${secure}`);
    res.set('Cache-Control', 'no-store');
    return res.json({ authenticated: true });
  });

  router.delete('/admin/session', (req, res) => {
    res.set('Set-Cookie', `${ADMIN_COOKIE}=; HttpOnly; SameSite=Strict; Path=/api; Max-Age=0${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`);
    return res.json({ authenticated: false });
  });

  router.get('/health', (_req, res) => {
    res.json({ ok: true, service: 'ACES Portal API', timestamp: new Date().toISOString() });
  });

  router.get('/events', (_req, res) => {
    try {
      const events = getEventsWithCounts().map(({ registered_count, ...event }) => (
        event.id === 'aces-aarambh'
          ? { ...event, date_label: 'Coming Soon', event_iso: '', time_label: 'Coming Soon', status: 'Coming Soon' }
          : event
      ));
      res.json({ events });
    } catch (err) {
      console.error('Error fetching events:', err);
      res.status(500).json({ error: 'Failed to load events.' });
    }
  });

  router.post('/registrations', (req, res) => {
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

      if (!eventId || !fullName?.trim() || !email?.trim() || !phone?.trim() || !rollNumber?.trim() || !branch?.trim() || !yearOfStudy?.trim()) {
        return res.status(400).json({
          error: 'Please fill in all required student and contact fields.',
        });
      }

      const emailNorm = email.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNorm)) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }

      const event = db.prepare('SELECT * FROM events WHERE id = ?').get(eventId);
      if (!event) {
        return res.status(404).json({ error: 'Selected event was not found.' });
      }

      if (event.id === 'aces-aarambh') {
        const details = extraDetails && typeof extraDetails === 'object' ? extraDetails : {};
        const competition = String(details.competition || '');
        const mode = String(details.entry_mode || '');
        const competitionOptions = JSON.parse(event.custom_fields || '[]')
          .find((field) => field.name === 'competition')?.options || [];
        if (!competitionOptions.includes(competition)) {
          return res.status(400).json({ error: 'Choose an AARAMBH competition before registering.' });
        }
        const allowedModes = competition.startsWith('KALAKRITI') || competition.startsWith('DRISHTI')
          ? ['Solo Entry']
          : competition.startsWith('DRISHYA')
            ? ['Solo Entry', 'Duo (2 participants)', 'Trio (3 participants)']
            : ['Solo Entry', 'Duo (2 participants)', 'Quad (4 participants)'];
        if (!allowedModes.includes(mode)) {
          return res.status(400).json({ error: 'Choose a participation format available for this competition.' });
        }
        const participantCount = mode.startsWith('Duo') ? 2 : mode.startsWith('Trio') ? 3 : mode.startsWith('Quad') ? 4 : 1;
        for (let number = 2; number <= participantCount; number += 1) {
          if (!String(details[`participant_${number}_name`] || '').trim() ||
              !String(details[`participant_${number}_roll_number`] || '').trim()) {
            return res.status(400).json({ error: `Enter a name and roll number for participant ${number}.` });
          }
        }
        for (let number = participantCount + 1; number <= 4; number += 1) {
          delete details[`participant_${number}_name`];
          delete details[`participant_${number}_roll_number`];
        }
        if (mode === 'Solo Entry') {
          delete details.participant_2_name;
          delete details.participant_2_roll_number;
        }
      }

      const countRow = db
        .prepare('SELECT COUNT(*) as total FROM registrations WHERE event_id = ?')
        .get(eventId);

      if (countRow.total >= event.capacity) {
        return res.status(409).json({
          error: `Registrations for ${event.title} have reached full capacity (${event.capacity}).`,
        });
      }

      const existing = db
        .prepare('SELECT registration_code FROM registrations WHERE event_id = ? AND email = ?')
        .get(eventId, emailNorm);

      if (existing) {
        return res.status(409).json({
          error: `This email is already registered for ${event.title}.`,
        });
      }

      const prefix = eventId.includes('freshers')
        ? 'FR27'
        : eventId.includes('aarambh')
          ? 'AA27'
          : 'EV27';
      const rand = crypto.randomInt(1000, 9999);
      const registrationCode = `ACES-${prefix}-${rand}`;

      const insertStmt = db.prepare(`
        INSERT INTO registrations (
          registration_code, event_id, event_title, full_name, email, phone,
          roll_number, branch, year_of_study, extra_details
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      const result = insertStmt.run(
        registrationCode,
        event.id,
        event.title,
        fullName.trim(),
        emailNorm,
        phone.trim(),
        rollNumber.trim().toUpperCase(),
        branch.trim(),
        yearOfStudy.trim(),
        JSON.stringify(extraDetails || {})
      );

      const saved = db
        .prepare('SELECT * FROM registrations WHERE id = ?')
        .get(result.lastInsertRowid);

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
      console.error('Error creating registration:', err);
      return res.status(500).json({ error: 'Unable to save registration. Please try again.' });
    }
  });

  router.get('/registrations', requireAdmin, (req, res) => {
    try {
      res.set('Cache-Control', 'no-store');
      const { eventId, search } = req.query;
      let query = 'SELECT * FROM registrations';
      const conditions = [];
      const params = [];

      if (eventId && eventId !== 'all') {
        conditions.push('event_id = ?');
        params.push(eventId);
      }
      if (search && String(search).trim()) {
        conditions.push('(LOWER(full_name) LIKE ? OR LOWER(email) LIKE ? OR LOWER(roll_number) LIKE ? OR LOWER(registration_code) LIKE ?)');
        const like = `%${String(search).trim().toLowerCase()}%`;
        params.push(like, like, like, like);
      }

      if (conditions.length > 0) {
        query += ' WHERE ' + conditions.join(' AND ');
      }
      query += ' ORDER BY id DESC';

      const rows = db.prepare(query).all(...params);
      const registrations = rows.map((row) => ({
        ...row,
        extra_details: JSON.parse(row.extra_details || '{}'),
      }));

      res.json({ registrations });
    } catch (err) {
      console.error('Error listing registrations:', err);
      res.status(500).json({ error: 'Failed to retrieve registrations.' });
    }
  });

  router.delete('/registrations/:id', requireAdmin, (req, res) => {
    try {
      const info = db.prepare('DELETE FROM registrations WHERE id = ?').run(Number(req.params.id));
      if (info.changes === 0) {
        return res.status(404).json({ error: 'Registration record not found.' });
      }
      return res.json({ ok: true });
    } catch (err) {
      console.error('Error deleting registration:', err);
      return res.status(500).json({ error: 'Failed to delete registration.' });
    }
  });

  return router;
}
