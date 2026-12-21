// First-touch UTM capture for lead attribution.
// Landing-page query params are stored in sessionStorage so they survive
// in-site navigation, then submitted with the lead form.

export const UTM_STORAGE_KEY = "aduverified_utm";
export const MAX_UTM_LENGTH = 200;

export type UtmParams = {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
};

const EMPTY_UTM: UtmParams = {
  utm_source: null,
  utm_medium: null,
  utm_campaign: null,
};

export function sanitizeUtmValue(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value
    .trim()
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .slice(0, MAX_UTM_LENGTH);
  return trimmed === "" ? null : trimmed;
}

export function readUtmFromSearch(search: string): UtmParams | null {
  const params = new URLSearchParams(
    search.startsWith("?") ? search.slice(1) : search,
  );
  const next: UtmParams = {
    utm_source: sanitizeUtmValue(params.get("utm_source")),
    utm_medium: sanitizeUtmValue(params.get("utm_medium")),
    utm_campaign: sanitizeUtmValue(params.get("utm_campaign")),
  };
  if (!next.utm_source && !next.utm_medium && !next.utm_campaign) return null;
  return next;
}

export function readStoredUtm(): UtmParams {
  if (typeof window === "undefined") return EMPTY_UTM;
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return EMPTY_UTM;
    const parsed = JSON.parse(raw) as Partial<UtmParams>;
    return {
      utm_source: sanitizeUtmValue(parsed.utm_source),
      utm_medium: sanitizeUtmValue(parsed.utm_medium),
      utm_campaign: sanitizeUtmValue(parsed.utm_campaign),
    };
  } catch {
    return EMPTY_UTM;
  }
}

/** Capture UTMs from the current URL (first-touch) and return the stored set. */
export function captureUtmFromLocation(): UtmParams {
  if (typeof window === "undefined") return EMPTY_UTM;

  const stored = readStoredUtm();
  const alreadyCaptured = Boolean(
    stored.utm_source || stored.utm_medium || stored.utm_campaign,
  );
  if (alreadyCaptured) return stored;

  const fromUrl = readUtmFromSearch(window.location.search);
  if (!fromUrl) return stored;

  try {
    sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(fromUrl));
  } catch {
    // Private mode / blocked storage — still return the landing values.
  }
  return fromUrl;
}
