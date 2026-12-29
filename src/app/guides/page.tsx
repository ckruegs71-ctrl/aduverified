import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { GuideCta } from "@/components/GuideCta";
import { GuideOptInCard } from "@/components/GuideOptInCard";
import { JsonLd } from "@/components/JsonLd";
import { CITY_COST_LINKS, GUIDES, GUIDES_REVIEWED } from "@/lib/guides";
import Link from "next/link";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aduverified.com";
const PAGE_PATH = "/guides";

export const metadata: Metadata = {
  title: "ADU Guides — Financing, California AB 956 & Garage Conversions",
  description:
    "Practical ADU guides for homeowners: how to finance a build, California's 2027 two-detached-ADU law, and garage conversion versus a new detached unit. No invented rates or reviews.",
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: "website",
    title: "ADU Guides — Financing, California Law & Build Comparisons",
    description:
      "Financing, California AB 956, and garage conversion versus a detached ADU. Educational guides with links to the cost calculator and builder matching.",
    url: `${SITE_URL}${PAGE_PATH}`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ADU Guides — Financing, California Law & Build Comparisons",
    description:
      "Financing, California AB 956, and garage conversion versus a detached ADU.",
    images: ["/opengraph-image"],
  },
};

export default function GuidesPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "ADU Guides",
    url: `${SITE_URL}${PAGE_PATH}`,
    description:
      "Educational guides on ADU financing, California AB 956, and garage conversions versus detached ADUs.",
    isPartOf: { "@type": "WebSite", name: "ADUVerified", url: SITE_URL },
    hasPart: GUIDES.map((g) => ({
      "@type": "Article",
      headline: g.title,
      url: `${SITE_URL}${g.href}`,
      description: g.description,
    })),
  };

  return (
    <ContentPage
      width="wide"
      sponsorSidebar
      kicker="Guides"
      title={
        <>
          Straight answers before you <em>build or borrow.</em>
        </>
      }
      intro="Guides for the decisions that actually move an ADU budget: how to pay for it, what California changes in 2027, and whether to convert the garage or build new. Educational only — we don't invent interest rates, approvals, or reviews. The financing hub collects the payment guides and the payment calculator."
      crumbs={[{ label: "Guides", href: PAGE_PATH }]}
      lastReviewed={GUIDES_REVIEWED}
    >
      <div className="grid gap-px bg-rule border border-rule md:grid-cols-2">
        {GUIDES.map((g, idx) => (
          <GuideCta
            key={g.slug}
            href={g.href}
            location="hub_card"
            guide={g.slug}
            className={`group flex h-full flex-col bg-paper-card p-7 transition-colors duration-300 hover:bg-paper-soft lg:p-8 ${
              GUIDES.length % 2 === 1 && idx === GUIDES.length - 1 ? "md:col-span-2" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="kicker">{g.category}</span>
              <span className="font-mono text-[10px] tracking-widest text-ink-faint">
                № {String(idx + 1).padStart(2, "0")}
              </span>
            </div>
            <h2 className="display-sm mt-5 text-2xl text-ink group-hover:text-sage-700">
              {g.cardTitle}
            </h2>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">{g.summary}</p>
            <div className="mt-7 flex items-center justify-between border-t border-rule pt-4">
              <span className="font-mono text-[11px] tracking-wide text-ink-muted">
                {g.readingMinutes} min read
              </span>
              <span className="text-sm font-medium text-sage-600">
                Read the guide
                <span aria-hidden className="ml-1 inline-block transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </span>
            </div>
          </GuideCta>
        ))}
      </div>

      <GuideOptInCard />

      <div className="mt-16 grid gap-12 border-t border-rule pt-12 md:grid-cols-2">
        <div>
          <p className="kicker">Estimate the build</p>
          <h2 className="display-sm mt-3 text-2xl text-ink">
            Price the project before you pick a way to pay.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            The calculator turns state, size, and build type into a 2026 planning
            range with hard and soft costs separated. It is a budget, not a bid.
            Use it, then take the same scope to builders.
          </p>
          <GuideCta
            href="/tools/adu-cost-calculator"
            location="hub_calculator"
            className="mt-6 inline-flex items-center gap-3 bg-ink px-7 py-3 text-sm font-medium tracking-wide text-paper transition hover:bg-sage-700"
          >
            Open the ADU cost calculator
            <span aria-hidden>→</span>
          </GuideCta>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            After you have a planning cost, the{" "}
            <Link href="/financing" className="text-sage-600 underline-grow">
              financing hub
            </Link>{" "}
            and the{" "}
            <Link href="/tools/adu-payment-calculator" className="text-sage-600 underline-grow">
              payment calculator
            </Link>{" "}
            explain loan structure and let you model a payment from figures you
            enter. They are education, not a loan offer.
          </p>
        </div>
        <div>
          <p className="kicker">Get builder quotes</p>
          <h2 className="display-sm mt-3 text-2xl text-ink">
            One project description. Up to three builders.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Tell us the lot, the build type, and the timeline. We pass the
            project to up to three ADU builders who serve your state. Free for
            homeowners. We match builders — we don&apos;t place loans or guarantee
            a price.
          </p>
          <GuideCta
            href="/#lead-form"
            location="hub_match"
            className="mt-6 inline-flex items-center gap-3 bg-ink px-7 py-3 text-sm font-medium tracking-wide text-paper transition hover:bg-sage-700"
          >
            Get matched with builders
            <span aria-hidden>→</span>
          </GuideCta>
        </div>
      </div>

      <p className="mt-12 text-sm leading-relaxed text-ink-muted">
        Local cost, permit-fee, and timeline numbers live on the city pages:{" "}
        {CITY_COST_LINKS.map((l, i) => (
          <span key={l.href}>
            {i > 0 ? ", " : null}
            <Link href={l.href} className="text-sage-600 underline-grow">
              {l.label}
            </Link>
          </span>
        ))}
        . Los Angeles also has a{" "}
        <Link
          href="/los-angeles/standard-plan-program"
          className="text-sage-600 underline-grow"
        >
          Standard Plan Program guide
        </Link>
        , a{" "}
        <Link href="/los-angeles/adu-permit-process" className="text-sage-600 underline-grow">
          permit-process guide
        </Link>
        , a{" "}
        <Link href="/los-angeles/legalize-unpermitted-adu" className="text-sage-600 underline-grow">
          guide to legalizing an unpermitted ADU
        </Link>
        , and a{" "}
        <Link href="/los-angeles/which-jurisdiction" className="text-sage-600 underline-grow">
          guide to which LA-area rules apply
        </Link>
        .
      </p>

      <JsonLd data={collectionJsonLd} />
    </ContentPage>
  );
}
