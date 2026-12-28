"use client";

import { usePathname } from "next/navigation";
import { SponsorBanner } from "@/components/SponsorCard";

const HIDDEN_PREFIXES = ["/advertise"];

/** Site-wide bottom sponsor banner, omitted on the advertise inquiry page. */
export function SiteSponsorBanner() {
  const pathname = usePathname();
  if (HIDDEN_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return null;
  }
  return (
    <div className="mt-auto">
      <SponsorBanner />
    </div>
  );
}
