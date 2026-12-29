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

const guide = guideBySlug("garage-conversion-vs-detached-adu");

export const metadata: Metadata = guideMetadata(guide);

const TITLE_CLASS = "display display-loose mt-3 text-[clamp(2rem,4.2vw,3.2rem)]";

const JUMP = [
  { href: "#comparison", label: "Side by side" },
  { href: "#drivers", label: "Cost drivers" },
  { href: "#surprises", label: "Slab, sewer, panel" },
  { href: "#payback", label: "Payback formula" },
  { href: "#plans", label: "Pre-approved plans" },
  { href: "#checklist", label: "Quote checklist" },
];

const CHECKLIST: { n: string; title: string; body: string }[] = [
  {
    n: "01",
    title: "Same kind of square foot",
    body: "Interior livable area, stated separately from porch, garage, or mechanical space. A 500 sq ft livable conversion and a 500 sq ft detached unit are different buildings. The number you compare still has to be the same kind of number.",
  },
  {
    n: "02",
    title: "A spec, not a grade",
    body: "Heating and cooling, water heater, window type, insulation, flooring, bath fixtures, and the appliance list — including who buys the appliances. \"Builder grade\" is not a spec. If one bid assumes a mini-split and the other assumes central heat, you are not comparing units.",
  },
  {
    n: "03",
    title: "Who pays for thinking",
    body: "Architectural plans, structural engineering, energy calculations, and a survey. A build-only bid that assumes you already paid a designer is cheaper until you add the designer back. A design-build bid that includes them is not automatically more expensive.",
  },
  {
    n: "04",
    title: "City fees as line items",
    body: "Plan check, building permit, school fees, impact fees. \"By owner\" is not a number. On a California ADU, whether you are over 750 sq ft of interior livable space changes the impact-fee line. Ask each bidder which size they used.",
  },
  {
    n: "05",
    title: "Utilities in feet",
    body: "Sewer connection or ejector pump, water, electrical service upgrade, trench length, gas if any. A blank \"utilities by owner\" line is where conversion bids hide the sewer and the panel.",
  },
  {
    n: "06",
    title: "Existing conditions, named",
    body: "Conversions: slab demolition and replacement, vapor barrier, ceiling height, new headers, dry rot, termites, and whether the garage was built as a habitable structure (it wasn't). Detached bids should name the foundation type instead of pretending there is nothing in the ground.",
  },
  {
    n: "07",
    title: "The site around the box",
    body: "Demolition, haul-off, tree protection, access for a pump or a crane, landscape repair, driveway. Alley-only access is a cost on both types. It is not a detail.",
  },
  {
    n: "08",
    title: "Allowances and the change-order markup",
    body: "Fixed prices versus allowances, and the markup if you change a line after signing. Mid-project changes are often priced above the original line — our LA cost guide uses 15–25% as the planning sting. Get each bidder's markup in writing.",
  },
  {
    n: "09",
    title: "Contingency, and who keeps it",
    body: "Who holds the contingency, what it may be spent on, and whether an unused balance comes back to you. A low bid with no contingency is a change order that hasn't been written yet.",
  },
  {
    n: "10",
    title: "Exclusions in one list",
    body: "Furniture, window coverings, appliances, fencing, a permit expediter, lender inspections, temporary housing. If it is missing from both bids, add it once. If it is missing from only one, add it there before you rank them.",
  },
  {
    n: "11",
    title: "A schedule with a start that means something",
    body: "Design, permit, and construction as three durations. A four-month build that cannot start until month ten is not a four-month project. Ask what happens when the city, not the builder, is the delay.",
  },
  {
    n: "12",
    title: "The contract type, the license, the warranty",
    body: "Design-build is one contract. Build-only is a contract to execute plans you supply. Neither is virtuous. Write down the license number and classification, insurance, and warranty length next to the price. If you cannot put both bids on this sheet, you don't have two bids. You have two stories.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Is a garage conversion always cheaper than a detached ADU?",
    a: "Often, not always. You are reusing a roof and some walls, so the starting point is lower. A failed slab, a sewer that has to be pumped uphill, a full electrical service upgrade, or a ceiling that is too low can eat the savings. Compare written scopes, not the category.",
  },
  {
    q: "How do I calculate rental payback?",
    a: "Divide total project cost by net annual rent. Net annual rent is gross rent minus vacancy, the property tax on the new construction, insurance, and maintenance. That is a screening payback in years, before any loan payment. If you finance the build, subtract debt service or you will overstate how fast it pays back. It ignores appreciation and income tax.",
  },
  {
    q: "Do pre-approved city plans work for a garage conversion?",
    a: "Rarely as a drop-in. A catalog plan assumes a new building. A conversion inherits the garage you have: its slab, its height, its location over the sewer. Pre-approved plans earn their keep on detached new construction, where plan check is otherwise spent re-reviewing a box the city has already accepted. You still submit a site plan.",
  },
  {
    q: "What should I do with two bids that aren't on the same scope?",
    a: "Send both bidders the checklist on this page and ask for a revised number on that sheet. Ranking a design-build price against a build-only price, or a price that excludes the panel against one that includes it, will pick the wrong builder for a confident reason.",
  },
  {
    q: "Does converting the garage replace my parking?",
    a: "In California, state ADU law generally stops a city from requiring replacement parking when a garage is converted to an ADU. Other states, and some HOAs, do not follow that rule. Losing the parking still has a daily-life cost even when the city cannot force you to rebuild it. Confirm the rule where the lot actually is.",
  },
];

