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
  RelatedGuides,
} from "@/components/GuideParts";
import { GuideOptInCard } from "@/components/GuideOptInCard";
import { JsonLd } from "@/components/JsonLd";
import {
  GUIDES_REVIEWED,
  articleJsonLd,
  guideBySlug,
  guideMetadata,
} from "@/lib/guides";

const guide = guideBySlug("california-ab-956-two-detached-adus");

export const metadata: Metadata = guideMetadata(guide);

const TITLE_CLASS = "display display-loose mt-3 text-[clamp(2rem,4.2vw,3.2rem)]";

const JUMP = [
  { href: "#what-changes", label: "What changes" },
  { href: "#rentals-and-jadus", label: "Rentals and JADUs" },
  { href: "#fees", label: "750 vs. 800 sq ft" },
  { href: "#site", label: "Utilities and access" },
  { href: "#ordinances", label: "Local ordinances" },
  { href: "#taxes", label: "Property tax" },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Can I apply for two detached ADUs before January 1, 2027?",
    a: "The two-unit duty in Government Code section 66323 takes effect January 1, 2027. Until then, the ministerial detached allowance on a single-family lot is one new-construction ADU. A city can already allow more under its own ordinance. If yours does, you don't have to wait. If it doesn't, an application filed in 2026 is judged under 2026 law.",
  },
  {
    q: "Does AB 956 let me build two 800 square-foot units with no fees?",
    a: "No. Eight hundred square feet is the largest floor-area cap a city may put on each of these detached units. Impact fees are a different statute. An ADU of 750 square feet of interior livable space or less is not charged an impact fee. Above that, fees can apply, and beginning in 2027 they are aimed at the square footage over 750 for up to two ADUs. School fees are yet another rule and can apply under 750.",
  },
  {
    q: "Can I use the two ADUs as short-term rentals?",
    a: "Not under section 66323. A local agency has to require that a rental of an ADU created under that section be for a term longer than 30 days. You can live in them or house family. If you rent them, the term has to be longer than 30 days.",
  },
  {
    q: "If I build two detached ADUs, can I still add a junior ADU?",
    a: "The city does not have to approve a JADU on a lot where two detached new-construction ADUs have been built under section 66323(a)(2). One detached ADU plus a JADU is a different combination and is still in the statute. Don't count on stacking every category at once without a written read from the building department.",
  },
  {
    q: "Will a conventional lender finance both units just because the state allows them?",
    a: "Don't assume it. Agency guides classify a property using unit count, meters, addresses, and whether the units can be rented, and those guides were written and rewritten on a different schedule from California's statute. Read the financing guide and ask the lender which investor guide they deliver under before you design two units around borrowed money.",
  },
];

const SOURCES: { label: string; url: string; note: string }[] = [
  {
    label: "AB 956 (2025–2026), as chaptered — leginfo",
    url: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB956",
    note: "Quirk-Silva. Chapter 791, Statutes of 2026. Effective January 1, 2027. Amends Government Code section 66323.",
  },
  {
    label: "Government Code § 66323",
    url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=66323.",
    note: "Ministerial ADU categories, the two-detached-unit allowance, the JADU exception, and the longer-than-30-days rental rule.",
  },
  {
    label: "Government Code § 66311.5",
    url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=66311.5.",
    note: "Impact-fee exemption at 750 sq ft of interior livable space or less. SB 1117's proportionality edits take effect January 1, 2027.",
  },
  {
    label: "California HCD — ADU Handbook (March 2026)",
    url: "https://www.hcd.ca.gov/sites/default/files/docs/policy-and-research/ADU-Handbook-Update.pdf",
    note: "HCD's explanation of impact fees, school fees, and utility connection charges. The handbook predates AB 956's effective date; the statute controls if they differ.",
  },
  {
    label: "California Board of Equalization — New construction",
    url: "https://www.boe.ca.gov/proptaxes/newconstructionproperty.htm",
    note: "New construction is assessed on the value added. The existing property's base-year value is not reappraised because of the addition.",
  },
];

