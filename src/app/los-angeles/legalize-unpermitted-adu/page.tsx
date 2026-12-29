import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import {
  GuideBottomCta,
  GuideCallout,
  GuideFaq,
  GuideJumpLinks,
  GuideSources,
} from "@/components/GuideParts";
import { JsonLd } from "@/components/JsonLd";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aduverified.com";
const PAGE_PATH = "/los-angeles/legalize-unpermitted-adu";
const LAST_REVIEWED = "2026-12-29";
const TITLE = "Legalizing an Unpermitted ADU in Los Angeles";
const DESCRIPTION =
  "In the City of Los Angeles, an unpermitted ADU or junior ADU built before January 1, 2020 can seek a permit under AB 2533. LADBS bulletin IB-BC-2026-009 sets the streamlined path.";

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
    q: "Does AB 2533 cover a garage conversion built in 2021 without a permit?",
    a: "No. Both the statute and the LADBS bulletin limit this path to an unpermitted ADU or junior ADU built before January 1, 2020. Later unpermitted work is handled under LADBS bulletin IB-BC-2026-010, which requires current code compliance.",
  },
  {
    q: "Do I have to bring the unit up to today's building code?",
    a: "Not on the streamlined path. LADBS says the unit may comply with current code or with the codes in effect when it was built, and the systems must have been kept safe and functional. The inspection uses the city's substandard checklist. Unsafe conditions still have to be corrected.",
  },
  {
    q: "Are impact fees waived?",
    a: "For a permit to legalize an unpermitted ADU or junior ADU built before January 1, 2020, state law says the homeowner is not required to pay impact fees or connection or capacity charges, unless utility infrastructure work is needed to meet health and safety standards and the charge is otherwise authorized. Plan check and permit fees still apply. The bulletin does not state those dollar amounts.",
  },
  {
    q: "Does this page apply outside the City of Los Angeles?",
    a: "The state rule applies to local agencies generally. The forms, checklist, and filing steps on this page are the City of Los Angeles process in LADBS bulletin IB-BC-2026-009. Another city or unincorporated LA County uses its own counter.",
  },
];

const SOURCES = [
  {
    label: "Government Code section 66311.7",
    url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=66311.7.",
    note: "AB 2533, renumbered effective January 1, 2026. Permit denial limits, fee limits, and the no-penalty rule for a pre-2020 unpermitted ADU or JADU. Checked December 29, 2026.",
  },
  {
    label: "LADBS Information Bulletin IB-BC-2026-009",
    url: "https://dbs.lacity.gov/sites/default/files/efs/forms_and_publications/publications/information-bulletins/building-code/2026/IB-BC-2026-009-AB2533_Stremlined_ADU.pdf",
    note: "Streamlined permitting of an unpermitted dwelling as an ADU or JADU. Effective July 15, 2026. Revised September 2, 2026. Previously issued as P/BC 2026-161.",
  },
  {
    label: "LADBS Information Bulletin IB-BC-2026-010",
    url: "https://dbs.lacity.gov/sites/default/files/efs/forms_and_publications/publications/information-bulletins/building-code/2026/IB-BC-2026-010-ADU_JADU_And_AB2533.pdf",
    note: "Revised September 8, 2026. Covers conversions and unpermitted units that fall outside the streamlined bulletin.",
  },
  {
    label: "LADBS — Accessory Dwelling Unit",
    url: "https://dbs.lacity.gov/adu",
    note: "City page that links both 2026 bulletins. Checked December 29, 2026.",
  },
  {
    label: "California HCD — ADU Handbook, March 2026",
    url: "https://www.hcd.ca.gov/sites/default/files/docs/policy-and-research/ADU-Handbook-Update.pdf",
    note: "HCD's summary of the unpermitted-ADU rule, including the confidential contractor inspection.",
  },
];

