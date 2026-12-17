// lib/rate-limit.ts

type RateLimitRecord = { count: number; expiresAt: number };
const cache = new Map<string, RateLimitRecord>();

export function rateLimit(ip: string, limit: number = 5, windowMs: number = 60_000) {
  const now = Date.now();
  const record = cache.get(ip);

  // Clean up expired records occasionally
  if (cache.size > 10000) {
    for (const [key, value] of cache.entries()) {
      if (now > value.expiresAt) cache.delete(key);
    }
  }

  if (record) {
    if (now > record.expiresAt) {
      // Window expired, reset count
      cache.set(ip, { count: 1, expiresAt: now + windowMs });
      return { success: true, remaining: limit - 1 };
    }
    if (record.count >= limit) {
      // Limit reached
      return { success: false, remaining: 0 };
    }
    // Increment count
    record.count++;
    return { success: true, remaining: limit - record.count };
  }

  // First request from this IP
  cache.set(ip, { count: 1, expiresAt: now + windowMs });
  return { success: true, remaining: limit - 1 };
}

// Helper to get IP address in Next.js
export function getIp(request: Request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return 'unknown';
}