const SOURCES: { label: string; url: string; note: string }[] = [
  {
    label: "ADUVerified — Los Angeles ADU cost guide",
    url: "https://aduverified.com/los-angeles/adu-cost",
    note: "2026 planning bands used as the high-cost reference on this page: detached $200k–$400k, garage conversion $100k–$220k, and the utility and change-order adders cited below.",
  },
  {
    label: "LA Department of Building and Safety — ADU Standard Plan Program",
    url: "https://dbs.lacity.gov/standard-plans-page-filtered",
    note: "Pre-approved detached (and other) designs. A catalog plan still needs a site-specific submittal.",
  },
  {
    label: "California HCD — ADU Handbook (March 2026)",
    url: "https://www.hcd.ca.gov/sites/default/files/docs/policy-and-research/ADU-Handbook-Update.pdf",
    note: "Impact-fee and utility-charge framework. Pair with Government Code section 66311.5 for the 750 sq ft line.",
  },
  {
    label: "Government Code § 66311.5",
    url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=66311.5.",
    note: "Impact fees and the 750 sq ft interior-livable-space exemption.",
  },
  {
    label: "California Board of Equalization — New construction",
    url: "https://www.boe.ca.gov/proptaxes/newconstructionproperty.htm",
    note: "Why the payback formula uses tax on the new work, not a reassessment of the whole house.",
  },
];

