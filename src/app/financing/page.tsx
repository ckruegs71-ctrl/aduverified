import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { FinancingNotice } from "@/components/FinancingNotice";
import { GuideCta } from "@/components/GuideCta";
import { JsonLd } from "@/components/JsonLd";
import { CITY_COST_LINKS, GUIDES } from "@/lib/guides";
import {
  FINANCING_CHECKED,
  FINANCING_GUIDE_SLUGS,
  financingMetadata,
} from "@/lib/financing";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aduverified.com";
const PAGE_PATH = "/financing";
const TITLE = "ADU Financing Guides and Payment Calculator";
const DESCRIPTION =
  "Educational ADU financing hub: compare ways to pay, after-completion value, whether rent can count toward qualifying, state assistance programs, and a payment calculator that uses only the figures you enter.";

export const metadata: Metadata = financingMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PAGE_PATH,
  type: "website",
});

const FINANCING_GUIDES = FINANCING_GUIDE_SLUGS.map((slug) => {
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) throw new Error(`Missing financing guide: ${slug}`);
  return guide;
});

export default function FinancingHubPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: TITLE,
    url: `${SITE_URL}${PAGE_PATH}`,
    description: DESCRIPTION,
    isPartOf: { "@type": "WebSite", name: "ADUVerified", url: SITE_URL },
    hasPart: [
      ...FINANCING_GUIDES.map((g) => ({
        "@type": "Article",
        headline: g.title,
        url: `${SITE_URL}${g.href}`,
        description: g.description,
      })),
      {
        "@type": "WebApplication",
        name: "ADU payment and rent calculator",
        url: `${SITE_URL}/tools/adu-payment-calculator`,
      },
    ],
  };

  return (
    <ContentPage
      width="wide"
      kicker="Financing"
      title={
        <>
          How homeowners pay for an ADU, <em>without a sales pitch.</em>
        </>
      }
      intro="Five educational guides and a calculator that uses only the rate, cost, rent, and term you enter. No loan offers, no quoted rates, and no applications."
      crumbs={[{ label: "Financing", href: PAGE_PATH }]}
      lastReviewed={FINANCING_CHECKED}
    >
      <FinancingNotice />

      <div className="grid gap-px border border-rule bg-rule md:grid-cols-2">
        {FINANCING_GUIDES.map((g, idx) => (
          <GuideCta
            key={g.slug}
            href={g.href}
            location="financing_hub_card"
            guide={g.slug}
            className={`group flex h-full flex-col bg-paper-card p-7 transition-colors duration-300 hover:bg-paper-soft lg:p-8 ${
              idx === FINANCING_GUIDES.length - 1 ? "md:col-span-2" : ""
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

      <div className="mt-16 grid gap-12 border-t border-rule pt-12 md:grid-cols-2">
        <div>
          <p className="kicker">Payment and rent</p>
          <h2 className="display-sm mt-3 text-2xl text-ink">
            Model a payment with your own numbers.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            The payment calculator takes a loan amount, an annual rate, a term,
            and optional rent and costs. Prefills are labeled examples. Nothing
            on that page is a current rate or a lender quote.
          </p>
          <GuideCta
            href="/tools/adu-payment-calculator"
            location="financing_hub_payment"
            className="mt-6 inline-flex items-center gap-3 bg-ink px-7 py-3 text-sm font-medium tracking-wide text-paper transition hover:bg-sage-700"
          >
            Open the payment calculator
            <span aria-hidden>→</span>
          </GuideCta>
        </div>
        <div>
          <p className="kicker">Project cost</p>
          <h2 className="display-sm mt-3 text-2xl text-ink">
            Size the build before you model the loan.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            The cost calculator estimates a planning range by state, build type,
            size, and finish. It is a budget, not a bid, and it does not estimate
            a mortgage payment.
          </p>
          <GuideCta
            href="/tools/adu-cost-calculator"
            location="financing_hub_cost"
            className="mt-6 inline-flex items-center gap-3 border border-ink px-7 py-3 text-sm font-medium tracking-wide text-ink transition hover:bg-ink hover:text-paper"
          >
            Open the cost calculator
          </GuideCta>
        </div>
      </div>

      <p className="mt-12 text-sm leading-relaxed text-ink-muted">
        Local cost pages:{" "}
        {CITY_COST_LINKS.map((l, i) => (
          <span key={l.href}>
            {i > 0 ? ", " : null}
            <Link href={l.href} className="text-sage-600 underline-grow">
              {l.label}
            </Link>
          </span>
        ))}
        . Also the{" "}
        <Link href="/guides" className="text-sage-600 underline-grow">
          guides hub
        </Link>
        .
      </p>

      <JsonLd data={collectionJsonLd} />
    </ContentPage>
  );
}
