import { SponsorSidebar } from "@/components/SponsorCard";

/**
 * Editorial layout that keeps page content at its original width and
 * centered feel, with the sticky sponsor rail in the right-hand margin.
 * On smaller screens the rail stacks below the page content.
 */
export function SponsorSidebarLayout({
  children,
  railClassName = "",
  contentWidth = "wide",
}: {
  children: React.ReactNode;
  railClassName?: string;
  /** Original content column width before the rail was added. */
  contentWidth?: "wide" | "narrow";
}) {
  const isNarrow = contentWidth === "narrow";

  return (
    <div
      className={`lg:grid lg:items-start ${
        isNarrow
          ? "lg:grid-cols-[minmax(1.25rem,1fr)_minmax(0,56rem)_minmax(18.75rem,1fr)]"
          : "lg:grid-cols-[minmax(1.25rem,1fr)_minmax(0,80rem)_minmax(18.75rem,1fr)]"
      }`}
    >
      <div className="hidden lg:block" aria-hidden />
      <div className="min-w-0 w-full">{children}</div>
      <aside
        aria-label="Sponsors"
        className={`mt-14 self-start px-6 pb-14 sm:px-8 lg:sticky lg:top-24 lg:mt-8 lg:w-[17.5rem] lg:justify-self-start lg:px-0 lg:pb-8 lg:pl-8 lg:pr-6 xl:pl-10 ${railClassName}`.trim()}
      >
        <SponsorSidebar />
      </aside>
    </div>
  );
}
