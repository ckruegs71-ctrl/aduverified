import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import {
  GuideBottomCta,
  GuideCallout,
  GuideFaq,
  GuideJumpLinks,
  GuideSources,
  InlineGuideCta,
} from "@/components/GuideParts";
import { JsonLd } from "@/components/JsonLd";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aduverified.com";
const PAGE_PATH = "/los-angeles/adu-permit-process";
const LAST_REVIEWED = "2026-12-29";
const TITLE = "How to Get an ADU Permit in the City of Los Angeles";
const DESCRIPTION =
  "In the City of Los Angeles, an ADU permit is a ministerial LADBS review. The city must say whether the application is complete within 15 business days and approve or deny a complete application within 60 days.";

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

const FAQS = [
  {
    q: "Does an ADU permit in the City of Los Angeles need a public hearing?",
    a: "No. Government Code section 66317 requires a permit application for an ADU to be considered and approved ministerially, without discretionary review or a hearing. City Planning's ZA Memo 143 says the same for ADUs in zones that allow residential use.",
  },
  {
    q: "When does the 60-day clock start?",
    a: "It starts when the permitting agency receives a completed application, and only if there is already a single-family or multifamily dwelling on the lot. The agency first has 15 business days to say whether the application is complete. If it misses that notice, the application is deemed complete.",
  },
  {
    q: "Can I use this process if my address is in Pasadena or unincorporated LA County?",
    a: "No. LADBS permits construction in the City of Los Angeles. Unincorporated county areas use Regional Planning and County Building and Safety. Other cities, including Pasadena, Long Beach, and Santa Monica, run their own counters. Confirm the jurisdiction before you draw plans.",
  },
  {
    q: "Does a Standard Plan skip the permit?",
    a: "No. LADBS says a pre-approved plan still needs a building permit and a site-specific review for zoning, foundation, and clearances. The Standard Plan Program shortens the design review. It does not replace the permit.",
  },
];

const SOURCES = [
  {
    label: "LADBS — Accessory Dwelling Unit",
    url: "https://dbs.lacity.gov/adu",
    note: "City of Los Angeles ADU page, including the 2026 information bulletins. Checked December 29, 2026.",
  },
  {
    label: "LADBS — plan review and ePlanLA",
    url: "https://dbs.lacity.gov/services/plan-review-permitting",
    note: "LADBS accepts plan-check submittals online through ePlanLA or in person. An Angeleno Account is required for ePlanLA.",
  },
  {
    label: "LADBS Information Bulletin IB-BC-2026-010",
    url: "https://dbs.lacity.gov/sites/default/files/efs/forms_and_publications/publications/information-bulletins/building-code/2026/IB-BC-2026-010-ADU_JADU_And_AB2533.pdf",
    note: "Revised September 8, 2026. Clearances, inspections, and fee notes for ADU and JADU permits in the City of Los Angeles.",
  },
  {
    label: "Government Code section 66317",
    url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=66317.",
    note: "Ministerial review, 15-business-day completeness notice, and the 60-day approve-or-deny rule. Amended by SB 543, effective January 1, 2026.",
  },
  {
    label: "LA City Planning — ZA Memo 143, Revision 1",
    url: "https://planning.lacity.gov/odocument/6bf1cc9b-0342-4852-ae4c-646d46953d5c/ZA_Memo_143_Revision_1_Chapter1_8.1.25.pdf",
    note: "Issued August 1, 2025. City implementation notes, including the 60-day review and the hillside fire-zone restriction. It predates the January 1, 2026 completeness rule.",
  },
  {
    label: "ZIMAS",
    url: "https://zimas.lacity.org/",
    note: "LA City Planning's parcel map for zoning, overlays, and permit history inside the City of Los Angeles.",
  },
];

