import type { Metadata } from "next";
import { ArrowRight, Server, Lock, UserCheck, GitBranch } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Button, Reveal, Section, SectionHead } from "@/components/ui";
import { PlatformDiagram } from "@/components/platform-diagram";
import { PipelineDiagram } from "@/components/pipeline";
import { whatsapp } from "@/lib/site";

/* /platform — the engine behind every VOVIX product and client build.
   These sections lived on the home page until v7, when the home page was
   cut down to the PLG spec's list (hero + router, products, how we work,
   proof, services, trust strip, final CTA). Nothing was deleted: the
   engine diagram, integrations strip, pipeline and security facts moved
   here, and the nav's "Platform" entry points at this page.             */

export const metadata: Metadata = {
  title: "Platform — One automation engine behind VOVIX Payroll, VOVIX Connect and client builds",
  description: "How the VOVIX engine works: ingest, understand, validate, deliver and monitor. The systems it connects to, the pipeline it runs, and how data is hosted, encrypted and reviewed.",
  alternates: { canonical: "/platform" },
};

const WORKS_WITH = ["TallyPrime", "Excel", "WhatsApp Business", "Gmail & Outlook", "AWS", "PostgreSQL", "MongoDB", "REST APIs & webhooks"];

const SECURITY = [
  { i: Server, h: "Hosted in India", p: "VOVIX Payroll runs on AWS in the Mumbai region, one isolated tenant per factory." },
  { i: Lock, h: "Encrypted", p: "AES-256 at rest and TLS in transit." },
  { i: UserCheck, h: "Human in the loop", p: "Low-confidence fields go to review; every action lands in an audit trail." },
  { i: GitBranch, h: "Your code, your repo", p: "Client builds land in your repository under NDA, IP assigned as it's written." },
];

