import bcrypt from 'bcryptjs';
import {
  checkLoginRateLimit,
  recordFailedLogin,
  clearLoginAttempts,
} from '../_lib/db.js';
import {
  createSessionToken,
  buildSessionCookie,
  getClientIp,
  readJsonBody,
} from '../_lib/auth.js';

function cleanEnv(value) {
  return (value || '').trim().replace(/^(['"])(.*)\1$/, '$2').trim();
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const adminEmail = cleanEnv(process.env.ADMIN_EMAIL).toLowerCase();
  const adminPasswordHash = cleanEnv(process.env.ADMIN_PASSWORD_HASH);
  const sessionSecret = cleanEnv(process.env.SESSION_SECRET);
  const databaseUrl = cleanEnv(process.env.DATABASE_URL || process.env.POSTGRES_URL);

  const missing = [];
  if (!adminEmail) missing.push('ADMIN_EMAIL');
  if (!adminPasswordHash) missing.push('ADMIN_PASSWORD_HASH');
  if (!sessionSecret || sessionSecret.length < 16) missing.push('SESSION_SECRET');
  if (!databaseUrl) missing.push('DATABASE_URL');

  if (missing.length > 0) {
    console.error('Missing or invalid server environment variables:', missing.join(', '));
    return res.status(500).json({
      error: `Server authentication is not configured. Missing: ${missing.join(', ')}.`,
    });
  }

  if (!/^\$2[aby]\$\d{2}\$.{53}$/.test(adminPasswordHash)) {
    console.error('ADMIN_PASSWORD_HASH is not a valid 60-character bcrypt hash (check if $ characters were stripped or escaped).');
    return res.status(500).json({
      error: 'Server authentication is not configured. ADMIN_PASSWORD_HASH format is invalid.',
    });
  }

  const ip = getClientIp(req);

  try {
    const rateCheck = await checkLoginRateLimit(ip);
    if (rateCheck.blocked) {
      const minutes = Math.ceil(rateCheck.retryAfterSeconds / 60);
      res.setHeader('Retry-After', String(rateCheck.retryAfterSeconds));
      return res.status(429).json({
        error: `Too many failed attempts. Please try again in ${minutes} minute${minutes === 1 ? '' : 's'}.`,
      });
    }

    const body = await readJsonBody(req);
    if (!body || typeof body.email !== 'string' || typeof body.password !== 'string') {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const emailInput = body.email.trim().toLowerCase();
    const passwordInput = body.password;

    if (!emailInput || !passwordInput) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    // Always run bcrypt.compare to keep response timing consistent
    const emailMatches = emailInput === adminEmail;
    const passwordMatches = await bcrypt.compare(passwordInput, adminPasswordHash);

    if (!emailMatches || !passwordMatches) {
      const status = await recordFailedLogin(ip);
      if (status.locked) {
        return res.status(429).json({
          error: `Too many failed attempts. Account login temporarily locked for ${status.lockMinutes} minutes.`,
        });
      }
      return res.status(401).json({
        error: `Invalid credentials. ${status.attemptsRemaining} attempt${status.attemptsRemaining === 1 ? '' : 's'} remaining.`,
      });
    }

    await clearLoginAttempts(ip);
    const { token, expiresAt } = createSessionToken(adminEmail);
    res.setHeader('Set-Cookie', buildSessionCookie(token, req));

    return res.status(200).json({
      authenticated: true,
      email: adminEmail,
      expiresAt,
    });
  } catch (err) {
    console.error('Admin login error:', err);
    return res.status(500).json({ error: 'Unable to process login right now.' });
  }
}
