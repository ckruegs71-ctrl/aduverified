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
const PAGE_PATH = "/los-angeles/which-jurisdiction";
const LAST_REVIEWED = "2026-12-29";
const TITLE = "City of LA, LA County, or Another City: Which ADU Rules Apply?";
const DESCRIPTION =
  "A Los Angeles mailing address can be in the City of Los Angeles, unincorporated LA County, or another city. State ADU law is the floor. The permit counter and the local checklist are not the same.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: "article",
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}${PAGE_PATH}`,
    publishedTime: "2026-12-27",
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
    q: "If my mail says Los Angeles, am I in the City of Los Angeles?",
    a: "Not always. Many places with a Los Angeles mailing address are in another city or in unincorporated county territory. Check the parcel before you use a City of LA checklist.",
  },
  {
    q: "Does state ADU law apply in every one of these places?",
    a: "Yes. Government Code sections 66310 and following set statewide limits on how a city or county may restrict ADUs. A local ordinance can add only what state law allows. If a local rule conflicts with state law, the state rule controls.",
  },
  {
    q: "Can I use an LA City Standard Plan in Pasadena?",
    a: "No. The LADBS Standard Plan Program is for the City of Los Angeles. LA County has its own pre-approved plans for unincorporated areas. Pasadena, Long Beach, and Santa Monica publish their own ADU pages and, where they have one, their own standard-plan programs.",
  },
  {
    q: "Is LA County's 2026 ADU ordinance amendment already in effect?",
    a: "No. LA County Planning says the 2026 draft is in an evaluation phase, does not have the force of law, and that existing county and state rules still govern current projects. The county ordinance amendment that is in effect took effect August 28, 2025.",
  },
];

const SOURCES = [
  {
    label: "LADBS — Accessory Dwelling Unit",
    url: "https://dbs.lacity.gov/adu",
    note: "City of Los Angeles ADU permits, ordinance, and 2026 bulletins. Checked December 29, 2026.",
  },
  {
    label: "LA County Planning — Accessory Dwelling Units",
    url: "https://planning.lacounty.gov/adu",
    note: "Unincorporated LA County ADU page and the county standard-plan catalogs.",
  },
  {
    label: "LA County Planning — 2025 ADU ordinance amendment",
    url: "https://planning.lacounty.gov/long-range-planning/2025-adu-ordinance-amendment/",
    note: "Board-approved amendment, effective August 28, 2025.",
  },
  {
    label: "LA County Planning — 2026 ADU ordinance amendment",
    url: "https://planning.lacounty.gov/long-range-planning/2026-adu-ordinance-amendment/",
    note: "Draft evaluation phase as of July 2026. Not in force.",
  },
  {
    label: "LA County Public Works — ADU / JADU",
    url: "https://dpw.lacounty.gov/building-and-safety/adu/",
    note: "County building plan check for unincorporated areas, through a district office or EPIC-LA.",
  },
  {
    label: "LA County Public Works — pre-approved ADU plans",
    url: "https://pw.lacounty.gov/building-and-safety/adu/pre-approved",
    note: "Three county-owned plans: 1,200 sq ft, 1,200 sq ft, and 800 sq ft. A site-specific plot plan is still required.",
  },
  {
    label: "City of Pasadena — Accessory Dwelling Units",
    url: "https://www.cityofpasadena.net/planning/planning-division/community-planning/accessory-dwelling-units/",
    note: "Pasadena ADU rules, online filing, and its own standard-plan program. Checked December 29, 2026.",
  },
  {
    label: "City of Long Beach — Accessory Dwelling Units",
    url: "https://www.longbeach.gov/lbcd/adus/",
    note: "Long Beach says it is applying state ADU law directly while a local ordinance is still in development. ADU plans are submitted in person.",
  },
  {
    label: "City of Santa Monica — Accessory Dwelling Units",
    url: "https://www.santamonica.gov/topic-explainers/accessory-dwelling-units",
    note: "Santa Monica ADU rules are in municipal code section 9.31.025.",
  },
  {
    label: "California HCD — ADU Handbook, March 2026",
    url: "https://www.hcd.ca.gov/building-standards/adu/handbook",
    note: "Statewide explanation of ADU law, including the 60-day review and fee rules.",
  },
];

export default function WhichJurisdictionPage() {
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
    datePublished: "2026-12-27",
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
      kicker="Los Angeles · Jurisdiction"
      title={
        <>
          City of LA, county, or another city: <em>which ADU rules apply?</em>
        </>
      }
      intro="State law sets the floor everywhere in California. The office that takes the plans, the local checklist, and the pre-approved plans depend on the jurisdiction. This is general information, not legal advice."
      crumbs={[
        { label: "Los Angeles", href: "/los-angeles/adu-cost" },
        { label: "Which rules apply", href: PAGE_PATH },
      ]}
      lastReviewed={LAST_REVIEWED}
    >
      <GuideCallout id="quick-answer" kicker="Quick answer">
        <p>
          Look up the parcel, not the mailing city. If the lot is in the{" "}
          <strong>City of Los Angeles</strong>, LADBS is the building
          department. If it is in <strong>unincorporated LA County</strong>,
          Regional Planning and County Building and Safety handle it. If it is
          in another city, that city does. California ADU law still applies in
          all three. A City of LA Standard Plan, a county pre-approved plan, and
          a Pasadena or Long Beach plan are not interchangeable.
        </p>
      </GuideCallout>

      <GuideJumpLinks
        links={[
          { href: "#city", label: "City of LA" },
          { href: "#county", label: "Unincorporated county" },
          { href: "#cities", label: "Nearby cities" },
          { href: "#state", label: "What stays statewide" },
        ]}
      />

      <section id="city" className="mb-14 scroll-mt-24">
        <h2 className="display-sm text-2xl text-ink mb-4">City of Los Angeles</h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          LADBS reviews and permits ADUs in the City of Los Angeles. City
          Planning&apos;s ZIMAS map is the city tool for zoning and overlays on
          those parcels. The city ADU ordinance is Ordinance 186,481, in effect
          since December 19, 2019. Later state laws still control where the
          ordinance is narrower than state law.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose">
          The city permit steps are in the{" "}
          <Link href="/los-angeles/adu-permit-process" className="text-sage-600 underline-grow">
            LADBS permit guide
          </Link>
          . Pre-approved city plans are covered in the{" "}
          <Link href="/los-angeles/standard-plan-program" className="text-sage-600 underline-grow">
            Standard Plan Program guide
          </Link>
          . YOU-ADU, the city-owned 455-square-foot plan, is free to use and
          still needs a site-specific permit review. An unpermitted city unit
          built before 2020 is covered in the{" "}
          <Link href="/los-angeles/legalize-unpermitted-adu" className="text-sage-600 underline-grow">
            legalization guide
          </Link>
          .
        </p>
      </section>

      <section id="county" className="mb-14 scroll-mt-24">
        <h2 className="display-sm text-2xl text-ink mb-4">
          Unincorporated Los Angeles County
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          LA County Planning says its ADU rules are for unincorporated areas. If
          the property is inside a city, that city is the office to call. County
          Public Works says building plan check for unincorporated areas is
          handled at a Building and Safety district office or online through
          EPIC-LA. The county asks for architectural plans, structural plans,
          and Title 24 energy calculations.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          The county&apos;s current ordinance amendment took effect August 28,
          2025. A separate 2026 amendment is still a draft. County Planning said
          in July 2026 that the draft does not have the force of law and that
          existing county and state rules still govern.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose">
          County Public Works publishes three free county-owned standard plans:
          Plan A, 1,200 square feet and 3 bedrooms; Plan B, 1,200 square feet
          and 2 bedrooms; and Plan C, 800 square feet and 1 bedroom. Those plans
          cannot be redesigned. A site-specific plot plan from Regional Planning
          is still required, and so are Title 24 calculations and agency
          referrals. The county page says private designer plans will be added
          later.
        </p>
      </section>

      <section id="cities" className="mb-14 scroll-mt-24">
        <h2 className="display-sm text-2xl text-ink mb-4">
          Nearby cities run their own counters
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          These cities are in Los Angeles County and are not on the LADBS or
          county unincorporated track. The notes below are only what each
          city&apos;s own ADU page said when checked on December 29, 2026. Other
          cities, including Burbank, Glendale, and Santa Clarita, also permit
          their own ADUs. This page does not summarize those cities because
          their current ADU pages were not reviewed for this article.
        </p>
        <ul className="space-y-4 max-w-prose">
          <li className="text-base text-ink-soft leading-relaxed">
            <strong className="text-ink">Pasadena.</strong> The city says ADU
            plans can be submitted online, that updated ADU and junior ADU rules
            took effect May 20, 2024 under Ordinance 7420, and that it has its
            own standard-plan program. Modifications to those pre-approved plans
            are not allowed.
          </li>
          <li className="text-base text-ink-soft leading-relaxed">
            <strong className="text-ink">Long Beach.</strong> The city says it
            is applying state ADU law directly because a local ordinance is
            still in development. ADU plans are submitted in person at the
            Permit Center. A historic district needs a certificate of
            appropriateness, and a coastal-zone lot needs an administrative
            coastal permit before the building permit. The city also has a
            pre-approved ADU program for new construction.
          </li>
          <li className="text-base text-ink-soft leading-relaxed">
            <strong className="text-ink">Santa Monica.</strong> The city says
            ADUs are allowed on residential and mixed-use properties under
            municipal code section 9.31.025. Its ADU guides describe the review
            as ministerial, with a possible coastal permit in the coastal zone.
            Santa Monica also publishes a pre-approved ADU program for detached
            units.
          </li>
        </ul>
      </section>

      <section id="state" className="mb-14 scroll-mt-24">
        <h2 className="display-sm text-2xl text-ink mb-4">
          Rules that do not change at the city line
        </h2>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          Wherever the lot is in California, the permitting agency must review
          an ADU application ministerially. Since January 1, 2026, it must say
          within 15 business days whether the application is complete. A
          complete application on a lot that already has a dwelling must be
          approved or denied within 60 days. An ADU with 750 square feet of
          interior livable space or less cannot be charged an impact fee.
          Connection fees and capacity charges are a separate rule and are not
          waived just because the unit is that size.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose mb-4">
          A local agency may require that an ADU be rented for a term longer
          than 30 days. It may not impose an owner-occupancy requirement on an
          ADU under Government Code section 66315. A junior ADU is different:
          state law still ties a junior ADU to owner occupancy, with limited
          exceptions. Short-term rental registration, rent stabilization, and
          just-cause eviction rules are local. This page does not restate those
          rules for every city.
        </p>
        <p className="text-base text-ink-soft leading-relaxed max-w-prose">
          Two state changes take effect January 1, 2027. AB 956 requires
          ministerial approval of two detached ADUs on many single-family lots.
          SB 1117 changes the impact-fee calculation for an ADU larger than 750
          square feet. Read the{" "}
          <Link href="/guides/california-ab-956-two-detached-adus" className="text-sage-600 underline-grow">
            AB 956 guide
          </Link>{" "}
          before you design a second unit. For a planning budget, use the{" "}
          <Link href="/los-angeles/adu-cost" className="text-sage-600 underline-grow">
            LA cost guide
          </Link>{" "}
          only if the lot is in the City of Los Angeles, or the{" "}
          <Link href="/tools/adu-cost-calculator" className="text-sage-600 underline-grow">
            cost calculator
          </Link>{" "}
          for a statewide planning range.
        </p>
      </section>

      <GuideSources
        sources={SOURCES}
        note={`Last reviewed: ${LAST_REVIEWED}. Each jurisdiction note is limited to the official page linked here, checked on that date. This is general information, not legal advice.`}
      />
      <GuideBottomCta
        guide="la-jurisdiction"
        heading="Match the builder to the permit office."
        body="Tell us the city or unincorporated community, the build type, and the timeline. We will connect you with up to three ADU builders who serve the area. Confirm the jurisdiction yourself before you file."
      />
      <GuideFaq items={FAQS} />
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
    </ContentPage>
  );
}
