export type Limiter = {
  /** Seconds until `key` may send again; 0 when it is under the limit. Never records anything. */
  retryAfter(key: string): number;
  /** Call once per successful send. */
  record(key: string): void;
};

/**
 * Sliding-window limiter: at most `max` recorded events per `windowMs` for each key.
 * Only events passed to `record` count, so blocked or failed attempts never extend a block.
 * ponytail: in-memory per server instance; swap for Upstash/Redis if traffic or multiple instances matter.
 */
export function createLimiter(max: number, windowMs: number, now: () => number = Date.now): Limiter {
  const hits = new Map<string, number[]>();

  const recent = (key: string): number[] => {
    const t = now();
    const list = (hits.get(key) ?? []).filter((at) => t - at < windowMs);
    if (list.length > 0) hits.set(key, list);
    else hits.delete(key);
    return list;
  };

  return {
    retryAfter(key) {
      const list = recent(key);
      return list.length < max ? 0 : Math.ceil((list[0] + windowMs - now()) / 1000);
    },
    record(key) {
      hits.set(key, [...recent(key), now()]);
    },
  };
}