export default function AduPermitProcessPage() {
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
      kicker="Los Angeles · Permits"
      title={
        <>
          How to get an ADU permit in the <em>City of Los Angeles</em>
        </>
      }
      intro="This page is for a property inside the City of Los Angeles. It is general information, not legal advice. Confirm the current checklist with LADBS before you file."
      crumbs={[
        { label: "Los Angeles", href: "/los-angeles/adu-cost" },
        { label: "ADU permit process", href: PAGE_PATH },
      ]}
      lastReviewed={LAST_REVIEWED}
    >
      <GuideCallout id="quick-answer" kicker="Quick answer">
        <p>
          In the City of Los Angeles, you apply to the Department of Building
          and Safety. The review is ministerial: no planning hearing if the
          project meets the objective rules. State law gives the city{" "}
          <strong>15 business days</strong> to say whether the application is
          complete, then <strong>60 days</strong> to approve or deny a complete
          application when a dwelling is already on the lot. If the city misses
          the 60 days, the application is deemed approved. What usually holds a
          file up is an incomplete submittal, correction cycles, and clearances
          from other city departments.
        </p>
      </GuideCallout>

      <GuideJumpLinks
        links={[
          { href: "#where", label: "Which office" },
          { href: "#steps", label: "The steps" },
          { href: "#clocks", label: "The two clocks" },
          { href: "#holds", label: "What holds it up" },
          { href: "#fire", label: "Hillside and fire zones" },
        ]}
      />

      <section id="where" className="mb-14 scroll-mt-24">
        <h2 className="display-sm text-2xl text-ink mb-4">
          First confirm the City of Los Angeles is the permitting office
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          A mailing address that says Los Angeles is not enough. LADBS permits
          work in the City of Los Angeles. Unincorporated county land and other
          cities use different counters. The{" "}
          <Link href="/los-angeles/which-jurisdiction" className="text-sage-600 underline-grow">
            jurisdiction guide
          </Link>{" "}
          walks through that check. Inside the city, ZIMAS shows zoning,
          overlays, and past permits for the parcel.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose">
          Cost ranges and the Standard Plan catalog are separate questions. See
          the{" "}
          <Link href="/los-angeles/adu-cost" className="text-sage-600 underline-grow">
            LA cost guide
          </Link>{" "}
          and the{" "}
          <Link href="/los-angeles/standard-plan-program" className="text-sage-600 underline-grow">
            Standard Plan Program guide
          </Link>
          .
        </p>
      </section>

      <section id="steps" className="mb-14 scroll-mt-24">
        <h2 className="display-sm text-2xl text-ink mb-4">The permit path</h2>
        <ol className="space-y-5 max-w-prose">
          <li>
            <p className="text-ink font-medium">1. Prepare a complete plan set</p>
            <p className="mt-1 text-sm text-ink-soft leading-relaxed">
              LADBS information bulletin IB-BC-2026-010, revised September 8,
              2026, says a complete set of plans is required for plan check and
              points to the department&apos;s document-submittal bulletin. If the
              existing building was permitted, the bulletin asks for its
              certificate of occupancy and prior permits so plan check can
              confirm the permitted use.
            </p>
          </li>
          <li>
            <p className="text-ink font-medium">2. Submit to LADBS</p>
            <p className="mt-1 text-sm text-ink-soft leading-relaxed">
              LADBS says plans that need plan check can be uploaded in ePlanLA
              or submitted in person. ePlanLA uses an Angeleno Account. The
              ePlanLA service list includes accessory dwelling unit building
              permits.
            </p>
          </li>
          <li>
            <p className="text-ink font-medium">3. Clear other departments</p>
            <p className="mt-1 text-sm text-ink-soft leading-relaxed">
              The bulletin says clearances are generated during plan check and
              must be approved before a permit and a certificate of occupancy.
              Common ones are the Bureau of Engineering for sewer availability
              on every ADU and JADU, the Fire Department for hydrants and
              access, LADWP when the structure is in or within 10 feet of a
              public utility easement, and City Planning when zoning has to be
              confirmed. Not every clearance applies to every lot.
            </p>
          </li>
          <li>
            <p className="text-ink font-medium">4. Permit, inspections, certificate of occupancy</p>
            <p className="mt-1 text-sm text-ink-soft leading-relaxed">
              The permit issues after corrections are addressed and clearances
              are done. After construction, LADBS inspects the work. The
              certificate of occupancy issues after the final inspection and the
              required clearances are approved.
            </p>
          </li>
        </ol>
      </section>

      <section id="clocks" className="mb-14 scroll-mt-24">
        <h2 className="display-sm text-2xl text-ink mb-4">
          The 15-business-day notice and the 60-day decision
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          Government Code section 66317, as amended effective January 1, 2026,
          requires the permitting agency to decide whether an ADU application is
          complete and to give written notice within 15 business days. If the
          application is incomplete, the notice must list the missing items and
          how to complete them. A later review cannot add a new completeness
          item that was left off that list. If the agency misses the deadline,
          the application is deemed complete.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          Once the application is complete, the agency must approve or deny it
          within 60 days if there is an existing single-family or multifamily
          dwelling on the lot. A denial must come with written comments that say
          what is deficient and how to remedy it. If the agency does neither
          within 60 days, the application is deemed approved. The applicant can
          ask for a delay, and that delay pauses the clock. If the ADU is filed
          with a new dwelling, the city may wait to decide the ADU until it
          decides the new dwelling, but the ADU still cannot be sent through a
          discretionary hearing.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose">
          An incomplete or denied application can be appealed. The agency must
          give a final written decision within 60 business days after it
          receives the written appeal. These are legal deadlines, not a promise
          that every project finishes in 60 days. Design time before you file,
          and each correction cycle after a denial or incomplete notice, sit
          outside that clock.
        </p>
      </section>

      <InlineGuideCta
        guide="la-permit-process"
        location="inline_calculator"
        href="/tools/adu-cost-calculator"
        label="Open the cost calculator"
      >
        <p>
          The permit path does not set the construction budget. Use the
          calculator for a planning range, then take the same scope to builders.
        </p>
      </InlineGuideCta>

      <section id="holds" className="mb-14 scroll-mt-24">
        <h2 className="display-sm text-2xl text-ink mb-4">
          What usually holds a file up
        </h2>
        <ul className="space-y-3 max-w-prose">
          <li className="text-base text-ink-soft leading-relaxed">
            <strong className="text-ink">An incomplete first submittal.</strong>{" "}
            The 60-day decision clock does not start until the application is
            complete. Missing plans, missing prior permits, or a missing fee
            keep the file in the completeness stage.
          </li>
          <li className="text-base text-ink-soft leading-relaxed">
            <strong className="text-ink">Correction cycles.</strong> A denial
            under section 66317 is a written list of deficiencies. The project
            moves when those items are fixed and resubmitted.
          </li>
          <li className="text-base text-ink-soft leading-relaxed">
            <strong className="text-ink">Uncleared departments.</strong> IB-BC-2026-010
            says the permit waits on the clearances plan check generates. Sewer
            availability, fire access, and a utility easement are common
            examples.
          </li>
          <li className="text-base text-ink-soft leading-relaxed">
            <strong className="text-ink">A Standard Plan that does not fit the lot.</strong>{" "}
            LADBS says pre-approved plans may not be approved for certain site
            conditions. Site fit is still reviewed.
          </li>
          <li className="text-base text-ink-soft leading-relaxed">
            <strong className="text-ink">The wrong bulletin for an existing unit.</strong>{" "}
            An unpermitted ADU built before January 1, 2020 may qualify for the
            streamlined AB 2533 path. A unit built later, or a conversion of a
            permitted garage, follows IB-BC-2026-010. See the{" "}
            <Link href="/los-angeles/legalize-unpermitted-adu" className="text-sage-600 underline-grow">
              legalization guide
            </Link>
            .
          </li>
        </ul>
      </section>

      <section id="fire" className="mb-14 scroll-mt-24">
        <h2 className="display-sm text-2xl text-ink mb-4">
          Hillside lots and very high fire hazard zones
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          City Planning&apos;s ZA Memo 143, Revision 1, issued August 1, 2025,
          says the city ordinance restricts some ADUs on a lot that is in both a
          Very High Fire Hazard Severity Zone and a Hillside Area. The same memo
          says that restriction may not be enforced on ADUs the city must approve
          under Government Code section 66323, following HCD guidance. HCD&apos;s
          March 2026 handbook says a fire-hazard map is not, by itself, a
          conclusive reason to restrict ADUs, and that a public-safety limit
          needs findings.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose">
          City Planning posted a draft ADU ordinance amendment dated September 3,
          2026. This page does not treat that draft as adopted law. Ask LADBS
          and City Planning which rule they will apply to your lot. Fire
          Department hydrant and access review can still apply, because the
          LADBS bulletin lists it as a common clearance.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="display-sm text-2xl text-ink mb-4">
          Fees this page does not price
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose">
          LADBS says that once a standard plan is chosen, plan check and permit
          fees are based on project valuation. This page does not publish a
          current fee schedule, because the bulletins reviewed here do not list
          dollar amounts. Impact fees are a separate state rule: an ADU with 750
          square feet of interior livable space or less cannot be charged an
          impact fee. Connection fees and capacity charges are not impact fees.
          Starting January 1, 2027, SB 1117 changes how an impact fee is
          calculated on an ADU larger than 750 square feet. The{" "}
          <Link href="/guides/california-ab-956-two-detached-adus" className="text-sage-600 underline-grow">
            AB 956 guide
          </Link>{" "}
          covers that 2027 change. Confirm the fee quote on your application.
        </p>
      </section>

      <GuideSources
        sources={SOURCES}
        note={`Last reviewed: ${LAST_REVIEWED}. Rules checked against the linked city and state sources on that date. This is general information, not legal advice. Agency pages and fee schedules change.`}
      />

      <GuideBottomCta
        guide="la-permit-process"
        heading="A complete application is the part you control."
        body="Share the lot, the build type, and whether you already have plans. We will connect you with up to three ADU builders who serve the area. We do not file the permit."
      />
      <GuideFaq items={FAQS} />
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
    </ContentPage>
  );
}
