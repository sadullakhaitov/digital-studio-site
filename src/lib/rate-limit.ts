/**
 * Minimal in-memory rate limiter for a single-instance deploy.
 * Good enough to blunt basic form-spam scripts; a serverless/multi-instance
 * deploy would need a shared store (e.g. Supabase or Upstash) instead.
 */
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

const hits = new Map<string, number[]>();

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS) {
    hits.set(key, timestamps);
    return true;
  }

  timestamps.push(now);
  hits.set(key, timestamps);
  return false;
}
