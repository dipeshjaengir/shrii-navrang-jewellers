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

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const adminPasswordHash = (process.env.ADMIN_PASSWORD_HASH || '').trim();

  if (!adminEmail || !adminPasswordHash) {
    console.error('Admin credentials environment variables are not configured.');
    return res.status(500).json({ error: 'Server authentication is not configured.' });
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
