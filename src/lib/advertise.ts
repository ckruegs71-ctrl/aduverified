export const BUSINESS_CATEGORIES = [
  "ADU builder",
  "Prefab manufacturer",
  "Architect/designer",
  "Lender",
  "Permit expediter",
  "Contractor",
  "SaaS/services",
  "Other",
] as const;

export const PLACEMENT_OPTIONS = [
  "Sticky Sidebar",
  "Bottom Banner",
  "Featured Directory Placement",
  "Newsletter",
  "Full Package",
] as const;

export const BUDGET_OPTIONS = [
  "Under $500/mo",
  "$500–$1,000/mo",
  "$1,000–$2,500/mo",
  "$2,500+/mo",
  "Not sure yet — send Founding Sponsor options",
] as const;

export type BusinessCategory = (typeof BUSINESS_CATEGORIES)[number];
export type PlacementOption = (typeof PLACEMENT_OPTIONS)[number];
export type BudgetOption = (typeof BUDGET_OPTIONS)[number];

export function isBusinessCategory(value: string): value is BusinessCategory {
  return (BUSINESS_CATEGORIES as readonly string[]).includes(value);
}

export function isPlacementOption(value: string): value is PlacementOption {
  return (PLACEMENT_OPTIONS as readonly string[]).includes(value);
}

export function isBudgetOption(value: string): value is BudgetOption {
  return (BUDGET_OPTIONS as readonly string[]).includes(value);
}
