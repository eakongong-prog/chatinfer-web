/**
 * Lightweight in-memory rate limiter for serverless environments.
 * Note: In serverless (Vercel), this is per-instance and not perfectly
 * persistent across cold starts. Sufficient for basic protection.
 * Upgrade to Redis/Upstash for production-scale rate limiting.
 *
 * IMPORTANT: Includes periodic cleanup to prevent memory leaks.
 * Expired entries are purged every CLEANUP_INTERVAL_MS.
 */

const rateMap = new Map<string, { count: number; resetAt: number }>();

const CLEANUP_INTERVAL_MS = 60_000; // Clean up every 60 seconds
let lastCleanup = Date.now();

export interface RateLimitConfig {
  /** Max requests allowed within the window */
  maxRequests: number;
  /** Window duration in milliseconds */
  windowMs: number;
}

const defaultConfig: RateLimitConfig = {
  maxRequests: 5,
  windowMs: 10 * 60 * 1000, // 10 minutes
};

/**
 * Remove all expired entries from the rate map to prevent memory leaks.
 */
function cleanupExpiredEntries(): void {
  const now = Date.now();
  for (const [key, entry] of rateMap.entries()) {
    if (now >= entry.resetAt) {
      rateMap.delete(key);
    }
  }
}

/**
 * Check if a request should be rate limited.
 * Returns `{ allowed: true }` if under limit, or `{ allowed: false, retryAfter: number }` if blocked.
 */
export function checkRateLimit(
  key: string,
  config: RateLimitConfig = defaultConfig,
): { allowed: true } | { allowed: false; retryAfter: number } {
  const now = Date.now();

  // Periodic cleanup to prevent unbounded Map growth
  if (now - lastCleanup > CLEANUP_INTERVAL_MS) {
    cleanupExpiredEntries();
    lastCleanup = now;
  }

  const entry = rateMap.get(key);

  if (!entry || now >= entry.resetAt) {
    // First request or window expired — reset
    rateMap.set(key, { count: 1, resetAt: now + config.windowMs });
    return { allowed: true };
  }

  if (entry.count >= config.maxRequests) {
    const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
    return { allowed: false, retryAfter };
  }

  entry.count += 1;
  return { allowed: true };
}

/**
 * Extract client IP from request headers.
 */
export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }
  return "unknown";
}
