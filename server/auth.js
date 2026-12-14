import crypto from 'node:crypto';

const ADMIN_COOKIE = 'aces_admin_session';
const PORTAL_COOKIE = 'aces_portal_session';
const ADMIN_TTL_SECONDS = 8 * 60 * 60; // 8 hours
const PORTAL_TTL_SECONDS = 4 * 60 * 60; // 4 hours
const PASS_TOKEN_TTL_SECONDS = 60 * 60; // 1 hour

// Ephemeral fallback only for local dev when JWT_SECRET is omitted from .env.
// Never hardcoded; resets on process restart so forged tokens are always rejected.
const EPHEMERAL_BOOT_KEY = crypto.randomBytes(32).toString('hex');

export function getJwtSecret() {
  if (process.env.JWT_SECRET && process.env.JWT_SECRET.trim().length >= 16) {
    return process.env.JWT_SECRET.trim();
  }
  if (process.env.ACES_ADMIN_TOKEN && process.env.ACES_ADMIN_TOKEN.trim()) {
    return crypto
      .createHmac('sha256', process.env.ACES_ADMIN_TOKEN.trim())
      .update('aces-jwt-derived-key-v1')
      .digest('hex');
  }
  return EPHEMERAL_BOOT_KEY;
}

export function getPassSigningSecret() {
  if (process.env.PASS_SIGNING_SECRET && process.env.PASS_SIGNING_SECRET.trim()) {
    return process.env.PASS_SIGNING_SECRET.trim();
  }
  return crypto
    .createHmac('sha256', getJwtSecret())
    .update('aces-pass-signing-v1')
    .digest('hex');
}

export function getAdminSecret() {
  return (process.env.ACES_ADMIN_TOKEN || '').trim();
}

export function safeEqual(left, right) {
  const aHash = crypto.createHash('sha256').update(String(left || '')).digest();
  const bHash = crypto.createHash('sha256').update(String(right || '')).digest();
  return String(left || '').length > 0 && String(right || '').length > 0 && crypto.timingSafeEqual(aHash, bHash);
}

function base64UrlEncode(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function base64UrlDecode(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (str.length % 4)) % 4);
  return Buffer.from(padded, 'base64').toString('utf8');
}

export function signJwt(payload, expiresInSeconds = 3600) {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: 'HS256', typ: 'JWT' };
  const claims = {
    ...payload,
    iss: 'aces-portal',
    iat: now,
    exp: now + expiresInSeconds,
    jti: crypto.randomUUID(),
  };

  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(claims));
  const signingInput = `${encodedHeader}.${encodedPayload}`;
  const signature = crypto
    .createHmac('sha256', getJwtSecret())
    .update(signingInput)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

  return `${signingInput}.${signature}`;
}

export function verifyJwt(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  const [encodedHeader, encodedPayload, providedSig] = parts;
  if (!encodedHeader || !encodedPayload || !providedSig) return null;

  const signingInput = `${encodedHeader}.${encodedPayload}`;
  const expectedSig = crypto
    .createHmac('sha256', getJwtSecret())
    .update(signingInput)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const header = JSON.parse(base64UrlDecode(encodedHeader));
    if (header.alg !== 'HS256' || header.typ !== 'JWT') return null;
    const claims = JSON.parse(base64UrlDecode(encodedPayload));
    const now = Math.floor(Date.now() / 1000);
    if (claims.iss !== 'aces-portal') return null;
    if (typeof claims.exp !== 'number' || claims.exp <= now) return null;
    return claims;
  } catch {
    return null;
  }
}

