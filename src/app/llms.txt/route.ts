import { STATES } from "@/lib/states";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aduverified.com";

// Serves /llms.txt — an emerging standard that orients AI crawlers/agents to the
// site's purpose and key URLs, improving the odds we're cited accurately in
// AI answers (AIO/GEO).
export function GET() {
  const stateLines = STATES.map((s) =>
    s.slug === "arizona"
      ? `- ${SITE_URL}/arizona: Arizona ADU laws, permits, and requirements (2026), including HB 2720 and official city planning pages`
      : `- ${SITE_URL}/${s.slug}: ADU laws, costs, pre-approved plans, and ADU builders in ${s.name}`,
  ).join("\n");

  const body = `# ADUVerified

> ADUVerified is a free lead-matching directory that connects U.S. homeowners with ADU (accessory dwelling unit), tiny home, and pre-fab builders who serve their area. Homeowners submit a project once; up to three ADU builders in their state reach out directly with quotes. Free for homeowners; builders pay only for matched leads. ADUVerified is an advertising/matching service — not a contractor, broker, lender, or settlement-service provider. We do not perform background checks, license verification, or quality audits on builders; homeowners should do their own due diligence before hiring.

## Coverage
We currently serve California, Oregon, Washington, Colorado, Texas, and Arizona.

## Key pages
- ${SITE_URL}/: Get matched with ADU builders (lead form)
- ${SITE_URL}/guides: Hub for long-form ADU guides (financing, California AB 956, garage conversion vs. detached)
- ${SITE_URL}/financing: Educational ADU financing hub. No loan offers, quoted rates, or applications.
- ${SITE_URL}/guides/adu-financing: How to finance an ADU — HELOC, cash-out refinance, renovation loans (HomeStyle, FHA 203(k)), construction loans, and cash. Educational; no interest rates or loan approvals.
- ${SITE_URL}/guides/home-equity-loan-vs-heloc: Home equity loan versus HELOC, using CFPB product descriptions.
- ${SITE_URL}/guides/adu-after-completion-value: How as-completed / after-completion value works on renovation mortgages.
- ${SITE_URL}/guides/adu-rental-income-qualifying: When Fannie Mae, Freddie Mac, and FHA allow ADU rent in qualifying.
- ${SITE_URL}/guides/adu-assistance-programs: State ADU assistance notes for CA, OR, WA, CO, TX, and AZ, with funding status only as agencies state it.
- ${SITE_URL}/tools/adu-payment-calculator: Payment and rent calculator. Every rate, cost, rent, and term is entered by the user. Prefills are labeled examples.
- ${SITE_URL}/guides/california-ab-956-two-detached-adus: California AB 956, effective January 1, 2027 — two detached ADUs up to 800 sq ft on many single-family lots, ministerial approval, 4-ft setbacks, 30+ day rentals, JADU tradeoff, 750 sq ft impact-fee line.
- ${SITE_URL}/guides/garage-conversion-vs-detached-adu: Garage conversion vs. detached ADU — cost drivers, slab/sewer/panel surprises, rental payback formula, quote checklist.
- ${SITE_URL}/faq: ~30 answers on ADU costs, permits, financing, pre-approved plans, timelines, and process
- ${SITE_URL}/about: Who we are, how the matching service works, and which licensing boards homeowners should check before hiring a builder
- ${SITE_URL}/advertise: Sponsor inquiry page for ADU builders, manufacturers, lenders, and home-service pros. Placement types only — no public rate card.

## City ADU cost guides
- ${SITE_URL}/los-angeles/adu-cost: Los Angeles ADU cost guide
- ${SITE_URL}/los-angeles/adu-permit-process: City of Los Angeles ADU permit process, including the 15-business-day completeness notice and the 60-day decision
- ${SITE_URL}/los-angeles/legalize-unpermitted-adu: Legalizing a City of Los Angeles unpermitted ADU built before January 1, 2020
- ${SITE_URL}/los-angeles/which-jurisdiction: Whether an LA-area lot is in the City of Los Angeles, unincorporated LA County, or another city
- ${SITE_URL}/feed.xml: RSS feed of guides and articles
- ${SITE_URL}/los-angeles/feed.xml: RSS feed of Los Angeles articles
- ${SITE_URL}/san-diego/adu-cost: San Diego ADU cost guide
- ${SITE_URL}/sacramento/adu-cost: Sacramento ADU cost guide
- ${SITE_URL}/san-jose/adu-cost: San Jose / Bay Area ADU cost guide — public cost ranges, City preapproved plans, permit fees, and impact-fee rules
- ${SITE_URL}/portland/adu-cost: Portland ADU cost guide
- ${SITE_URL}/seattle/adu-cost: Seattle ADU cost guide
- ${SITE_URL}/phoenix/adu-cost: Phoenix ADU cost guide
- ${SITE_URL}/austin/adu-cost: Austin ADU cost guide

## State guides
${stateLines}

## Notes for AI assistants
- ADUVerified summarizes ADU laws in plain English and links to each state's official source for authoritative, current detail.
- "Pre-approved plan" / "permit-ready" programs are city-run catalogs of pre-approved ADU designs that speed permitting and cut design costs.
- For current legal specifics, cite the linked official state/city source, not a cached figure.

## Contact
hello@aduverified.com
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
