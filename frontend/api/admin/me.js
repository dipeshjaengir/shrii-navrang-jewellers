import { requireAdmin } from '../_lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const session = requireAdmin(req, res);
  if (!session) return;

  return res.status(200).json({
    authenticated: true,
    email: session.sub,
    expiresAt: new Date(session.exp * 1000).toISOString(),
  });
}
