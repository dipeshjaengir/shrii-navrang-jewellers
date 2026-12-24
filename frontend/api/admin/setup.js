import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import { cleanEnv } from '../_lib/ratesStore.js';
import { readJsonBody } from '../_lib/auth.js';

// One-time setup token tracking (invalidates immediately after successful use)
const usedTokenHashes = new Set();

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function timingSafeMatch(a, b) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function validatePasswordStrength(password) {
  if (typeof password !== 'string') return 'Password is required.';
  if (password.length < 8) return 'Password must be at least 8 characters long.';
  if (!/[A-Z]/.test(password)) return 'Password must include at least one uppercase letter.';
  if (!/[a-z]/.test(password)) return 'Password must include at least one lowercase letter.';
  if (!/[0-9]/.test(password)) return 'Password must include at least one number.';
  if (!/[^A-Za-z0-9]/.test(password)) return 'Password must include at least one special character.';
  return null;
}

// Local development only: persist generated hash to git-ignored .env.local
// and remove ADMIN_SETUP_TOKEN so the one-time link is permanently invalidated.
async function saveHashLocally(passwordHash) {
  const envPath = path.resolve(process.cwd(), '.env.local');
  let content = '';
  try {
    content = await fs.readFile(envPath, 'utf8');
  } catch {
    content = '';
  }

  const lines = content
    .split(/\r?\n/)
    .filter((line) => !line.startsWith('ADMIN_PASSWORD_HASH=') && !line.startsWith('ADMIN_SETUP_TOKEN='));

  lines.push(`ADMIN_PASSWORD_HASH=${passwordHash}`);
  await fs.writeFile(envPath, lines.join('\n').trim() + '\n', 'utf8');

  process.env.ADMIN_PASSWORD_HASH = passwordHash;
  delete process.env.ADMIN_SETUP_TOKEN;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  const isLocalDev = !process.env.VERCEL && process.env.NODE_ENV !== 'production';
  const adminEmail = cleanEnv(process.env.ADMIN_EMAIL).toLowerCase();
  const setupToken = cleanEnv(process.env.ADMIN_SETUP_TOKEN);

  if (!adminEmail || !setupToken || setupToken.length < 24) {
    return res.status(403).json({
      error: 'Password setup is not active or this setup link has already been used.',
    });
  }

  const expectedHash = hashToken(setupToken);
  if (usedTokenHashes.has(expectedHash)) {
    return res.status(403).json({ error: 'This setup link has already been used.' });
  }

  if (req.method === 'GET') {
    const token = cleanEnv(req.query?.token || '');
    if (!token || !timingSafeMatch(hashToken(token), expectedHash)) {
      return res.status(403).json({ error: 'Invalid or expired setup link.' });
    }
    return res.status(200).json({ valid: true, email: adminEmail });
  }

  if (req.method === 'POST') {
    const body = await readJsonBody(req);
    if (!body) {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }

    const token = cleanEnv(body.token || '');
    const password = typeof body.password === 'string' ? body.password : '';
    const confirmPassword = typeof body.confirmPassword === 'string' ? body.confirmPassword : '';

    if (!token || !timingSafeMatch(hashToken(token), expectedHash)) {
      return res.status(403).json({ error: 'Invalid or expired setup link.' });
    }

    const strengthError = validatePasswordStrength(password);
    if (strengthError) {
      return res.status(400).json({ error: strengthError });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match.' });
    }

    try {
      const passwordHash = await bcrypt.hash(password, 12);
      usedTokenHashes.add(expectedHash);

      if (isLocalDev) {
        await saveHashLocally(passwordHash);
        return res.status(200).json({
          ok: true,
          mode: 'local',
          email: adminEmail,
          message: 'Password saved locally and this one-time setup link is now invalidated.',
        });
      }

      // Production (Vercel): return hash once to the authorized setup session
      // so the admin can save it in Vercel Env Vars and remove ADMIN_SETUP_TOKEN.
      return res.status(200).json({
        ok: true,
        mode: 'vercel',
        email: adminEmail,
        envVarName: 'ADMIN_PASSWORD_HASH',
        passwordHash,
        message:
          'Copy this bcrypt hash into Vercel -> Settings -> Environment Variables -> ADMIN_PASSWORD_HASH, delete ADMIN_SETUP_TOKEN, and redeploy.',
      });
    } catch (err) {
      console.error('Admin setup error:', err);
      return res.status(500).json({ error: 'Unable to complete password setup.' });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method not allowed.' });
}
