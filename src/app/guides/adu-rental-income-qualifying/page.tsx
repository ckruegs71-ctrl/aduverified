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

const guide = guideBySlug("adu-rental-income-qualifying");

export const metadata: Metadata = guideMetadata(guide);

const TITLE_CLASS = "display display-loose mt-3 text-[clamp(2rem,4.2vw,3.2rem)]";

const JUMP = [
  { href: "#short", label: "The short version" },
  { href: "#fannie", label: "Fannie Mae" },
  { href: "#freddie", label: "Freddie Mac" },
  { href: "#fha", label: "FHA" },
  { href: "#va", label: "VA" },
  { href: "#cashflow", label: "Qualifying is not cash flow" },
];

const FAQS = [
  {
    q: "Can I count rent from an ADU that is not built yet?",
    a: "It depends on the investor. Fannie Mae’s ADU rental-income limits refer to one existing ADU. Freddie Mac’s ADU FAQ says projected rent may be used only if rental payments will begin on or before the first mortgage payment due date. FHA Handbook 4000.1 says rental income may be considered when the property is or will be a one-unit dwelling with an ADU. Ask which guide the lender will actually use.",
  },
  {
    q: "Does a cash-out refinance let me count ADU rent?",
    a: "Fannie Mae limits ADU rental income to purchase or limited cash-out refinance transactions. Freddie Mac requires a purchase or no-cash-out refinance to use ADU rent on a 1-unit primary residence. FHA says ADU rental income cannot be used as effective income to qualify for a cash-out refinance.",
  },
  {
    q: "If a lender counts 75% of rent, is that my cash flow?",
    a: "No. The 75% figures in the Fannie Mae, Freddie Mac, and FHA sources below are qualifying calculations. Your cash flow still has to cover vacancy, taxes, insurance, maintenance, and the loan. Use the payment calculator with your own numbers.",
  },
];

const SOURCES = [
  {
    label: "Fannie Mae Selling Guide B3-3.8-01 — General rental income",
    url: "https://selling-guide.fanniemae.com/sel/b3-3.8-01/general-rental-income-information",
    note: "Rent from a one-unit principal residence generally cannot be used, with exceptions that include accessory units. Guide date September 2, 2026.",
  },
  {
    label: "Fannie Mae Selling Guide B3-3.8-02 — Rental income from the subject property",
    url: "https://selling-guide.fanniemae.com/sel/b3-3.8-02/rental-income-subject-property",
    note: "ADU limits: one existing ADU; purchase or limited cash-out only; qualifying ADU rent limited to 30% of total qualifying income. Purchase calculation uses 75% of gross rent.",
  },
  {
    label: "Fannie Mae Selling Guide B3-3.8-03 — Short-term rental income",
    url: "https://selling-guide.fanniemae.com/sel/b3-3.8-03/rental-income-subject-property-short-term-rental",
    note: "Short-term rental income cannot be derived from an ADU.",
  },
  {
    label: "Fannie Mae Selling Guide B2-3-04 — ADU eligibility",
    url: "https://selling-guide.fanniemae.com/sel/b2-3-04/special-property-eligibility-considerations",
    note: "Only one ADU on a one-unit dwelling. Points lenders to the rental-income rules.",
  },
  {
    label: "Freddie Mac Guide Section 5306.1 — Rental income",
    url: "https://guide.freddiemac.com/app/guide/section/5306.1",
    note: "ADU rent on a 1-unit primary residence: purchase or no-cash-out refinance; 75% of lease or market rent on a purchase; 30% of stable monthly income. Effective November 4, 2026.",
  },
  {
    label: "Freddie Mac ADU FAQ",
    url: "https://guide.freddiemac.com/app/guide/faqs_subcategory/3262",
    note: "Projected ADU rent may be used only if payments begin on or before the first mortgage payment due date. FAQ dated June 15, 2026.",
  },
  {
    label: "HUD Handbook 4000.1, Update 18",
    url: "https://www.hud.gov/sites/default/files/Housing/documents/40001-hsgh-Update-18.pdf",
    note: "Issued August 12, 2026. ADU rent may be considered when the property is or will be a one-unit with an ADU. No rental history: 75% of the lesser of appraiser rent or lease rent, capped at 30% of effective income. Cash-out refinance: ADU rent cannot be used. 203(k) no-history calculation uses 50%.",
  },
  {
    label: "HUD — Handbook 4000.1 information page",
    url: "https://www.hud.gov/hud-partners/single-family-handbook-4000-1",
    note: "HUD’s page for the current published handbook.",
  },
  {
    label: "VA — Lenders page",
    url: "https://www.benefits.va.gov/HOMELOANS/lenders.asp",
    note: "VA’s lender resource page. The current Lenders Handbook chapter on rental income could not be opened from this environment, so this page does not state a VA ADU rental-income rule.",
  },
];

