import { SponsorSidebar } from "@/components/SponsorCard";

/**
 * Two-column editorial layout with a sticky sponsor rail on desktop.
 * On smaller screens the rail stacks below the page content.
 */
export function SponsorSidebarLayout({
  children,
  railClassName = "",
}: {
  children: React.ReactNode;
  railClassName?: string;
}) {
  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_17.5rem] lg:items-start lg:gap-12 xl:gap-16">
      <div className="min-w-0">{children}</div>
      <aside
        aria-label="Sponsors"
        className={`mt-14 self-start lg:sticky lg:top-24 lg:mt-0 ${railClassName}`.trim()}
      >
        <SponsorSidebar />
      </aside>
    </div>
  );
}