export default function Ab956GuidePage() {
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
          California AB 956 explained: building two detached ADUs in <em>2027</em>
        </>
      }
      titleClassName={TITLE_CLASS}
      intro="On January 1, 2027, many single-family lots in California gain a state-level right to two detached ADUs, not one. The square footage, the setbacks, and the approval path are the easy part. Fees, utilities, the junior ADU you give up, and the tax bill are where the project gets real."
      crumbs={[
        { label: "Guides", href: "/guides" },
        { label: guide.crumb, href: guide.href },
      ]}
      lastReviewed={GUIDES_REVIEWED}
    >
      <GuideCallout id="quick-answer" kicker="Quick answer">
        <p>
          AB 956 (Chapter 791, Statutes of 2026) amends Government Code section
          66323. Starting <strong>January 1, 2027</strong>, a city or county
          must <strong>ministerially</strong> approve{" "}
          <strong>two detached, new-construction ADUs</strong> on a lot with a
          proposed or existing single-family home in a residential or mixed-use
          zone. Each unit can be held to <strong>800 square feet</strong> of
          livable space and to <strong>side and rear setbacks of no more than
          four feet</strong>. A rental of an ADU created under this section
          must be for a <strong>term longer than 30 days</strong>. If those
          two detached units are built, the city{" "}
          <strong>does not have to approve a junior ADU</strong> on the same lot.
        </p>
        <p>
          Through December 31, 2026 the ministerial detached allowance on that
          lot is one. A local ordinance can already be more generous. AB 956
          is the floor, not a promise that every lot physically fits two units.
        </p>
      </GuideCallout>

      <GuideJumpLinks links={JUMP} />

      <section id="what-changes" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">What actually changes on January 1, 2027</h2>
        <p className="mb-6 max-w-prose text-base leading-relaxed text-ink-soft">
          Section 66323 is the &ldquo;notwithstanding&rdquo; list: unit types a
          local agency must approve by applying objective rules, without a
          hearing and without discretion, even when its own ADU ordinance is
          stricter. AB 956&apos;s headline edit is in paragraph (a)(2). The
          count of detached, new-construction ADUs goes from one to two.
        </p>
        <div className="mb-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-rule text-left font-mono text-xs text-ink-muted">
                <th className="py-3 pr-4 font-normal uppercase tracking-wider">On a single-family lot</th>
                <th className="py-3 pr-4 font-normal uppercase tracking-wider">Through Dec 31, 2026</th>
                <th className="py-3 font-normal uppercase tracking-wider">From Jan 1, 2027</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              <tr>
                <td className="py-4 pr-4 font-medium text-ink">Detached new-construction ADUs the city must allow</td>
                <td className="py-4 pr-4 text-ink-soft">One</td>
                <td className="py-4 text-ink-soft">Two</td>
              </tr>
              <tr>
                <td className="py-4 pr-4 font-medium text-ink">Size cap the city may impose on each</td>
                <td className="py-4 pr-4 text-ink-soft">800 sq ft of livable space</td>
                <td className="py-4 text-ink-soft">800 sq ft of livable space, each</td>
              </tr>
              <tr>
                <td className="py-4 pr-4 font-medium text-ink">Side and rear setbacks</td>
                <td className="py-4 pr-4 text-ink-soft">No more than 4 feet</td>
                <td className="py-4 text-ink-soft">No more than 4 feet</td>
              </tr>
              <tr>
                <td className="py-4 pr-4 font-medium text-ink">Rental term if you rent the ADU</td>
                <td className="py-4 pr-4 text-ink-soft">Longer than 30 days</td>
                <td className="py-4 text-ink-soft">Longer than 30 days</td>
              </tr>
              <tr>
                <td className="py-4 pr-4 font-medium text-ink">Junior ADU alongside two detached units</td>
                <td className="py-4 pr-4 text-ink-soft">Not this configuration — only one detached unit is required</td>
                <td className="py-4 text-ink-soft">City need not approve a JADU</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          A few boundaries that are easy to skip. The lot needs a proposed or
          existing single-family dwelling, in a residential or mixed-use zone.
          The two units under paragraph (a)(2) are detached and new
          construction — a garage conversion is a different paragraph. The
          800 square feet is a ceiling the city may impose, not a target you
          must hit and not a waiver of any other rule. Height stays where it
          already is, in section 66321(b)(4). AB 956 does not publish a new
          statewide height. The number depends on the lot, including proximity
          to transit. Look up the subparagraph that applies instead of
          borrowing a height from a neighboring city.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Multifamily lots are a different clause in the same section. AB 956
          does not rewrite the detached-ADU counts on multifamily property.
          Front-yard setbacks, easements, flood zones, and protected trees are
          also still there. Four-foot side and rear yards do not mean the unit
          can sit anywhere.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Ministerial is a process word. Staff checks the plans against
          objective standards and must approve what complies. It is not a
          same-week permit, it is not a coastal development permit, and it is
          not an HOA sign-off. In the coastal zone the Coastal Act can still
          require its own permit. Recorded CC&amp;Rs can still require
          architectural review even where California limits an HOA&apos;s
          ability to ban an ADU outright.
        </p>
      </section>

      <section id="rentals-and-jadus" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">
          The 30-day rental rule, and the JADU you trade away
        </h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Section 66323 requires the local agency to make a rental of an ADU
          created under that section longer than 30 days. That rule is already
          in the statute; AB 956 keeps it and renumbers it as the section
          grows. These units are not a short-term rental product. Nightly or
          weekly stays are outside the approval you just won. Longer stays,
          a family member, or your own use are inside it. Nothing in the bill
          forces you to rent.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          The junior ADU tradeoff is the part owners miss when they multiply
          two times rent. A JADU is carved out of the house: small, efficiency
          kitchen, sometimes a shared bath. Under the amended section, once
          two detached new-construction ADUs are built under paragraph (a)(2),
          the city is not required to ministerially approve a JADU on that
          lot. Two backyard buildings spend the JADU.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          The alternative combination is still on the page. One detached ADU,
          plus a JADU inside the house, remains a path, and so does a
          conversion of existing space. The statute also allows combinations
          of the listed types, with the JADU exception written on top. Whether
          a city must approve a converted unit in addition to two detached
          units is a stacking question — read the current text of section
          66323 and confirm it with the building department and HCD&apos;s
          handbook before you pro forma a third door. We will not tell you
          that you get three.
        </p>
      </section>

      <section id="fees" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">
          749, 750, and 800: the impact-fee line is not the size cap
        </h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          AB 956&apos;s 800 square feet and the impact-fee statute are
          different sentences, and they point in different directions. Building
          the largest unit the city must allow is how you step over the fee
          exemption.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Government Code section 66311.5 says a local agency, special
          district, or water corporation shall not impose an impact fee on an
          ADU that has <strong className="text-ink">750 square feet of interior
          livable space or less</strong>. A unit drawn at 750 is on the exempt
          side of that line. A unit drawn at 749 is the same exemption with a
          one-foot buffer, which matters because &ldquo;interior livable
          space&rdquo; is the city&apos;s measurement, not always the round
          number on the cover sheet. An 800 square-foot unit — the cap AB 956
          lets a city set — is over the line.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          SB 1117 amends the same fee section effective January 1, 2027, the
          day AB 956 starts. For up to two ADUs on a lot, impact fees on a
          unit larger than 750 square feet are charged proportionately to the
          primary house and <strong className="text-ink">only on the area
          above 750</strong>. An 800 square-foot ADU is not billed as if it
          were a new house. It can still be billed on those 50 square feet.
          Two units at 800 square feet can each pick up that slice. Two units
          at 750 or less pick up neither. That is the design choice, and it
          is worth more in cities with heavy impact fees than in cities
          without them.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          School impact fees are not that exemption. Units with less than 500
          square feet of interior livable space are the ones treated as not
          adding assessable space for school fees under section 66311.5 and
          Education Code section 17620. A 749 square-foot ADU can still owe
          the school district. &ldquo;Under 750 avoids most local impact
          fees&rdquo; is fair. &ldquo;Under 750 avoids every fee&rdquo; is not.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          One more split, because it saves people from a bad argument at the
          counter. The statute&apos;s definition of impact fee does{" "}
          <strong className="text-ink">not</strong> include a utility
          connection fee or a capacity charge. A separate sentence says an
          ADU is generally not a new residential use for those connection and
          capacity charges unless it is built together with a new
          single-family house. Waived or reduced connection charges still
          leave you paying the plumber and the electrician. Trenching is a
          construction cost. It is the next section.
        </p>
      </section>

      <InlineGuideCta
        guide={guide.slug}
        location="inline_calculator"
        href="/tools/adu-cost-calculator"
        label="Compare 749 and 800 in the calculator"
      >
        <p>
          Run the same city twice — once at 749 square feet, once at 800 —
          and read the fee note before you fall in love with the larger plan.
          Then check the local band on the{" "}
          <Link href="/los-angeles/adu-cost" className="text-sage-600 underline-grow">
            Los Angeles
          </Link>
          ,{" "}
          <Link href="/san-diego/adu-cost" className="text-sage-600 underline-grow">
            San Diego
          </Link>
          , or{" "}
          <Link href="/sacramento/adu-cost" className="text-sage-600 underline-grow">
            Sacramento
          </Link>
          , or{" "}
          <Link href="/san-jose/adu-cost" className="text-sage-600 underline-grow">
            San Jose
          </Link>{" "}
          cost page. The calculator is a planning range, not a fee quote.
        </p>
      </InlineGuideCta>

      <section id="site" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">
          Two pads: utilities, the panel, and whether the lot lets you in
        </h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Zoning that allows two units does not dig the trench. Each detached
          ADU wants a kitchen, a bath, heat, and usually its own water heater.
          That is a second — and a third — set of loads on a house panel that
          was sized for one dwelling. All-electric units make this worse, not
          better. A 100- or 200-amp service that is fine today often needs a
          utility service upgrade once two dwellings are added. Our{" "}
          <Link href="/los-angeles/adu-cost" className="text-sage-600 underline-grow">
            Los Angeles cost guide
          </Link>{" "}
          treats a long utility run as a $5,000–$20,000 adder and a panel
          upgrade, in that market, as often $3,000–$10,000. Those are 2026
          planning ranges for one ADU in LA, not a bid, and not a second copy
          you can paste onto unit two.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          What you can say without inventing a total: budget the trench in
          feet, not in &ldquo;utilities included.&rdquo; Sharing one trench
          for both laterals is usually cheaper than two separate digs, and it
          is still a dig — sewer slope, water, electric, and sometimes a
          grease or backwater question. If the rear unit sits below the
          street sewer, add an ejector pump to that pad. The utility&apos;s
          fee for a new service or a larger service is a separate invoice
          from the electrician&apos;s. Neither one is the impact fee you just
          avoided by staying at 750 square feet.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Access is the other physical veto. Two pads need a path for people,
          for fire access, and for the construction itself: concrete, lumber,
          and a place to turn a truck around. A side yard that is legal at
          four feet of setback can still be too narrow to build through once
          the first foundation is in. The usual sequence is to build the rear
          unit first. An alley-only lot, which the LA guide flags as a
          roughly 5–15% construction adder when equipment can&apos;t get in,
          gets harder with two units, not easier. Protected trees, a
          slope, and an easement across the only flat part of the yard will
          delete a pad that the statute still &ldquo;allows.&rdquo;
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Walk the lot with a builder before you file. If the second pad only
          works on paper, one well-sited unit — or a conversion plus one
          detached unit — will beat two compromised ones. The{" "}
          <Link
            href="/guides/garage-conversion-vs-detached-adu"
            className="text-sage-600 underline-grow"
          >
            garage-versus-detached guide
          </Link>{" "}
          is the cost version of that choice.
        </p>
      </section>

      <section id="ordinances" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">
          Cities will be behind their own websites. The statute will not.
        </h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Section 66323 applies notwithstanding the local ADU rules in
          sections 66314 through 66322. The duty to approve two detached units
          does not wait for a city council to amend its ordinance. That is
          the legal answer. The practical answer, in January 2027, is a
          counter handbook, a fee schedule, and an online checklist that still
          say &ldquo;one detached ADU.&rdquo;
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Plan on that lag. Cite the section in the application. Ask which
          objective standards staff believes they can still apply — height
          from 66321, four-foot side and rear setbacks, design standards the
          statute actually authorizes — and get a refusal in writing if
          someone tells you the second unit is discretionary. HCD reviews
          local ADU ordinances and publishes the handbook; a city that is
          simply late is a different problem from a city that has adopted a
          conflicting rule. Either way, &ldquo;the website hasn&apos;t been
          updated&rdquo; is not your only recourse, and it is also not a
          reason to start construction without a permit.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Utility departments and school districts update on their own clocks.
          The planning counter can say yes while the water district&apos;s
          form still assumes one meter and one unit. Build that into the
          schedule. Pre-approved plan catalogs, including the{" "}
          <Link
            href="/los-angeles/standard-plan-program"
            className="text-sage-600 underline-grow"
          >
            LA Standard Plan Program
          </Link>
          , speed plan check for a known design. They do not, by themselves,
          decide that two of those designs fit your lot or your panel.
        </p>
      </section>

      <section id="taxes" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">
          Property tax: the new construction, not the whole house
        </h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          California reassesses real property to market value on a change in
          ownership and on completion of new construction. It does not
          reassess the entire parcel just because you added an ADU. The
          Board of Equalization&apos;s new-construction guidance is the rule
          to hand an anxious owner: the assessor sets a base-year value for
          the new construction — the increment of market value added — and
          the value of the existing property is not reappraised because of
          that addition.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Two consequences follow. The house you have owned for years keeps
          its existing base-year value, including the Proposition 13 cap on
          how fast that piece can grow. Each new ADU adds its own assessed
          value, and that addition is what shows up on a supplemental bill.
          If construction is only partly done on the January 1 lien date, the
          assessor values the work in its unfinished state and again at
          completion. Two detached units are two additions. They are not a
          single combined discount, and they are not invisible.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          The added value is market value, which is not automatically your
          contractor&apos;s price. Assessors can look at cost, at comparable
          sales, and at income. A $350,000 build can be enrolled at a
          different number. Your tax rate is the county&apos;s, not a
          statewide ADU rate: the general levy is 1% of assessed value, and
          voted bonds and direct charges sit on top. Use the rate on your
          current bill. We will not invent one.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          A garage conversion is still new construction to the extent of the
          new work — kitchen, bath, systems — even when you didn&apos;t add
          square footage. Work taken down to the studs can be treated as
          closer to a new improvement. Routine repairs are not. This is
          assessor territory, not a line we can call for you, and it is not
          tax advice. County assessor sites (San Mateo and Santa Clara both
          publish plain-language ADU notes) describe the same split: existing
          land and untouched structure stay; the new work is added.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="display-sm mb-4 text-2xl text-ink">
          A sane sequence if you want two units
        </h2>
        <ol className="max-w-prose list-decimal space-y-3 pl-5">
          <li className="text-base leading-relaxed text-ink-soft">
            Confirm the lot is residential or mixed-use with a single-family
            dwelling, existing or proposed. Multifamily is a different count.
          </li>
          <li className="text-base leading-relaxed text-ink-soft">
            Sketch two pads at or under 750 square feet of interior livable
            space before you sketch two at 800. Price the fee difference on
            purpose.
          </li>
          <li className="text-base leading-relaxed text-ink-soft">
            Walk access, sewer slope, and the electrical service with a
            builder. If the rear pad is landlocked by the front pad, the
            statute has not solved your lot.
          </li>
          <li className="text-base leading-relaxed text-ink-soft">
            Decide the JADU question out loud. Two detached units means you
            should not underwrite a junior unit on top.
          </li>
          <li className="text-base leading-relaxed text-ink-soft">
            If you will borrow, read{" "}
            <Link href="/guides/adu-financing" className="text-sage-600 underline-grow">
              how financing treats a second ADU
            </Link>{" "}
            and ask the lender about unit count before you pay for two sets
            of plans.
          </li>
          <li className="text-base leading-relaxed text-ink-soft">
            File under section 66323, expect the local checklist to lag, and
            keep the rental term longer than 30 days if the units are rented.
          </li>
        </ol>
      </section>

      <GuideSources
        sources={SOURCES}
        note={`Last reviewed: ${GUIDES_REVIEWED}. AB 956 takes effect January 1, 2027. This is an explanation of public statutes, not legal, tax, or lending advice. Ordinances, fee schedules, and agency selling guides move; the linked official text controls.`}
      />

      <GuideOptInCard />

      <GuideBottomCta
        guide={guide.slug}
        heading="Two units only pay if the lot and the bids agree."
        body="Share the project once — one pad or two, conversion or new construction — and we'll connect you with up to three ADU builders who serve your state. They can price access, utilities, and a real scope. We don't file the permit and we don't promise the city will agree."
      />
      <RelatedGuides current={guide.slug} />
      <GuideFaq items={FAQS} />

      <JsonLd data={articleJsonLd(guide)} />
      <JsonLd data={faqJsonLd} />
    </ContentPage>
  );
}