export default function AduRentQualifyingPage() {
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
          Can future ADU rent count toward <em>qualifying?</em>
        </>
      }
      titleClassName={TITLE_CLASS}
      intro="Sometimes, and only under the investor guide the lender delivers under. Fannie Mae, Freddie Mac, and FHA publish different rules for existing units, unfinished units, and cash-out refinances. This page quotes those sources. It is not a promise that rent will count on your file."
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
          Rent you hope to collect is not automatically income. Fannie Mae
          allows rental income from one <strong>existing</strong> ADU, and only
          on a purchase or limited cash-out refinance. Freddie Mac allows ADU
          rent on a 1-unit primary residence for a purchase or no-cash-out
          refinance, and its FAQ limits projected rent to leases that start by
          the first mortgage payment. FHA allows ADU rent when the property is
          or will be a one-unit with an ADU, and bars that income on a cash-out
          refinance.
        </p>
      </GuideCallout>

      <GuideJumpLinks links={JUMP} />

      <section id="short" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Why the answer is usually “ask the guide”</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          A HELOC or a plain cash-out refinance is underwritten as a loan
          against the house and the borrower’s documented income. Agency and
          FHA guides then add narrow exceptions for ADU rent. Those exceptions
          have documentation, occupancy, and transaction-type limits. A
          portfolio lender can write a different rule. This page covers the
          published Fannie Mae, Freddie Mac, and FHA sources we opened.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Fannie Mae’s general rental-income section says rent from a one-unit
          principal residence generally cannot be used to qualify, with
          exceptions that include accessory units. The details live in the
          subject-property section.
        </p>
      </section>

      <section id="fannie" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Fannie Mae</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Selling Guide B3-3.8-02 lists a one-unit primary residence with an
          ADU as an eligible property type for subject-property rental income.
          For a purchase, the lender documents gross rent with Form 1007 or
          Form 1025, and a lease when one is being transferred. The purchase
          calculation multiplies monthly gross rent by 75% to get net rental
          income, then subtracts PITIA.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          The ADU limitations in that same section are stricter than the
          general rental-income table:
        </p>
        <ul className="mb-4 max-w-prose list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-soft">
          <li>Rental income is allowed from only one existing ADU.</li>
          <li>The transaction must be a purchase or a limited cash-out refinance.</li>
          <li>Qualifying rental income from the ADU is limited to 30% of total qualifying income.</li>
        </ul>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          “Existing” is the word that matters if the unit is still a drawing.
          Fannie Mae’s ADU eligibility section also says only one ADU is
          permitted on a one-unit parcel.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Short-term rental income is a separate section. Fannie Mae says
          short-term rental income cannot be derived from an ADU.
        </p>
      </section>

      <section id="freddie" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Freddie Mac</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Guide Section 5306.1 allows ADU rent on a subject 1-unit primary
          residence or a subject 1-unit investment property, if the ADU is
          legally conforming, legal nonconforming, or in a place with no
          zoning. Illegal zoning is not eligible for rental income.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          On a 1-unit primary residence, the mortgage must be a purchase or a
          no-cash-out refinance. On a purchase, the seller uses 75% of lease
          rent when a lease is available, or 75% of market rent from the ADU
          rental analysis when it is not. The analysis needs at least three
          comparable rentals, and at least one must be a rented ADU. Net rental
          income used for qualifying cannot exceed 30% of total stable monthly
          income. On a purchase, at least one qualifying borrower generally
          must complete landlord education unless an experience exception
          applies.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Freddie Mac’s ADU FAQ, dated June 15, 2026, says projected net rental
          income may be used only if rental payments will begin on or before
          the first mortgage payment due date. If the lease starts later
          because the ADU is still being built, the projected rent cannot be
          used. The FAQ is not a substitute for the Guide.
        </p>
      </section>

      <InlineGuideCta
        guide={guide.slug}
        location="inline_payment_calculator"
        href="/tools/adu-payment-calculator"
        label="Compare rent and a payment with your numbers"
      >
        <p>
          The calculator’s vacancy field is a cash-flow haircut you choose. It
          is not the 75% or 30% qualifying math in the guides above.
        </p>
      </InlineGuideCta>

      <section id="fha" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">FHA</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Handbook 4000.1 Update 18, issued August 12, 2026, says rental income
          from the subject property may be considered effective income when the
          property is or will be a one-unit dwelling with an ADU. If the
          borrower does not have a history of rental income from the subject
          since the previous tax filing, the mortgagee documents the appraisal
          and a comparable rent schedule, plus prospective leases if available.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          With limited or no rental history, FHA says to use 75% of the lesser
          of the appraiser’s fair market rent or the lease rent. ADU rental
          income used as effective income cannot exceed 30% of total monthly
          effective income. If rental income is used to qualify, the handbook
          requires reserves equal to two months’ PITI after closing for a
          one-unit property with an ADU.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          On a cash-out refinance, if the property is a one-unit with an ADU,
          ADU rental income cannot be used as effective income.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          In the handbook’s 203(k) section, if the property is a one-unit with
          an ADU and the borrower has no rental-income history from the subject
          since the previous tax filing, effective income is 50% of the lesser
          of appraiser rent or lease rent. That 203(k) figure is different from
          the 75% figure in the general underwriting section.
        </p>
      </section>

      <section id="va" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">VA</h2>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          VA’s lenders page points to the Lenders Handbook. We could not open
          the current handbook chapter on rental income from this environment,
          and the VA training materials we could open do not state an
          ADU-specific qualifying rule. This page therefore does not say
          whether VA will count ADU rent. Ask a VA lender which handbook
          section they are using.
        </p>
      </section>

      <section id="cashflow" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Qualifying is not cash flow</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Even when a guide lets a lender count part of the rent, the household
          still receives gross rent and still pays vacancy, repairs, insurance,
          and the new tax bill. The{" "}
          <Link href="/guides/garage-conversion-vs-detached-adu" className="text-sage-600 underline-grow">
            conversion guide
          </Link>{" "}
          has a homeowner payback formula. The{" "}
          <Link href="/tools/adu-payment-calculator" className="text-sage-600 underline-grow">
            payment calculator
          </Link>{" "}
          lets you test a payment against rent you enter.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Related reading:{" "}
          <Link href="/guides/adu-financing" className="text-sage-600 underline-grow">
            ways to pay for an ADU
          </Link>
          ,{" "}
          <Link href="/guides/adu-after-completion-value" className="text-sage-600 underline-grow">
            after-completion value
          </Link>
          , and city cost pages such as{" "}
          <Link href="/san-diego/adu-cost" className="text-sage-600 underline-grow">
            San Diego
          </Link>{" "}
          and{" "}
          <Link href="/phoenix/adu-cost" className="text-sage-600 underline-grow">
            Phoenix
          </Link>
          .
        </p>
      </section>

      <GuideSources
        sources={SOURCES}
        note={`Sources checked: ${FINANCING_CHECKED}. Investor guides change. Open the linked section and ask which version the lender will use.`}
      />

      <GuideBottomCta
        guide={guide.slug}
        heading="Rent counts only after the unit is real enough for the guide."
        body="We match homeowners with ADU builders. We do not underwrite loans or tell you that rent will qualify you."
      />
      <RelatedGuides current={guide.slug} />
      <GuideFaq items={FAQS} />
      <JsonLd data={articleJsonLd(guide)} />
      <JsonLd data={faqJsonLd} />
    </ContentPage>
  );
}