export default function Platform() {
  return (
    <PageShell photo="hero-office" variant="index"
      eyebrow="The VOVIX platform"
      title={<>One automation engine. Two products. <em className="serif-green">Your</em> custom builds.</>}
      crumbs={[["Home", "/"], ["Platform"]]}
      index={[
        { label: "How the engine works", href: "#engine", desc: "Ingest, understand, validate, deliver, monitor" },
        { label: "Works with", href: "#works-with", desc: "The systems it connects to" },
        { label: "Automation, shown", href: "#automation", desc: "Manual work to intelligent workflows" },
        { label: "Security & data handling", href: "#security", desc: "Hosting, encryption, review" },
      ]}
      sections={[["Engine", "engine"], ["Works with", "works-with"], ["Automation", "automation"], ["Security", "security"]]}
      lead="Every VOVIX system runs on the same backbone: ingest, understand, validate, deliver and monitor. Our products prove it in production; your workflows get the same engineering."
      actions={<><Button href="/payroll" size="lg" track="cta_click" place="platform_hero">See it run payroll <ArrowRight size={18} aria-hidden /></Button><Button href="/services" size="lg" variant="secondary">Build on it</Button></>}
    >
      {/* ═══ THE ENGINE ═══ */}
      <Section id="engine" tone="sub" className="overflow-hidden">
        <div aria-hidden className="dotfield pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
        <SectionHead eyebrow="How the engine works" title="Five stages, the same in every build."
          lead="Payroll months, WhatsApp conversations and client workflows all pass through the same five stages. What changes is the data, not the discipline." />
        <Reveal><PlatformDiagram /></Reveal>
      </Section>

      {/* ═══ WORKS WITH ═══ */}
      <section id="works-with" aria-label="Works with" className="border-y border-line bg-white">
        <div className="shell flex flex-col gap-4 py-7 lg:flex-row lg:items-center lg:gap-10">
          <p className="shrink-0 font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-ink-muted lg:w-[190px]">Works with the systems you already run</p>
          <ul className="flex flex-wrap gap-2.5">
            {WORKS_WITH.map((w) => (
              <li key={w} className="rounded-full border border-line-strong bg-white px-3.5 py-1.5 font-mono text-[12px] text-ink-secondary">{w}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ═══ AUTOMATION PIPELINE ═══ */}
      <Section id="automation">
        <SectionHead center eyebrow="Automation, shown" title="From manual work to intelligent workflows."
          lead="Ingest, normalise, validate with AI and rules, reconcile, route exceptions to a person, deliver, and monitor all of it. Pick an example." />
        <Reveal><PipelineDiagram /></Reveal>
      </Section>

      {/* ═══ ENGINEERS + SECURITY ═══ */}
      <Section id="security" tone="sub">
        <div className="grid gap-5 lg:grid-cols-2 [&>*]:min-w-0">
          <Reveal className="on-dark flex flex-col rounded-[24px] bg-navy p-7 text-white sm:p-10">
            <div className="flex items-center gap-3"><span className="brand-rule" aria-hidden /><p className="eyebrow-dark">For engineers</p></div>
            <h2 className="mt-5 text-[clamp(24px,2.6vw,30px)] font-semibold leading-tight tracking-[-0.025em]">Every payroll month is a state your systems can read.</h2>
            <p className="mt-3 text-small text-ink-onspec">Each run and each statutory filing carries its state, who moved it there and the evidence attached. Nothing is reported as done without proof.</p>
            <pre className="mt-6 overflow-x-auto rounded-card bg-navy-raised p-5 font-mono text-[12px] leading-[1.7] text-ink-onspec"><code>
<span className="text-brand-fill">POST</span>{` /webhooks/payroll  · payroll_run.approved
{
  "tenant": "chennai-precision",
  "period": "2026-10",
  "state": "APPROVED",
  "employees": 86,
  "net_pay": 3184600.00,
  "employer_statutory": 412300.00,
  "approved_by": { "role": "owner", "maker_checker": true },
  "compliance": [
    { "filing": "PF_ECR", "state": "VERIFIED", "evidence": ["challan", "bank_debit"] },
    { "filing": "ESI",    "state": "PAID",     "evidence": ["challan"] }
  ]
}`}</code></pre>
            <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/50">Illustrative payload</p>
          </Reveal>
          <Reveal delay={0.08} className="rounded-[24px] border border-line bg-white p-7 sm:p-10">
            <div className="flex items-center gap-3"><span className="brand-rule-light" aria-hidden /><p className="eyebrow">Security & data handling</p></div>
            <h2 className="mt-5 text-[clamp(24px,2.6vw,30px)] font-semibold leading-tight tracking-[-0.025em] text-ink">Facts, not badges.</h2>
            <ul className="mt-6 divide-y divide-line">
              {SECURITY.map((s) => (
                <li key={s.h} className="flex gap-4 py-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-brand-wash text-brand-ink"><s.i size={18} aria-hidden /></span>
                  <span>
                    <span className="block text-[16px] font-semibold text-ink">{s.h}</span>
                    <span className="block text-small text-ink-secondary">{s.p}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[13px] leading-relaxed text-ink-muted">How we handle personal data, in full, is in the <a href="/legal/privacy" className="font-semibold text-brand-ink hover:underline">privacy policy</a>.</p>
          </Reveal>
        </div>
      </Section>

      {/* ═══ CLOSING ═══ */}
      <Section className="!pt-4">
        <div className="on-dark relative overflow-hidden rounded-[28px] bg-navy px-6 py-12 text-center text-white sm:px-10 lg:py-16">
          <div aria-hidden className="gridfield-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
          <div className="relative mx-auto max-w-[640px]">
            <h2 className="text-balance text-[clamp(28px,3.4vw,40px)] font-semibold leading-[1.1] tracking-[-0.03em]">Want it running your workflow?</h2>
            <p className="mt-4 text-pretty text-lead text-ink-onspec">Tell us what you run. We will say what to try first, and say so if it is not a fit.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href={whatsapp("Hi Vovix, I read the platform page and want to talk about automating a workflow.")} size="lg" place="platform_cta">WhatsApp us</Button>
              <Button href="/contact" size="lg" variant="onDark" track="cta_click" place="platform_cta">Discuss a project</Button>
            </div>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
