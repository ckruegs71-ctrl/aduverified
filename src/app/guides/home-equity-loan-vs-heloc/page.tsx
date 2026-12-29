import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { FinancingNotice } from "@/components/FinancingNotice";
import {
  GuideBottomCta,
  GuideCallout,
  GuideFaq,
  GuideJumpLinks,
  GuideSources,
  InlineGuideCta,
  RelatedGuides,
} from "@/components/GuideParts";
import { JsonLd } from "@/components/JsonLd";
import { FINANCING_CHECKED } from "@/lib/financing";
import {
  articleJsonLd,
  guideBySlug,
  guideMetadata,
  guideReviewed,
} from "@/lib/guides";

const guide = guideBySlug("home-equity-loan-vs-heloc");

export const metadata: Metadata = guideMetadata(guide);

const TITLE_CLASS = "display display-loose mt-3 text-[clamp(2rem,4.2vw,3.2rem)]";

const JUMP = [
  { href: "#equity", label: "What equity means" },
  { href: "#hel", label: "Home equity loan" },
  { href: "#heloc", label: "HELOC" },
  { href: "#compare", label: "Side by side" },
  { href: "#adu", label: "Using either for an ADU" },
];

const FAQS = [
  {
    q: "Does a home equity loan replace my first mortgage?",
    a: "No. CFPB describes a home equity loan as a separate loan. If you already have a mortgage, the home equity loan is a second mortgage with its own monthly payment. A cash-out refinance is the product that replaces the first mortgage.",
  },
  {
    q: "Is a HELOC always cheaper than a home equity loan?",
    a: "This page does not compare rates. CFPB says HELOCs usually have a variable rate, and home equity loans usually have a fixed rate. The payment on a variable line can change. Compare the documents a lender actually offers you, including fees.",
  },
  {
    q: "Can the lender freeze a HELOC after I start an ADU?",
    a: "CFPB says that if the home’s value decreases significantly, the lender might not allow additional draws, and that the lender might also freeze further draws if it does not believe you will be able to make payments.",
  },
];

const SOURCES = [
  {
    label: "CFPB — What is a home equity loan?",
    url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-loan-en-106/",
    note: "Lump-sum borrowing against equity, usually a fixed rate, and foreclosure risk. Last reviewed by CFPB on November 20, 2026.",
  },
  {
    label: "CFPB — What is a home equity line of credit (HELOC)?",
    url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-line-of-credit-heloc-en-107/",
    note: "Open-end line, draw and repayment periods, variable rates, and freezes. Last reviewed by CFPB on August 28, 2026.",
  },
  {
    label: "CFPB — Using home equity to meet financial needs",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_jith_home_equity.pdf",
    note: "Side-by-side consumer descriptions of a cash-out refinance, home equity loan, HELOC, and reverse mortgage. Guide dated April 2023.",
  },
];

