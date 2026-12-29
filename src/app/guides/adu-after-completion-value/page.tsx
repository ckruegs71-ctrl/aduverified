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

const guide = guideBySlug("adu-after-completion-value");

export const metadata: Metadata = guideMetadata(guide);

const TITLE_CLASS = "display display-loose mt-3 text-[clamp(2rem,4.2vw,3.2rem)]";

const JUMP = [
  { href: "#two-values", label: "Two different values" },
  { href: "#homestyle", label: "Fannie Mae HomeStyle" },
  { href: "#choice", label: "Freddie Mac CHOICERenovation" },
  { href: "#fha", label: "FHA 203(k)" },
  { href: "#appraisal", label: "How the ADU is appraised" },
];

const FAQS = [
  {
    q: "Does after-completion value mean the lender will lend the full construction cost?",
    a: "No. Fannie Mae and Freddie Mac both cap renovation cost relative to as-completed value, and the loan still has to fit the applicable loan-to-value limits. If the bid is higher than the value the appraisal supports, the difference is not automatically financed.",
  },
  {
    q: "Must the ADU add as much value as it costs?",
    a: "Fannie Mae’s HomeStyle FAQ says Fannie Mae does not require that the improvements add value. The as-completed appraisal reflects any contributory value of the renovation. Cost and value remain different numbers.",
  },
  {
    q: "Can a HELOC use after-completion value?",
    a: "A standard home-equity line is sized from current equity. CFPB describes equity as current worth minus the existing mortgage. After-completion value is a renovation-mortgage concept in the Fannie Mae and Freddie Mac guides cited below.",
  },
];

const SOURCES = [
  {
    label: "Fannie Mae Selling Guide B5-3.2-02 — HomeStyle loan and borrower eligibility",
    url: "https://selling-guide.fanniemae.com/sel/b5-3.2-02/homestyle-renovation-mortgages-loan-and-borrower-eligibility",
    note: "Refinance LTV uses as-completed appraised value. Renovation-cost caps are stated as 75% of as-completed value on a refinance, with a separate manufactured-home cap. Guide date December 10, 2025.",
  },
  {
    label: "Fannie Mae — HomeStyle Renovation FAQs",
    url: "https://singlefamily.fanniemae.com/learning-center/originating-and-underwriting/faqs-homestyle-renovation",
    note: "A detached accessory unit can be financed when guide rules are met. As-completed value reflects contributory value. Improvements are not required to add value.",
  },
  {
    label: "Fannie Mae Selling Guide B5-3.2-01 — HomeStyle Renovation mortgages",
    url: "https://selling-guide.fanniemae.com/sel/b5-3.2-01/homestyle-renovation-mortgages",
    note: "Accessory units are an example of an eligible improvement. The lender must keep the as-completed appraisal in the file.",
  },
  {
    label: "Freddie Mac Guide Section 4607.4 — CHOICERenovation eligibility",
    url: "https://guide.freddiemac.com/app/guide/section/4607.4",
    note: "On a no-cash-out refinance, value is the as-completed appraised value. Effective February 5, 2025.",
  },
  {
    label: "Freddie Mac — CHOICERenovation FAQ",
    url: "https://sf.freddiemac.com/faqs/choicerenovation-faq",
    note: "As-completed value includes land. Freddie Mac allows addition or renovation of ADUs. FAQ dated March 27, 2025. The FAQ is not a substitute for the Guide.",
  },
  {
    label: "Fannie Mae Selling Guide B4-1.3-05 — Improvements and ADUs",
    url: "https://selling-guide.fanniemae.com/sel/b4-1.3-05/improvements-section-appraisal-report",
    note: "ADU living area is generally reported separately. The appraiser must analyze the ADU’s effect on value or marketability.",
  },
  {
    label: "Freddie Mac ADU FAQ",
    url: "https://guide.freddiemac.com/app/guide/faqs_subcategory/3262",
    note: "The appraiser must conclude whether an adjustment for the ADU is supported. Ignoring the ADU for lack of comparable sales is not acceptable.",
  },
  {
    label: "HUD — 203(k) Rehabilitation Mortgage Insurance Program",
    url: "https://www.hud.gov/hud-partners/single-family-mortgage-programs-203k",
    note: "One insured loan can cover purchase or refinance plus rehabilitation. Single-family homes with eligible ADUs are listed as a property type.",
  },
  {
    label: "HUD — 203(k) program types",
    url: "https://www.hud.gov/hud-partners/single-family-203k",
    note: "Limited 203(k) is described as financing up to $75,000 for repair or improvement. Standard 203(k) requires rehabilitation of at least $5,000.",
  },
];

