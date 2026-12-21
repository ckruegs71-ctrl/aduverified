// Tiny GA4 helper. Calls window.gtag only in the browser when gtag is loaded.
// Never send PII: no names, emails, phones, street addresses, ZIP codes, or
// free-text notes.

export type AnalyticsValue = string | number | boolean;

export type AnalyticsParams = Record<string, AnalyticsValue | undefined>;

const BLOCKED_PARAM_KEYS = new Set([
  "name",
  "first_name",
  "last_name",
  "email",
  "phone",
  "address",
  "street",
  "street_address",
  "zip",
  "zip_code",
  "project_notes",
  "notes",
]);

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function sanitizeParams(params?: AnalyticsParams): Record<string, AnalyticsValue> {
  const safe: Record<string, AnalyticsValue> = {};
  if (!params) return safe;
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    if (BLOCKED_PARAM_KEYS.has(key.toLowerCase())) continue;
    safe[key] = value;
  }
  return safe;
}

export function pagePath(): string {
  if (typeof window === "undefined") return "";
  return window.location.pathname;
}

/** Fire a GA4 event if gtag is available. No-ops during SSR or when GA is off. */
export function trackEvent(eventName: string, params?: AnalyticsParams): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;
  window.gtag("event", eventName, sanitizeParams(params));
}
