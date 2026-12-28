"use client";

import Link from "next/link";
import {
  SPONSOR_PREVIEW,
  getSponsorForPlacement,
  sponsorHref,
  sponsorRel,
  sponsorTarget,
  type Sponsor,
  type SponsorPlacement,
} from "@/data/sponsors";
import { pagePath, trackEvent } from "@/lib/analytics";

type CardVariant = "sidebar" | "banner";

function trackSponsorClick(sponsor: Sponsor, placement: SponsorPlacement) {
  trackEvent("sponsor_click", {
    sponsor_id: sponsor.id,
    placement,
    page_path: pagePath(),
  });
}

function trackAdvertiseClick(location: string) {
  trackEvent("advertise_cta_click", {
    location,
    page_path: pagePath(),
  });
}

export function SponsorCard({
  variant,
  placement,
}: {
  variant: CardVariant;
  placement: SponsorPlacement;
}) {
  const sponsor = getSponsorForPlacement(placement);
  if (!sponsor) {
    return <SponsorPreviewCard variant={variant === "banner" ? "banner" : "sidebar"} />;
  }

  const href = sponsorHref(sponsor, placement);
  const rel = sponsorRel(sponsor);
  const target = sponsorTarget(sponsor);

  if (variant === "banner") {
    return (
      <aside
        aria-label={`${sponsor.label}: ${sponsor.name}`}
        className="border border-rule bg-paper-card"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-10">
          <div className="min-w-0 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center border border-sage-600/30 bg-sage-50 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-sage-700">
                {sponsor.label}
              </span>
              <p className="font-mono text-xs text-ink-muted">{sponsor.name}</p>
            </div>
            <p className="display-sm mt-3 text-xl text-ink lg:text-2xl">{sponsor.headline}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{sponsor.description}</p>
          </div>
          <a
            href={href}
            target={target}
            rel={rel}
            onClick={() => trackSponsorClick(sponsor, placement)}
            className="inline-flex shrink-0 items-center justify-center gap-2 bg-ink px-6 py-3 text-sm font-medium tracking-wide text-paper transition hover:bg-sage-700"
          >
            {sponsor.cta}
            <span aria-hidden>→</span>
          </a>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label={`${sponsor.label}: ${sponsor.name}`}
      className="border border-rule bg-paper-card p-4"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center border border-sage-600/30 bg-sage-50 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-sage-700">
          {sponsor.label}
        </span>
        <span className="font-mono text-[10px] tracking-widest text-ink-faint">Ad</span>
      </div>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
        {sponsor.name}
      </p>
      <p className="display-sm mt-2 text-lg leading-snug text-ink">{sponsor.headline}</p>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{sponsor.description}</p>
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={() => trackSponsorClick(sponsor, placement)}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-ink px-4 py-2.5 text-sm font-medium tracking-wide text-paper transition hover:bg-sage-700"
      >
        {sponsor.cta}
        <span aria-hidden>→</span>
      </a>
    </aside>
  );
}

export function SponsorPreviewCard({
  variant = "sidebar",
}: {
  variant?: CardVariant;
}) {
  const preview = SPONSOR_PREVIEW;
  const location = variant === "banner" ? "banner_preview" : "sidebar_preview";

  if (variant === "banner") {
    return (
      <aside aria-label={preview.kicker} className="border border-dashed border-rule bg-paper-soft">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="max-w-3xl">
            <p className="kicker">{preview.kicker}</p>
            <p className="display-sm mt-3 text-xl text-ink">{preview.headline}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{preview.description}</p>
          </div>
          <Link
            href={preview.href}
            onClick={() => trackAdvertiseClick(location)}
            className="inline-flex shrink-0 items-center justify-center gap-2 border border-ink px-6 py-3 text-sm font-medium tracking-wide text-ink transition hover:bg-ink hover:text-paper"
          >
            {preview.cta}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label={preview.kicker}
      className="border border-dashed border-rule bg-paper-soft p-4"
    >
      <p className="kicker">{preview.kicker}</p>
      <p className="display-sm mt-2 text-lg leading-snug text-ink">{preview.headline}</p>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{preview.description}</p>
      <Link
        href={preview.href}
        onClick={() => trackAdvertiseClick(location)}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-ink px-4 py-2.5 text-sm font-medium tracking-wide text-ink transition hover:bg-ink hover:text-paper"
      >
        {preview.cta}
        <span aria-hidden>→</span>
      </Link>
    </aside>
  );
}

export function SponsorSidebar() {
  const sponsor = getSponsorForPlacement("sidebar");
  return (
    <div className="flex flex-col gap-3">
      {sponsor ? <SponsorCard variant="sidebar" placement="sidebar" /> : null}
      <SponsorPreviewCard variant="sidebar" />
    </div>
  );
}

export function SponsorBanner() {
  return <SponsorCard variant="banner" placement="banner" />;
}
