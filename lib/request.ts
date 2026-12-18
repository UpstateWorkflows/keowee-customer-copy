// Request helpers shared by the signup, admin and webhook routes.

export function clientIp(req: Request): string {
  // Prefer headers the platform sets and the client can't forge; raw x-forwarded-for is the last resort.
  const real = req.headers.get("x-real-ip");
  if (real) return real.trim();
  const vercel = req.headers.get("x-vercel-forwarded-for");
  if (vercel) return vercel.split(",")[0].trim();
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

// Browser CSRF hygiene: Origin/Referer must match Host. Scripted clients can forge both, so the rate limits are
// the real abuse control; this stops other sites' pages from driving our forms.
export function isSameOrigin(req: Request): boolean {
  const host = req.headers.get("host");
  const source = req.headers.get("origin") ?? req.headers.get("referer");
  if (!host || !source) return false;
  try {
    return new URL(source).host === host;
  } catch {
    return false;
  }
}

export const userAgent = (req: Request) => req.headers.get("user-agent")?.slice(0, 300) ?? "";

/** Reads a small JSON body, refusing anything over maxBytes. Returns null for oversized or unparseable bodies. */
export async function readJson(req: Request, maxBytes = 4000): Promise<Record<string, unknown> | null> {
  if (Number(req.headers.get("content-length") ?? 0) > maxBytes) return null;
  try {
    const text = await req.text();
    if (text.length > maxBytes) return null;
    const value = JSON.parse(text) as unknown;
    return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}
