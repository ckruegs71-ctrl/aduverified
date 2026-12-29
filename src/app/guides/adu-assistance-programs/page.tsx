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

const guide = guideBySlug("adu-assistance-programs");

export const metadata: Metadata = guideMetadata(guide);

const TITLE_CLASS = "display display-loose mt-3 text-[clamp(2rem,4.2vw,3.2rem)]";

const JUMP = [
  { href: "#california", label: "California" },
  { href: "#oregon", label: "Oregon" },
  { href: "#washington", label: "Washington" },
  { href: "#colorado", label: "Colorado" },
  { href: "#texas", label: "Texas" },
  { href: "#arizona", label: "Arizona" },
];

const FAQS = [
  {
    q: "Is the CalHFA ADU Grant open to new applicants?",
    a: "CalHFA’s program handbook page says all funds for the ADU Grant Program were fully reserved as of December 28, 2023, and that program information remains available so existing pipeline grants can still be processed. CalHFA’s ADU page also says the latest round of funding was fully allocated on that date.",
  },
  {
    q: "Does every core state have a statewide ADU grant for homeowners?",
    a: "No. The official pages opened for this guide describe different things: a closed California grant, Oregon disaster-recovery funding that is not accepting new projects, a Washington tax exemption, Colorado lender programs, and Texas and Arizona housing-agency program lists that do not name an ADU-specific homeowner grant.",
  },
  {
    q: "Can ADUVerified tell me whether I qualify for a state program?",
    a: "No. Eligibility, funding, and local overlays change. Use the linked agency page and the agency’s own contact path.",
  },
];

const SOURCES = [
  {
    label: "CalHFA — ADU Grant Program",
    url: "https://www.calhfa.ca.gov/adu/",
    note: "Describes grants up to $40,000 for pre-development and non-recurring closing costs. States that the latest round of funding was fully allocated on December 28, 2023.",
  },
  {
    label: "CalHFA — Loan program handbook index",
    url: "https://calhfa.ca.gov/homeownership/programs/index.htm",
    note: "Repeats that all ADU Grant funds were fully reserved as of December 28, 2023.",
  },
  {
    label: "CalHFA — ADU Grant term sheet, revised November 27, 2023",
    url: "https://www.calhfa.ca.gov/homeownership/programs/termsheet-adu.pdf",
    note: "Up to $40,000 for pre-development and non-reoccurring closing costs. Term sheet is dated; funding status is on the program pages.",
  },
  {
    label: "Oregon Housing and Community Services — Affordable Housing Development program",
    url: "https://www.oregon.gov/ohcs/disaster-recovery/reoregon/community-support-services/pages/affordable-housing-development.aspx",
    note: "Disaster-recovery program for eight counties. Eligible projects include ADUs. All project funding has been awarded; the program is not accepting new projects.",
  },
  {
    label: "Oregon DLCD — Housing Choice",
    url: "https://www.oregon.gov/lcd/housing/pages/choice.aspx",
    note: "Describes ADU siting rules under ORS 197.312. This page is land-use guidance, not a homeowner grant.",
  },
  {
    label: "Washington Department of Commerce — ADUs",
    url: "https://www.commerce.wa.gov/growth-management/housing-planning/adus/",
    note: "Describes a 3-year property-tax exemption for qualifying remodeling, including an ADU, when remodel cost does not exceed 30% of the structure’s assessed value before remodeling. Page last updated October 14, 2026.",
  },
  {
    label: "CHFA — ADU finance programs",
    url: "https://www.chfainfo.com/accessory-dwelling-unit-adu-finance-programs",
    note: "Colorado programs that provide loans, credit enhancements, and interest-rate buydowns to eligible lenders for ADU projects in ADU Supportive Jurisdictions.",
  },
  {
    label: "CHFA — ADU Interest Rate Buydown Program",
    url: "https://www.chfainfo.com/accessory-dwelling-unit-adu-finance-programs/adu-interest-rate-buydown-program",
    note: "Maximum permanent buydown of $25,000 on a fixed-rate home equity loan or cash-out refinance. HELOCs do not qualify. Income at or below 140% of statewide AMI, listed as $174,440. Applications first-come, first-served until funds are depleted.",
  },
  {
    label: "CHFA — ADU Credit Enhancement Program",
    url: "https://www.chfainfo.com/accessory-dwelling-unit-adu-finance-programs/accessory-dwelling-unit-adu-credit-enhancement-program",
    note: "Cash deposit up to 10% of the loan amount, or the collateral shortfall if smaller. Same 140% AMI figure. Applications until funds are depleted.",
  },
  {
    label: "CHFA — ADU Relending Program",
    url: "https://www.chfainfo.com/accessory-dwelling-unit-adu-finance-programs/adu-relending-program",
    note: "Loans to eligible nonprofits, housing authorities, and CDFIs. The posted application window ran from December 23, 2025, to January 20, 2026.",
  },
  {
    label: "Texas Department of Housing and Community Affairs — Programs",
    url: "https://www.tdhca.texas.gov/programs",
    note: "Statewide program list opened for this guide. It does not name an ADU-specific homeowner grant or loan.",
  },
  {
    label: "Arizona Department of Housing — Programs",
    url: "https://housing.az.gov/programs",
    note: "Statewide program list opened for this guide. It does not name an ADU-specific homeowner grant or loan.",
  },
];

