import Link from "next/link";

export function CityCostRelatedLinks({
  cityName,
  stateHref,
  stateName,
  extraLinks = [],
}: {
  cityName: string;
  stateHref: string;
  stateName: string;
  extraLinks?: { href: string; label: string }[];
}) {
  const links = [
    { href: "/tools/adu-cost-calculator", label: "ADU cost calculator" },
    { href: "/financing", label: "ADU financing hub" },
    { href: "/tools/adu-payment-calculator", label: "Payment and rent calculator" },
    { href: "/guides/adu-financing", label: "How to finance an ADU" },
    {
      href: "/guides/garage-conversion-vs-detached-adu",
      label: "Garage conversion vs. detached ADU",
    },
    ...extraLinks,
    { href: "/faq", label: "ADU FAQ" },
    { href: stateHref, label: `${stateName} ADU laws and builders` },
  ];

  return (
    <section className="mt-12 border-t border-rule pt-8" aria-labelledby="related-resources">
      <p id="related-resources" className="kicker mb-4">
        Related resources
      </p>
      <p className="mb-4 max-w-prose text-sm leading-relaxed text-ink-soft">
        Use these pages with the {cityName} cost ranges above: estimate a
        budget, compare build types, read financing and permit notes, and find
        builders who serve {stateName}.
      </p>
      <ul className="flex flex-wrap gap-x-6 gap-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm font-medium text-sage-600 underline-grow">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
