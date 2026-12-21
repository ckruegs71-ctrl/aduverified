"use client";

import Link from "next/link";
import { pagePath, trackEvent } from "@/lib/analytics";

// Guide buttons and hub cards. Reuses the GA4 helper and sends no PII —
// page path, which guide, and which destination only.
export function GuideCta({
  href,
  children,
  location,
  guide,
  className,
}: {
  href: string;
  children: React.ReactNode;
  location: string;
  guide?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() =>
        trackEvent("guide_cta_click", {
          page_path: pagePath(),
          cta_location: location,
          cta_destination: href,
          guide_slug: guide,
        })
      }
    >
      {children}
    </Link>
  );
}
