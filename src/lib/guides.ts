import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aduverified.com";

export const GUIDES_REVIEWED = "2026-12-21";

export type GuideEntry = {
  slug: string;
  href: string;
  /** Title tag, Open Graph, and Article headline. */
  title: string;
  /** Short label for cards, footer, and breadcrumbs. */
  cardTitle: string;
  /** Meta description. */
  description: string;
  /** One- or two-sentence card dek. */
  summary: string;
  category: string;
  readingMinutes: number;
  crumb: string;
  /** Optional override when a guide was reviewed on a different date. */
  lastReviewed?: string;
};

export const GUIDES: GuideEntry[] = [
  {
    slug: "adu-financing",
    href: "/guides/adu-financing",
    title:
      "How to Finance an ADU: HELOC vs. Renovation Loan vs. Cash-Out Refi vs. Construction Loan",
    cardTitle: "How to finance an ADU",
    description:
      "Compare a HELOC, cash-out refinance, HomeStyle and FHA 203(k) renovation loans, a construction loan, and cash for an ADU. Equity, projected rent, and appraisal limits — no invented rates.",
    summary:
      "HELOC, cash-out refinance, renovation loan, construction loan, or cash — how each one uses equity, what lenders do with projected rent, and where appraisals fall short.",
    category: "Financing",
    readingMinutes: 12,
    crumb: "Financing",
  },
  {
    slug: "california-ab-956-two-detached-adus",
    href: "/guides/california-ab-956-two-detached-adus",
    title: "California AB 956 Explained: Building Two Detached ADUs in 2027",
    cardTitle: "Two detached ADUs in 2027",
    description:
      "Starting January 1, 2027, California AB 956 requires ministerial approval of two detached ADUs up to 800 sq ft on many single-family lots. Fees, utilities, JADUs, and property tax.",
    summary:
      "What changes on January 1, 2027: two detached ADUs, 4-foot setbacks, the 30-day rental rule, the JADU tradeoff, and the 750 vs. 800 square-foot fee line.",
    category: "California law",
    readingMinutes: 11,
    crumb: "AB 956",
  },
  {
    slug: "garage-conversion-vs-detached-adu",
    href: "/guides/garage-conversion-vs-detached-adu",
    title:
      "Garage Conversion vs. Detached ADU: Real Cost, Payback & Scope Comparison",
    cardTitle: "Garage conversion vs. detached",
    description:
      "Compare garage-conversion and detached ADU costs, timelines, slab and sewer surprises, a rental payback formula, and how to read design-build versus build-only quotes.",
    summary:
      "Cost drivers, timeline, the slab-sewer-panel surprises on conversions, a payback formula, and a checklist for comparing quotes on the same scope.",
    category: "Cost & scope",
    readingMinutes: 11,
    crumb: "Conversion vs. detached",
  },
  {
    slug: "home-equity-loan-vs-heloc",
    href: "/guides/home-equity-loan-vs-heloc",
    title: "Home Equity Loan vs. HELOC for an ADU: How the Two Products Differ",
    cardTitle: "Home equity loan vs. HELOC",
    description:
      "How a closed-end home equity loan differs from a HELOC when you are paying for an ADU: lump sum versus a line, fixed versus variable rate, and the risks CFPB describes. No rates or loan offers.",
    summary:
      "Lump-sum home equity loan versus a revolving HELOC — how each one is drawn, repaid, and exposed to rate and freeze risk, using CFPB descriptions.",
    category: "Financing",
    readingMinutes: 8,
    crumb: "Equity loan vs. HELOC",
    lastReviewed: "2026-12-29",
  },
  {
    slug: "adu-after-completion-value",
    href: "/guides/adu-after-completion-value",
    title: "ADU After-Completion Value: How As-Completed Appraisals Work",
    cardTitle: "After-completion value",
    description:
      "What an as-completed appraisal is, how Fannie Mae HomeStyle and Freddie Mac CHOICERenovation use after-completion value, and why cost is not the same as appraised value. Educational only.",
    summary:
      "As-is value versus as-completed value, how renovation mortgages size a loan, and why a builder’s bid is not the appraisal.",
    category: "Financing",
    readingMinutes: 9,
    crumb: "After-completion value",
    lastReviewed: "2026-12-29",
  },
  {
    slug: "adu-rental-income-qualifying",
    href: "/guides/adu-rental-income-qualifying",
    title: "Can Future ADU Rent Count Toward Mortgage Qualifying?",
    cardTitle: "ADU rent and qualifying",
    description:
      "When Fannie Mae, Freddie Mac, and FHA allow ADU rental income in qualifying, including existing-unit rules, cash-out limits, and the 30% income cap. Not a loan offer.",
    summary:
      "Agency and FHA rules for counting ADU rent — existing versus unfinished units, cash-out limits, documentation, and the 30% cap.",
    category: "Financing",
    readingMinutes: 10,
    crumb: "Rent and qualifying",
    lastReviewed: "2026-12-29",
  },
  {
    slug: "adu-assistance-programs",
    href: "/guides/adu-assistance-programs",
    title: "ADU Assistance Programs in CA, OR, WA, CO, TX, and AZ",
    cardTitle: "State ADU assistance programs",
    description:
      "What official sources currently say about ADU grants, finance programs, and tax relief in California, Oregon, Washington, Colorado, Texas, and Arizona. Status only as the agency states it.",
    summary:
      "State-by-state notes from housing agencies: which ADU assistance programs are described, and which pages show funding closed or no ADU-specific program.",
    category: "Financing",
    readingMinutes: 11,
    crumb: "Assistance programs",
    lastReviewed: "2026-12-29",
  },
];

export function guideBySlug(slug: string): GuideEntry {
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) {
    throw new Error(`Unknown guide: ${slug}`);
  }
  return guide;
}

export function guideReviewed(guide: GuideEntry): string {
  return guide.lastReviewed ?? GUIDES_REVIEWED;
}

export function guideMetadata(guide: GuideEntry): Metadata {
  const reviewed = guideReviewed(guide);
  const preview = process.env.VERCEL_ENV === "preview";
  const financingGuide = guide.category === "Financing" && guide.slug !== "adu-financing";
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: guide.href },
    ...(financingGuide && preview
      ? { robots: { index: false, follow: false } }
      : {}),
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      url: `${SITE_URL}${guide.href}`,
      publishedTime: reviewed,
      modifiedTime: reviewed,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.description,
      images: ["/opengraph-image"],
    },
  };
}

export function articleJsonLd(guide: GuideEntry) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    datePublished: guideReviewed(guide),
    dateModified: guideReviewed(guide),
    author: { "@type": "Organization", name: "ADUVerified", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "ADUVerified",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/opengraph-image` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${guide.href}` },
    description: guide.description,
  };
}

export const CITY_COST_LINKS: { href: string; label: string; state: string }[] = [
  { href: "/los-angeles/adu-cost", label: "Los Angeles", state: "CA" },
  { href: "/san-diego/adu-cost", label: "San Diego", state: "CA" },
  { href: "/sacramento/adu-cost", label: "Sacramento", state: "CA" },
  { href: "/san-jose/adu-cost", label: "San Jose", state: "CA" },
  { href: "/portland/adu-cost", label: "Portland", state: "OR" },
  { href: "/seattle/adu-cost", label: "Seattle", state: "WA" },
  { href: "/phoenix/adu-cost", label: "Phoenix", state: "AZ" },
  { href: "/austin/adu-cost", label: "Austin", state: "TX" },
];
