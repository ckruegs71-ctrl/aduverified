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
import { FinancingNotice } from "@/components/FinancingNotice";
import { GuideOptInCard } from "@/components/GuideOptInCard";
import { JsonLd } from "@/components/JsonLd";
import {
  GUIDES_REVIEWED,
  articleJsonLd,
  guideBySlug,
  guideMetadata,
} from "@/lib/guides";

const guide = guideBySlug("adu-financing");

export const metadata: Metadata = guideMetadata(guide);

const TITLE_CLASS = "display display-loose mt-3 text-[clamp(2rem,4.2vw,3.2rem)]";

const JUMP = [
  { href: "#equity", label: "Equity and LTV" },
  { href: "#ways-to-fund", label: "Five ways to fund" },
  { href: "#rental-income", label: "Projected rent" },
  { href: "#appraisals", label: "Appraisal caveats" },
  { href: "#decision-table", label: "Decision table" },
];

const PATHS: { name: string; fits: string; prices: string; rent: string; watch: string }[] = [
  {
    name: "HELOC",
    fits: "You have usable equity and want to keep the first mortgage you already have.",
    prices: "Today's appraised value, minus existing liens, inside the lender's combined LTV cap.",
    rent: "Usually ignored. You qualify on income and credit you have now.",
    watch: "The rate is often variable. The lender can freeze or cut the line.",
  },
  {
    name: "Cash-out refinance",
    fits: "You want one loan and can live with a new rate on the entire balance, not just the ADU slice.",
    prices: "Today's appraised value. Conventional cash-out caps are often tighter than a HELOC. Confirm the cap.",
    rent: "Usually ignored on a standard cash-out refinance.",
    watch: "Replaces your first mortgage. A low existing rate gets replaced along with everything else.",
  },
  {
    name: "Renovation loan (HomeStyle, FHA 203(k))",
    fits: "You need the construction money inside a mortgage, and today's equity may not cover the build.",
    prices: "As-completed value, inside that program's renovation-cost cap and loan limits.",
    rent: "Sometimes a portion, and only when that investor's guide allows it for your unit count.",
    watch: "Draws, an approved contractor, and a consultant on many FHA Standard 203(k) loans. Not a blank check.",
  },
  {
    name: "Construction loan",
    fits: "A ground-up build, often with a builder the lender will accept and inspections between draws.",
    prices: "Cost and as-completed value, on that lender's construction program — not a national formula.",
    rent: "Depends on the product. Ask before you put rent in your own spreadsheet.",
    watch: "Short term, interest during the build, and sometimes a second closing into a permanent loan.",
  },
  {
    name: "Cash, or a blend",
    fits: "You can fund design, fees, or the whole build without borrowing against the house.",
    prices: "Whatever you choose to spend. No lender appraisal required for the cash portion.",
    rent: "Irrelevant to the cash portion. Still relevant if a lender funds the rest.",
    watch: "Cash avoids interest. It does not avoid a bad bid. Blends still have to satisfy the borrowed half.",
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Will any of these loans be approved because I plan to build an ADU?",
    a: "No. An ADU plan is not an approval. Lenders underwrite credit, income, the property, title, and the investor's current guide. This page explains how the products differ so you can ask better questions. It is not a loan offer, and ADUVerified does not place mortgages.",
  },
  {
    q: "Should I wait to see today's interest rates before I choose?",
    a: "Compare structure first: does the product replace your current mortgage, is the rate fixed or variable, and is the loan sized off today's value or an as-completed value? Rates move and we don't publish a live rate. A loan officer can quote a rate for your file. A low advertised rate that resets your entire first mortgage can still be the expensive choice.",
  },
  {
    q: "Can I count future ADU rent so I qualify?",
    a: "On many ordinary HELOCs and cash-out refinances, no. Some renovation, construction, and portfolio products let a lender count a portion of market rent after a vacancy haircut, usually with an appraiser's rent schedule or a lease. Get the rule your lender will actually use, in writing, before you rely on rent to qualify.",
  },
  {
    q: "What if the ADU costs more than it appraises for?",
    a: "Then you bring the difference in cash, shrink the project, or find a lender who will not sell the loan to an investor with that rule. Cost and appraised value are different numbers. Detached units, and especially two ADUs on one lot, often have thin comparable sales, so the appraisal can land below the contractor's price.",
  },
  {
    q: "Does ADUVerified match me with a lender?",
    a: "No. We match homeowners with ADU builders. A written builder scope is what a renovation or construction lender will want to see, but the credit decision belongs to the lender.",
  },
];

