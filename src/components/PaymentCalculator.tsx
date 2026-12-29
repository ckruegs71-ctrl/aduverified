"use client";

import { useMemo, useState } from "react";
import {
  calculatePayment,
  PAYMENT_CALCULATOR_EXAMPLES,
  type PaymentCalculatorInput,
  type PaymentMode,
} from "@/lib/paymentCalculator";

function formatUsd(value: number): string {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

export function PaymentCalculator() {
  const [input, setInput] = useState<PaymentCalculatorInput>(
    PAYMENT_CALCULATOR_EXAMPLES,
  );
  const [submitted, setSubmitted] = useState(false);

  const result = useMemo(() => calculatePayment(input), [input]);

  function update<K extends keyof PaymentCalculatorInput>(
    key: K,
    value: PaymentCalculatorInput[K],
  ) {
    setInput((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="border border-rule bg-paper-soft px-6 py-8 lg:px-10 lg:py-10">
      <p className="mb-6 border border-rule bg-paper-card px-4 py-3 text-sm leading-relaxed text-ink-soft">
        The numbers below are <strong className="text-ink">example values</strong>{" "}
        so the form is not empty. They are not a current interest rate, an
        available loan, a market rent, or a quote. Replace every figure with
        your own.
      </p>

      <form
        className="space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <NumberField
            id="loan-amount"
            label="Loan amount"
            hint="Example value. Dollars you want to model."
            value={input.loanAmount}
            onChange={(value) => update("loanAmount", value)}
          />
          <NumberField
            id="annual-rate"
            label="Annual interest rate (%)"
            hint="Example value. Not a current or available rate."
            value={input.annualRatePercent}
            onChange={(value) => update("annualRatePercent", value)}
          />
          <NumberField
            id="term-years"
            label="Term (years)"
            hint="Example value. Length of the payment schedule."
            value={input.termYears}
            onChange={(value) => update("termYears", value)}
          />
          <div>
            <label htmlFor="payment-mode" className="mb-1 block text-sm font-medium text-ink">
              Payment type
            </label>
            <p className="mb-3 text-xs text-ink-muted">
              Amortizing pays principal and interest. Interest-only pays interest
              and leaves the balance unchanged.
            </p>
            <select
              id="payment-mode"
              className="input w-full"
              value={input.mode}
              onChange={(event) =>
                update("mode", event.target.value as PaymentMode)
              }
            >
              <option value="amortizing">Fully amortizing</option>
              <option value="interest-only">Interest-only</option>
            </select>
          </div>
          <NumberField
            id="monthly-rent"
            label="Monthly rent (optional)"
            hint="Example value. Leave blank to skip the rent comparison."
            value={input.monthlyRent}
            onChange={(value) => update("monthlyRent", value)}
          />
          <NumberField
            id="vacancy"
            label="Vacancy allowance (%)"
            hint="Example value. Your own haircut for empty months. Not a lender rule."
            value={input.vacancyPercent}
            onChange={(value) => update("vacancyPercent", value)}
          />
          <NumberField
            id="monthly-costs"
            label="Other monthly costs (optional)"
            hint="Example value. Taxes, insurance, maintenance, or other costs you enter."
            value={input.monthlyCosts}
            onChange={(value) => update("monthlyCosts", value)}
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            className="inline-flex items-center justify-center bg-ink px-7 py-3 text-sm font-medium tracking-wide text-paper transition hover:bg-sage-700"
          >
            Calculate
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center border border-ink px-7 py-3 text-sm font-medium tracking-wide text-ink transition hover:bg-ink hover:text-paper"
            onClick={() => {
              setInput(PAYMENT_CALCULATOR_EXAMPLES);
              setSubmitted(false);
            }}
          >
            Reset to example values
          </button>
        </div>
      </form>

      <div className="mt-10 border-t border-rule pt-8" aria-live="polite">
        {!result.ok ? (
          <div>
            <p className="kicker text-terracotta-600 mb-3">Check the inputs</p>
            <ul className="list-disc space-y-2 pl-5 text-sm text-ink-soft">
              {result.errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div>
            <p className="kicker text-terracotta-600 mb-3">
              {submitted ? "Result from the figures you entered" : "Result from the example values"}
            </p>
            <p className="display text-4xl text-ink">
              {formatUsd(result.monthlyPayment)}
              <span className="ml-2 text-lg text-ink-muted">/ month</span>
            </p>
            <p className="mt-2 font-mono text-xs text-ink-muted">
              {result.mode === "amortizing"
                ? "Principal and interest"
                : "Interest only — principal is not reduced"}
              {" · "}
              {result.numberOfPayments} payments
            </p>

            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <ResultItem
                label="Total of payments"
                value={formatUsd(result.totalOfPayments)}
              />
              <ResultItem
                label="Total interest"
                value={formatUsd(result.totalInterest)}
              />
              {result.rentEntered ? (
                <>
                  <ResultItem
                    label="Rent after vacancy allowance"
                    value={formatUsd(result.rentAfterVacancy)}
                  />
                  <ResultItem
                    label="Rent after vacancy, costs, and this payment"
                    value={formatUsd(result.monthlyCashFlow ?? 0)}
                  />
                </>
              ) : null}
            </dl>
            {result.rentEntered ? (
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                The rent comparison is cash-flow arithmetic only. It is not a
                lender qualifying calculation, and it does not mean a lender
                will count this rent.
              </p>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}

function NumberField({
  id,
  label,
  hint,
  value,
  onChange,
}: {
  id: string;
  label: string;
  hint: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-ink">
        {label}
      </label>
      <p className="mb-3 text-xs text-ink-muted">{hint}</p>
      <input
        id={id}
        inputMode="decimal"
        className="input w-full"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

function ResultItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-rule px-4 py-3">
      <dt className="kicker text-xs text-sage-600">{label}</dt>
      <dd className="mt-1 text-base font-medium text-ink">{value}</dd>
    </div>
  );
}
