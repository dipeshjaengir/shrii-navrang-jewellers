import { fetchRates } from './_lib/ratesStore.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  try {
    const rates = await fetchRates();
    return res.status(200).json(rates);
  } catch (err) {
    console.error('Error fetching public rates:', err);
    return res.status(503).json({ error: 'Live rates are temporarily unavailable.' });
  }
}