export default function HomeEquityVsHelocPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <ContentPage
      kicker={`${guide.category} · ${guide.readingMinutes} min read`}
      title={
        <>
          Home equity loan vs. HELOC: two ways to borrow against the house you{" "}
          <em>already have</em>
        </>
      }
      titleClassName={TITLE_CLASS}
      intro="A closed-end home equity loan and a home equity line of credit both use the home as collateral. They differ in how you receive the money, how the rate usually behaves, and what happens after the draw period. This page uses CFPB descriptions. It does not quote a rate."
      crumbs={[
        { label: "Guides", href: "/guides" },
        { label: "Financing", href: "/financing" },
        { label: guide.crumb, href: guide.href },
      ]}
      lastReviewed={guideReviewed(guide)}
    >
      <FinancingNotice />

      <GuideCallout id="quick-answer" kicker="Quick answer">
        <p>
          A <strong>home equity loan</strong> gives you a lump sum, usually at a
          fixed rate, with a second monthly payment if you already have a
          mortgage. A <strong>HELOC</strong> is a line you can draw during a
          set period, usually at a variable rate. Both can put the home at risk
          if you cannot repay. Neither one is sized from the ADU you have not
          built yet.
        </p>
      </GuideCallout>

      <GuideJumpLinks links={JUMP} />

      <section id="equity" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">What equity means here</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          CFPB defines home equity as the amount the property is currently
          worth, minus any existing mortgage. Both products borrow against that
          remainder. CFPB also notes that lenders typically require you to keep
          at least 10% to 20% of the home’s value as equity on a cash-out
          refinance, home equity loan, or HELOC. That is a consumer-guide
          description, not a promise about any lender’s cap.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Because the loan uses the home as collateral, missed payments can lead
          to foreclosure. CFPB also warns that these loans can have upfront
          fees, so the monthly payment is not the only cost to compare.
        </p>
      </section>

      <section id="hel" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Home equity loan</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          CFPB describes a home equity loan, sometimes called a HEL, as a loan
          that uses home equity as collateral and pays the money as a lump sum.
          The rate is usually fixed. If you cannot repay, the lender could
          foreclose.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          CFPB’s home-equity guide adds that if you already have a mortgage, the
          home equity loan is a second mortgage with a second, separate monthly
          payment. Compared with many 30-year first mortgages, home equity loans
          are usually paid back over a shorter period, which can mean a larger
          monthly payment.
        </p>
      </section>

      <section id="heloc" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">HELOC</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          CFPB describes a HELOC as an open-end line. During the draw period —
          CFPB gives 10 years as an example — you can generally borrow up to the
          credit limit. Many plans have minimum monthly payments based on the
          current balance. After the draw period, you enter repayment. CFPB says
          the lender may set a schedule to repay the full balance, often over
          10 or 20 years, and that payments are often significantly higher once
          repayment begins. In some cases the whole amount can be due when
          repayment starts.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          HELOCs usually have a variable rate, so the payment can change. Some
          plans let you convert some or all of the balance to a fixed rate,
          which CFPB says is usually higher than the variable rate. If home
          value falls significantly, the lender might stop additional draws.
        </p>
      </section>

      <section id="compare" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Side by side</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-rule text-left font-mono text-xs text-ink-muted">
                <th className="py-3 pr-4 font-normal uppercase tracking-wider">Question</th>
                <th className="py-3 pr-4 font-normal uppercase tracking-wider">Home equity loan</th>
                <th className="py-3 font-normal uppercase tracking-wider">HELOC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              <tr className="align-top">
                <td className="py-4 pr-4 font-medium text-ink">How you receive money</td>
                <td className="py-4 pr-4 text-ink-soft">Lump sum</td>
                <td className="py-4 text-ink-soft">Draws up to a limit during the draw period</td>
              </tr>
              <tr className="align-top">
                <td className="py-4 pr-4 font-medium text-ink">Rate CFPB usually describes</td>
                <td className="py-4 pr-4 text-ink-soft">Fixed</td>
                <td className="py-4 text-ink-soft">Variable; some plans allow a fixed-rate conversion</td>
              </tr>
              <tr className="align-top">
                <td className="py-4 pr-4 font-medium text-ink">First mortgage</td>
                <td className="py-4 pr-4 text-ink-soft">Stays in place; this is usually a second lien</td>
                <td className="py-4 text-ink-soft">Stays in place; the line is a separate debt</td>
              </tr>
              <tr className="align-top">
                <td className="py-4 pr-4 font-medium text-ink">Main structural risk</td>
                <td className="py-4 pr-4 text-ink-soft">You owe the full lump sum from the start</td>
                <td className="py-4 text-ink-soft">Rate can change; unused credit can be frozen or reduced</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <InlineGuideCta
        guide={guide.slug}
        location="inline_payment_calculator"
        href="/tools/adu-payment-calculator"
        label="Model a payment with your own rate"
      >
        <p>
          If a lender later gives you a rate and a term, you can type those
          figures into the payment calculator. The calculator does not look up
          a rate.
        </p>
      </InlineGuideCta>

      <section id="adu" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Using either product for an ADU</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Both products look at the home you have now. They do not, by
          themselves, lend against an unfinished backyard unit. If today’s
          equity cannot cover the build, a renovation mortgage that uses
          after-completion value is a different conversation — see{" "}
          <Link href="/guides/adu-after-completion-value" className="text-sage-600 underline-grow">
            how after-completion value works
          </Link>
          .
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          A lump-sum loan can match a single construction contract. A line can
          match a draw schedule, but only while the line remains available.
          CFPB’s freeze warning matters on a long build.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          For the broader set of paths — cash-out refinance, renovation loan,
          construction loan, and cash — read{" "}
          <Link href="/guides/adu-financing" className="text-sage-600 underline-grow">
            how to finance an ADU
          </Link>
          . Size the project with the{" "}
          <Link href="/tools/adu-cost-calculator" className="text-sage-600 underline-grow">
            cost calculator
          </Link>{" "}
          or a city page such as{" "}
          <Link href="/los-angeles/adu-cost" className="text-sage-600 underline-grow">
            Los Angeles
          </Link>
          ,{" "}
          <Link href="/seattle/adu-cost" className="text-sage-600 underline-grow">
            Seattle
          </Link>
          , or{" "}
          <Link href="/austin/adu-cost" className="text-sage-600 underline-grow">
            Austin
          </Link>
          .
        </p>
      </section>

      <GuideSources
        sources={SOURCES}
        note={`Sources checked: ${FINANCING_CHECKED}. CFPB pages describe products in general. They are not a rate sheet.`}
      />

      <GuideBottomCta
        guide={guide.slug}
        heading="A loan conversation still needs a written scope."
        body="We match homeowners with ADU builders. We do not place loans or quote payments. Get a planning range, then a written project, before you borrow against the house."
      />
      <RelatedGuides current={guide.slug} />
      <GuideFaq items={FAQS} />
      <JsonLd data={articleJsonLd(guide)} />
      <JsonLd data={faqJsonLd} />
    </ContentPage>
  );
}
