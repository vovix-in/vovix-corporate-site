import type { Metadata } from "next";
import { SiteShell, PageIntro, SectionHead, RuledItems } from "@/components/site/blocks";
import { Btn, Container } from "@/components/site/primitives";

/* /platform — Figma 2:7485 (desktop) / 2:7556 (mobile). */

export const metadata: Metadata = {
  title: "Platform — Reliability, by design",
  description: "How VOVIX moves work: ingest from known sources, validate, deliver the approved record, and monitor every exception. Integrations with TallyPrime, Excel, WhatsApp Business, REST APIs and webhooks.",
  alternates: { canonical: "/platform" },
};

const SEQUENCE = [
  { title: "Ingest", body: "Agree on the sources, formats, and permissions." },
  { title: "Validate", body: "Capture checks and decide what qualifies for review." },
  { title: "Deliver", body: "Move the approved record to the agreed destination." },
  { title: "Monitor", body: "Track failures, retries and the owner of each exception." },
];

const HANDLING = [
  { title: "Integration surfaces", body: "TallyPrime, Excel, WhatsApp Business, REST APIs and webhooks are among the integration surfaces VOVIX lists." },
  { title: "Discuss data handling", body: "For custom builds, agree where the workflow runs, what data it accesses and who can review exceptions." },
  { title: "Review the product terms", body: "Confirm the terms and data-handling details for the specific product or engagement." },
];

export default function Platform() {
  return (
    <SiteShell>
      <PageIntro eyebrow="VOVIX Platform" title="Reliability, by design."
        lead="A workflow needs a known source, a clear validation step and a way for a person to see what happened."
        photo="v11-ledger-review" photoPosition="55% 55%"
        photoAlt="Illustrative photograph: a reviewer at a steel desk checks a printed ledger with a ruler and pen under a warm desk lamp" />

      <section aria-labelledby="moves-title" className="on-dark bg-vx-dark">
        <Container className="pb-12 pt-8 lg:pb-[90px] lg:pt-[55px]">
          <SectionHead id="moves-title" eyebrow="How the work moves" tone="signal" dark
            titleClass="font-display font-bold text-[42px] leading-[42px] tracking-[-0.063em] lg:text-[68px] lg:leading-[71px] lg:tracking-[-0.039em]"
            title={<>Know what <br className="sm:hidden" />happened.</>} />
          <ol className="mt-[38px] grid gap-y-7 lg:mt-[43px] lg:grid-cols-2 lg:gap-x-[51px] lg:gap-y-[37px]">
            {SEQUENCE.map((s) => (
              <li key={s.title} className="border-t border-vx-darkrule pt-3">
                <h3 className="font-display text-[22px] font-bold leading-[26px] tracking-[-0.03em] text-vx-cream lg:text-[28px] lg:leading-[34px] lg:tracking-[-0.025em]">{s.title}</h3>
                <p className="mt-2 max-w-[602px] text-[14px] leading-[21px] text-vx-quiet lg:mt-[7px] lg:text-[16px] lg:leading-[23px]">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="handling-title" className="bg-vx-paper">
        <Container className="pb-12 pt-9 lg:pb-[32px] lg:pt-[58px]">
          <SectionHead id="handling-title" eyebrow="Integrations and data handling"
            titleClass="font-display font-bold text-ink text-[43px] leading-[42px] tracking-[-0.058em] text-vx-ink lg:text-[64px] lg:leading-[71px] lg:tracking-[-0.039em]"
            title={<>Work with your <br className="sm:hidden" />existing systems.</>} />
          <RuledItems items={HANDLING} className="mt-[40px] lg:mt-[54px]" />
          <Btn href="/legal/privacy" variant="outline" size="sm" className="mt-9 !text-[11px] !leading-[18px] lg:mt-[47px]">View privacy policy</Btn>
        </Container>
      </section>
    </SiteShell>
  );
}
