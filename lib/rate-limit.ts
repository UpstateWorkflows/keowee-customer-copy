// Small in-memory limiter. Per serverless instance, so it slows abuse rather than guaranteeing a hard cap.
const hits = new Map<string, number[]>();

export function rateLimited(key: string, max = 5, windowMs = 60 * 60 * 1000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}
