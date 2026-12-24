import { put, get } from '@vercel/blob';
import fs from 'fs/promises';
import path from 'path';

const BLOB_KEY = 'showroom-rates.json';
const LOCAL_FILE = path.resolve(process.cwd(), '.local-data', BLOB_KEY);

const INITIAL_RATES = {
  gold22k: 120000,
  gold18k: 100600,
  silver: 152500,
  updatedAt: null,
};

export function cleanEnv(value) {
  return (value || '').trim().replace(/^(['"])(.*)\1$/, '$2').trim();
}

function getBlobToken() {
  return cleanEnv(process.env.BLOB_READ_WRITE_TOKEN);
}

function isProductionRuntime() {
  return Boolean(process.env.VERCEL) || process.env.NODE_ENV === 'production';
}

async function readLocalRates() {
  try {
    const raw = await fs.readFile(LOCAL_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      gold22k: Number(parsed.gold22k),
      gold18k: Number(parsed.gold18k),
      silver: Number(parsed.silver),
      updatedAt: parsed.updatedAt || null,
    };
  } catch (err) {
    if (err.code === 'ENOENT') {
      await writeLocalRates(INITIAL_RATES);
      return { ...INITIAL_RATES };
    }
    throw err;
  }
}

async function writeLocalRates(rates) {
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, JSON.stringify(rates, null, 2), 'utf8');
  return rates;
}

async function writePrivateBlob(payload, token) {
  await put(BLOB_KEY, JSON.stringify(payload), {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
    cacheControlMaxAge: 0,
    token,
  });
}

export async function fetchRates() {
  const token = getBlobToken();
  if (token) {
    const result = await get(BLOB_KEY, {
      access: 'private',
      useCache: false,
      token,
    });

    // Seed once only when the private blob does not yet exist
    if (!result) {
      const seeded = { ...INITIAL_RATES, updatedAt: new Date().toISOString() };
      await writePrivateBlob(seeded, token);
      return seeded;
    }

    if (result.statusCode !== 200 || !result.stream) {
      throw new Error(`Unexpected Vercel Blob get() status: ${result.statusCode}`);
    }

    const data = await new Response(result.stream).json();
    return {
      gold22k: Number(data.gold22k),
      gold18k: Number(data.gold18k),
      silver: Number(data.silver),
      updatedAt: data.updatedAt || null,
    };
  }

  if (isProductionRuntime()) {
    throw new Error('BLOB_READ_WRITE_TOKEN environment variable is not configured.');
  }

  return readLocalRates();
}

export async function saveRates({ gold22k, gold18k, silver }) {
  const payload = {
    gold22k: Number(gold22k),
    gold18k: Number(gold18k),
    silver: Number(silver),
    updatedAt: new Date().toISOString(),
  };

  const token = getBlobToken();
  if (token) {
    await writePrivateBlob(payload, token);
    return payload;
  }

  if (isProductionRuntime()) {
    throw new Error('BLOB_READ_WRITE_TOKEN environment variable is not configured.');
  }

  return writeLocalRates(payload);
}
