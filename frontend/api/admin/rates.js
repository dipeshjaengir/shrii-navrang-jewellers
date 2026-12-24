import { fetchRates, updateRates } from '../_lib/db.js';
import { requireAdmin, readJsonBody } from '../_lib/auth.js';

function parsePositiveRate(value) {
  if (typeof value === 'number') {
    return Number.isFinite(value) && value > 0 && value <= 99999999 ? value : null;
  }
  if (typeof value === 'string') {
    const cleaned = value.replace(/[,₹\s]/g, '');
    if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
    const num = Number(cleaned);
    return Number.isFinite(num) && num > 0 && num <= 99999999 ? num : null;
  }
  return null;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  const session = requireAdmin(req, res);
  if (!session) return;

  if (req.method === 'GET') {
    try {
      const rates = await fetchRates();
      return res.status(200).json(rates);
    } catch (err) {
      console.error('Admin GET rates error:', err);
      return res.status(500).json({ error: 'Failed to load rates from database.' });
    }
  }

  if (req.method === 'PUT' || req.method === 'PATCH') {
    const body = await readJsonBody(req);
    if (!body) {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }

    const gold22k = parsePositiveRate(body.gold22k);
    const gold18k = parsePositiveRate(body.gold18k);
    const silver = parsePositiveRate(body.silver);

    if (gold22k === null || gold18k === null || silver === null) {
      return res.status(400).json({
        error: 'All rates (22KT Gold, 18KT Gold, and Silver) must be valid positive numbers.',
      });
    }

    try {
      const updated = await updateRates({
        gold22k,
        gold18k,
        silver,
        updatedBy: session.sub,
      });
      return res.status(200).json({
        message: 'Rates updated successfully.',
        ...updated,
      });
    } catch (err) {
      console.error('Admin UPDATE rates error:', err);
      return res.status(500).json({ error: 'Failed to save rates to database.' });
    }
  }

  res.setHeader('Allow', 'GET, PUT, PATCH');
  return res.status(405).json({ error: 'Method not allowed.' });
}
