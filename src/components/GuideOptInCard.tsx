"use client";

import { useEffect } from "react";

const FORM_ID = "BlQDlICWfhbJXVsTatPv";
const FORM_URL = `https://link.prismagentsolutions.com/widget/form/${FORM_ID}`;
const EMBED_SCRIPT_SRC = "https://link.prismagentsolutions.com/js/form_embed.js";
const EMBED_SCRIPT_ID = "ghl-form-embed";
const IFRAME_ID = `inline-${FORM_ID}`;

// Lead-magnet card for the 2027 Homeowner's ADU Guide. Matches the site's
// paper / ink / hairline-rule editorial treatment. The GHL form lives in a
// third-party iframe; the fallback link covers ad-blockers that strip it.
export function GuideOptInCard() {
  useEffect(() => {
    if (document.getElementById(EMBED_SCRIPT_ID)) return;
    const script = document.createElement("script");
    script.id = EMBED_SCRIPT_ID;
    script.src = EMBED_SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section
      aria-labelledby="guide-opt-in-heading"
      className="mt-16 border border-rule bg-paper-card px-6 py-8 lg:px-8 lg:py-10"
    >
      <p className="kicker">FREE 6-PAGE PDF GUIDE</p>
      <h2
        id="guide-opt-in-heading"
        className="display-sm mt-3 text-2xl text-ink md:text-3xl"
      >
        Get the 2027 Homeowner&apos;s ADU Guide
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
        2027 cost benchmarks across six states, pre-approved plan shortcuts,
        permit timelines, and a 10-question builder vetting checklist — sent
        to your email immediately.
      </p>

      <div className="mt-6 overflow-hidden border border-rule bg-paper-soft">
        <iframe
          src={FORM_URL}
          style={{
            width: "100%",
            height: 520,
            border: "none",
            borderRadius: 4,
          }}
          id={IFRAME_ID}
          data-layout="{'id':'INLINE'}"
          data-trigger-type="alwaysShow"
          data-activation-type="alwaysActivated"
          data-deactivation-type="neverDeactivate"
          data-form-name="ADUVerified - Homeowner Guide Request"
          data-height="520"
          data-layout-iframe-id={IFRAME_ID}
          data-form-id={FORM_ID}
          title="ADUVerified - Homeowner Guide Request"
        />
      </div>

      <p className="mt-4 text-sm text-ink-muted">
        Form not loading?{" "}
        <a
          href={FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sage-600 underline-grow"
        >
          Open form in a new tab
        </a>
      </p>
    </section>
  );
}
