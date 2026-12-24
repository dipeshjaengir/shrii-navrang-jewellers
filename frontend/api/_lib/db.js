import { neon } from '@neondatabase/serverless';

const INITIAL_RATES = {
  gold22k: 118100,
  gold18k: 99100,
  silver: 148000,
};

let schemaPromise = null;

export function getSql() {
  const databaseUrl = (process.env.DATABASE_URL || process.env.POSTGRES_URL || '')
    .trim()
    .replace(/^(['"])(.*)\1$/, '$2')
    .trim();
  if (!databaseUrl) {
    throw new Error('DATABASE_URL environment variable is not configured.');
  }
  return neon(databaseUrl);
}

export async function ensureSchema(sql) {
  if (!schemaPromise) {
    schemaPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS showroom_rates (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          gold_22k NUMERIC(12, 2) NOT NULL,
          gold_18k NUMERIC(12, 2) NOT NULL,
          silver NUMERIC(12, 2) NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_by TEXT
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS admin_login_attempts (
          ip TEXT PRIMARY KEY,
          attempts INTEGER NOT NULL DEFAULT 0,
          locked_until TIMESTAMPTZ,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      // Seed once with the showroom's existing live rates if table is empty
      await sql`
        INSERT INTO showroom_rates (id, gold_22k, gold_18k, silver, updated_by)
        VALUES (1, ${INITIAL_RATES.gold22k}, ${INITIAL_RATES.gold18k}, ${INITIAL_RATES.silver}, 'initial-seed')
        ON CONFLICT (id) DO NOTHING
      `;
    })().catch((err) => {
      schemaPromise = null;
      throw err;
    });
  }
  return schemaPromise;
}

export async function fetchRates() {
  const sql = getSql();
  await ensureSchema(sql);
  const rows = await sql`
    SELECT gold_22k, gold_18k, silver, updated_at, updated_by
    FROM showroom_rates
    WHERE id = 1
    LIMIT 1
  `;
  if (!rows || rows.length === 0) {
    throw new Error('Rates record not found in database.');
  }
  const row = rows[0];
  return {
    gold22k: Number(row.gold_22k),
    gold18k: Number(row.gold_18k),
    silver: Number(row.silver),
    updatedAt: row.updated_at ? new Date(row.updated_at).toISOString() : null,
  };
}

export async function updateRates({ gold22k, gold18k, silver, updatedBy }) {
  const sql = getSql();
  await ensureSchema(sql);
  const rows = await sql`
    UPDATE showroom_rates
    SET gold_22k = ${gold22k},
        gold_18k = ${gold18k},
        silver = ${silver},
        updated_at = NOW(),
        updated_by = ${updatedBy || 'admin'}
    WHERE id = 1
    RETURNING gold_22k, gold_18k, silver, updated_at
  `;
  const row = rows[0];
  return {
    gold22k: Number(row.gold_22k),
    gold18k: Number(row.gold_18k),
    silver: Number(row.silver),
    updatedAt: new Date(row.updated_at).toISOString(),
  };
}

// Persistent PostgreSQL-backed login rate limiting (5 failed attempts -> 15 min lock)
const MAX_ATTEMPTS = 5;
const LOCK_MINUTES = 15;

export async function checkLoginRateLimit(ip) {
  const sql = getSql();
  await ensureSchema(sql);
  const rows = await sql`
    SELECT attempts, locked_until
    FROM admin_login_attempts
    WHERE ip = ${ip}
    LIMIT 1
  `;
  if (!rows.length) return { blocked: false, retryAfterSeconds: 0 };

  const row = rows[0];
  if (row.locked_until) {
    const remainingMs = new Date(row.locked_until).getTime() - Date.now();
    if (remainingMs > 0) {
      return { blocked: true, retryAfterSeconds: Math.ceil(remainingMs / 1000) };
    }
    // Lock expired — reset counter
    await sql`DELETE FROM admin_login_attempts WHERE ip = ${ip}`;
  }
  return { blocked: false, retryAfterSeconds: 0 };
}

export async function recordFailedLogin(ip) {
  const sql = getSql();
  await ensureSchema(sql);
  const rows = await sql`
    INSERT INTO admin_login_attempts (ip, attempts, updated_at)
    VALUES (${ip}, 1, NOW())
    ON CONFLICT (ip) DO UPDATE
    SET attempts = admin_login_attempts.attempts + 1,
        updated_at = NOW()
    RETURNING attempts
  `;
  const attempts = Number(rows[0].attempts);
  if (attempts >= MAX_ATTEMPTS) {
    const lockUntil = new Date(Date.now() + LOCK_MINUTES * 60 * 1000).toISOString();
    await sql`
      UPDATE admin_login_attempts
      SET locked_until = ${lockUntil}
      WHERE ip = ${ip}
    `;
    return { locked: true, attemptsRemaining: 0, lockMinutes: LOCK_MINUTES };
  }
  return { locked: false, attemptsRemaining: MAX_ATTEMPTS - attempts, lockMinutes: 0 };
}

export async function clearLoginAttempts(ip) {
  const sql = getSql();
  await ensureSchema(sql);
  await sql`DELETE FROM admin_login_attempts WHERE ip = ${ip}`;
}
