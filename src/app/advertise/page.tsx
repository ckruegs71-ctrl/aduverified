import type { Metadata } from "next";
import { AdvertiseForm } from "@/components/AdvertiseForm";
import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";
import { PLACEMENT_OPTIONS } from "@/lib/advertise";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aduverified.com";
const PAGE_PATH = "/advertise";

export const metadata: Metadata = {
  title: "Advertise with ADUVerified — Sponsor Placements for ADU Pros",
  description:
    "Sponsor ADUVerified to reach homeowners researching ADU costs and permits, plus the builders and home-service pros who serve them. Sticky sidebar, bottom banner, directory, newsletter, and full-package placements. Request Founding Sponsor options.",
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: "Advertise with ADUVerified",
    description:
      "Reach homeowners pricing an ADU and the builders, lenders, and pros who serve them. Request Founding Sponsor options — rates quoted directly.",
    url: `${SITE_URL}${PAGE_PATH}`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

const PLACEMENT_COPY: Record<(typeof PLACEMENT_OPTIONS)[number], string> = {
  "Sticky Sidebar":
    "A compact card that stays visible while visitors read cost guides, state pages, and long-form ADU articles.",
  "Bottom Banner":
    "A full-width unit above the footer on key pages, so the offer is seen at the end of a research session.",
  "Featured Directory Placement":
    "Priority visibility alongside builder discovery as we expand directory coverage.",
  Newsletter:
    "A sponsored mention in homeowner and industry emails as the list grows.",
  "Full Package":
    "Sidebar, banner, directory, and newsletter together for a founding campaign.",
};

export default function AdvertisePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Advertise with ADUVerified",
    url: `${SITE_URL}${PAGE_PATH}`,
    description:
      "Sponsor inquiry page for ADU builders, manufacturers, lenders, and home-service companies.",
    isPartOf: { "@type": "WebSite", name: "ADUVerified", url: SITE_URL },
  };

  return (
    <ContentPage
      kicker="Sponsors"
      title={
        <>
          Advertise with <em>ADUVerified</em>
        </>
      }
      intro="Reach homeowners who are pricing an ADU, checking permits, and comparing builders — plus the contractors and home-service pros who follow the same research. Founding Sponsor rates are quoted directly."
      crumbs={[{ label: "Advertise", href: PAGE_PATH }]}
      sponsorSidebar={false}
    >
      <div className="space-y-12">
        <section>
          <h2 className="display-sm text-xl text-ink mb-2">Who sees your offer</h2>
          <p className="text-base leading-relaxed text-ink-soft max-w-prose">
            ADUVerified is a research destination for U.S. homeowners in
            California, Oregon, Washington, Colorado, Texas, and Arizona. Visitors
            use city cost guides, the cost calculator, and state law summaries
            before they request builder matches. That audience also includes ADU
            builders, prefab manufacturers, architects, lenders, permit
            expediters, and contractors looking for tools and partners.
          </p>
        </section>

        <section>
          <h2 className="display-sm text-xl text-ink mb-4">Available placements</h2>
          <div className="grid gap-px bg-rule border border-rule sm:grid-cols-2">
            {PLACEMENT_OPTIONS.map((name) => (
              <div
                key={name}
                className={`bg-paper-card p-6 ${name === "Full Package" ? "sm:col-span-2" : ""}`}
              >
                <p className="kicker">{name}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {PLACEMENT_COPY[name]}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted max-w-prose">
            We do not publish a public rate card. Submit the form and we will
            send Founding Sponsor options for your category, markets, and
            preferred placements.
          </p>
        </section>

        <AdvertiseForm />
      </div>

      <JsonLd data={jsonLd} />
    </ContentPage>
  );
}
