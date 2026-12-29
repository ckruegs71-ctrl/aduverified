import type { MetadataRoute } from "next";
import { GUIDES, GUIDES_REVIEWED } from "@/lib/guides";
import { STATES } from "@/lib/states";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aduverified.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/advertise`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    {
      url: `${SITE_URL}/los-angeles/adu-cost`,
      lastModified: new Date("2026-06-14"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/tools/adu-cost-calculator`,
      lastModified: new Date("2026-06-14"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/los-angeles/standard-plan-program`,
      lastModified: new Date("2026-06-14"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/los-angeles/adu-permit-process`,
      lastModified: new Date("2026-12-29"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/los-angeles/legalize-unpermitted-adu`,
      lastModified: new Date("2026-12-28"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/los-angeles/which-jurisdiction`,
      lastModified: new Date("2026-12-27"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/san-diego/adu-cost`,
      lastModified: new Date("2026-06-14"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/sacramento/adu-cost`,
      lastModified: new Date("2026-06-14"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/san-jose/adu-cost`,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/portland/adu-cost`,
      lastModified: new Date("2026-06-14"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/seattle/adu-cost`,
      lastModified: new Date("2026-06-14"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/phoenix/adu-cost`,
      lastModified: new Date("2026-06-14"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/austin/adu-cost`,
      lastModified: new Date("2026-06-14"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guides`,
      lastModified: new Date(GUIDES_REVIEWED),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...GUIDES.map((g) => ({
      url: `${SITE_URL}${g.href}`,
      lastModified: new Date(g.lastReviewed ?? GUIDES_REVIEWED),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/financing`,
      lastModified: new Date("2026-12-29"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/tools/adu-payment-calculator`,
      lastModified: new Date("2026-12-29"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const stateRoutes: MetadataRoute.Sitemap = STATES.map((s) => ({
    url: `${SITE_URL}/${s.slug}`,
    lastModified: new Date(s.lastReviewed),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  // Legal pages are intentionally excluded (noindex). /api is excluded.
  return [...staticRoutes, ...stateRoutes];
}