export default function LegalizeUnpermittedAduPage() {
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
    datePublished: "2026-12-28",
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
      kicker="Los Angeles · Existing units"
      title={
        <>
          Legalizing an unpermitted ADU in <em>Los Angeles</em>
        </>
      }
      intro="This page covers the City of Los Angeles process for an unpermitted ADU or junior ADU built before January 1, 2020. It is general information, not legal advice."
      crumbs={[
        { label: "Los Angeles", href: "/los-angeles/adu-cost" },
        { label: "Legalize an unpermitted ADU", href: PAGE_PATH },
      ]}
      lastReviewed={LAST_REVIEWED}
    >
      <GuideCallout id="quick-answer" kicker="Quick answer">
        <p>
          If the unit is in the City of Los Angeles, was built before{" "}
          <strong>January 1, 2020</strong>, and meets the state definition of an
          ADU or junior ADU, the city generally cannot deny the permit just
          because the unit violates building standards or ADU rules. The city
          can still require corrections needed for health and safety, and the
          rule does not cover a building that is already substandard. LADBS
          bulletin IB-BC-2026-009, revised September 2, 2026, is the
          streamlined city path. A full construction-plan set is not required
          when the unit is inside that bulletin&apos;s scope.
        </p>
      </GuideCallout>

      <GuideJumpLinks
        links={[
          { href: "#who", label: "Who qualifies" },
          { href: "#file", label: "What to file" },
          { href: "#inspect", label: "Inspection" },
          { href: "#outside", label: "Outside the short path" },
        ]}
      />

      <section id="who" className="mb-14 scroll-mt-24">
        <h2 className="display-sm text-2xl text-ink mb-4">Who the rule covers</h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          Government Code section 66311.7 says a local agency shall not deny a
          permit for an unpermitted ADU or junior ADU built before January 1,
          2020 because the unit violates building standards, state ADU law, or a
          local ADU ordinance. The agency may deny the permit if it finds that
          correcting the violation is necessary to meet Health and Safety Code
          section 17920.3. The section does not apply to a building deemed
          substandard under that health and safety section.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          LADBS adds two city checks: the unit must meet the state definition of
          an ADU or junior ADU, and plan check confirms the lot is zoned for
          residential use. A garage turned into a bedroom without a kitchen is
          not automatically an ADU. The bulletin is for a unit that already
          exists. Building a new ADU is a different permit. See the{" "}
          <Link href="/los-angeles/adu-permit-process" className="text-sage-600 underline-grow">
            City of LA permit process
          </Link>
          .
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose">
          Before filing, the owner may get a confidential inspection from a
          California-licensed contractor using the city checklist, Form
          AB2533-01. LADBS says that inspection is for the owner. The results do
          not have to be given to the department, and the inspection does not
          replace the city permit or the city inspection.
        </p>
      </section>

      <section id="file" className="mb-14 scroll-mt-24">
        <h2 className="display-sm text-2xl text-ink mb-4">What LADBS asks you to file</h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          The bulletin says the application can be filed online at ePlanLA or in
          person by appointment. An in-person filing uses a &quot;B&quot;
          application. The work description must mention AB 2533. The
          bulletin&apos;s example is: &quot;Permit previously unpermitted
          existing one-story, detached ADU per AB 2533.&quot;
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          The minimum documents are:
        </p>
        <ul className="space-y-3 max-w-prose mb-4">
          <li className="text-base text-ink-soft leading-relaxed">
            Proof the unit was built before January 1, 2020. One of these is
            enough: an RSO rent registration certificate, contractor bills or
            material receipts, utility bills or insurance documents for the
            unpermitted work, a code-enforcement record such as an Order to
            Comply, a signed and dated lease, real-estate documents such as a
            loan paper, appraisal, or MLS listing, or another document the
            department accepts.
          </li>
          <li className="text-base text-ink-soft leading-relaxed">
            Form AB2533-03, the standard notes.
          </li>
          <li className="text-base text-ink-soft leading-relaxed">
            The certificate of occupancy or permit records for the permitted
            buildings already on the lot.
          </li>
          <li className="text-base text-ink-soft leading-relaxed">
            A site plan, Form AB2533-02, showing lot lines, existing structures
            and setbacks, the unpermitted unit, easements, any pool or spa and
            its barrier, driveways, and the unit&apos;s floor area, height,
            size, stories, bedrooms, bathrooms, and whether the main house has
            fire sprinklers.
          </li>
        </ul>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose">
          A plan check fee is due at submission. The bulletin does not name the
          amount. If the unit is inside this bulletin&apos;s scope, LADBS says a
          complete construction-plan set is not required, a licensed architect
          or engineer is not required, and the California Energy Code does not
          apply. Existing nonconforming setbacks may remain.
        </p>
      </section>

      <section id="inspect" className="mb-14 scroll-mt-24">
        <h2 className="display-sm text-2xl text-ink mb-4">
          What the inspection is looking for
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          After the permit issues, the inspector uses Form AB2533-01. The
          checklist covers smoke alarms, carbon monoxide alarms when an attached
          garage opens into the unit or there is a fuel-burning appliance or
          fireplace, sprinklers only if the main house is already sprinklered,
          emergency escape openings, a 3-foot exit door, plumbing, heating,
          wiring, room size, weather protection, and visible mold. Habitable
          rooms must be at least 70 square feet and at least 7 feet in each
          horizontal direction, except kitchens.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          The inspector may require concealed work to be opened. Deficiencies
          are written as corrections and must be fixed before final approval.
          State law says that if the inspector finds a health and safety
          problem, the agency shall not penalize the applicant for having the
          unpermitted unit and shall approve the permits needed to correct it.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose">
          Clearances still apply where the site requires them. The bulletin
          lists Bureau of Engineering sewer-availability and address clearances
          for every ADU and JADU, Fire Department hydrant and access review, and
          LADWP review when the structure is in or within 10 feet of a public
          utility easement. The certificate of occupancy issues after final
          inspection and those clearances.
        </p>
      </section>

      <section id="outside" className="mb-14 scroll-mt-24">
        <h2 className="display-sm text-2xl text-ink mb-4">
          When the streamlined bulletin does not apply
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          LADBS excludes a project from IB-BC-2026-009 if the building has a
          basement, is more than one story, sits on a slope steeper than 5:1, is
          in an Alquist-Priolo fault zone or a landslide or liquefaction area,
          is attached to an apartment or commercial building, is not light-frame
          construction, or is closer than 3 feet to another building on the lot
          if sprinklered or closer than 5 feet if not sprinklered. Those
          projects are sent to IB-BC-2026-010 and may need architectural and
          structural plans, a soils report, and calculations.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          The same bulletin&apos;s FAQ also says the distance between other
          detached buildings and the ADU or junior ADU shall be at least 6 feet
          if the buildings are sprinklered and 10 feet if they are not. That
          sentence and the 3-foot / 5-foot exclusion are both in the September
          2, 2026 bulletin. Ask LADBS which separation it will apply before you
          assume the short path is open.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose">
          A permitted garage conversion, or an unpermitted unit built on or
          after January 1, 2020, is not this amnesty. IB-BC-2026-010 says those
          projects must meet the current residential or building code as amended
          by the city. Compare a conversion with a new detached unit in the{" "}
          <Link href="/guides/garage-conversion-vs-detached-adu" className="text-sage-600 underline-grow">
            garage conversion guide
          </Link>
          . If the address is not in the City of Los Angeles, start with the{" "}
          <Link href="/los-angeles/which-jurisdiction" className="text-sage-600 underline-grow">
            jurisdiction guide
          </Link>
          .
        </p>
      </section>

      <GuideSources
        sources={SOURCES}
        note={`Last reviewed: ${LAST_REVIEWED}. Sources checked on that date. This is general information, not legal advice. Confirm eligibility and the current forms with LADBS before you file.`}
      />
      <GuideBottomCta
        guide="la-legalize-adu"
        heading="A permit is what makes the unit a legal dwelling."
        body="If the unit needs repairs before it can pass inspection, share the project and we will connect you with up to three ADU builders who serve the area. We do not file the application."
      />
      <GuideFaq items={FAQS} />
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
    </ContentPage>
  );
}
