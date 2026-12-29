import Link from "next/link";
import { GuideCta } from "@/components/GuideCta";
import { CITY_COST_LINKS, GUIDES } from "@/lib/guides";

export function GuideCallout({
  id,
  kicker,
  children,
}: {
  id?: string;
  kicker: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-label` : undefined}
      className="border border-rule bg-paper-soft px-6 py-6 mb-12 scroll-mt-24"
    >
      <h2 id={id ? `${id}-label` : undefined} className="kicker text-terracotta-600 mb-3">
        {kicker}
      </h2>
      <div className="text-base text-ink leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export function GuideJumpLinks({
  links,
}: {
  links: { href: string; label: string }[];
}) {
  return (
    <nav aria-label="On this page" className="mb-12 flex flex-wrap gap-x-5 gap-y-2">
      {links.map((l) => (
        <a key={l.href} href={l.href} className="text-sm text-sage-600 underline-grow">
          {l.label}
        </a>
      ))}
    </nav>
  );
}

const buttonClass =
  "mt-4 inline-flex items-center gap-3 bg-ink text-paper px-6 py-3 text-sm font-medium tracking-wide transition hover:bg-sage-700";

export function InlineGuideCta({
  guide,
  location,
  children,
  href,
  label,
}: {
  guide: string;
  location: string;
  children: React.ReactNode;
  href: string;
  label: string;
}) {
  return (
    <div className="my-14 border-l-2 border-sage-600 pl-5">
      <div className="text-base text-ink-soft leading-relaxed max-w-xl space-y-3">
        {children}
      </div>
      <GuideCta href={href} location={location} guide={guide} className={buttonClass}>
        {label}
        <span aria-hidden>→</span>
      </GuideCta>
    </div>
  );
}

export function GuideSources({
  sources,
  note,
}: {
  sources: { label: string; url: string; note: string }[];
  note: string;
}) {
  return (
    <section className="mt-12 border-t border-rule pt-8">
      <p className="kicker text-terracotta-600 mb-4">Sources</p>
      <ul className="space-y-3">
        {sources.map((s) => (
          <li key={s.url} className="text-sm text-ink-soft leading-relaxed">
            <a
              href={s.url}
              target="_blank"
              rel="noopener"
              className="text-sage-600 underline-grow font-medium"
            >
              {s.label} ↗
            </a>
            <span className="block text-ink-muted text-xs mt-1">{s.note}</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 font-mono text-xs text-ink-muted leading-relaxed">{note}</p>
    </section>
  );
}

export function GuideBottomCta({
  guide,
  heading,
  body,
}: {
  guide: string;
  heading: string;
  body: string;
}) {
  return (
    <div className="mt-14 border-t border-rule pt-10">
      <p className="display-sm text-2xl text-ink">{heading}</p>
      <p className="mt-3 text-ink-soft max-w-xl leading-relaxed">{body}</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <GuideCta
          href="/#lead-form"
          location="bottom_match"
          guide={guide}
          className="inline-flex items-center justify-center gap-3 bg-ink text-paper px-7 py-3 text-sm font-medium tracking-wide transition hover:bg-sage-700"
        >
          Get matched with builders
          <span aria-hidden>→</span>
        </GuideCta>
        <GuideCta
          href="/tools/adu-cost-calculator"
          location="bottom_calculator"
          guide={guide}
          className="inline-flex items-center justify-center gap-3 border border-ink px-7 py-3 text-sm font-medium tracking-wide text-ink transition hover:bg-ink hover:text-paper"
        >
          Open the cost calculator
        </GuideCta>
      </div>
      <p className="mt-6 text-sm text-ink-muted leading-relaxed">
        City cost pages:{" "}
        {CITY_COST_LINKS.map((l, i) => (
          <span key={l.href}>
            {i > 0 ? ", " : null}
            <Link href={l.href} className="text-sage-600 underline-grow">
              {l.label}
            </Link>
          </span>
        ))}
        . Also the{" "}
        <Link
          href="/los-angeles/standard-plan-program"
          className="text-sage-600 underline-grow"
        >
          LA Standard Plan Program
        </Link>{" "}
        and the{" "}
        <Link href="/guides" className="text-sage-600 underline-grow">
          guides hub
        </Link>
        , the{" "}
        <Link href="/financing" className="text-sage-600 underline-grow">
          financing hub
        </Link>
        , and the{" "}
        <Link href="/tools/adu-payment-calculator" className="text-sage-600 underline-grow">
          payment calculator
        </Link>
        .
      </p>
    </div>
  );
}

export function RelatedGuides({ current }: { current: string }) {
  const others = GUIDES.filter((g) => g.slug !== current);
  return (
    <section className="mt-14 border-t border-rule pt-10">
      <p className="kicker mb-4">Keep reading</p>
      <ul className="divide-y divide-rule border-y border-rule">
        {others.map((g) => (
          <li key={g.slug}>
            <Link href={g.href} className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
              <span className="display-sm text-xl text-ink group-hover:text-sage-700">
                {g.cardTitle}
              </span>
              <span className="font-mono text-xs text-ink-muted">
                {g.category} · {g.readingMinutes} min
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function GuideFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="mt-14 border-t border-rule pt-10">
      <p className="kicker mb-4">Frequently asked</p>
      <h2 className="display-sm text-2xl text-ink mb-6">Common questions</h2>
      <div className="divide-y divide-rule">
        {items.map((f) => (
          <div key={f.q} className="py-6">
            <h3 className="display-sm text-lg text-ink">{f.q}</h3>
            <p className="mt-3 text-base text-ink-soft leading-relaxed max-w-prose">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
