/**
 * A small in-memory rate limit for the lead forms: at most `limit` requests per
 * `windowMs` from one client address. Each server instance keeps its own count
 * (serverless instances don't share memory), so this slows down a single
 * script rather than stopping a determined attacker; the honeypot field and
 * Plunk's own limits do the rest.
 */
const hits = new Map<string, number[]>();

export function allowRequest(key: string, limit = 5, windowMs = 10 * 60_000, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    // Drop the oldest entries so the map can't grow without bound.
    for (const k of [...hits.keys()].slice(0, 1000)) hits.delete(k);
  }
  return true;
}

/** The client's address as Netlify (or a proxy) reports it. Used only as a rate-limit key, never logged. */
export function clientKey(headers: Headers): string {
  return (
    headers.get("x-nf-client-connection-ip") ??
    headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    headers.get("x-real-ip") ??
    "unknown"
  );
}