export default function AfterCompletionValuePage() {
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
          After-completion value: what an as-completed appraisal actually{" "}
          <em>does</em>
        </>
      }
      titleClassName={TITLE_CLASS}
      intro="Some renovation mortgages size the loan from the property as it should be when the work is finished. That is not the same as today’s value, and it is not the same as the contractor’s bid."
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
          As-is value is the property today. As-completed, or after-completion,
          value is an appraisal of the property after the planned work. Fannie
          Mae HomeStyle and Freddie Mac CHOICERenovation use as-completed value
          in specific loan-to-value calculations. A HELOC or a standard
          cash-out refinance generally looks at the home as it stands now.
        </p>
      </GuideCallout>

      <GuideJumpLinks links={JUMP} />

      <section id="two-values" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Two different values</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          If you borrow against equity, the lender starts from what the house
          is worth before the ADU exists. If you use a renovation mortgage, the
          investor guide may allow the appraisal to assume the permitted work
          is finished. The gap between those two opinions is why some owners
          who are equity-tight still look at renovation products.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          After-completion value is still an opinion of market value. It is not
          a reimbursement of cost. An appraiser can conclude that a new ADU
          adds less value than the bid, or, in a thin market, that the market
          shows little reaction. Freddie Mac’s ADU FAQ says the appraiser must
          still document that analysis.
        </p>
      </section>

      <section id="homestyle" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Fannie Mae HomeStyle Renovation</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Fannie Mae’s HomeStyle guide lets a borrower purchase or refinance
          and include renovation funds in the loan. Accessory units are listed
          as an example of an acceptable structure when local zoning and the
          ADU rules in the Selling Guide are met. Fannie Mae’s HomeStyle FAQ
          says a detached accessory unit may be financed when those rules are
          met.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          On a refinance, Fannie Mae says the loan-to-value ratio is the
          original loan amount divided by the as-completed appraised value. On
          a purchase, it is the loan amount divided by the lesser of
          as-completed value or the purchase price plus renovation costs.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Renovation cost is also capped. On a refinance, Fannie Mae says the
          cost of renovations must not exceed 75% of the as-completed appraised
          value. Manufactured homes have a 50% cap. The HomeStyle FAQ repeats
          those caps for a manufactured-home ADU. Read the current guide
          section before you treat a percentage as permanent.
        </p>
      </section>

      <section id="choice" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Freddie Mac CHOICERenovation</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Freddie Mac Guide Section 4607.4 says a CHOICERenovation mortgage
          must be a purchase or a no-cash-out refinance. On a no-cash-out
          refinance, the value used for LTV is the as-completed appraised
          value. On a purchase, value is the lesser of purchase price plus
          renovation costs, or as-completed appraised value. Proceeds may not
          be disbursed as cash out to the borrower.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Freddie Mac’s CHOICERenovation FAQ says as-completed value includes
          land, and that Freddie Mac allows the addition or renovation of ADUs.
          The FAQ is guidance for sellers; the Guide controls. Freddie Mac’s
          ADU page also says borrowers can use CHOICERenovation to add a new
          ADU or renovate an existing one.
        </p>
      </section>

      <InlineGuideCta
        guide={guide.slug}
        location="inline_cost_calculator"
        href="/tools/adu-cost-calculator"
        label="Estimate a planning cost first"
      >
        <p>
          After-completion value only matters next to a real scope. Use the
          cost calculator or a city cost page for a planning range, then
          remember that the appraisal can land somewhere else.
        </p>
      </InlineGuideCta>

      <section id="fha" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">FHA 203(k)</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          HUD describes Section 203(k) as insurance on one mortgage that covers
          purchase or refinance plus rehabilitation. A portion of proceeds pays
          off the existing mortgage on a refinance; the rest is held in escrow
          and released as work is completed. HUD lists single-family homes with
          eligible accessory dwelling units as an acceptable property type.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          HUD’s program-types page describes the Limited 203(k) as financing up
          to $75,000 for repair, improvement, or upgrade, including minor
          remodeling and non-structural work. The Standard 203(k) is for major
          rehabilitation; HUD says rehabilitation cost must be at least $5,000
          and the property value must still fall within the FHA mortgage limit
          for the area. A ground-up detached ADU is not automatically a Limited
          203(k) project. Confirm the current HUD pages and the lender’s
          reading of Handbook 4000.1.
        </p>
      </section>

      <section id="appraisal" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">How the ADU shows up on the appraisal</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Fannie Mae says ADU living area generally should not be folded into
          the primary dwelling’s above-grade square footage. It is reported and
          adjusted on a separate line, unless the ADU is inside the primary
          dwelling with interior access and above grade. The appraiser must
          describe the ADU and analyze its effect on value or marketability.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Fannie Mae also says the appraiser decides whether the property is a
          one-unit home with an ADU or a two- to four-unit property, using
          characteristics such as separate meters, a unique postal address, and
          whether the unit can legally be rented. That classification changes
          the loan, not just the form.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          For the product comparison that sits above this page, read{" "}
          <Link href="/guides/adu-financing" className="text-sage-600 underline-grow">
            how to finance an ADU
          </Link>
          . For whether rent from the finished unit can count in qualifying,
          read{" "}
          <Link href="/guides/adu-rental-income-qualifying" className="text-sage-600 underline-grow">
            ADU rent and qualifying
          </Link>
          . Local cost context lives on pages such as{" "}
          <Link href="/portland/adu-cost" className="text-sage-600 underline-grow">
            Portland
          </Link>{" "}
          and{" "}
          <Link href="/san-jose/adu-cost" className="text-sage-600 underline-grow">
            San Jose
          </Link>
          .
        </p>
      </section>

      <GuideSources
        sources={SOURCES}
        note={`Sources checked: ${FINANCING_CHECKED}. Guide percentages and dollar caps can change. Open the linked section before you rely on a figure.`}
      />

      <GuideBottomCta
        guide={guide.slug}
        heading="An appraisal prices a finished, legal unit."
        body="We match homeowners with ADU builders so the scope an appraiser and a lender will read is a written project. We do not order appraisals or place loans."
      />
      <RelatedGuides current={guide.slug} />
      <GuideFaq items={FAQS} />
      <JsonLd data={articleJsonLd(guide)} />
      <JsonLd data={faqJsonLd} />
    </ContentPage>
  );
}
