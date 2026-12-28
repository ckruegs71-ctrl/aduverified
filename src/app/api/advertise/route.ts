// POST /api/advertise — sponsor inquiry submissions from /advertise.
// Follows the same same-origin, rate-limit, honeypot, and Resend pattern as /api/leads.

import { NextResponse } from "next/server";
import {
  isBudgetOption,
  isBusinessCategory,
  isPlacementOption,
} from "@/lib/advertise";
import { rateLimit } from "@/lib/rateLimit";
import { sendSponsorInquiryNotification } from "@/lib/resend";

export const runtime = "nodejs";

interface AdvertisePayload {
  contact_name?: string;
  email?: string;
  company_name?: string;
  website?: string;
  business_category?: string;
  target_markets?: string;
  preferred_placements?: string[];
  monthly_budget?: string;
  campaign_notes?: string;
  // Honeypot — `website` is a real field on this form, so bots fill `company_fax`.
  company_fax?: string;
}

const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_COMPANY = 160;
const MAX_WEBSITE = 300;
const MAX_MARKETS = 300;
const MAX_NOTES = 2000;

function isSameOriginRequest(req: Request): boolean {
  const origin = req.headers.get("origin");
  const referer = req.headers.get("referer");
  const host = req.headers.get("host");
  const proto = req.headers.get("x-forwarded-proto") ?? "https";
  const selfOrigin = host ? `${proto}://${host}` : null;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "";
  const allowed = [
    selfOrigin,
    siteUrl,
    "http://localhost:3000",
    "http://127.0.0.1:3000",
  ].filter(Boolean) as string[];
  const norm = (s: string) => s.replace(/\/$/, "");

  if (origin) {
    return allowed.some((a) => norm(origin) === norm(a));
  }
  if (referer) {
    return allowed.some((a) => referer.startsWith(a));
  }
  return false;
}

function isEmail(s: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

function normalizeWebsite(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withProtocol);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Request origin not allowed." }, { status: 403 });
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const ipAddress = forwardedFor ? forwardedFor.split(",")[0].trim() : null;
  const rl = rateLimit(ipAddress ?? "unknown");
  if (!rl.ok) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a few minutes and try again." },
      {
        status: 429,
        headers: { "Retry-After": String(rl.retryAfterSec ?? 60) },
      },
    );
  }

  let body: AdvertisePayload;
  try {
    body = (await request.json()) as AdvertisePayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (typeof body.company_fax === "string" && body.company_fax.trim() !== "") {
    console.warn("[/api/advertise] honeypot triggered — dropping submission", {
      ip: ipAddress,
    });
    return NextResponse.json({ ok: true });
  }

  const contactName = body.contact_name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const companyName = body.company_name?.trim() ?? "";
  const category = body.business_category?.trim() ?? "";

  if (!contactName || !email || !companyName || !category) {
    return NextResponse.json(
      { error: "Contact name, business email, company name, and business category are required." },
      { status: 400 },
    );
  }

  if (!isEmail(email)) {
    return NextResponse.json({ error: "Email format looks invalid." }, { status: 422 });
  }

  if (!isBusinessCategory(category)) {
    return NextResponse.json({ error: "Choose a valid business category." }, { status: 422 });
  }

  if (contactName.length > MAX_NAME) {
    return NextResponse.json({ error: "Contact name is too long." }, { status: 422 });
  }
  if (email.length > MAX_EMAIL) {
    return NextResponse.json({ error: "Email is too long." }, { status: 422 });
  }
  if (companyName.length > MAX_COMPANY) {
    return NextResponse.json({ error: "Company name is too long." }, { status: 422 });
  }

  const websiteRaw = body.website?.trim() ?? "";
  if (websiteRaw.length > MAX_WEBSITE) {
    return NextResponse.json({ error: "Website is too long." }, { status: 422 });
  }
  let website: string | null = null;
  if (websiteRaw) {
    website = normalizeWebsite(websiteRaw);
    if (!website) {
      return NextResponse.json({ error: "Website URL looks invalid." }, { status: 422 });
    }
  }

  const targetMarkets = body.target_markets?.trim() ?? "";
  if (targetMarkets.length > MAX_MARKETS) {
    return NextResponse.json(
      { error: "Target states/metros must be 300 characters or fewer." },
      { status: 422 },
    );
  }

  const notes = body.campaign_notes?.trim() ?? "";
  if (notes.length > MAX_NOTES) {
    return NextResponse.json(
      { error: `Campaign notes must be ${MAX_NOTES} characters or fewer.` },
      { status: 422 },
    );
  }

  const placements = Array.isArray(body.preferred_placements)
    ? body.preferred_placements.filter((p): p is string => typeof p === "string")
    : [];
  if (placements.some((p) => !isPlacementOption(p))) {
    return NextResponse.json({ error: "Choose a valid placement option." }, { status: 422 });
  }

  const budget = body.monthly_budget?.trim() ?? "";
  if (budget && !isBudgetOption(budget)) {
    return NextResponse.json({ error: "Choose a valid budget range." }, { status: 422 });
  }

  const referrerUrl = request.headers.get("referer");

  await sendSponsorInquiryNotification({
    contact_name: contactName,
    email,
    company_name: companyName,
    website,
    business_category: category,
    target_markets: targetMarkets || null,
    preferred_placements: placements,
    monthly_budget: budget || null,
    campaign_notes: notes || null,
    ip_address: ipAddress,
    referrer_url: referrerUrl,
  });

  return NextResponse.json({ ok: true });
}
