import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aduverified.com";
const PAGE_PATH = "/san-jose/adu-cost";
const LAST_REVIEWED = "2026-12-23";

export const metadata: Metadata = {
  title: "How Much Does an ADU Cost in San Jose? (2026 Guide)",
  description:
    "Bay Area public ranges put a new detached ADU at $270K–$490K for 500–800 sqft. San Jose building fees, preapproved plans, impact-fee rules, timeline, and ROI — fully cited.",
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: "How Much Does an ADU Cost in San Jose? (2026 Guide)",
    description:
      "Detached ADUs $270K–$490K for 500–800 sqft in Bay Area public ranges. San Jose preapproved plans, fees, and ROI in 2026.",
    url: `${SITE_URL}${PAGE_PATH}`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "How much does it cost to build an ADU in San Jose in 2026?",
    a: "Bay Area public planning figures are the best sourced starting point for San Jose. The Alameda County ADU Resource Center uses $400–$550 per square foot for hard and soft costs combined. ABAG’s January 2025 work-group ranges put a new 500 sqft detached studio at $270,000–$340,000, a new 800 sqft one-bedroom at $390,000–$490,000, and a garage conversion at $236,000–$290,000. Those are regional planning ranges, not a bid for your lot.",
  },
  {
    q: "What is San Jose’s Preapproved ADU program?",
    a: "San Jose publishes a catalog of standard ADU plans that City staff have already reviewed for code compliance. Applicants still submit site-specific documents for location, utilities, and setbacks. If the site-specific package is accurate and complete, the City says permits may be issued the same day as the scheduled plan-review meeting. Same-day issuance requires a residentially zoned lot with an existing single-family home or duplex, and the lot cannot be in a geohazard, landslide, flood, or Wildland-Urban Interface area. Plan changes send the project through the standard ADU review path.",
  },
  {
    q: "Are ADU impact fees waived for smaller units in San Jose?",
    a: "Yes, under the City’s published rules. San Jose’s ADU FAQ and Bulletin #210 say school and parkland impact fees do not apply to ADUs of 750 square feet or less (the FAQ uses “less than 751 sq. ft.”). At 751 square feet or larger, those fees apply and must be paid before the building permit is issued. Parkland fees are measured by interior square footage. California HCD’s March 2026 handbook separately bars local impact fees on ADUs with 750 square feet of interior livable space or less, and notes that school districts may still levy fees on ADUs larger than 500 square feet — confirm the school-fee line with your district.",
  },
  {
    q: "How much are San Jose ADU building permit fees?",
    a: "The City’s FY 2026-27 Building Division Fee Schedule, effective August 10, 2026, lists flat ADU new/alteration fees. For 0–750 sqft: $422 permit issuance, $1,137 plan review, and $1,732 inspection ($3,291 combined). For 751–1,200 sqft: $633, $1,950, and $2,520 ($5,103 combined). Garage, basement, and attic conversions use the residential addition/alteration table instead. Construction taxes based on City valuation are collected at permit issuance on top of those building fees.",
  },
  {
    q: "How much rent can a 1-bedroom in San Jose get?",
    a: "Apartment List’s December 2026 San Jose rent report puts the citywide median 1-bedroom apartment rent at $2,731 per month and the median 2-bedroom at $3,240. That is an apartment median, not a survey of backyard ADU rents. Use it as a market reference, then check current listings and get a local rent opinion before you underwrite a project.",
  },
  {
    q: "What does a simple payback screen look like in San Jose?",
    a: "Using ABAG’s $390,000 low end for a new 800 sqft one-bedroom and Apartment List’s $2,731 median 1-bedroom rent, gross rent is $32,772 a year. $390,000 divided by $32,772 is about 11.9 years of gross rent. That screen ignores vacancy, taxes, insurance, maintenance, and financing. Replace both inputs with your bid and a rent you can support.",
  },
  {
    q: "How long does ADU permitting and construction take in San Jose?",
    a: "San Jose’s ADU FAQ says the first round of building review typically takes 20 business days unless the plans need additional review. Preapproved plans can qualify for same-day permit issuance when the site package is complete and the lot is eligible. State law requires the City to approve or deny a complete ADU application within 60 days. The Alameda County ADU Resource Center, a Bay Area public guide, says most ADU projects take 12–18 months end to end, with construction often 6–12 months.",
  },
  {
    q: "Can I get a loan or grant to build an ADU in San Jose?",
    a: "Home-equity loans, cash-out refinances, and construction or renovation loans are the usual paths; this page does not quote interest rates. CalHFA’s ADU Grant Program offered up to $40,000 for pre-development costs, but CalHFA posted on December 28, 2023 that the latest round of funding was fully allocated. Check CalHFA before you count on a grant.",
  },
  {
    q: "Do I need a contractor licensed in San Jose specifically?",
    a: "No — California uses a statewide contractor license from the Contractors State License Board (CSLB). For an ADU you typically want a CSLB-licensed General Building Contractor (Class B). Verify that the license is active at cslb.ca.gov before you sign.",
  },
];

