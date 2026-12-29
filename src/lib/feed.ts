
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aduverified.com";

/** Stable calendar dates. Do not derive these from the build clock. */
export type FeedItem = {
  title: string;
  href: string;
  description: string;
  /** ISO date (YYYY-MM-DD). Used for pubDate and sorting. */
  datePublished: string;
  imagePath: string;
  losAngeles: boolean;
};

const OG_IMAGE = "/opengraph-image";

const GUIDE_PUBLISHED: Record<string, string> = {
  "adu-financing": "2026-06-14",
  "california-ab-956-two-detached-adus": "2026-06-14",
  "garage-conversion-vs-detached-adu": "2026-06-14",
  "home-equity-loan-vs-heloc": "2026-12-29",
  "adu-after-completion-value": "2026-12-29",
  "adu-rental-income-qualifying": "2026-12-29",
  "adu-assistance-programs": "2026-12-29",
};

const LA_PAGES: FeedItem[] = [
  {
    title: "Los Angeles ADU Cost 2026: Prices, Fees & ROI",
    href: "/los-angeles/adu-cost",
    description:
      "Los Angeles detached ADUs typically cost $200K–$400K in 2026; garage conversions $100K–$220K. Standard Plan savings, permit fees, timelines, and ROI.",
    datePublished: "2026-06-14",
    imagePath: OG_IMAGE,
    losAngeles: true,
  },
  {
    title: "LA Standard Plan Program: Complete 2026 Guide for Homeowners",
    href: "/los-angeles/standard-plan-program",
    description:
      "LA's Standard Plan Program offers pre-approved ADU designs, plus one fully free city plan (YOU-ADU). Catalog, eligibility, and how plan check changes.",
    datePublished: "2026-06-14",
    imagePath: OG_IMAGE,
    losAngeles: true,
  },
  {
    title: "How to Get an ADU Permit in the City of Los Angeles",
    href: "/los-angeles/adu-permit-process",
    description:
      "City of Los Angeles ADU permits go through LADBS. Completeness in 15 business days, a 60-day decision, common clearances, and what usually holds a file up.",
    datePublished: "2026-12-29",
    imagePath: OG_IMAGE,
    losAngeles: true,
  },
  {
    title: "Legalizing an Unpermitted ADU in Los Angeles",
    href: "/los-angeles/legalize-unpermitted-adu",
    description:
      "How AB 2533 and LADBS bulletin IB-BC-2026-009 treat an unpermitted ADU or junior ADU built before January 1, 2020 in the City of Los Angeles.",
    datePublished: "2026-12-28",
    imagePath: OG_IMAGE,
    losAngeles: true,
  },
  {
    title: "City of LA, LA County, or Another City: Which ADU Rules Apply?",
    href: "/los-angeles/which-jurisdiction",
    description:
      "An address that says Los Angeles may be in the City of Los Angeles, unincorporated LA County, or another city. How to tell, and which ADU counter to use.",
    datePublished: "2026-12-27",
    imagePath: OG_IMAGE,
    losAngeles: true,
  },
];

export function guideFeedItems(
  guides: {
    slug: string;
    href: string;
    title: string;
    description: string;
    lastReviewed?: string;
  }[],
  fallbackReviewed: string,
): FeedItem[] {
  return guides.map((guide) => ({
    title: guide.title,
    href: guide.href,
    description: guide.description,
    datePublished:
      GUIDE_PUBLISHED[guide.slug] ?? guide.lastReviewed ?? fallbackReviewed,
    imagePath: OG_IMAGE,
    losAngeles: false,
  }));
}

export function allFeedItems(
  guides: {
    slug: string;
    href: string;
    title: string;
    description: string;
    lastReviewed?: string;
  }[],
  fallbackReviewed: string,
): FeedItem[] {
  return sortNewestFirst([...guideFeedItems(guides, fallbackReviewed), ...LA_PAGES]);
}

export function losAngelesFeedItems(): FeedItem[] {
  return sortNewestFirst(LA_PAGES);
}

function sortNewestFirst(items: FeedItem[]): FeedItem[] {
  return [...items].sort((a, b) => {
    if (a.datePublished === b.datePublished) {
      return a.href.localeCompare(b.href);
    }
    return a.datePublished < b.datePublished ? 1 : -1;
  });
}

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

/** RFC 822 date at midnight UTC so the value stays the same on every build. */
export function rfc822(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00.000Z`);
  return date.toUTCString();
}

export function renderRss(options: {
  title: string;
  description: string;
  feedPath: string;
  items: FeedItem[];
}): string {
  const channelLink = SITE_URL;
  const feedUrl = `${SITE_URL}${options.feedPath}`;
  const newest = options.items[0]?.datePublished ?? "2026-12-29";

  const itemsXml = options.items
    .map((item) => {
      const url = `${SITE_URL}${item.href}`;
      const image = `${SITE_URL}${item.imagePath}`;
      return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${rfc822(item.datePublished)}</pubDate>
      <description>${escapeXml(item.description)}</description>
      <enclosure url="${escapeXml(image)}" type="image/png" length="230611" />
      <media:content url="${escapeXml(image)}" medium="image" type="image/png" />
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${escapeXml(options.title)}</title>
    <link>${escapeXml(channelLink)}</link>
    <description>${escapeXml(options.description)}</description>
    <language>en-us</language>
    <lastBuildDate>${rfc822(newest)}</lastBuildDate>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;
}

export const RSS_HEADERS = {
  "Content-Type": "application/rss+xml; charset=utf-8",
  "Cache-Control": "public, max-age=3600",
};
