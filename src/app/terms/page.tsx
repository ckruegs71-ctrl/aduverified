import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalH2 } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" lastUpdated="December 21, 2026">
      <p>
        These Terms govern your use of aduverified.com (the &ldquo;Site&rdquo;).
        By using the Site or submitting an inquiry, you agree to these Terms.
      </p>

      <LegalH2>What ADUVerified is — and isn&apos;t</LegalH2>
      <p>
        ADUVerified is an advertising and lead-matching service. We connect
        homeowners with independent, third-party ADU builders. We are{" "}
        <strong>
          not a general contractor, real estate broker, mortgage lender,
          architect, or settlement-service provider
        </strong>
        , and we do not perform construction, design, or financing services. Any
        contract you enter is solely between you and the builder.
      </p>

      <LegalH2>No guarantees</LegalH2>
      <p>
        We use reasonable efforts to verify builder licensing and to match you
        with relevant builders, but we do not guarantee the quality, pricing,
        availability, licensing status, workmanship, or conduct of any builder.
        You are responsible for performing your own due diligence — including
        verifying licenses, insurance, references, and contracts — before hiring
        any builder.
      </p>

      <LegalH2>Builder matching &amp; contact</LegalH2>
      <p>
        When you submit an inquiry and provide consent, your information may be
        shared with <strong>at least two and up to three</strong>{" "}matched ADU
        builders who may contact you directly. We do not send your inquiry to a
        single builder — if we don&apos;t have at least two suitable builders in
        your area at the time of your inquiry, we&apos;ll contact you directly
        first before sharing your information with anyone. The specific number
        of matches and distribution timing may vary by state and demand.
      </p>

      <LegalH2>Acceptable use</LegalH2>
      <p>
        You agree to provide accurate information, to use the Site only for
        lawful purposes, and not to submit inquiries on behalf of others without
        authorization or for properties you do not own.
      </p>

      <LegalH2>Limitation of liability</LegalH2>
      <p>
        To the maximum extent permitted by law, ADUVerified and its affiliates
        are not liable for any indirect, incidental, or consequential damages
        arising from your use of the Site or your dealings with any builder. The
        Site is provided &ldquo;as is&rdquo; without warranties of any kind.
      </p>

      <LegalH2>Governing law</LegalH2>
      <p>
        These Terms are governed by the laws of the State of Minnesota, without
        regard to conflict-of-law principles.
      </p>

      <LegalH2>Dispute resolution</LegalH2>
      <p>
        If a dispute arises out of or relating to these Terms or your use of the
        Site, please first contact us at{" "}
        <a href="mailto:chad@prismagentsolutions.com" className="text-sage-600 underline">
          chad@prismagentsolutions.com
        </a>{" "}
        so we can try to resolve it informally. If we cannot resolve the dispute
        informally, you and ADUVerified agree that the state or federal courts
        located in Dakota County or Hennepin County, Minnesota, will have
        exclusive jurisdiction, and you consent to venue in those courts.
      </p>

      <LegalH2>Changes to these Terms</LegalH2>
      <p>
        We may update these Terms from time to time. The &ldquo;Last
        updated&rdquo; date at the top of this page reflects the most recent
        revision. Continued use of the Site after changes take effect
        constitutes acceptance of the updated Terms. If you do not agree to the
        updated Terms, please stop using the Site.
      </p>

      <LegalH2>Severability</LegalH2>
      <p>
        If any provision of these Terms is found to be invalid or unenforceable,
        that provision will be enforced to the maximum extent permitted, and the
        remaining provisions will continue in full force and effect.
      </p>

      <LegalH2>Contact</LegalH2>
      <p>Questions about these Terms? See the contact details in our <Link href="/privacy" className="text-sage-600 underline">Privacy Policy</Link>.</p>
    </LegalPage>
  );
}
