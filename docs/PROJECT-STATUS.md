# ADUVerified — Project Status

> Living snapshot of where the project stands. Last updated: 2026-12-21.

## What this is (one paragraph)
ADUVerified.com — a lead-generation directory matching U.S. homeowners with **ADU / tiny-home / pre-fab builders** who know their city's **pre-approved ADU plan program**. Free for homeowners; builders pay per matched lead. The live site is a Next.js App Router app covering six states, seven city cost guides, an LA Standard Plan guide, and a free cost calculator. Niche + methodology come from the "Frey" YouTube transcript (`docs/transcript-frey-2026.md`).

## Tech stack
Next.js 16 (App Router) + Tailwind v4 + TypeScript · Supabase (Postgres) · Resend (email) · **Vercel** (hosting; auto-deploys from `main`) · **Google Analytics 4** (`G-7625D5RHTD`) · GitHub repo: `ckruegs71-ctrl/aduverified`. Production domain: [https://aduverified.com](https://aduverified.com).

## Design direction
Editorial / Craftsman: **Newsreader** (display serif) + **Hanken Grotesk** (body) + **JetBrains Mono** (accents); warm paper background, sage + terracotta accents, section numbering. Homepage uses a parallax photo hero. Tokens/classes live in `src/app/globals.css`.

## DONE (built + in production)
- **Vercel hosting** auto-deploying from `main` to ADUVerified.com (and `*.vercel.app` preview URLs).
- **MVP landing page** (`src/app/page.tsx`): Hero, TrustBar, HowItWorks, WhyUs, StateBlocks, LeadForm, FAQ.
- **5-step lead form** (`src/components/LeadForm.tsx`): 22 fields incl. RESPA gate (only "I own" advances), bathrooms, lot size, permit status, optional notes, **two-checkbox consent** (required contact + optional marketing, stores `consent_text_version`), timeline buckets. Landing-page `utm_source` / `utm_medium` / `utm_campaign` are captured into `sessionStorage` and submitted with the lead.
- **`/api/leads`** (`src/app/api/leads/route.ts`): validates RESPA + TCPA + email, inserts to Supabase (including UTM columns), round-robin distributes to builders, fires Resend admin + autoresponder + builder emails.
- **Real Supabase and Resend clients** (`src/lib/supabase.ts`, `src/lib/resend.ts`) with env-var fallback: when keys are missing, both stub-log instead of throwing so local/dev builds still work.
- **Supabase migrations**:
  - `supabase/migrations/0001_initial_leads.sql` — `leads` table, Compete Mode columns, UTM fields, RLS (anon insert-only).
  - `supabase/migrations/0002_builders.sql` — `builders` roster table used by round-robin distribution (`state` + `active`, ordered by `last_offered_at`).
- **Lead distribution** (`src/lib/distributeLead.ts`): sends each lead to up to 3 active builders in the state; skips auto-distribute when fewer than 2 active builders match.
- **Google Analytics 4** wired in `src/app/layout.tsx` via `NEXT_PUBLIC_GA_MEASUREMENT_ID` (production ID `G-7625D5RHTD`), with CSP allowances in `next.config.ts`. Non-PII conversion events (`src/lib/analytics.ts`): `lead_form_start`, `generate_lead`, `calculator_used`, `calculator_cta_click`.
- **SEO/AIO/GEO**: `robots.ts` (AI-crawler allow-list), `sitemap.ts`, `/llms.txt` route, branded `opengraph-image.tsx`, server-rendered JSON-LD (`src/components/JsonLd.tsx`), security headers (`next.config.ts`).
- **Content pages**: `/faq` (`src/lib/faqs.ts`), `/about`, `/[state]` × 6 (CA/OR/WA/CO/TX/AZ — summary + official-source link, data in `src/lib/states.ts`).
- **Citation / cost pages**:
  - 7 city ADU cost guides: `/los-angeles/adu-cost`, `/san-diego/adu-cost`, `/sacramento/adu-cost`, `/portland/adu-cost`, `/seattle/adu-cost`, `/phoenix/adu-cost`, `/austin/adu-cost`
  - LA Standard Plan Program guide: `/los-angeles/standard-plan-program`
  - Free cost calculator: `/tools/adu-cost-calculator`
  - Guides hub and first three guides: `/guides`, `/guides/adu-financing`, `/guides/california-ab-956-two-detached-adus`, `/guides/garage-conversion-vs-detached-adu`
- **Global nav**: `src/components/SiteHeader.tsx` + site-wide `Footer` (both mounted in `src/app/layout.tsx`); skip-to-content link.
- **Legal starter pages** (DRAFT, attorney-review-required): `/privacy`, `/terms`, `/sms-terms`, `/disclosures`.
- **In-memory IP rate limiter** on `/api/leads` (`src/lib/rateLimit.ts`).

## Remaining open items
1. **Attorney review / legal page placeholders** — `/privacy`, `/terms`, `/sms-terms`, and `/disclosures` still show the draft attorney-review banner. Placeholders remain for business mailing address (CAN-SPAM), governing-law / dispute-resolution language, and the CCPA "Do Not Sell/Share" opt-out form/link. Do not invent those details.
2. **GA4 cookie consent** — GA4 loads without a consent banner / CMP. Privacy copy currently points to Google's opt-out add-on.
3. **Upstash Redis rate limiter** — current limiter is in-memory and resets per serverless instance. Swap to Upstash/Redis for durable multi-instance limits on Vercel.
4. **Builder roster onboarding** — `builders` table exists; production matching still depends on adding/activating real builders per state (min 2 active builders before auto-distribute).
5. **Open Dependabot PRs** — dependency updates waiting on review/merge: [#5](https://github.com/ckruegs71-ctrl/aduverified/pull/5) nanoid, [#6](https://github.com/ckruegs71-ctrl/aduverified/pull/6) postcss/next, [#7](https://github.com/ckruegs71-ctrl/aduverified/pull/7) browserslist, [#8](https://github.com/ckruegs71-ctrl/aduverified/pull/8) baseline-browser-mapping, [#9](https://github.com/ckruegs71-ctrl/aduverified/pull/9) sharp/next, [#10](https://github.com/ckruegs71-ctrl/aduverified/pull/10) js-yaml.

## Other caveats
- Official state/city source URLs were re-verified on 2026-12-21; agencies still reorganize pages, so re-check periodically.
- Pre-launch compliance still outstanding: 10DLC/Twilio SMS registration, CCPA tooling, CAN-SPAM email footer.
- Public matching promise is **up to three** builders (and at least two when auto-distributing). Arizona copy now matches that site-wide claim.

## Dev
`npm run dev` (localhost:3000) · `npm run lint` · `npm run type-check` · `npm run build`