export default function AssistanceProgramsPage() {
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
          ADU assistance in the core states: what official pages currently{" "}
          <em>say</em>
        </>
      }
      titleClassName={TITLE_CLASS}
      intro="Grants, lender supports, and tax relief are easy to confuse with a loan offer. This page reports only what the linked agency pages said when they were opened. Funding status is stated as the agency states it."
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
          California’s CalHFA ADU Grant is described as fully reserved as of
          December 28, 2023. Oregon’s disaster-recovery housing program that
          can include ADUs is not accepting new projects. Washington Commerce
          describes a property-tax exemption, not a statewide ADU loan.
          Colorado’s housing finance authority describes lender programs for
          ADU Supportive Jurisdictions. The Texas and Arizona housing-agency
          program lists opened for this guide do not name an ADU-specific
          homeowner program.
        </p>
      </GuideCallout>

      <GuideJumpLinks links={JUMP} />

      <section id="california" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">California</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          CalHFA’s ADU Grant Program page says the program provided grants up
          to $40,000 to reimburse pre-development and non-recurring closing
          costs associated with building an ADU. The same page says the latest
          round of ADU funding was fully allocated on December 28, 2023, and
          warns that offers to “help you get an ADU Grant” can be a scam.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          CalHFA’s loan-program handbook index repeats that all ADU Grant funds
          were fully reserved as of December 28, 2023, and that program
          information remains available so borrowers and lenders can finish
          grants already in the pipeline.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          The November 27, 2023 term sheet describes up to $40,000 for
          pre-development costs and non-reoccurring closing costs, paid into
          construction escrow. It also says costs already paid by the applicant
          are not reimbursed as cash back. Because the funding pages say the
          round is fully reserved, treat the term sheet as a description of
          that program, not as an open application. Local cost context:{" "}
          <Link href="/los-angeles/adu-cost" className="text-sage-600 underline-grow">
            Los Angeles
          </Link>
          ,{" "}
          <Link href="/sacramento/adu-cost" className="text-sage-600 underline-grow">
            Sacramento
          </Link>
          .
        </p>
      </section>

      <section id="oregon" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Oregon</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Oregon Housing and Community Services describes an Affordable Housing
          Development program for eight counties affected by the 2020 Labor Day
          wildfires and straight-line winds. Eligible projects include new
          construction and rehabilitation of affordable rental housing,
          including ADUs. The page says all AHD project funding has been
          awarded and that the program is not currently accepting new projects.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Oregon DLCD’s Housing Choice page describes ADUs and says Senate Bill
          2015 (2017), codified in ORS 197.312, requires cities and counties of a
          certain population to permit ADUs in areas zoned for detached
          single-family dwellings. That is a land-use rule, not a financing
          program. We did not find a current statewide homeowner ADU grant or
          loan on the OHCS or DLCD pages opened for this guide. See the{" "}
          <Link href="/portland/adu-cost" className="text-sage-600 underline-grow">
            Portland cost page
          </Link>
          .
        </p>
      </section>

      <section id="washington" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Washington</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          The Washington Department of Commerce ADU page is mainly a land-use
          guide. It also says homeowners may apply for a 3-year property tax
          exemption when making extensive remodeling to a single-family
          dwelling, including constructing an ADU. Applications should be
          submitted before remodeling is complete. Commerce says the remodel
          cost must not exceed 30% of the assessed value of the structure
          before remodeling.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          The same page notes that seniors may benefit from property-tax
          exemptions under RCW 84.36.383 for their homes and an ADU, for taxes
          levied for collection in 2025 and after. Commerce’s page does not
          describe a statewide ADU construction loan or grant for homeowners.
          See the{" "}
          <Link href="/seattle/adu-cost" className="text-sage-600 underline-grow">
            Seattle cost page
          </Link>
          .
        </p>
      </section>

      <section id="colorado" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Colorado</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          The Colorado Housing and Finance Authority says its ADU Finance
          Programs provide loans, credit enhancements, and interest-rate
          buydowns to eligible lenders to support ADU construction or
          conversion for low- and moderate-income borrowers or tenants in ADU
          Supportive Jurisdictions. CHFA administers the programs under a
          contract with the Colorado Economic Development Commission through
          OEDIT. A local government must be certified by the Department of
          Local Affairs to be an ADU Supportive Jurisdiction.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          The Interest Rate Buydown Program page says the program does not
          finance the loan itself. Proceeds must fund a permanent buydown of a
          fixed-rate home equity loan or a cash-out refinance first mortgage
          for new ADU construction or conversion. The maximum buydown is
          $25,000. HELOCs and temporary buydowns do not qualify. Lenders must
          income-qualify borrowers at or below 140% of statewide AMI, which
          CHFA currently lists as $174,440. Applications are first-come,
          first-served until funds are depleted.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          The Credit Enhancement Program provides a cash deposit up to the
          lesser of 10% of the eligible loan amount or the demonstrated
          collateral shortfall. The deposit term is up to eight years. The same
          140% AMI figure applies. Applications continue until funds are
          depleted.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          The Relending Program lends to eligible nonprofits, public housing
          authorities, and CDFIs, not directly to homeowners. CHFA’s page says
          applications were accepted until 5:00 p.m. MT on January 20, 2026.
          We could not open the Colorado Division of Local Government ADU grant
          page from this environment, so this guide does not state that grant’s
          current round or award amounts. CHFA’s pages point homeowners to a
          lender of their choice for the buydown and credit-enhancement
          programs. ADUVerified does not make that referral.
        </p>
      </section>

      <section id="texas" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Texas</h2>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          The Texas Department of Housing and Community Affairs programs page
          lists community-affairs, homeless, Housing Trust Fund, and
          single-family programs. It does not name an ADU-specific homeowner
          grant or loan. TDHCA says single-family programs award funds to local
          governments, housing authorities, nonprofits, and local agencies, and
          that it does not provide services directly to individuals. A city may
          run its own program; this guide does not treat a city pilot as a
          statewide program unless the city’s current official page was opened
          and confirmed. See the{" "}
          <Link href="/austin/adu-cost" className="text-sage-600 underline-grow">
            Austin cost page
          </Link>
          .
        </p>
      </section>

      <section id="arizona" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Arizona</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          The Arizona Department of Housing programs page lists Section 8,
          CDBG and HOME, weatherization, housing solutions, manufactured
          housing, rental development, compliance, asset management, and loan
          servicing. It does not name an ADU-specific homeowner grant or loan.
          A 2023 City of Tucson rehabilitation packet describes an ADU
          improvement pilot. That packet was not treated as proof that the
          pilot is open now, because a current city program page confirming
          availability was not opened for this guide.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          See the{" "}
          <Link href="/phoenix/adu-cost" className="text-sage-600 underline-grow">
            Phoenix cost page
          </Link>
          , the{" "}
          <Link href="/tools/adu-cost-calculator" className="text-sage-600 underline-grow">
            cost calculator
          </Link>
          , and{" "}
          <Link href="/guides/adu-financing" className="text-sage-600 underline-grow">
            ways to pay for an ADU
          </Link>
          .
        </p>
      </section>

      <GuideSources
        sources={SOURCES}
        note={`Sources checked: ${FINANCING_CHECKED}. Program funding changes. If an agency page no longer matches this summary, the agency page controls.`}
      />

      <GuideBottomCta
        guide={guide.slug}
        heading="Assistance, if it is open, still sits next to a build cost."
        body="We match homeowners with ADU builders. We do not administer grants or take program applications."
      />
      <RelatedGuides current={guide.slug} />
      <GuideFaq items={FAQS} />
      <JsonLd data={articleJsonLd(guide)} />
      <JsonLd data={faqJsonLd} />
    </ContentPage>
  );
}