export default function GarageVsDetachedGuidePage() {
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
          Garage conversion vs. detached ADU: real cost, payback, and{" "}
          <em>scope</em>
        </>
      }
      titleClassName={TITLE_CLASS}
      intro="A conversion reuses a building that was never meant to be lived in. A detached ADU is a small house with a blank site. The cheaper category is whichever one survives its own surprises — and you can only see that if both quotes describe the same work."
      crumbs={[
        { label: "Guides", href: "/guides" },
        { label: guide.crumb, href: guide.href },
      ]}
      lastReviewed={GUIDES_REVIEWED}
    >
      <GuideCallout id="quick-answer" kicker="Quick answer">
        <p>
          On this site&apos;s 2026 Los Angeles cost guide, a{" "}
          <strong>garage conversion</strong> plans at{" "}
          <strong>$100,000–$220,000</strong> and a <strong>detached ADU</strong>{" "}
          at <strong>$200,000–$400,000</strong>, with conversions often
          finishing on a shorter calendar (about 8–12 months versus 12–18).
          Those are high-cost California ranges, not a national price and not
          a bid. The conversion wins when the slab, the sewer, and the
          electrical panel are ordinary. It stops winning when they aren&apos;t.
        </p>
        <p>
          Screen the rental with one formula:{" "}
          <strong>payback in years = total project cost ÷ net annual rent</strong>,
          after vacancy, tax on the new construction, insurance, and
          maintenance, and before the loan. Then force every quote — design-build
          or build-only — onto the same checklist.
        </p>
      </GuideCallout>

      <GuideJumpLinks links={JUMP} />

      <section id="comparison" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Side by side</h2>
        <p className="mb-6 max-w-prose text-base leading-relaxed text-ink-soft">
          LA is the expensive reference because that is where our most detailed
          public ranges live.{" "}
          <Link href="/phoenix/adu-cost" className="text-sage-600 underline-grow">
            Phoenix
          </Link>
          ,{" "}
          <Link href="/austin/adu-cost" className="text-sage-600 underline-grow">
            Austin
          </Link>
          ,{" "}
          <Link href="/portland/adu-cost" className="text-sage-600 underline-grow">
            Portland
          </Link>
          ,{" "}
          <Link href="/seattle/adu-cost" className="text-sage-600 underline-grow">
            Seattle
          </Link>
          ,{" "}
          <Link href="/san-diego/adu-cost" className="text-sage-600 underline-grow">
            San Diego
          </Link>
          ,{" "}
          <Link href="/los-angeles/adu-cost" className="text-sage-600 underline-grow">
            Los Angeles
          </Link>
          ,{" "}
          <Link href="/sacramento/adu-cost" className="text-sage-600 underline-grow">
            Sacramento
          </Link>
          , and{" "}
          <Link href="/san-jose/adu-cost" className="text-sage-600 underline-grow">
            San Jose
          </Link>{" "}
          each have their own page, and the{" "}
          <Link href="/tools/adu-cost-calculator" className="text-sage-600 underline-grow">
            cost calculator
          </Link>{" "}
          adjusts a 2026 baseline by state. Don&apos;t carry an LA total into
          a Texas bid.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-rule text-left font-mono text-xs text-ink-muted">
                <th className="py-3 pr-4 font-normal uppercase tracking-wider" />
                <th className="py-3 pr-4 font-normal uppercase tracking-wider">Garage conversion</th>
                <th className="py-3 font-normal uppercase tracking-wider">Detached ADU</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              <tr className="align-top">
                <td className="py-4 pr-4 font-medium text-ink">What you start with</td>
                <td className="py-4 pr-4 text-ink-soft">A roof, some walls, and a slab poured for a car.</td>
                <td className="py-4 text-ink-soft">Dirt. Foundation, frame, roof, and envelope are all new.</td>
              </tr>
              <tr className="align-top">
                <td className="py-4 pr-4 font-medium text-ink">LA 2026 all-in band</td>
                <td className="py-4 pr-4 text-ink-soft">$100k–$220k, often 350–500 sq ft.</td>
                <td className="py-4 text-ink-soft">$200k–$400k, often 600–1,200 sq ft.</td>
              </tr>
              <tr className="align-top">
                <td className="py-4 pr-4 font-medium text-ink">What moves the price</td>
                <td className="py-4 pr-4 text-ink-soft">Slab, sewer, ceiling height, moisture, panel.</td>
                <td className="py-4 text-ink-soft">Size, foundation, trench distance, finish, access.</td>
              </tr>
              <tr className="align-top">
                <td className="py-4 pr-4 font-medium text-ink">LA timeline, planning</td>
                <td className="py-4 pr-4 text-ink-soft">About 8–12 months, if the shell cooperates.</td>
                <td className="py-4 text-ink-soft">About 12–18 months, including design and permit.</td>
              </tr>
              <tr className="align-top">
                <td className="py-4 pr-4 font-medium text-ink">Pre-approved plan</td>
                <td className="py-4 pr-4 text-ink-soft">Rarely a fit. The building already has opinions.</td>
                <td className="py-4 text-ink-soft">Often the point of a city catalog.</td>
              </tr>
              <tr className="align-top">
                <td className="py-4 pr-4 font-medium text-ink">Fee strategy</td>
                <td className="py-4 pr-4 text-ink-soft">Easier to land at 500 or 750 sq ft because the shell is small.</td>
                <td className="py-4 text-ink-soft">Easy to drift to 800 sq ft and cross California&apos;s impact-fee line.</td>
              </tr>
              <tr className="align-top">
                <td className="py-4 pr-4 font-medium text-ink">When it wins</td>
                <td className="py-4 pr-4 text-ink-soft">Sound garage, short utility run, you want the smaller check.</td>
                <td className="py-4 text-ink-soft">No usable garage, or you want a plan the rent actually supports.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="drivers" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Cost drivers that are not the finish package</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Finishes are the part owners like to debate, and they are rarely the
          part that blows the budget. Both build types share soft costs —
          design, plan check, permit, school fees, utility hookups. On the LA
          guide those soft costs are often $15,000–$35,000 on top of
          construction. Both share site problems: slope, a long trench, alley
          access, a protected tree. The LA guide&apos;s planning adders are
          roughly $15,000–$50,000 for a real slope, $5,000–$20,000 for a long
          utility run, $3,000–$10,000 for a panel upgrade in that city, and
          about 5–15% when the lot is alley-only. Use them as a checklist of
          questions, then replace them with your bids.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          The conversion&apos;s unique drivers are the three in the next
          section: slab, sewer, panel. The detached unit&apos;s unique drivers
          are everything the garage already pretended to solve — foundation,
          structure, weather barrier — plus the distance from the house to the
          pad. A detached unit also has an easier time becoming the floor
          plan a tenant will pay for: a real bedroom, light on two sides, a
          bit of yard. A converted two-car garage is often a studio whether
          you wanted a studio or not.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Timeline follows the same split. Conversions skip a foundation and
          a frame, so construction itself is shorter, until a slab replacement
          or a service upgrade puts the months back. Detached projects spend
          longer in design and plan check unless a{" "}
          <Link
            href="/los-angeles/standard-plan-program"
            className="text-sage-600 underline-grow"
          >
            pre-approved plan
          </Link>{" "}
          takes that review off the table. The LA guide calls a standard plan
          the single biggest schedule cut in that city, on the order of
          months, not days. It does not pour concrete.
        </p>
      </section>

      <section id="surprises" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">
          Slab, sewer, and panel: the conversion surprises
        </h2>
        <h3 className="display-sm mb-2 text-xl text-ink">The slab</h3>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          A garage slab is a driveway that happens to be indoors. It is often
          thinner than a house slab, lightly reinforced or not reinforced,
          sloped so water runs to the door, and sitting at a height that
          doesn&apos;t match a finished floor. Habitable space wants a vapor
          barrier, a level floor, and enough thickness to be a floor rather
          than a parking pad. Sometimes a topping slab fixes it. Sometimes
          the right answer is to cut it out and pour again. You cannot know
          which from the street. A bid that says &ldquo;floor included&rdquo;
          without saying which of those two jobs it priced is not a bid you
          can compare.
        </p>
        <h3 className="display-sm mb-2 mt-8 text-xl text-ink">The sewer</h3>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          A garage floor drain, if it has one, is not a bathroom sewer. The
          new bath and kitchen have to reach a sanitary line with the right
          slope. When the garage sits below the street main — common on
          sloping lots and some basements — the fixture needs a pump, and
          pumps fail on a Saturday. When the main is across a yard, you are
          trenching whether the building is old or new. Ask for the path, the
          length, and whether an ejector is in the number. &ldquo;Tie into
          existing&rdquo; is not a path.
        </p>
        <h3 className="display-sm mb-2 mt-8 text-xl text-ink">The panel</h3>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Garages often have a small subpanel sized for a door opener and a
          freezer. A dwelling wants a kitchen, lighting, heating and cooling,
          and a water heater. The main house service may have no room left,
          especially if the range and the dryer are already electric. A
          service upgrade is a utility appointment plus an electrician, and
          the two invoices are easy to leave out of a construction bid. The
          same upgrade shows up on detached projects. It shows up on
          conversions more often than owners expect, because the garage
          looked like it already had power.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Ceiling height, uninsulated walls, a roof that was never an
          occupied roof, and dry rot at the sill plate belong on the same
          list. None of them mean &ldquo;don&apos;t convert.&rdquo; They mean
          the attractive starting price was the price of a different project.
        </p>
      </section>

      <InlineGuideCta
        guide={guide.slug}
        location="inline_calculator"
        href="/tools/adu-cost-calculator"
        label="Run both build types"
      >
        <p>
          Put a conversion and a detached unit through the calculator for
          your state before you ask builders to price only the one you&apos;ve
          already decided on. Then open the city page —{" "}
          <Link href="/los-angeles/adu-cost" className="text-sage-600 underline-grow">
            Los Angeles
          </Link>
          ,{" "}
          <Link href="/san-diego/adu-cost" className="text-sage-600 underline-grow">
            San Diego
          </Link>
          ,{" "}
          <Link href="/sacramento/adu-cost" className="text-sage-600 underline-grow">
            Sacramento
          </Link>
          ,{" "}
          <Link href="/san-jose/adu-cost" className="text-sage-600 underline-grow">
            San Jose
          </Link>
          , and the other markets linked at the bottom — and see which band
          you are actually in.
        </p>
      </InlineGuideCta>

      <section id="payback" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">
          The payback formula, and a worked illustration
        </h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Simple payback answers one question: if the rent does what you
          assume, how many years of net rent cover the money you put into the
          building? It is a screen. It is not an internal rate of return, it
          ignores appreciation, and it ignores income tax.
        </p>
        <div className="mb-6 border border-rule bg-paper-card px-6 py-5 font-mono text-sm leading-relaxed text-ink">
          <p>Payback (years) = Total project cost ÷ Net annual rent</p>
          <p className="mt-3 text-ink-soft">
            Net annual rent = (monthly rent × 12) − vacancy − property tax on
            the new construction − insurance − maintenance
          </p>
        </div>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Total project cost means all-in: construction, design, permits, fees,
          the panel, the trench, and the appliances you will actually buy. Net
          annual rent is what is left after the costs of having a tenant, not
          the rent in the listing. Property tax belongs in the formula as tax
          on the <strong className="text-ink">new</strong>{" "}
          assessed value. In
          California the existing house is not reassessed just because you
          added an ADU; the Board of Equalization treats the new work as its
          own base-year value. The general levy is 1% of assessed value.
          Local bonds and direct charges make the bill higher. Use your
          county&apos;s rate. Do not use the contractor&apos;s price as if it
          were the assessment — the assessor may enroll a different number.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          If you borrow, this formula is not your cash payback until you
          subtract the year&apos;s debt service. A HELOC and a cash-out
          refinance do that subtraction differently. The{" "}
          <Link href="/guides/adu-financing" className="text-sage-600 underline-grow">
            financing guide
          </Link>{" "}
          is about which loan, not about a rate we refuse to invent.
        </p>
        <div className="border border-rule bg-paper-soft px-6 py-5">
          <p className="kicker mb-3">Illustration — replace every input</p>
          <p className="mb-3 max-w-prose text-base leading-relaxed text-ink-soft">
            Suppose a garage conversion at $180,000, inside the LA guide&apos;s
            $100,000–$220,000 band, and a rent of $2,400 a month, inside that
            guide&apos;s $2,200–$3,200 band for a 600–800 sq ft one-bedroom in
            2026. These are placeholders so the division is visible. They are
            not a rent survey and not your bid.
          </p>
          <ul className="max-w-prose space-y-1 font-mono text-sm text-ink-soft">
            <li>Gross rent: $2,400 × 12 = $28,800</li>
            <li>Vacancy, one month: − $2,400</li>
            <li>Insurance, placeholder: − $1,800</li>
            <li>Maintenance, placeholder: − $1,500</li>
            <li>Tax on the new work, placeholder: − $2,000</li>
            <li>Net annual rent: $21,100</li>
            <li>Payback before any loan: $180,000 ÷ $21,100 ≈ 8.5 years</li>
          </ul>
          <p className="mt-3 max-w-prose text-base leading-relaxed text-ink-soft">
            Change the rent, the vacancy, or the slab allowance and the year
            count moves. A detached unit at the middle of the LA detached
            band ($280,000 in that guide&apos;s own ROI sketch) needs a
            higher net rent, or more years, to clear the same test. That can
            still be the right building if it is the one a tenant will
            actually rent.
          </p>
        </div>
      </section>

      <section id="plans" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">
          Where pre-approved city plans help — and where they don&apos;t
        </h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          A pre-approved or standard plan is a design the city has already
          checked against its building code. Plan check then spends its time
          on whether that design fits your lot, not on whether the stair
          is legal in the abstract. Los Angeles runs the largest catalog we
          write about; the{" "}
          <Link
            href="/los-angeles/standard-plan-program"
            className="text-sage-600 underline-grow"
          >
            Standard Plan Program guide
          </Link>{" "}
          covers how it works. Other cities on this site — San Diego,
          Sacramento, Portland, Seattle — have their own programs, linked
          from the state and city pages.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          The fit is detached new construction. A catalog unit is a new box
          with known dimensions. Your garage is a specific box with a specific
          crack in the slab. Forcing a standard plan onto a conversion usually
          means redrawing it until it is no longer the standard plan. Use the
          catalog when you are building new and the lot can take the plan&apos;s
          footprint, setbacks included. Still submit the site, the utilities,
          and the energy documents the city did not pre-approve, because it
          can&apos;t: they are yours.
        </p>
      </section>

      <section id="checklist" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">
          A checklist for design-build vs. build-only quotes
        </h2>
        <p className="mb-6 max-w-prose text-base leading-relaxed text-ink-soft">
          Design-build is one company from drawings through keys. Build-only
          is a contractor pricing plans someone else already drew. Both are
          legitimate. They are comparable only after you put the same scope
          under both prices. Send this list back with the bids.
        </p>
        <ol className="space-y-6">
          {CHECKLIST.map((item) => (
            <li key={item.n} className="border-t border-rule pt-5">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-ink-muted">{item.n}</span>
                <h3 className="display-sm text-lg text-ink">{item.title}</h3>
              </div>
              <p className="mt-2 max-w-prose pl-10 text-base leading-relaxed text-ink-soft">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <InlineGuideCta
        guide={guide.slug}
        location="inline_match"
        href="/#lead-form"
        label="Get matched with up to 3 builders"
      >
        <p>
          Once the checklist exists, the useful next step is two or three
          builders pricing that sheet — not a fourth article. Tell us the
          city, whether you are converting or building detached, and the
          rough size. We pass it to up to three ADU builders in your state.
          Free for homeowners. You still verify the license before you sign.
        </p>
      </InlineGuideCta>

      <GuideSources
        sources={SOURCES}
        note={`Last reviewed: ${GUIDES_REVIEWED}. Cost bands are 2026 planning ranges from our Los Angeles guide, not quotes. Payback inputs in the illustration are placeholders. Replace them with your bids, a rent you can support, an insurance quote, and your county tax rate.`}
      />

      <GuideOptInCard />

      <GuideBottomCta
        guide={guide.slug}
        heading="Same scope, then real bids."
        body="Use the calculator to see which build type is even in range. Then send the project through the quote form so up to three builders price a scope you can compare. We don't guarantee the low number, and we don't check the license for you."
      />
      <RelatedGuides current={guide.slug} />
      <GuideFaq items={FAQS} />

      <JsonLd data={articleJsonLd(guide)} />
      <JsonLd data={faqJsonLd} />
    </ContentPage>
  );
}
