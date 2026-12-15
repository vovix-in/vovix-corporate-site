import type { Metadata } from "next";
import { PageShell, Prose, LegalAside } from "@/components/page-shell";
import { Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How the VOVIX corporate website collects and uses information.",
  alternates: { canonical: "/legal/privacy" },
};

/* Content ported verbatim from the static site. Legal wording is
   counsel-adjacent — do not paraphrase when editing. */
export default function Page() {
  return (
    <PageShell eyebrow="Legal" title="Privacy Policy" lead="How the VOVIX corporate website collects and uses information."
      crumbs={[["Home", "/"], ["Legal"], ["Privacy Policy"]]} aside={<LegalAside updated="29 November 2026" other={["Terms of Use", "/legal/terms"]} />}>
      <Section>
        <Prose>
          <div className="mb-8 rounded-card border border-line bg-ground-sub p-5 text-small text-ink-secondary">
            Product-specific privacy terms may apply on <a className="font-semibold text-brand-ink hover:underline" href="https://payroll.vovix.in/" target="_blank" rel="noopener noreferrer">payroll.vovix.in</a> where relevant.
          </div>
          <h2>Data we may collect</h2>
          <ul>
            <li>Technical logs and analytics events when you browse this website.</li>
            <li>Information you voluntarily send via email or other contact channels.</li>
          </ul>
          <h2>Cookies and analytics</h2>
          <p>This website sets no analytics or advertising cookies unless you choose &ldquo;Allow analytics&rdquo; in the banner. If you do, Google Analytics and, where enabled, Microsoft Clarity record page views and interactions such as button clicks and form submissions, with IP addresses anonymised. We do not use advertising cookies. Your choice is stored in your browser and you can change it by clearing site data; a Global Privacy Control signal from your browser is treated as a refusal. Where a booking calendar is embedded, the calendar provider&rsquo;s own privacy terms apply to what you enter there. If you allow analytics, a random visitor identifier is stored in your browser and passed along when you follow a link from this website into a VOVIX product, so that one visit is counted once rather than twice; it is removed if you later withdraw consent, and it contains nothing about you.</p>
          <h2>How we use it</h2>
          <p>We use this information to operate and improve the website, respond to enquiries, and maintain security and reliability.</p>
          <h2>Contact</h2>
          <p>Questions about this policy: admin@vovix.in</p>
          <p>Last updated: 29 November 2026</p>
        </Prose>
      </Section>
    </PageShell>
  );
}
