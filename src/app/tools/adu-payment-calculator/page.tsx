import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { FinancingNotice } from "@/components/FinancingNotice";
import { JsonLd } from "@/components/JsonLd";
import { PaymentCalculator } from "@/components/PaymentCalculator";
import { CITY_COST_LINKS } from "@/lib/guides";
import { FINANCING_CHECKED, financingMetadata } from "@/lib/financing";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aduverified.com";
const PAGE_PATH = "/tools/adu-payment-calculator";
const TITLE = "ADU Payment and Rent Calculator";
const DESCRIPTION =
  "Calculate a loan payment and a simple rent comparison from figures you enter. Example prefills are labeled. Not a current rate, a quote, or a lender qualifying tool.";

export const metadata: Metadata = financingMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PAGE_PATH,
  type: "website",
});

const FAQS = [
  {
    q: "Are the starting numbers a current interest rate?",
    a: "No. Every prefilled figure is an example so the form is not empty. Replace the rate, loan amount, term, rent, vacancy allowance, and costs with your own numbers. This page does not publish a current or available rate.",
  },
  {
    q: "Does this calculator tell me whether I qualify?",
    a: "No. It computes a payment from the inputs you type, and optionally subtracts that payment and the costs you enter from rent after a vacancy allowance you enter. Lender qualifying uses agency or investor rules, documentation, and your full file.",
  },
  {
    q: "What happens if I enter zero or leave a field invalid?",
    a: "A zero loan amount produces a zero payment. A zero interest rate on an amortizing loan divides principal by the number of months. Blank required fields, negative numbers, a zero term, text, or a vacancy allowance above 100% produce an error list and no payment.",
  },
];

export default function PaymentCalculatorPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ADUVerified ADU Payment and Rent Calculator",
    url: `${SITE_URL}${PAGE_PATH}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: DESCRIPTION,
    publisher: { "@type": "Organization", name: "ADUVerified", url: SITE_URL },
  };

  return (
    <ContentPage
      kicker="Free tool · Payment calculator"
      title={
        <>
          ADU payment and rent <em>calculator</em>
        </>
      }
      intro="Enter a loan amount, an annual interest rate, a term, and optional rent and costs. The result is arithmetic from those inputs. Prefills are examples, not a current rate."
      crumbs={[
        { label: "Financing", href: "/financing" },
        { label: "Payment calculator", href: PAGE_PATH },
      ]}
      lastReviewed={FINANCING_CHECKED}
      sponsorSidebar={false}
    >
      <FinancingNotice />
      <PaymentCalculator />

      <section className="mt-14">
        <h2 className="display-sm mb-4 text-2xl text-ink">How the calculation works</h2>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          For a fully amortizing loan, the monthly principal-and-interest payment
          is principal times the monthly rate times (1 + monthly rate) raised to
          the number of months, divided by that same power minus 1. The monthly
          rate is the annual rate you enter divided by 12. If the annual rate is
          zero, the payment is principal divided by the number of months.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          For interest-only, the monthly payment is principal times the monthly
          rate. The calculator assumes that payment continues for the full term
          you enter and that the principal balance does not fall. Real
          interest-only periods often end and convert to a repayment schedule.
          This tool does not model that conversion.
        </p>
        <p className="mb-4 max-w-prose text-base leading-relaxed text-ink-soft">
          If you enter rent, rent after vacancy equals rent times (1 − vacancy
          allowance ÷ 100). Monthly cash flow equals that amount, minus the
          other monthly costs you enter, minus the loan payment. The vacancy
          allowance is yours. It is not a Fannie Mae, Freddie Mac, or FHA
          qualifying haircut.
        </p>
        <p className="max-w-prose text-sm italic leading-relaxed text-ink-muted">
          The result excludes taxes, insurance, mortgage insurance, HOA dues,
          closing costs, and fees unless you type those costs into the optional
          monthly-costs field. It is not an APR and not a Loan Estimate.
        </p>
      </section>

      <div className="mt-12 border-t border-rule pt-8">
        <p className="max-w-prose text-sm leading-relaxed text-ink-soft">
          Size the project first with the{" "}
          <Link href="/tools/adu-cost-calculator" className="text-sage-600 underline-grow font-medium">
            ADU cost calculator
          </Link>
          , then read{" "}
          <Link href="/guides/adu-financing" className="text-sage-600 underline-grow font-medium">
            how to finance an ADU
          </Link>{" "}
          and the{" "}
          <Link href="/financing" className="text-sage-600 underline-grow font-medium">
            financing hub
          </Link>
          . City cost pages:{" "}
          {CITY_COST_LINKS.map((city, i) => (
            <span key={city.href}>
              {i > 0 ? ", " : null}
              <Link href={city.href} className="text-sage-600 underline-grow">
                {city.label}
              </Link>
            </span>
          ))}
          .
        </p>
      </div>

      <section className="mt-14 border-t border-rule pt-10">
        <p className="kicker mb-4">Frequently asked</p>
        <h2 className="display-sm mb-6 text-2xl text-ink">About the calculator</h2>
        <div className="divide-y divide-rule">
          {FAQS.map((f) => (
            <div key={f.q} className="py-6">
              <h3 className="display-sm text-lg text-ink">{f.q}</h3>
              <p className="mt-3 max-w-prose text-base leading-relaxed text-ink-soft">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <JsonLd data={faqJsonLd} />
      <JsonLd data={appJsonLd} />
    </ContentPage>
  );
}