const SOURCES: { label: string; url: string; note: string }[] = [
  {
    label: "Consumer Financial Protection Bureau — What is a HELOC?",
    url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-line-of-credit-heloc-en-107/",
    note: "Plain-language description of a home equity line. Not a rate sheet.",
  },
  {
    label: "Fannie Mae Selling Guide — HomeStyle Renovation",
    url: "https://selling-guide.fanniemae.com/sel/b5-3.2-01/homestyle-renovation-mortgages",
    note: "Accessory units are an example of an eligible HomeStyle improvement. Caps and property rules live in the current guide.",
  },
  {
    label: "Fannie Mae — HomeStyle Renovation FAQs",
    url: "https://singlefamily.fanniemae.com/learning-center/originating-and-underwriting/faqs-homestyle-renovation",
    note: "Confirms a detached accessory unit can be financed when the rest of the guide is met.",
  },
  {
    label: "Fannie Mae — Special property eligibility, including ADUs",
    url: "https://selling-guide.fanniemae.com/sel/b2-3-04/special-property-eligibility-considerations",
    note: "How many ADUs a one-unit property may have, and how an appraiser classifies the property. This section changes — read the current version.",
  },
  {
    label: "HUD — FHA 203(k) Rehabilitation Mortgage",
    url: "https://www.hud.gov/hud-partners/single-family-mortgage-programs-203k",
    note: "Standard versus Limited 203(k), and single-family homes with an eligible ADU as a property type.",
  },
  {
    label: "HUD — 203(k) program types",
    url: "https://www.hud.gov/hud-partners/single-family-203k",
    note: "Limited 203(k) is described here as non-structural work up to $75,000. Confirm the ceiling before you plan around it.",
  },
];

