const MAX_ATTEMPTS = 5;
const LOCK_MS = 15 * 60 * 1000;

// Lightweight in-memory login rate limiter (zero external DB required)
const attemptsMap = new Map();

export function checkLoginRateLimit(ip) {
  const entry = attemptsMap.get(ip);
  if (!entry) return { blocked: false, retryAfterSeconds: 0 };

  if (entry.lockedUntil) {
    const remaining = entry.lockedUntil - Date.now();
    if (remaining > 0) {
      return { blocked: true, retryAfterSeconds: Math.ceil(remaining / 1000) };
    }
    attemptsMap.delete(ip);
  }
  return { blocked: false, retryAfterSeconds: 0 };
}

export function recordFailedLogin(ip) {
  const entry = attemptsMap.get(ip) || { count: 0, lockedUntil: null };
  entry.count += 1;

  if (entry.count >= MAX_ATTEMPTS) {
    entry.lockedUntil = Date.now() + LOCK_MS;
    attemptsMap.set(ip, entry);
    return { locked: true, attemptsRemaining: 0, lockMinutes: 15 };
  }

  attemptsMap.set(ip, entry);
  return { locked: false, attemptsRemaining: MAX_ATTEMPTS - entry.count, lockMinutes: 0 };
}

export function clearLoginAttempts(ip) {
  attemptsMap.delete(ip);
}
