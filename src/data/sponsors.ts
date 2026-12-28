// Sponsor inventory for ADUVerified.
// Edit this file to swap a house sponsor, add a paid sponsor, or change copy,
// destination URLs, and which placement each sponsor occupies. Components read
// from here — no layout code changes required for a typical swap.

export type SponsorPlacement = "sidebar" | "banner";

export interface SponsorUtm {
  source: string;
  medium: string;
  campaign: string;
}

export interface Sponsor {
  id: string;
  name: string;
  /** Short disclosure shown as a pill, e.g. "Sponsor". */
  label: string;
  headline: string;
  description: string;
  cta: string;
  href: string;
  /** Defaults to sponsored noopener noreferrer for outbound paid/house ads. */
  rel?: string;
  target?: "_blank" | "_self";
  utm?: SponsorUtm;
}

export interface SponsorPreview {
  kicker: string;
  headline: string;
  description: string;
  cta: string;
  href: string;
}

const DEFAULT_REL = "sponsored noopener noreferrer";

/**
 * Active sponsors. Add a new object here, then point a placement at its `id`.
 * Keep one sponsor per placement for a clean sidebar/banner.
 */
export const SPONSORS: Sponsor[] = [
  {
    id: "prismagent-solutions",
    name: "PrismAgent Solutions",
    label: "Sponsor",
    headline: "Stop losing ADU jobs to missed calls and slow follow-up.",
    description:
      "For ADU builders, contractors, and home-service pros: automate lead follow-up, appointment booking, and back-office admin so inquiries get a reply while you are on the job site.",
    cta: "See PrismAgent Solutions",
    href: "https://prismagentsolutions.com",
    rel: DEFAULT_REL,
    target: "_blank",
    utm: {
      source: "aduverified",
      medium: "sponsor",
      campaign: "house",
    },
  },
];

/** Which sponsor id fills each paid placement. Set to null to show the preview fallback. */
export const PLACEMENTS: Record<SponsorPlacement, string | null> = {
  sidebar: "prismagent-solutions",
  banner: "prismagent-solutions",
};

/** Shown in the sidebar under the active sponsor, and as a fallback when a placement is empty. */
export const SPONSOR_PREVIEW: SponsorPreview = {
  kicker: "Sponsor this space",
  headline: "Reach homeowners pricing an ADU — and the pros who build them.",
  description:
    "Sticky sidebar, bottom banner, featured directory placement, newsletter, or a full package. Tell us your market and we will send Founding Sponsor options.",
  cta: "Advertise with us",
  href: "/advertise",
};

export function getSponsorById(id: string | null | undefined): Sponsor | null {
  if (!id) return null;
  return SPONSORS.find((s) => s.id === id) ?? null;
}

export function getSponsorForPlacement(placement: SponsorPlacement): Sponsor | null {
  return getSponsorById(PLACEMENTS[placement]);
}

/** Destination URL with optional UTM params from the config. */
export function sponsorHref(sponsor: Sponsor, placement?: SponsorPlacement): string {
  if (!sponsor.utm) return sponsor.href;
  try {
    const url = new URL(sponsor.href);
    url.searchParams.set("utm_source", sponsor.utm.source);
    url.searchParams.set("utm_medium", sponsor.utm.medium);
    url.searchParams.set(
      "utm_campaign",
      placement ? `${sponsor.utm.campaign}-${placement}` : sponsor.utm.campaign,
    );
    return url.toString();
  } catch {
    return sponsor.href;
  }
}

export function sponsorRel(sponsor: Sponsor): string {
  return sponsor.rel ?? DEFAULT_REL;
}

export function sponsorTarget(sponsor: Sponsor): "_blank" | "_self" {
  return sponsor.target ?? "_blank";
}