export function parseCookie(req, cookieName) {
  const raw = req.headers.cookie;
  if (!raw) return '';
  const match = raw
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${cookieName}=`));
  if (!match) return '';
  try {
    return decodeURIComponent(match.slice(cookieName.length + 1));
  } catch {
    return '';
  }
}

export function extractBearerToken(req) {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) {
    return header.slice(7).trim();
  }
  return '';
}

export function getAdminAuth(req) {
  const bearer = extractBearerToken(req);
  if (bearer) {
    const claims = verifyJwt(bearer);
    if (claims?.role === 'admin') return claims;
  }
  const cookieToken = parseCookie(req, ADMIN_COOKIE);
  if (cookieToken) {
    const claims = verifyJwt(cookieToken);
    if (claims?.role === 'admin') return claims;
  }
  return null;
}

export function getPortalAuth(req) {
  const bearer = extractBearerToken(req);
  if (bearer) {
    const claims = verifyJwt(bearer);
    if (claims && (claims.role === 'portal' || claims.role === 'admin')) return claims;
  }
  const cookieToken = parseCookie(req, PORTAL_COOKIE);
  if (cookieToken) {
    const claims = verifyJwt(cookieToken);
    const csrfHeader = String(req.headers['x-aces-csrf'] || '');
    if (claims?.role === 'portal' && claims.csrf && safeEqual(csrfHeader, claims.csrf)) {
      return claims;
    }
  }
  return null;
}

export function requireAdmin(req, res, next) {
  const claims = getAdminAuth(req);
  if (!claims) {
    return res.status(401).json({
      error: 'Authentication required. Please sign in as an ACES administrator.',
    });
  }
  req.auth = claims;
  return next();
}

export function requireRegistrationAuth(req, res, next) {
  const adminClaims = getAdminAuth(req);
  if (adminClaims) {
    req.auth = adminClaims;
    return next();
  }

  const portalClaims = getPortalAuth(req);
  if (portalClaims) {
    req.auth = portalClaims;
    return next();
  }

  return res.status(401).json({
    error: 'Unauthorized registration request. Valid portal session authentication is required.',
  });
}

export function verifyPassTokenForDownload(req, passNumber, registration = null) {
  const adminClaims = getAdminAuth(req);
  if (adminClaims) return adminClaims;

  const sig = String(req.query?.sig || '').trim().toUpperCase();
  if (sig && registration) {
    const expected = signPassVerificationCode(
      registration.pass_number || registration.registration_code,
      registration.competition_key || 'GENERAL',
      registration.email
    );
    if (safeEqual(sig, expected)) {
      return { role: 'pass_holder', sub: passNumber, via: 'sig' };
    }
  }

  const token = extractBearerToken(req) || String(req.query?.token || '');
  if (!token) return null;
  const claims = verifyJwt(token);
  if (claims?.role === 'pass_holder' && claims.sub === passNumber) {
    return claims;
  }
  return null;
}

function isHttpsRequest(req) {
  if (!req) return false;
  if (req.secure) return true;
  const proto = String(req.headers?.['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase();
  return proto === 'https';
}

export function issueAdminCookie(res, req) {
  const token = signJwt({ role: 'admin', sub: 'aces-admin' }, ADMIN_TTL_SECONDS);
  const secure = isHttpsRequest(req) ? '; Secure' : '';
  res.append(
    'Set-Cookie',
    `${ADMIN_COOKIE}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/api; Max-Age=${ADMIN_TTL_SECONDS}${secure}`
  );
  return token;
}

export function clearAdminCookie(res, req) {
  const secure = isHttpsRequest(req) ? '; Secure' : '';
  res.append(
    'Set-Cookie',
    `${ADMIN_COOKIE}=; HttpOnly; SameSite=Lax; Path=/api; Max-Age=0${secure}`
  );
}

export function issuePortalSession(res, req) {
  const csrf = crypto.randomBytes(24).toString('hex');
  const token = signJwt({ role: 'portal', sub: 'participant-session', csrf }, PORTAL_TTL_SECONDS);
  const secure = isHttpsRequest(req) ? '; Secure' : '';
  res.append(
    'Set-Cookie',
    `${PORTAL_COOKIE}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/api; Max-Age=${PORTAL_TTL_SECONDS}${secure}`
  );
  return { token, csrf, expiresIn: PORTAL_TTL_SECONDS };
}

export function issuePassDownloadToken(passNumber, registrationId) {
  return signJwt(
    { role: 'pass_holder', sub: passNumber, registrationId },
    PASS_TOKEN_TTL_SECONDS
  );
}

export function signPassVerificationCode(passNumber, competitionKey, email) {
  return crypto
    .createHmac('sha256', getPassSigningSecret())
    .update(`${passNumber}|${competitionKey}|${email}`)
    .digest('hex')
    .slice(0, 16)
    .toUpperCase();
}

export function isAllowedOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true; // same-origin / server-to-server without Origin header
  const host = req.headers.host;
  try {
    const parsed = new URL(origin);
    if (host && parsed.host === host) return true;
    if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') return true;
    const allowed = (process.env.ALLOWED_ORIGINS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    return allowed.includes(origin);
  } catch {
    return false;
  }
}

export function createRateLimiter({ windowMs, max, message }) {
  const hits = new Map();
  return (req, res, next) => {
    const key = req.ip || req.socket?.remoteAddress || 'unknown';
    const now = Date.now();
    const record = hits.get(key);
    if (!record || record.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }
    if (record.count >= max) {
      return res.status(429).json({ error: message });
    }
    record.count += 1;
    return next();
  };
}