const SOURCES: { label: string; url: string; note: string }[] = [
  {
    label: "City of San José — Accessory Dwelling Units",
    url: "https://www.sanjoseca.gov/business/development-services-permit-center/accessory-dwelling-units-adus",
    note: "Official ADU program hub, including JADU and tiny-home pointers.",
  },
  {
    label: "City of San José — Preapproved ADUs",
    url: "https://www.sanjoseca.gov/business/development-services-permit-center/accessory-dwelling-units-adus/preapproved-adus",
    note: "Preapproved plan catalog, same-day permit rules, and eligibility limits.",
  },
  {
    label: "City of San José — ADU FAQs",
    url: "https://www.sanjoseca.gov/business/development-services-permit-center/accessory-dwelling-units-adus/adu-faqs",
    note: "School and parkland fee thresholds, 20-business-day first review, PG&E meter rule, 30-day rental minimum.",
  },
  {
    label: "City of San José — ADU Plan Review & Permit Process",
    url: "https://www.sanjoseca.gov/business/development-services-permit-center/accessory-dwelling-units-adus/adu-plan-review-permit-process",
    note: "Submittal steps, ADU Ally contact, and issuance checklist.",
  },
  {
    label: "City of San José — FY 2026-27 Building Division Fee Schedule",
    url: "https://www.sanjoseca.gov/home/showpublisheddocument?id=26047",
    note: "ADU building fees effective August 10, 2026; R-3 valuation $175.92/sqft effective July 1, 2026.",
  },
  {
    label: "City of San José — Building Permit Fees",
    url: "https://www.sanjoseca.gov/buildingfees",
    note: "Fee estimator, current fee-schedule pointer, and links to parkland and school fees.",
  },
  {
    label: "City of San José — Development Construction Taxes",
    url: "https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/building-division/building-permit-fees/development-construction-taxes",
    note: "Residential construction-tax rates collected at permit issuance.",
  },
  {
    label: "City of San José — Bulletin #210 ADU Universal Checklist",
    url: "https://www.sanjoseca.gov/home/showdocument?id=39038",
    note: "City vs. state size standards and the 750/751 sqft impact-fee line. Updated September 16, 2026.",
  },
  {
    label: "City of San José — Parkland impact fees for ADUs",
    url: "https://www.sanjoseca.gov/home/showpublisheddocument/44072/637182239839470000",
    note: "Published ADU parkland fees by MLS zone, $1,700–$8,900, based on 2017/2018 adjustments.",
  },
  {
    label: "San José Unified School District — Developer Fee",
    url: "https://www.sjusd.org/about/fiscal/developer-fee",
    note: "Current SJUSD residential developer fee: $5.38 per square foot. Other San Jose districts set their own rates.",
  },
  {
    label: "California HCD — ADU Handbook (March 2026)",
    url: "https://www.hcd.ca.gov/building-standards/adu/handbook",
    note: "Statewide 60-day review, impact-fee limits, school-fee authority, and preapproved-plan posting rules.",
  },
  {
    label: "ABAG — ADU Work Group Session 4, Affordable ADUs (January 22, 2025)",
    url: "https://abag.ca.gov/sites/default/files/documents/2025-01/RHTA-ADU-Work-Group-Session-4-Affordable-ADUs.pdf",
    note: "Bay Area planning ranges by build type and the $400–$550 per square foot rule of thumb.",
  },
  {
    label: "Alameda County ADU Resource Center — Budget",
    url: "https://www.adu.acgov.org/budget",
    note: "Bay Area public placeholder of $400–$550 per square foot; typical 12–18 month project timeline.",
  },
  {
    label: "Alameda County ADU Resource Center — Construct",
    url: "https://www.adu.acgov.org/construct",
    note: "Construction often 6–12 months; JADU starting cost and kitchen/bath cost ranges.",
  },
  {
    label: "Apartment List — San Jose Rent Report (December 2026)",
    url: "https://www.apartmentlist.com/rent-report/ca/san-jose",
    note: "Citywide median 1-bedroom rent $2,731; median 2-bedroom $3,240.",
  },
  {
    label: "CalHFA — ADU Grant Program",
    url: "https://calhfa.ca.gov/adu/",
    note: "Grant of up to $40,000; latest funding round fully allocated as of December 28, 2023.",
  },
  {
    label: "Contractors State License Board (CSLB)",
    url: "https://www.cslb.ca.gov/",
    note: "License verification for any San Jose ADU builder.",
  },
];

