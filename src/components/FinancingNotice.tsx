import { FINANCING_NOTICE } from "@/lib/financing";

export function FinancingNotice() {
  return (
    <aside
      aria-label="Education notice"
      className="mb-10 border border-rule bg-paper-card px-5 py-4"
    >
      <p className="kicker text-terracotta-600 mb-2">Education only</p>
      <p className="text-sm leading-relaxed text-ink-soft">{FINANCING_NOTICE}</p>
    </aside>
  );
}
