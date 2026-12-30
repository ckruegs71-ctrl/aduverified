import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { GuideOptInCard } from "@/components/GuideOptInCard";
import { JsonLd } from "@/components/JsonLd";
import { STATES } from "@/lib/states";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aduverified.com";
const PAGE_PATH = "/arizona";
const LAST_REVIEWED = "2026-12-30";
const TITLE = "Arizona ADU laws, permits and requirements (2026)";
const DESCRIPTION =
  "Arizona ADU laws, permits, and requirements for 2026: HB 2720, the 75,000-person city rule, parking and setbacks, permit steps, and official city pages.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: "article",
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}${PAGE_PATH}`,
    publishedTime: LAST_REVIEWED,
    modifiedTime: LAST_REVIEWED,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

const QUICK_ANSWER =
  "Yes, on many lots. Arizona requires cities with more than 75,000 residents, and all counties, to allow at least one attached and one detached ADU where a single-family home is allowed. Smaller cities set their own rules. Airport-area, tribal, and HOA limits can still block a project, so check your city or county planning page before you design.";

const FAQS: { q: string; a: string }[] = [
  {
    q: "Can I build an ADU on my property in Arizona?",
    a: "Often yes, if the lot allows a single-family home and you are in a city with more than 75,000 people or in unincorporated county land. A.R.S. § 9-461.18 requires those cities to allow at least one attached and one detached accessory dwelling unit as a permitted use. A.R.S. § 11-810.01 sets a similar duty for counties. Smaller cities, HOA covenants, tribal land, and some airport areas can still limit or block an ADU.",
  },
  {
    q: "What does Arizona HB 2720 require?",
    a: "HB 2720 (2024) added A.R.S. § 9-461.18. Covered cities must allow at least one attached and one detached ADU on lots where a single-family dwelling is allowed, and must allow an ADU of 75 percent of the home's gross floor area or 1,000 square feet, whichever is less. The city may not require extra ADU parking, a family or employment relationship between occupants, matching exterior design, or rear or side setbacks greater than five feet. Cities that missed the January 1, 2025 adoption deadline must allow ADUs on residentially zoned lots without limits.",
  },
  {
    q: "Which Arizona cities must allow ADUs?",
    a: "A.R.S. § 9-461.18 applies to a municipality with a population of more than 75,000 persons. Confirm your city's current population and ordinance with that city. Cities at or under that threshold are not covered by this section. County rules in A.R.S. § 11-810.01 apply in unincorporated county territory, not inside city limits.",
  },
  {
    q: "Do I need an ADU building permit in Arizona?",
    a: "Yes. State law sets zoning limits for covered cities and counties. It does not replace a local building permit. Mesa's ADU page says a building permit is required. Chandler's detached-buildings chart says a building permit is needed for an ADU. Glendale requires Zoning Clearance approval before building permits are submitted. Check the permit counter for the city or county that covers your lot.",
  },
  {
    q: "Can an Arizona city require extra parking or owner-occupancy for an ADU?",
    a: "Covered cities and counties may not require additional parking for an ADU, or a fee instead of that parking. They also may not require a familial, marital, employment, or other preexisting relationship between the occupant of the house and the occupant of the ADU, and they may not prohibit long-term rental of either unit. Separately, A.R.S. § 9-500.39 lets a city require the owner to live on the property if the ADU is used as a vacation or short-term rental and final approval was issued on or after September 14, 2024.",
  },
  {
    q: "How much does it cost to build an ADU in Arizona or Phoenix?",
    a: "This page does not publish a statewide construction price. For Phoenix casita and ADU planning ranges, use the Phoenix ADU cost guide. For a first-pass estimate by state, size, and finish, use the ADU cost calculator. Then get written quotes for your lot.",
  },
  {
    q: "How do I build an ADU in Arizona?",
    a: "Confirm the city or county that covers the lot, read that office's ADU page, check HOA covenants, then follow the local permit path. Typical steps are a zoning or site check, a building-permit submittal with a site plan and construction drawings, inspections during construction, and final approval before the unit is occupied. Size, height, utilities, and extra reviews still come from the local code.",
  },
];

const CITY_RULES: { name: string; href: string; note: string }[] = [
  {
    name: "Phoenix",
    href: "https://www.phoenix.gov/administration/departments/pdd/residential-building/accessory-dwelling-units.html",
    note: "City of Phoenix ADU page. The city says two ADUs are permitted on a lot with no more than one single-family detached primary dwelling, and a third may be permitted in some cases. Standard-plan designs were still marked in review when this page was checked.",
  },
  {
    name: "Tucson",
    href: "https://casitas-in-tucson-cotgis.hub.arcgis.com/pages/new-casita",
    note: "City of Tucson casita regulations, updated for the November 21, 2024 code change. Two casitas on a parcel with one existing family dwelling; no extra parking; 5-foot rear and side setbacks.",
  },
  {
    name: "Mesa",
    href: "https://www.mesaaz.gov/Business-Development/Development-Services/Planning/Current-Planning/Accessory-Dwelling-Units",
    note: "City of Mesa ADU page. One attached and one detached ADU on a lot with an existing single residence; 1,000 square feet or 75 percent of habitable floor area, whichever is less; building permit required.",
  },
  {
    name: "Scottsdale",
    href: "https://www.scottsdaleaz.gov/codes-and-ordinances/accessory-dwelling-units",
    note: "City of Scottsdale ADU page. Ordinance 4687, adopted September 30, 2025. Pre-application, administrative review, then permit review.",
  },
  {
    name: "Tempe",
    href: "https://www.tempe.gov/government/community-development/planning/accessory-dwelling-units-adus",
    note: "City of Tempe ADU page. One attached and one detached ADU where zoning allows a single-family dwelling and a single-family home is present.",
  },
  {
    name: "Glendale",
    href: "https://www.glendaleaz.gov/Business/Planning-Zoning/FAQ",
    note: "City of Glendale Planning FAQ. One attached and one detached ADU per single-family lot; Zoning Clearance required before building permits.",
  },
  {
    name: "Gilbert",
    href: "https://www.gilbertaz.gov/departments/development-services/planning/land-development-code",
    note: "Town of Gilbert Land Development Code, including Section 5.2.3 on accessory dwelling units. Permit checklists are on the town permits page.",
  },
  {
    name: "Chandler",
    href: "https://www.chandleraz.gov/sites/default/files/departments/development-services/City-of-Chandler-Detached-Buildings-Structures-Chart-January-2025.pdf",
    note: "City of Chandler detached buildings and structures chart (revised January 1, 2025), including ADU size, setbacks, and the building-permit requirement.",
  },
];

const SOURCES: { label: string; url: string; note: string }[] = [
  {
    label: "A.R.S. § 9-461.18 — Accessory dwelling units",
    url: "https://www.azleg.gov/ars/9/00461-18.htm",
    note: "Current municipal ADU statute: 75,000-person threshold, unit counts, size, parking, setbacks, rental, and exclusions. Checked December 30, 2026.",
  },
  {
    label: "HB 2720 (2024), Chapter 196 — azleg.gov",
    url: "https://www.azleg.gov/legtext/56leg/2r/laws/0196.htm",
    note: "Chaptered text of the 2024 municipal ADU law. Approved by the governor May 21, 2024.",
  },
  {
    label: "HB 2928 (2025), Chapter 217 — azleg.gov",
    url: "https://www.azleg.gov/legtext/57leg/1r/laws/0217.htm",
    note: "2025 amendment: county ADU rules, airport-noise exclusion, and related short-term-rental language. Approved May 23, 2025.",
  },
  {
    label: "A.R.S. § 11-810.01 — County accessory dwelling units",
    url: "https://www.azleg.gov/ars/11/00810-01.htm",
    note: "County ADU duty, including the January 1, 2026 adoption deadline.",
  },
  {
    label: "A.R.S. § 9-500.39 — Vacation and short-term rentals",
    url: "https://www.azleg.gov/ars/9/00500-39.htm",
    note: "City authority to require owner residency when an ADU approved on or after September 14, 2024 is used as a short-term rental.",
  },
  {
    label: "A.R.S. § 9-463.05 — Development fees",
    url: "https://www.azleg.gov/ars/9/00463-05.htm",
    note: "Current ADU development-fee limits in subsection U, added by HB 2946 (2026).",
  },
  {
    label: "HB 2946 (2026), Chapter 121 — azleg.gov",
    url: "https://www.azleg.gov/legtext/57leg/2R/laws/0121.htm",
    note: "Chaptered development-fee bill. Approved June 4, 2026. The 2026 session's general effective date is September 12, 2026.",
  },
  {
    label: "City of Phoenix — Accessory Dwelling Units",
    url: "https://www.phoenix.gov/administration/departments/pdd/residential-building/accessory-dwelling-units.html",
    note: "Official Phoenix ADU page, including the standard-plan library status.",
  },
  {
    label: "City of Phoenix — ADU beginner's guide",
    url: "https://www.phoenix.gov/content/dam/phoenix/pddsite/documents/residential-building/beginners-guide-adus.pdf",
    note: "Phoenix eligibility, size, setback, and short-term-rental notes.",
  },
  {
    label: "City of Tucson — Casita regulations",
    url: "https://casitas-in-tucson-cotgis.hub.arcgis.com/pages/new-casita",
    note: "Tucson casita rules after the November 21, 2024 Unified Development Code amendment.",
  },
  {
    label: "City of Mesa — Accessory Dwelling Units",
    url: "https://www.mesaaz.gov/Business-Development/Development-Services/Planning/Current-Planning/Accessory-Dwelling-Units",
    note: "Mesa ADU FAQ, including the building-permit requirement and HOA note.",
  },
  {
    label: "City of Scottsdale — Accessory Dwelling Units",
    url: "https://www.scottsdaleaz.gov/codes-and-ordinances/accessory-dwelling-units",
    note: "Scottsdale ADU standards and the four-step application process. Page last updated May 21, 2026.",
  },
  {
    label: "City of Tempe — Accessory Dwelling Units",
    url: "https://www.tempe.gov/government/community-development/planning/accessory-dwelling-units-adus",
    note: "Tempe ADU FAQ, including parking, design-match, and short-term-rental notes.",
  },
  {
    label: "City of Glendale — Planning FAQ",
    url: "https://www.glendaleaz.gov/Business/Planning-Zoning/FAQ",
    note: "Glendale ADU definition, unit counts, parking, setbacks, and Zoning Clearance.",
  },
  {
    label: "City of Glendale — Permit-Ready Plans",
    url: "https://www.glendaleaz.gov/Business/Planning-Zoning/Glendale-Permit-Ready-Plans",
    note: "Glendale permit-ready ADU floor plans. Site-plan review, permit fees, inspections, and a certificate of occupancy still apply.",
  },
  {
    label: "Town of Gilbert — Land Development Code",
    url: "https://www.gilbertaz.gov/departments/development-services/planning/land-development-code",
    note: "Gilbert code page. The codified LDC lists a latest revision of June 10, 2026.",
  },
  {
    label: "Town of Gilbert — Permits, Applications and Checklists",
    url: "https://www.gilbertaz.gov/departments/development-services/plan-review-inspection/permits-applications",
    note: "Gilbert permit checklists and the Accessory Dwelling Unit Guide listing.",
  },
  {
    label: "City of Chandler — Detached buildings chart",
    url: "https://www.chandleraz.gov/sites/default/files/departments/development-services/City-of-Chandler-Detached-Buildings-Structures-Chart-January-2025.pdf",
    note: "Chandler ADU size, setbacks, and building-permit line, revised January 1, 2025.",
  },
];

export default function ArizonaAduPage() {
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
    headline: TITLE,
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
    description: DESCRIPTION,
  };

  return (
    <ContentPage
      kicker="Arizona · AZ"
      title={
        <>
          Arizona ADU laws, permits and <em>requirements</em>
        </>
      }
      intro="Plain-English notes on Arizona accessory dwelling unit rules, city permit steps, and where to read the official local pages. Casitas and guest houses are common local names for the same kind of unit."
      crumbs={[{ label: "Arizona", href: PAGE_PATH }]}
      lastReviewed="Dec 2026"
    >
      <section
        aria-labelledby="quick-answer"
        className="border border-rule bg-paper-soft px-6 py-6 mb-12"
      >
        <h2 id="quick-answer" className="kicker text-terracotta-600 mb-3">
          Can I build an ADU on my property in Arizona?
        </h2>
        <p className="text-base text-ink leading-relaxed">{QUICK_ANSWER}</p>
      </section>

      <section className="mb-12 border border-rule bg-paper-card px-6 py-6">
        <p className="kicker text-terracotta-600 mb-3">Next steps</p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose">
          If you are pricing a casita, start with Phoenix cost ranges or the
          calculator. If you want builder quotes, use the same lead form the
          rest of the site uses.
        </p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
          <Link
            href="/phoenix/adu-cost"
            className="text-sm font-medium text-sage-600 underline-grow"
          >
            Casita and ADU cost in Phoenix
          </Link>
          <Link
            href="/tools/adu-cost-calculator"
            className="text-sm font-medium text-sage-600 underline-grow"
          >
            ADU cost calculator
          </Link>
          <Link
            href="/guides"
            className="text-sm font-medium text-sage-600 underline-grow"
          >
            Free homeowner ADU guide
          </Link>
          <Link
            href="/?state=az#lead-form"
            className="text-sm font-medium text-sage-600 underline-grow"
          >
            Get matched with Arizona builders
          </Link>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="display-sm text-xl text-ink mb-3">
          Arizona state law: HB 2720 and later changes
        </h2>
        <div className="space-y-4 text-base text-ink-soft leading-relaxed max-w-prose">
          <p>
            Arizona now has a statewide ADU statute for larger cities.{" "}
            <a
              href="https://www.azleg.gov/legtext/56leg/2r/laws/0196.htm"
              target="_blank"
              rel="noopener"
              className="text-sage-600 underline-grow"
            >
              House Bill 2720
            </a>
            , approved May 21, 2024, added{" "}
            <a
              href="https://www.azleg.gov/ars/9/00461-18.htm"
              target="_blank"
              rel="noopener"
              className="text-sage-600 underline-grow"
            >
              A.R.S. § 9-461.18
            </a>
            . The current statute applies to a municipality with a population of
            more than 75,000 persons.
          </p>
          <p>
            A covered city must adopt regulations that allow, on any lot or
            parcel where a single-family dwelling is allowed: at least one
            attached and one detached ADU as a permitted use; a minimum of one
            additional detached ADU on a lot of one acre or more if at least one
            ADU on the lot is a restricted-affordable dwelling unit; and an ADU
            that is 75 percent of the gross floor area of the single-family
            dwelling or 1,000 square feet, whichever is less. Gross floor area
            means interior habitable area. A restricted-affordable unit is
            rented to households earning up to 80 percent of area median income.
          </p>
          <p>
            The same section bars a covered city from requiring extra parking
            for an ADU or a fee instead of parking; requiring a familial,
            marital, employment, or other preexisting relationship between
            occupants; requiring the ADU to match the house exterior; setting
            ADU height, setback, lot-size, coverage, or frontage rules that are
            stricter than those for single-family dwellings in the same zone; or
            setting rear or side setbacks more than five feet from the property
            line. The city also may not prohibit long-term rental of the house
            or the ADU. Long-term rental means a lease of 90 days or longer, or
            a month-to-month tenancy.
          </p>
          <p>
            If a covered city failed to adopt the required regulations on or
            before January 1, 2025, ADUs must be allowed on all residentially
            zoned lots in that city without limits. The section does not apply
            to tribal land, land in the vicinity of a military airport or
            ancillary military facility, or land near specified airports with a
            noise level greater than 65 decibels. Building codes, fire codes,
            and public-health rules still apply, except a city may not require
            a commercial building code or a fire sprinkler for the ADU.
          </p>
          <p>
            <a
              href="https://www.azleg.gov/legtext/57leg/1r/laws/0217.htm"
              target="_blank"
              rel="noopener"
              className="text-sage-600 underline-grow"
            >
              House Bill 2928
            </a>
            , approved May 23, 2025, amended the municipal statute and added{" "}
            <a
              href="https://www.azleg.gov/ars/11/00810-01.htm"
              target="_blank"
              rel="noopener"
              className="text-sage-600 underline-grow"
            >
              A.R.S. § 11-810.01
            </a>{" "}
            for counties. A county must allow at least one attached and one
            detached ADU where a single-family dwelling is allowed. If a county
            failed to adopt those regulations on or before January 1, 2026, ADUs
            must be allowed on residentially zoned county lots without limits.
          </p>
          <p>
            Owner-occupancy is not a blanket statewide ban. Covered cities and
            counties may not require a family or employment relationship
            between the house and the ADU. For short-term rentals,{" "}
            <a
              href="https://www.azleg.gov/ars/9/00500-39.htm"
              target="_blank"
              rel="noopener"
              className="text-sage-600 underline-grow"
            >
              A.R.S. § 9-500.39
            </a>{" "}
            lets a city require the owner to reside on the property if the lot
            contains an ADU and final approval for that ADU was issued on or
            after September 14, 2024.
          </p>
          <p>
            In 2026,{" "}
            <a
              href="https://www.azleg.gov/legtext/57leg/2R/laws/0121.htm"
              target="_blank"
              rel="noopener"
              className="text-sage-600 underline-grow"
            >
              House Bill 2946
            </a>{" "}
            amended{" "}
            <a
              href="https://www.azleg.gov/ars/9/00463-05.htm"
              target="_blank"
              rel="noopener"
              className="text-sage-600 underline-grow"
            >
              A.R.S. § 9-463.05
            </a>
            . A city&apos;s water and wastewater development fees for an ADU may
            not exceed the incremental increase in demand caused by that ADU.
            Other ADU development fees may not exceed the lesser of 25 percent
            of the total development fees or the proportionate share of those
            fees for a single-family home. Confirm the fee schedule with the
            city that will issue the permit.
          </p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="display-sm text-xl text-ink mb-3">
          Typical city ADU permit steps
        </h2>
        <div className="space-y-4 text-base text-ink-soft leading-relaxed max-w-prose">
          <p>
            Arizona does not run a single statewide ADU permit counter. The
            city or county that covers the lot issues the building permit.
            These steps follow the official pages linked below. Your
            jurisdiction may add a historic, hillside, floodplain, or HOA
            review.
          </p>
          <ol className="list-decimal space-y-3 pl-5">
            <li>
              Confirm the jurisdiction and zoning. Phoenix directs homeowners
              to My Community Map for the zoning district. Tucson points
              applicants to Map Tucson and Property Research Online.
            </li>
            <li>
              Read the local ADU page and check HOA covenants. Phoenix, Mesa,
              and Tempe all tell owners that HOA rules can be separate from
              city zoning.
            </li>
            <li>
              Complete any required pre-check. Glendale requires Zoning
              Clearance approval before building permits. Scottsdale starts
              with a pre-application, then a pre-application meeting, then
              administrative review, then permit review.
            </li>
            <li>
              Submit the building permit with a site plan and construction
              documents. Mesa lists a site plan, code data, and architectural,
              structural, electrical, plumbing, and mechanical plans as
              applicable. Phoenix says a plot or site plan is still required
              even if a standard plan is used.
            </li>
            <li>
              Build only after the permit is issued, pass required inspections,
              and get final approval before the unit is occupied. Glendale&apos;s
              permit-ready plan page says inspections are required and a
              certificate of occupancy is issued at completion.
            </li>
          </ol>
          <p>
            Phoenix&apos;s ADU page says the city&apos;s standard-plan library
            designs were still marked in review and not yet available when this
            page was checked. Glendale publishes permit-ready ADU floor plans.
            Tucson publishes a casita model-plan library. A pre-reviewed plan
            does not skip the local permit.
          </p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="display-sm text-xl text-ink mb-3">
          Where to check local ADU rules
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-6">
          State law is the floor for covered cities and for counties. Size,
          height, utilities, and the permit counter still come from the local
          code. Open the official page for your city before you draw plans.
        </p>
        <ul className="divide-y divide-rule border-y border-rule">
          {CITY_RULES.map((city) => (
            <li key={city.name} className="py-4">
              <a
                href={city.href}
                target="_blank"
                rel="noopener"
                className="text-sm font-medium text-sage-600 underline-grow"
              >
                {city.name} ADU rules ↗
              </a>
              <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                {city.note}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink-soft leading-relaxed max-w-prose">
          Tucson permit applications go through{" "}
          <a
            href="https://www.tucsonaz.gov/Departments/Planning-Development-Services/Permits/Residential-Permits"
            target="_blank"
            rel="noopener"
            className="text-sage-600 underline-grow"
          >
            Tucson residential permits
          </a>
          . Gilbert permit checklists are on the{" "}
          <a
            href="https://www.gilbertaz.gov/departments/development-services/plan-review-inspection/permits-applications"
            target="_blank"
            rel="noopener"
            className="text-sage-600 underline-grow"
          >
            Gilbert permits page
          </a>
          . Chandler zoning questions go through the city&apos;s{" "}
          <a
            href="https://www.chandleraz.gov/government/departments/development-services/planning-and-zoning/zoning-code-and-zoning-code-amendments"
            target="_blank"
            rel="noopener"
            className="text-sage-600 underline-grow"
          >
            zoning code page
          </a>
          .
        </p>
      </section>

      <section className="mb-12">
        <h2 className="display-sm text-xl text-ink mb-3">
          Arizona and Phoenix ADU costs
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose">
          Construction cost depends on the city, the lot, and the builder. This
          laws page does not estimate a statewide price. For casita and ADU
          planning ranges in Phoenix, read the{" "}
          <Link
            href="/phoenix/adu-cost"
            className="text-sage-600 underline-grow"
          >
            Phoenix ADU cost guide
          </Link>
          . For a first-pass range by state, size, and finish, use the{" "}
          <Link
            href="/tools/adu-cost-calculator"
            className="text-sage-600 underline-grow"
          >
            ADU cost calculator
          </Link>
          . After you have a planning range, submit the project on the{" "}
          <Link
            href="/?state=az#lead-form"
            className="text-sage-600 underline-grow"
          >
            quote form
          </Link>{" "}
          if you want builder follow-up.
        </p>
      </section>

      <section className="mt-14 border-t border-rule pt-10">
        <p className="kicker mb-4">Frequently asked</p>
        <h2 className="display-sm text-2xl text-ink mb-6">
          Arizona ADU questions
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

      <section className="mt-12 border-t border-rule pt-8">
        <p className="kicker text-terracotta-600 mb-4">Official sources</p>
        <p className="mb-4 text-sm text-ink-soft leading-relaxed max-w-prose">
          We summarize Arizona ADU rules in plain English. The statutes and
          city pages below are the sources for the claims on this page. Always
          verify current rules with the official source before making
          decisions. Last reviewed Dec 2026.
        </p>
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
      </section>

      <GuideOptInCard />

      <div className="mt-14 border-t border-rule pt-10">
        <p className="display-sm text-2xl text-ink">
          Find an ADU builder in Arizona
        </p>
        <p className="mt-3 text-ink-soft max-w-xl">
          Tell us about your project and we&apos;ll match you with up to three
          ADU builders who serve Arizona — free, no obligation.
        </p>
        <Link
          href="/?state=az#lead-form"
          className="mt-6 inline-flex items-center gap-3 bg-ink text-paper px-7 py-3 text-sm font-medium tracking-wide transition hover:bg-sage-700"
        >
          Get matched in Arizona
          <span aria-hidden>→</span>
        </Link>
        <p className="mt-6 text-sm text-ink-muted">
          See also the{" "}
          <Link href="/phoenix/adu-cost" className="text-sage-600 underline-grow">
            Phoenix ADU cost guide
          </Link>
          , the{" "}
          <Link
            href="/tools/adu-cost-calculator"
            className="text-sage-600 underline-grow"
          >
            cost calculator
          </Link>
          , and our{" "}
          <Link href="/faq" className="text-sage-600 underline-grow">
            ADU FAQ
          </Link>
          .
        </p>
      </div>

      <div className="mt-12 border-t border-rule pt-8">
        <p className="kicker mb-4">Explore other states</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {STATES.filter((s) => s.slug !== "arizona").map((s) => (
            <Link
              key={s.code}
              href={`/${s.slug}`}
              className="text-sm font-medium text-sage-600 underline-grow"
            >
              {s.name} ADU guide
            </Link>
          ))}
        </div>
      </div>

      <JsonLd data={faqJsonLd} />
      <JsonLd data={articleJsonLd} />
    </ContentPage>
  );
}