export default function SanJoseAduCostPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How Much Does an ADU Cost in San Jose? (2026 Guide)",
    datePublished: LAST_REVIEWED,
    dateModified: LAST_REVIEWED,
    author: { "@type": "Organization", name: "ADUVerified", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "ADUVerified",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/opengraph-image` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${PAGE_PATH}` },
    description:
      "Bay Area public ranges put a new detached ADU at $270,000-$490,000 for 500-800 sqft. San Jose preapproved plans, building fees, impact-fee rules, timeline, and sourced rent data.",
  };

  return (
    <ContentPage
      kicker="San Jose · Cost guide"
      title={
        <>
          How much does an ADU cost in <em>San Jose?</em> (2026)
        </>
      }
      intro="Detached, garage conversion, and JADU — what public Bay Area sources say each path costs, what San Jose’s preapproved plan program changes, and which City fees apply in 2026."
      crumbs={[
        { label: "San Jose", href: PAGE_PATH },
        { label: "ADU cost", href: PAGE_PATH },
      ]}
      lastReviewed={LAST_REVIEWED}
    >
      <section
        aria-labelledby="quick-answer"
        className="border border-rule bg-paper-soft px-6 py-6 mb-12"
      >
        <h2 id="quick-answer" className="kicker text-terracotta-600 mb-3">
          Quick answer
        </h2>
        <p className="text-base text-ink leading-relaxed">
          Bay Area public ranges put a new detached ADU at{" "}
          <strong>$400–$550 per square foot</strong> all-in, or{" "}
          <strong>$270,000–$490,000</strong> for a 500- to 800-square-foot unit.
          Garage conversions run <strong>$236,000–$290,000</strong>. In San Jose,
          building fees for a new ADU up to 750 square feet total{" "}
          <strong>$3,291</strong> before construction taxes, and units of 750
          square feet or less skip school and parkland impact fees.
        </p>
      </section>

      <div className="mb-14 border-l-2 border-sage-600 pl-5">
        <p className="text-base text-ink-soft max-w-xl">
          Want real cost estimates for your specific San Jose lot? Share your
          project once and we&apos;ll connect you with up to three local ADU
          builders. Free, no obligation.
        </p>
        <Link
          href="/?state=ca#lead-form"
          className="mt-4 inline-flex items-center gap-3 bg-ink text-paper px-6 py-3 text-sm font-medium tracking-wide transition hover:bg-sage-700"
        >
          Get matched with up to 3 San Jose ADU builders
          <span aria-hidden>→</span>
        </Link>
      </div>

      <section className="mb-14">
        <h2 className="display-sm text-2xl text-ink mb-4">
          Cost breakdown by build type
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-6">
          San Jose does not publish a construction-cost survey. The table uses
          ABAG&apos;s January 22, 2025 Bay Area work-group ranges, which are
          planning figures for the region, not a San Jose bid. Alameda
          County&apos;s ADU Resource Center uses a similar all-in placeholder of
          $400–$550 per square foot. Hillside lots, long utility runs, and
          high-end finishes sit above these bands.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-rule text-left text-ink-muted font-mono text-xs">
                <th className="py-3 pr-4 font-normal uppercase tracking-wider">
                  Build type
                </th>
                <th className="py-3 pr-4 font-normal uppercase tracking-wider">
                  Typical size
                </th>
                <th className="py-3 pr-4 font-normal uppercase tracking-wider">
                  Total cost
                </th>
                <th className="py-3 font-normal uppercase tracking-wider">
                  Per sqft
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              <tr>
                <td className="py-4 pr-4 text-ink font-medium">
                  Detached ADU (studio)
                </td>
                <td className="py-4 pr-4 text-ink-soft">500 sqft</td>
                <td className="py-4 pr-4 text-ink-soft">$270K–$340K</td>
                <td className="py-4 text-ink-soft">$550–$670</td>
              </tr>
              <tr>
                <td className="py-4 pr-4 text-ink font-medium">
                  Detached ADU (1-bedroom)
                </td>
                <td className="py-4 pr-4 text-ink-soft">800 sqft</td>
                <td className="py-4 pr-4 text-ink-soft">$390K–$490K</td>
                <td className="py-4 text-ink-soft">$500–$600</td>
              </tr>
              <tr>
                <td className="py-4 pr-4 text-ink font-medium">
                  Garage conversion
                </td>
                <td className="py-4 pr-4 text-ink-soft">Varies</td>
                <td className="py-4 pr-4 text-ink-soft">$236K–$290K</td>
                <td className="py-4 text-ink-soft">$390–$480</td>
              </tr>
              <tr>
                <td className="py-4 pr-4 text-ink font-medium">
                  Unfinished-space conversion
                </td>
                <td className="py-4 pr-4 text-ink-soft">Varies</td>
                <td className="py-4 pr-4 text-ink-soft">$150K–$190K</td>
                <td className="py-4 text-ink-soft">$250–$300</td>
              </tr>
              <tr>
                <td className="py-4 pr-4 text-ink font-medium">
                  Junior ADU (JADU)
                </td>
                <td className="py-4 pr-4 text-ink-soft">≤500 sqft</td>
                <td className="py-4 pr-4 text-ink-soft">From $30K</td>
                <td className="py-4 text-ink-soft">Varies with existing space</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-ink-muted leading-relaxed max-w-prose">
          Alameda County says a simple interior JADU can start around $30,000
          and a large detached unit with high-end finishes on a hillside lot can
          exceed $400,000. No public source reviewed here published a separate
          San Jose attached-ADU or prefab price list, so those rows are omitted.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="display-sm text-2xl text-ink mb-4">
          San Jose&apos;s Preapproved ADU program
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          The City of San José runs a <strong>Preapproved ADU</strong> program:
          standard, non-site-specific construction plans that staff have already
          reviewed for code compliance. The City describes these plans as the
          fastest and lowest-cost permit process, with a dedicated review team
          for preapproved projects. You still submit a site plan showing the
          ADU location, utility connections, setbacks, and zoning fit.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          Same-day permit issuance is available when the site-specific package
          is accurate and complete. The lot must be zoned residential with an
          existing single-family home or duplex, and it must sit outside
          geohazard, landslide, flood, and Wildland-Urban Interface areas.
          Deferred structural items, clearances, or variances take longer.
          Modified plans leave the expedited path and go through standard ADU
          review. The City strongly recommends that the vendor or contractor
          pull the permit.
        </p>
        <p className="text-sm text-ink-muted leading-relaxed max-w-prose">
          The public catalog lists detached plans from about 476 to 1,188
          square feet. Confirm current vendors, sizes, and pricing on the
          City&apos;s Preapproved ADU page before you choose a plan. Questions
          go to the ADU Ally at adu.ally@sanjoseca.gov or 408-793-5302.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="display-sm text-2xl text-ink mb-4">
          Hard costs vs. soft costs
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-6">
          ABAG&apos;s January 2025 materials put design and permitting at about{" "}
          <strong>15% of project costs</strong>. Alameda County&apos;s
          construction page uses <strong>$425–$500 per square foot</strong> as a
          starting construction estimate and{" "}
          <strong>$450–$550 per square foot</strong> for total cost including
          design, permitting, and construction. The City fees below are San
          Jose&apos;s published amounts; they are not a full soft-cost budget.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="border border-rule bg-paper-soft px-5 py-5">
            <p className="kicker text-sage-600 mb-3">Hard costs</p>
            <ul className="space-y-2 text-sm text-ink-soft">
              <li>· Site prep, excavation, foundation</li>
              <li>· Framing, roof, exterior</li>
              <li>· Plumbing, electrical, HVAC</li>
              <li>· Insulation, drywall, paint</li>
              <li>· Cabinets, counters, appliances</li>
              <li>· Flooring, fixtures, finishes</li>
              <li>
                · Alameda County kitchen range: $25,000–$50,000; each bathroom
                $15,000–$25,000
              </li>
            </ul>
          </div>
          <div className="border border-rule bg-paper-soft px-5 py-5">
            <p className="kicker text-terracotta-600 mb-3">
              City fees and taxes (San Jose)
            </p>
            <ul className="space-y-2 text-sm text-ink-soft">
              <li>· New ADU 0–750 sqft building fees: $3,291</li>
              <li>· New ADU 751–1,200 sqft building fees: $5,103</li>
              <li>
                · Garage / basement / attic conversion 0–750 sqft: $3,080
                (addition/alteration table)
              </li>
              <li>
                · R-3 valuation for taxes: $175.92/sqft (effective July 1, 2026)
              </li>
              <li>· Building &amp; Structure Construction Tax: 1.54% of valuation</li>
              <li>· CRMP construction tax: 2.42% of valuation</li>
              <li>· Construction Tax (1-family): $150/unit</li>
              <li>· Residential Construction Tax (1-family): $180/unit</li>
              <li>· School fees: City says none under 751 sqft; SJUSD lists $5.38/sqft</li>
              <li>· Parkland (ADU 750 sqft or greater): $1,700–$8,900 by MLS zone</li>
            </ul>
          </div>
        </div>
        <p className="mt-6 text-sm text-ink-muted leading-relaxed max-w-prose">
          Modular ADU plan review is 10% lower and inspection is 20% lower on
          the City fee schedule. Garage conversions use the addition/alteration
          fee table, and residential remodeling valuation is 20% of the
          new-construction rate. Confirm the invoice with the Permit Center or
          the City&apos;s building-fee estimator before you treat any total as
          final. Extra process fees can include geological-hazard review, tree
          removal, fire variances, and grading.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="display-sm text-2xl text-ink mb-4">
          Size limits that change the fee math
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          San Jose lets you design under City standards or State standards, not
          a mix of both. Under City standards in Bulletin #210 (updated
          September 16, 2026), a detached ADU may be up to 1,000 sqft on lots of
          9,000 sqft or less and up to 1,200 sqft on larger lots. Under State
          standards, a new attached or detached ADU is capped at 800 sqft.
          JADUs max out at 500 sqft and sit inside the main house.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose">
          Staying at 750 sqft or less is the City&apos;s own fee-saving advice:
          school and parkland impact fees do not apply. Crossing 751 sqft brings
          those fees back, and the building-fee tier also steps up.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="display-sm text-2xl text-ink mb-4">
          Timeline — permit review and construction
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          San Jose says the first round of building review typically takes{" "}
          <strong>20 business days</strong> unless the plans need more review.
          Incomplete resubmittals add cycles. Preapproved plans can qualify for{" "}
          <strong>same-day permit issuance</strong> when the site package is
          complete and the lot is eligible. HCD&apos;s March 2026 handbook says
          a permitting agency must approve or deny a complete ADU application
          within <strong>60 days</strong>.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose">
          For the full project calendar, the Alameda County ADU Resource Center
          says planning often takes 1–3 months, construction often takes 6–12
          months, and most ADU projects take <strong>12–18 months</strong> end
          to end, with some running 24 months or more. Those are Bay Area
          public planning figures, not a San Jose permit guarantee.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="display-sm text-2xl text-ink mb-4">
          Rent and a payback screen
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          Apartment List&apos;s December 2026 San Jose report puts the citywide
          median <strong>1-bedroom apartment rent at $2,731/month</strong> and
          the median 2-bedroom at $3,240. The City requires ADU rentals to be
          at least 30 days. Apartment medians are a market reference; they are
          not a promise of ADU rent.
        </p>
        <div className="border border-rule bg-paper-soft px-6 py-5 my-6">
          <p className="kicker text-sage-600 mb-3">
            Gross-rent screen — ABAG 800 sqft low end
          </p>
          <ul className="space-y-1.5 text-sm text-ink-soft">
            <li>
              · Planning cost (ABAG 800 sqft new construction, low end):{" "}
              <span className="text-ink font-medium">$390,000</span>
            </li>
            <li>
              · Gross rent (Apartment List median 1BR @ $2,731/mo):{" "}
              <span className="text-ink font-medium">$32,772/yr</span>
            </li>
            <li>
              · Gross-rent payback ($390,000 ÷ $32,772):{" "}
              <span className="text-ink font-medium">~11.9 years</span>
            </li>
          </ul>
        </div>
        <p className="text-sm text-ink-muted leading-relaxed max-w-prose">
          This screen uses gross rent only. Vacancy, property-tax increase on
          the new unit, insurance, maintenance, and loan payments lengthen
          payback. The City says property taxes rise with the value of the ADU.
          No public source reviewed here published a San Jose ADU resale-value
          premium, so this page does not estimate one.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="display-sm text-2xl text-ink mb-4">
          How to lower the cost
        </h2>
        <ol className="space-y-5 max-w-prose">
          <li>
            <p className="text-ink font-medium">
              1. Use a San Jose preapproved plan
            </p>
            <p className="mt-1 text-sm text-ink-soft leading-relaxed">
              The City says preapproved plans enable the fastest and lowest-cost
              permit process, including same-day issuance on eligible lots.
            </p>
          </li>
          <li>
            <p className="text-ink font-medium">
              2. Stay at 750 sqft or less
            </p>
            <p className="mt-1 text-sm text-ink-soft leading-relaxed">
              San Jose&apos;s FAQ says ADUs under 751 sqft are not subject to
              parkland or school impact fees, and the building-fee tier is lower.
            </p>
          </li>
          <li>
            <p className="text-ink font-medium">3. Get at least three written bids</p>
            <p className="mt-1 text-sm text-ink-soft leading-relaxed">
              Alameda County&apos;s ADU guide tells homeowners to collect at
              least three bids and to compare the same scope.
            </p>
          </li>
          <li>
            <p className="text-ink font-medium">
              4. Price a conversion against new detached
            </p>
            <p className="mt-1 text-sm text-ink-soft leading-relaxed">
              ABAG&apos;s garage-conversion range ($236,000–$290,000) sits below
              its 800 sqft new-construction range. Alameda County notes that
              garage conversions are not always much cheaper once slab, sewer,
              and panel work show up.
            </p>
          </li>
        </ol>
      </section>

      <section className="mb-14">
        <h2 className="display-sm text-2xl text-ink mb-4">
          When San Jose ADU costs go up
        </h2>
        <ul className="space-y-3 max-w-prose">
          <li className="text-base text-ink-soft leading-relaxed">
            <strong className="text-ink">Hazard, flood, or WUI lots.</strong>{" "}
            Same-day preapproved permits are not available in geohazard,
            landslide, flood, or Wildland-Urban Interface areas. Soil reports
            may be required in geohazard or liquefaction areas.
          </li>
          <li className="text-base text-ink-soft leading-relaxed">
            <strong className="text-ink">Fire access and sprinklers.</strong> If
            any part of the ADU is more than 150 feet from the street curb along
            a 4-foot path, or more than 600 feet from a hydrant, a fire variance
            may be required. If the main house has sprinklers, the ADU must too.
          </li>
          <li className="text-base text-ink-soft leading-relaxed">
            <strong className="text-ink">Separate PG&amp;E meter.</strong> The
            City says PG&amp;E requires ADUs to have their own meter. JADUs do
            not. Confirm current requirements with PG&amp;E.
          </li>
          <li className="text-base text-ink-soft leading-relaxed">
            <strong className="text-ink">Units at 751 sqft or larger.</strong>{" "}
            School and parkland impact fees apply, and the higher building-fee
            tier applies. SJUSD&apos;s published residential developer fee is
            $5.38 per square foot; other districts set their own rates.
          </li>
          <li className="text-base text-ink-soft leading-relaxed">
            <strong className="text-ink">Parkland zone.</strong> The City&apos;s
            published ADU parkland map lists $1,700–$8,900 per unit by MLS
            district, based on 2017/2018 adjustments. Confirm the current
            amount for your address.
          </li>
        </ul>
      </section>

      <section className="mt-12 border-t border-rule pt-8">
        <p className="kicker text-terracotta-600 mb-4">Sources</p>
        <ul className="space-y-3">
          {SOURCES.map((s) => (
            <li key={s.url} className="text-sm text-ink-soft leading-relaxed">
              <a
                href={s.url}
                target="_blank"
                rel="noopener"
                className="text-sage-600 underline-grow font-medium"
              >
                {s.label} ↗
              </a>
              <span className="block text-ink-muted text-xs mt-1">{s.note}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 font-mono text-xs text-ink-muted">
          Last reviewed: {LAST_REVIEWED}. Cost ranges are public planning
          figures and shift with materials prices, labor markets, and lot
          conditions. Always verify with the official source and get written
          bids before making decisions.
        </p>
      </section>

      <div className="mt-14 border-t border-rule pt-10">
        <p className="display-sm text-2xl text-ink">
          Ready for real numbers on your San Jose lot?
        </p>
        <p className="mt-3 text-ink-soft max-w-xl">
          Share your project once and we&apos;ll connect you with up to three
          San Jose ADU builders who know City permitting and the preapproved
          plan program. Free, no obligation.
        </p>
        <Link
          href="/?state=ca#lead-form"
          className="mt-6 inline-flex items-center gap-3 bg-ink text-paper px-7 py-3 text-sm font-medium tracking-wide transition hover:bg-sage-700"
        >
          Get matched with up to 3 San Jose ADU builders
          <span aria-hidden>→</span>
        </Link>
        <p className="mt-6 text-sm text-ink-muted">
          See also our{" "}
          <Link
            href="/tools/adu-cost-calculator"
            className="text-sage-600 underline-grow"
          >
            free ADU cost calculator
          </Link>
          , the{" "}
          <Link
            href="/san-diego/adu-cost"
            className="text-sage-600 underline-grow"
          >
            San Diego ADU cost guide
          </Link>
          , the{" "}
          <Link
            href="/sacramento/adu-cost"
            className="text-sage-600 underline-grow"
          >
            Sacramento ADU cost guide
          </Link>
          , or the{" "}
          <Link href="/california" className="text-sage-600 underline-grow">
            California ADU guide
          </Link>
          .
        </p>
      </div>

      <section className="mt-14 border-t border-rule pt-10">
        <p className="kicker mb-4">Frequently asked</p>
        <h2 className="display-sm text-2xl text-ink mb-6">
          San Jose ADU cost — common questions
        </h2>
        <div className="divide-y divide-rule">
          {FAQS.map((f) => (
            <div key={f.q} className="py-6">
              <h3 className="display-sm text-lg text-ink">{f.q}</h3>
              <p className="mt-3 text-base text-ink-soft leading-relaxed max-w-prose">
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <JsonLd data={faqJsonLd} />
      <JsonLd data={articleJsonLd} />
    </ContentPage>
  );
}
