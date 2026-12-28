"use client";

import { useEffect, useRef, useState } from "react";
import {
  BUDGET_OPTIONS,
  BUSINESS_CATEGORIES,
  PLACEMENT_OPTIONS,
} from "@/lib/advertise";
import { pagePath, trackEvent } from "@/lib/analytics";

type FormState = {
  contact_name: string;
  email: string;
  company_name: string;
  website: string;
  business_category: string;
  target_markets: string;
  preferred_placements: string[];
  monthly_budget: string;
  campaign_notes: string;
  company_fax: string;
};

const INITIAL: FormState = {
  contact_name: "",
  email: "",
  company_name: "",
  website: "",
  business_category: "",
  target_markets: "",
  preferred_placements: [],
  monthly_budget: "",
  campaign_notes: "",
  company_fax: "",
};

type Status = "idle" | "submitting" | "success" | "error";

export function AdvertiseForm() {
  const [data, setData] = useState<FormState>(INITIAL);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "success") {
      successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [status]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }

  function togglePlacement(option: string) {
    setData((d) => {
      const has = d.preferred_placements.includes(option);
      return {
        ...d,
        preferred_placements: has
          ? d.preferred_placements.filter((p) => p !== option)
          : [...d.preferred_placements, option],
      };
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    try {
      const res = await fetch("/api/advertise", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? `Request failed (${res.status})`);
      }
      trackEvent("advertise_inquiry", {
        page_path: pagePath(),
        business_category: data.business_category || undefined,
        monthly_budget: data.monthly_budget || undefined,
      });
      setStatus("success");
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Submission failed.");
    }
  }

  if (status === "success") {
    return (
      <div ref={successRef} className="border border-rule bg-paper-card px-6 py-10 text-center">
        <p className="kicker">Inquiry received</p>
        <h2 className="display-sm mt-3 text-2xl text-ink">Thanks — we will follow up shortly.</h2>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-ink-soft">
          We review every sponsor request and reply with Founding Sponsor options
          for your category and markets. No public rate card — we quote directly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative border border-rule bg-paper-card px-6 py-8 lg:px-8">
      <p className="kicker">Sponsor inquiry</p>
      <h2 className="display-sm mt-3 text-2xl text-ink">Tell us about your campaign</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
        Share your company, markets, and preferred placements. We will reply with
        Founding Sponsor options. Pricing is quoted directly.
      </p>

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: 1,
          height: 1,
          overflow: "hidden",
        }}
      >
        <label>
          Company fax (leave blank)
          <input
            type="text"
            name="company_fax"
            tabIndex={-1}
            autoComplete="off"
            value={data.company_fax}
            onChange={(e) => update("company_fax", e.target.value)}
          />
        </label>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field label="Contact name" required>
          <input
            className="input"
            name="contact_name"
            autoComplete="name"
            required
            maxLength={100}
            value={data.contact_name}
            onChange={(e) => update("contact_name", e.target.value)}
          />
        </Field>
        <Field label="Business email" required>
          <input
            className="input"
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={254}
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
          />
        </Field>
        <Field label="Company name" required>
          <input
            className="input"
            name="company_name"
            autoComplete="organization"
            required
            maxLength={160}
            value={data.company_name}
            onChange={(e) => update("company_name", e.target.value)}
          />
        </Field>
        <Field label="Website">
          <input
            className="input"
            type="text"
            inputMode="url"
            name="website"
            autoComplete="url"
            placeholder="https://"
            maxLength={300}
            value={data.website}
            onChange={(e) => update("website", e.target.value)}
          />
        </Field>
        <Field label="Business category" required>
          <select
            className="select"
            name="business_category"
            required
            value={data.business_category}
            onChange={(e) => update("business_category", e.target.value)}
          >
            <option value="">Select a category</option>
            {BUSINESS_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Estimated monthly budget">
          <select
            className="select"
            name="monthly_budget"
            value={data.monthly_budget}
            onChange={(e) => update("monthly_budget", e.target.value)}
          >
            <option value="">Select a range</option>
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-6">
        <Field label="Target states / metros">
          <input
            className="input"
            name="target_markets"
            placeholder="e.g. California, Los Angeles, Portland"
            maxLength={300}
            value={data.target_markets}
            onChange={(e) => update("target_markets", e.target.value)}
          />
        </Field>
      </div>

      <fieldset className="mt-8">
        <legend className="kicker">Preferred placement</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {PLACEMENT_OPTIONS.map((option) => {
            const selected = data.preferred_placements.includes(option);
            return (
              <label
                key={option}
                className={`flex cursor-pointer items-center gap-3 border px-4 py-3 text-sm transition ${
                  selected
                    ? "border-sage-600 bg-sage-50 text-ink"
                    : "border-rule text-ink-soft hover:border-sage-400 hover:bg-paper-soft"
                }`}
              >
                <input
                  type="checkbox"
                  className="size-4 accent-[var(--sage-600)]"
                  checked={selected}
                  onChange={() => togglePlacement(option)}
                />
                {option}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6">
        <Field label="Campaign notes">
          <textarea
            className="input min-h-28 resize-y"
            name="campaign_notes"
            maxLength={2000}
            value={data.campaign_notes}
            onChange={(e) => update("campaign_notes", e.target.value)}
          />
        </Field>
      </div>

      {status === "error" ? (
        <p className="mt-5 text-sm text-terracotta-600" role="alert">
          {errorMessage}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-8 inline-flex items-center gap-3 bg-ink px-7 py-3 text-sm font-medium tracking-wide text-paper transition hover:bg-sage-700 disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send sponsor inquiry"}
        <span aria-hidden>→</span>
      </button>
    </form>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="kicker">
        {label}
        {required ? <span className="text-terracotta-600"> *</span> : null}
      </span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
