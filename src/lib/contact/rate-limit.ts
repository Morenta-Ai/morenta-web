const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

const recentRequests = new Map<string, number[]>();

/** Records a request from the key and returns false once it has made too many in the window. */
export function allowRequest(key: string, now = Date.now()): boolean {
  const timestamps = (recentRequests.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    recentRequests.set(key, timestamps);
    return false;
  }
  recentRequests.set(key, [...timestamps, now]);
  return true;
}