export default function AduFinancingGuidePage() {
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
          How to finance an ADU: HELOC vs. renovation loan vs. cash-out refi vs.{" "}
          <em>construction loan</em>
        </>
      }
      titleClassName={TITLE_CLASS}
      intro="Five real ways homeowners fund an accessory dwelling unit, what equity actually means to a lender, and why a detached unit — or two of them — can appraise for less than it costs. No interest rates, because a rate without your file is fiction."
      crumbs={[
        { label: "Guides", href: "/guides" },
        { label: guide.crumb, href: guide.href },
      ]}
      lastReviewed={GUIDES_REVIEWED}
    >
      <FinancingNotice />
      <p className="mb-10 text-sm leading-relaxed text-ink-soft">
        This overview sits under the{" "}
        <Link href="/financing" className="text-sage-600 underline-grow">
          financing hub
        </Link>
        . Deeper pages cover{" "}
        <Link href="/guides/home-equity-loan-vs-heloc" className="text-sage-600 underline-grow">
          home equity loans versus HELOCs
        </Link>
        ,{" "}
        <Link href="/guides/adu-after-completion-value" className="text-sage-600 underline-grow">
          after-completion value
        </Link>
        ,{" "}
        <Link href="/guides/adu-rental-income-qualifying" className="text-sage-600 underline-grow">
          whether ADU rent can count toward qualifying
        </Link>
        , and{" "}
        <Link href="/guides/adu-assistance-programs" className="text-sage-600 underline-grow">
          state assistance programs
        </Link>
        . Model a payment with your own figures in the{" "}
        <Link href="/tools/adu-payment-calculator" className="text-sage-600 underline-grow">
          payment calculator
        </Link>
        .
      </p>
      <GuideCallout id="quick-answer" kicker="Quick answer">
        <p>
          Pick the tool that matches the constraint you actually have. A{" "}
          <strong>HELOC</strong> spends equity you already have and leaves your
          first mortgage alone. A <strong>cash-out refinance</strong>
          {" "}also spends today&apos;s equity, but it replaces that first mortgage. A{" "}
          <strong>renovation loan</strong> such as Fannie Mae HomeStyle or an
          FHA 203(k), or a <strong>construction loan</strong>, can size the
          loan off the home&apos;s as-completed value — useful when today&apos;s
          equity is short — and comes with draws, inspections, and program
          rules. <strong>Cash</strong>, or cash plus one of the above, skips
          the lender on whatever you don&apos;t borrow.
        </p>
        <p>
          None of these is an approval. ADUVerified is not a lender, broker, or
          mortgage advisor. Guidelines change, and two ADUs on one lot can fall
          outside a guide written for a single accessory unit.
        </p>
      </GuideCallout>

      <GuideJumpLinks links={JUMP} />

      <section id="equity" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">Equity and LTV, without the brochure</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Equity is a remainder. Appraised value, minus every mortgage and line
          already recorded against the house. Loan-to-value (LTV) is the loan
          divided by that value. Combined LTV (CLTV) adds the other liens,
          including the HELOC limit — lenders often count the full line, not
          just what you have drawn.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Usable equity is smaller than that remainder. The lender stops at a
          cap, then subtracts closing costs and a cushion. The cap is theirs.
          It moves with credit, occupancy (you live there, or you don&apos;t),
          and whether the loan is a line, a cash-out refinance, or a renovation
          product. Treat any percentage you see in an ad as a question, not a
          promise.
        </p>
        <div className="border border-rule bg-paper-card px-6 py-5">
          <p className="kicker mb-3">Illustration, not an offer</p>
          <p className="max-w-prose text-base leading-relaxed text-ink-soft">
            Suppose a lender&apos;s cap is 80% CLTV, the house appraises at
            $1,000,000, and the first mortgage is $500,000. Maximum new
            borrowing before costs is about $300,000: $1,000,000 × 0.80 −
            $500,000. Change the cap to 70% and the room drops to $200,000.
            Change the appraisal to $900,000 and it drops again. Closing costs
            come out of whatever is left. This arithmetic is here so the words
            have a shape. It is not your number, and it is not a rate.
          </p>
        </div>
      </section>

      <section id="ways-to-fund" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">The five ways people actually fund an ADU</h2>

        <h3 className="display-sm mb-2 mt-8 text-xl text-ink">HELOC</h3>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          A home equity line of credit is a second lien. You draw it as
          architects, fees, and the builder bill you, and you pay interest on
          what you have drawn. It does not pay off the first mortgage, which
          is the entire point when that mortgage&apos;s rate is one you want
          to keep. Many lines are interest-only during a draw period, then
          convert to a repayment period. The rate is commonly variable and
          tied to an index. We are not going to pretend to know today&apos;s
          index.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          The line is sized off the home you have, not the ADU you hope to
          have. If the appraisal comes in low, or values in your neighborhood
          fall, the lender can freeze or reduce an undrawn line. A HELOC is a
          poor fit when you are equity-poor, even if the future rental looks
          strong on paper.
        </p>

        <h3 className="display-sm mb-2 mt-8 text-xl text-ink">Cash-out refinance</h3>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          A cash-out refinance replaces the first mortgage with a larger one
          and hands you the difference. One payment, often a fixed rate, and
          no second lien. The trade is that the new rate applies to the old
          balance too. If your current mortgage is the cheap one, cash-out
          can be the expensive way to raise a few hundred thousand dollars —
          you are refinancing money you already borrowed, not just the ADU.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Like a HELOC, a standard cash-out loan looks at current value.
          Conventional cash-out programs are often stricter on LTV than a
          line of credit, and owner-occupied loans are treated differently
          from rentals. FHA and VA cash-out products exist and have their own
          caps and mortgage insurance. Ask which investor the lender is
          actually selling to.
        </p>

        <h3 className="display-sm mb-2 mt-8 text-xl text-ink">
          Renovation loan: Fannie Mae HomeStyle and FHA 203(k)
        </h3>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Renovation mortgages exist for a specific problem: the house isn&apos;t
          worth enough today to borrow the cost of the work, but it may be
          worth enough once the work is done. Fannie Mae&apos;s HomeStyle
          Renovation guide lists accessory units — including a detached unit —
          among improvements the product can finance, if the rest of the
          Selling Guide is met. HUD&apos;s 203(k) program insures one loan that
          covers a purchase or refinance plus rehabilitation, and HUD lists
          single-family homes with an eligible accessory dwelling unit as a
          property type. &ldquo;Eligible&rdquo; is the word to slow down on.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Both products lend against an as-completed appraisal and hold the
          construction money in escrow. Draws follow inspections. HomeStyle
          limits how large the renovation can be relative to value; read the
          current Fannie section rather than a blog&apos;s percentage. FHA
          splits the idea in two. The Limited 203(k), as HUD describes it, is
          for non-structural work and is capped — the program-types page
          currently says $75,000. That is not a detached ADU. The Standard
          203(k) allows structural work and additions, requires a HUD-approved
          consultant, and has a minimum repair cost (HUD describes $5,000).
          A ground-up backyard unit may fit Standard 203(k) on one file and
          miss it on the next. The lender, and the consultant, decide.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Expect the lender to require a licensed contractor, a written scope,
          and plans. A design-build contract is easier to hand them than a
          stack of allowances. Our{" "}
          <Link
            href="/guides/garage-conversion-vs-detached-adu"
            className="text-sage-600 underline-grow"
          >
            quote-comparison checklist
          </Link>{" "}
          is written so that scope survives contact with an underwriter.
        </p>

        <h3 className="display-sm mb-2 mt-8 text-xl text-ink">Construction loan</h3>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          A construction loan is short-term money for a build in progress.
          The lender releases draws after inspections. You often pay interest
          only, on the amount drawn, until the unit is finished. Some loans
          convert to a permanent mortgage (one closing, or construction-to-permanent).
          Others must be paid off by a separate &ldquo;takeout&rdquo; mortgage
          when the certificate of occupancy is issued — two closings, two sets
          of fees, and a second underwrite you should not assume is automatic.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Credit unions, community banks, and lenders who market ADU-specific
          products live in this category. Terms are not standardized. Ask
          whether the loan is based on cost, on as-completed value, or on the
          lower of the two; whether your builder has to be on an approved
          list; and what happens if the build runs long. Portfolio lenders
          sometimes have more room on a two-ADU lot than an agency loan does.
          That is a maybe, not a pipeline.
        </p>

        <h3 className="display-sm mb-2 mt-8 text-xl text-ink">Cash, and blended funding</h3>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Paying cash is the only path with no appraisal, no draw schedule,
          and no investor guide. The cost is opportunity cost and concentration:
          the money is in a building you cannot sell separately in most cases.
          A blend is what a lot of projects quietly become. Cash or a small
          HELOC covers design, permits, and the first invoices. A renovation
          or construction loan, once plans are permitted and a builder is under
          contract, covers the heavy middle. The blend fails when each side
          assumes the other has already paid the utility upgrade.
        </p>
      </section>

      <InlineGuideCta
        guide={guide.slug}
        location="inline_calculator"
        href="/tools/adu-cost-calculator"
        label="Size the project in the calculator"
      >
        <p>
          Lenders fund a scope, not a vibe. Get a planning range for your
          state and build type, then take that number — not a national average
          — into the loan conversation. The calculator is free and does not
          ask for an email.
        </p>
      </InlineGuideCta>

      <section id="rental-income" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">
          How lenders look at projected ADU rent
        </h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Rent you do not have yet is the number owners most want to count,
          and the number standard mortgages most often refuse. A HELOC or a
          plain cash-out refinance typically qualifies you on documented
          income: wages, existing leases, tax returns. A pro forma for an
          unbuilt backyard unit does not pay the mortgage this month, so it
          usually does not count.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          Some products are built differently. Agency and FHA guides have
          specific sections for rental income from an ADU — a lease, or market
          rent supported by the appraisal, then a haircut for vacancy. The
          percentage, the form, and whether an unbuilt unit qualifies at all
          are in the guide the lender delivers under. Fannie Mae points lenders
          at its rental-income section from the ADU eligibility rules. If a
          loan officer says &ldquo;we can count 75% of rent,&rdquo; ask which
          section of which guide, and whether it applies before the unit has
          a certificate of occupancy.
        </p>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Even when rent counts for qualifying, it is not the same as cash
          flow. Gross rent still has to cover vacancy, the new property-tax
          bill on the construction, insurance, maintenance, and the loan. The{" "}
          <Link
            href="/guides/garage-conversion-vs-detached-adu"
            className="text-sage-600 underline-grow"
          >
            payback formula in the conversion guide
          </Link>{" "}
          is the homeowner version of that math. Run it with your rent, not
          with a lender&apos;s qualifying haircut copied in reverse.
        </p>
      </section>

      <section id="appraisals" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">
          Appraisal caveats, especially detached and multi-ADU projects
        </h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          An appraisal is an opinion of value on a form, not a confirmation of
          your builder&apos;s bid. Renovation and construction loans need an
          as-completed opinion: what the property should be worth when the
          unit is finished and legal. As-is value is the house today. The gap
          between those two numbers is where projects die.
        </p>
        <ul className="mb-4 max-w-prose space-y-3">
          <li className="text-base leading-relaxed text-ink-soft">
            <strong className="text-ink">Thin comparable sales.</strong>{" "}
            The appraiser needs recent sales of similar homes with a legal,
            permitted ADU. In many neighborhoods those sales barely exist, so
            the contributory value of a new detached unit is a judgment, often
            well below what you are about to spend. A garage conversion can be
            easier to support when nearby sales include finished accessory
            space, and harder when buyers in that market don&apos;t pay up for it.
          </li>
          <li className="text-base leading-relaxed text-ink-soft">
            <strong className="text-ink">Two units is a different property.</strong>{" "}
            Fannie Mae&apos;s posted eligibility rules tell the appraiser to
            decide whether they are looking at a one-unit home with an ADU or
            a two- to four-unit property, using things like separate meters, a
            separate address, and whether the unit can legally be rented. That
            classification changes the form, the down payment, and whether
            rent counts. The same section has also said a one-unit property
            is limited to a single ADU. Fannie has published updates that
            widen ADU eligibility. Both facts can be true of different guide
            versions. If you plan two detached units under California&apos;s{" "}
            <Link
              href="/guides/california-ab-956-two-detached-adus"
              className="text-sage-600 underline-grow"
            >
              AB 956
            </Link>
            , ask the lender — before you design — whether the investor they
            sell to will buy a loan on that lot. The right to build is not
            the right to finance.
          </li>
          <li className="text-base leading-relaxed text-ink-soft">
            <strong className="text-ink">Unpermitted space is not an ADU.</strong>{" "}
            A finished room, a rented garage, or a unit that never passed
            inspection is not the same collateral as a permitted dwelling.
            Lenders and insurers can treat it as a problem to cure, not as
            value to lend against.
          </li>
          <li className="text-base leading-relaxed text-ink-soft">
            <strong className="text-ink">Cost is not value.</strong>{" "}
            Many renovation programs will not lend more than the lower of cost and
            as-completed value, inside a percentage cap. If the bids come in
            at $350,000 and the appraisal supports $250,000 of new value, the
            difference is your cash, a smaller plan, or a different lender.
            No one reputable will &ldquo;make the appraisal work.&rdquo;
          </li>
        </ul>
        <p className="max-w-prose text-base leading-relaxed text-ink-soft">
          Order the appraisal conversation early if you are equity-tight.
          Spending $15,000 on plans for a unit no investor will lend on is
          the expensive way to learn the guide.
        </p>
      </section>

      <section id="decision-table" className="mb-14 scroll-mt-24">
        <h2 className="display-sm mb-4 text-2xl text-ink">A practical decision table</h2>
        <p className="mb-6 max-w-prose text-base leading-relaxed text-ink-soft">
          Use this to choose which conversation to have. It is not a ranking,
          and it is not a pre-approval. &ldquo;Usually&rdquo; means a standard
          version of the product — a portfolio lender can write a different one.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-rule text-left font-mono text-xs text-ink-muted">
                <th className="py-3 pr-4 font-normal uppercase tracking-wider">Path</th>
                <th className="py-3 pr-4 font-normal uppercase tracking-wider">Fits when</th>
                <th className="py-3 pr-4 font-normal uppercase tracking-wider">Sized from</th>
                <th className="py-3 pr-4 font-normal uppercase tracking-wider">Projected rent</th>
                <th className="py-3 font-normal uppercase tracking-wider">Watch-out</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {PATHS.map((row) => (
                <tr key={row.name} className="align-top">
                  <td className="py-4 pr-4 font-medium text-ink">{row.name}</td>
                  <td className="py-4 pr-4 text-ink-soft">{row.fits}</td>
                  <td className="py-4 pr-4 text-ink-soft">{row.prices}</td>
                  <td className="py-4 pr-4 text-ink-soft">{row.rent}</td>
                  <td className="py-4 text-ink-soft">{row.watch}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="display-sm mb-4 text-2xl text-ink">What to gather before you call a lender</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          You don&apos;t need a finished design. You do need enough that the
          answer is about your property rather than about ADUs in general.
        </p>
        <ol className="max-w-prose list-decimal space-y-3 pl-5">
          <li className="text-base leading-relaxed text-ink-soft">
            A recent mortgage statement and a guess you distrust of the
            home&apos;s value — then let the appraiser replace the guess.
          </li>
          <li className="text-base leading-relaxed text-ink-soft">
            Build type, rough size, and whether you will live in the main
            house. Occupancy changes the product.
          </li>
          <li className="text-base leading-relaxed text-ink-soft">
            A planning-range cost from the{" "}
            <Link href="/tools/adu-cost-calculator" className="text-sage-600 underline-grow">
              calculator
            </Link>{" "}
            or the city page for{" "}
            <Link href="/los-angeles/adu-cost" className="text-sage-600 underline-grow">
              Los Angeles
            </Link>
            ,{" "}
            <Link href="/san-diego/adu-cost" className="text-sage-600 underline-grow">
              San Diego
            </Link>
            ,{" "}
            <Link href="/phoenix/adu-cost" className="text-sage-600 underline-grow">
              Phoenix
            </Link>
            ,{" "}
            <Link href="/seattle/adu-cost" className="text-sage-600 underline-grow">
              Seattle
            </Link>
            ,{" "}
            <Link href="/portland/adu-cost" className="text-sage-600 underline-grow">
              Portland
            </Link>
            ,{" "}
            <Link href="/austin/adu-cost" className="text-sage-600 underline-grow">
              Austin
            </Link>
            ,{" "}
            <Link href="/sacramento/adu-cost" className="text-sage-600 underline-grow">
              Sacramento
            </Link>
            ,{" "}
            <Link href="/san-jose/adu-cost" className="text-sage-600 underline-grow">
              San Jose
            </Link>
            , or whichever market you are actually in.
          </li>
          <li className="text-base leading-relaxed text-ink-soft">
            One sentence on rent: the unit will be rented long-term, used by
            family, or both. If California and a rental, read the longer-than-30-days
            rule in the{" "}
            <Link
              href="/guides/california-ab-956-two-detached-adus"
              className="text-sage-600 underline-grow"
            >
              AB 956 guide
            </Link>{" "}
            before you underwrite a short-term-rental fantasy.
          </li>
          <li className="text-base leading-relaxed text-ink-soft">
            The question, asked verbatim: &ldquo;Which guide are you delivering
            under, does it allow my unit count, and will you count any
            projected rent before the ADU is built?&rdquo;
          </li>
        </ol>
      </section>

      <GuideSources
        sources={SOURCES}
        note={`Last reviewed: ${GUIDES_REVIEWED}. Loan products, LTV caps, renovation ceilings, and ADU counts in agency guides change. Open the linked section and ask the lender which version they use. Nothing here is a rate, a commitment, or tax advice.`}
      />

      <GuideOptInCard />

      <GuideBottomCta
        guide={guide.slug}
        heading="A lender prices a scope. Get the scope from builders."
        body="We don't place loans and we don't promise a payment. We connect you with up to three ADU builders so the number in your financing conversation is a written project, not a rule of thumb. Free for homeowners."
      />
      <RelatedGuides current={guide.slug} />
      <GuideFaq items={FAQS} />

      <JsonLd data={articleJsonLd(guide)} />
      <JsonLd data={faqJsonLd} />
    </ContentPage>
  );
}
