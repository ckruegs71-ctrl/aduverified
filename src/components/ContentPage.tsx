import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SponsorSidebar } from "@/components/SponsorCard";

export interface Crumb {
  label: string;
  href: string;
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aduverified.com";

// Shared wrapper for editorial content pages (/faq, /about, /[state]).
// Renders the site masthead, a breadcrumb (+ BreadcrumbList JSON-LD),
// kicker, H1, optional intro + "last reviewed" line, then the body.
export function ContentPage({
  kicker,
  title,
  intro,
  crumbs,
  lastReviewed,
  width = "narrow",
  titleClassName,
  sponsorSidebar,
  children,
}: {
  kicker: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  crumbs: Crumb[];
  lastReviewed?: string;
  /** Narrow keeps long-form articles readable. Wide is for hub grids. */
  width?: "narrow" | "wide";
  titleClassName?: string;
  /**
   * Sticky sponsor rail on desktop. Defaults on for narrow editorial pages
   * and off for wide hubs so card grids stay full-width.
   */
  sponsorSidebar?: boolean;
  children: React.ReactNode;
}) {
  const showSidebar = sponsorSidebar ?? width === "narrow";

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Home", href: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${SITE_URL}${c.href === "/" ? "" : c.href}`,
    })),
  };

  const body = (
    <>
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="font-mono text-xs text-ink-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="hover:text-sage-700">Home</Link></li>
          {crumbs.map((c, i) => (
            <li key={`${c.href}-${i}`} className="flex items-center gap-2">
              <span aria-hidden>/</span>
              {i === crumbs.length - 1 ? (
                <span className="text-ink" aria-current="page">{c.label}</span>
              ) : (
                <Link href={c.href} className="hover:text-sage-700">{c.label}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <p className="kicker mt-8">{kicker}</p>
      <h1
        className={
          titleClassName ?? "display mt-3 text-[clamp(2.25rem,5vw,3.75rem)]"
        }
      >
        {title}
      </h1>
      {intro ? (
        <p className="mt-5 text-lg text-ink-soft leading-relaxed max-w-2xl">{intro}</p>
      ) : null}
      {lastReviewed ? (
        <p className="mt-4 font-mono text-xs text-ink-muted">Last reviewed: {lastReviewed}</p>
      ) : null}
      <div className="rule mt-8 mb-10" />

      {children}
    </>
  );

  return (
    <main className="flex-1 bg-paper">
      <div
        className={`mx-auto px-6 py-14 lg:px-10 lg:py-20 ${
          showSidebar || width === "wide" ? "max-w-7xl" : "max-w-4xl"
        }`}
      >
        {showSidebar ? (
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_17.5rem] lg:gap-12 xl:gap-16">
            <div className="min-w-0">{body}</div>
            {/* Stretch the column to the article height so the inner rail can stick. */}
            <aside className="mt-14 lg:mt-0 lg:self-stretch" aria-label="Sponsors">
              <div className="lg:sticky lg:top-24">
                <SponsorSidebar />
              </div>
            </aside>
          </div>
        ) : (
          body
        )}
      </div>

      <JsonLd data={breadcrumbJsonLd} />
    </main>
  );
}
