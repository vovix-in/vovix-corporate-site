import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check, FileCheck2, MessageCircle, Quote } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Scheduler } from "@/components/scheduler";
import { CaseViewed } from "@/components/case-study";
import { Button, Chip, Reveal, Section, SectionHead } from "@/components/ui";
import { caseBySlug, caseContactHref, publishedCases, PRODUCT_LABEL } from "@/lib/case-studies";
import { whatsapp } from "@/lib/site";

/* /customers/[slug] — one customer story, told as the spec asks:
   problem → build → result, with real build details and the evidence,
   ending in "Book a call". Content lives in lib/case-studies.ts; this
   file is the template. Drafts build only in development or when
   NEXT_PUBLIC_SHOW_DRAFT_CASES=1, carry noindex, and say so on the page. */

const SITE = "https://www.vovix.in";

export const dynamicParams = false;
export function generateStaticParams() {
  return publishedCases().map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = caseBySlug(params.slug);
  if (!c) return {};
  const draft = c.status === "draft";
  return {
    title: `${c.title} — ${c.client} | VOVIX customer story`,
    description: c.summary,
    alternates: { canonical: `/customers/${c.slug}` },
    robots: draft ? { index: false, follow: false } : undefined,
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const c = caseBySlug(params.slug);
  if (!c) notFound();
  const draft = c.status === "draft";
  const contactHref = caseContactHref(c);
  const waText = `Hi Vovix, I read the ${c.client} story and run a ______. Can we talk?`;

  const facts: [string, string][] = [
    ["Client", c.client],
    ["Sector", c.sector],
    ["Where", c.location],
    ["Size", c.size],
    ["Product", PRODUCT_LABEL[c.product]],
    ["Period", c.period],
  ];

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    description: c.summary,
    url: `${SITE}/customers/${c.slug}`,
    author: { "@type": "Organization", name: "VOVIX Private Limited", url: SITE },
    publisher: { "@type": "Organization", name: "VOVIX Private Limited", url: SITE },
    about: { "@type": "Thing", name: PRODUCT_LABEL[c.product] },
    ...(c.approvedOn ? { datePublished: c.approvedOn } : {}),
  };

  return (
    <>
      {!draft && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      <CaseViewed slug={c.slug} />
      <PageShell photo={c.photo}
        eyebrow={`Customer story · ${PRODUCT_LABEL[c.product]}`}
        crumbs={[["Home", "/"], ["Customer stories", "/customers"], [c.title.length > 48 ? `${c.title.slice(0, 46)}…` : c.title]]}
        title={c.title}
        lead={c.summary}
        actions={<>
          <Button href={contactHref} size="lg" track="case_cta_clicked" place="case_hero" params={{ case: c.slug }}>Book a call <ArrowRight size={18} aria-hidden /></Button>
          <Button href={`#${draft ? "problem" : "result"}`} size="lg" variant="onDark">{draft ? "Read the story" : "See the result"}</Button>
        </>}
      >
        {draft && (
          <div role="note" className="border-b border-amber-200 bg-amber-50">
            <div className="shell flex flex-wrap items-center gap-x-3 gap-y-1 py-3 text-[13px] text-amber-900">
              <Chip className="!border-amber-300 !bg-white !text-amber-900">Illustrative · draft</Chip>
              <span>This page shows the story template filled with sample data. It is not a client engagement, is not indexed, and is only built outside production when previews are switched on.</span>
            </div>
          </div>
        )}

        {/* ═══ FACTS ═══ */}
        <section aria-label="At a glance" className="border-b border-line bg-white">
          <dl className="shell grid grid-cols-2 gap-x-6 gap-y-5 py-7 sm:grid-cols-3 lg:grid-cols-6">
            {facts.map(([k, v]) => (
              <div key={k} className="min-w-0">
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted">{k}</dt>
                <dd className="mt-1 text-[14px] font-semibold leading-snug text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ═══ 1 · PROBLEM ═══ */}
        <Section id="problem">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <SectionHead className="!mb-0" eyebrow="1 · The problem" title={c.problem.lead} />
            <Reveal delay={0.06}>
              <ul className="divide-y divide-line border-y border-line">
                {c.problem.points.map((p, i) => (
                  <li key={p} className="flex gap-4 py-4">
                    <span className="mt-0.5 font-mono text-[12px] font-bold text-ink-muted tnum">{String(i + 1).padStart(2, "0")}</span>
                    <p className="text-[15px] leading-relaxed text-ink-secondary">{p}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Section>

        {/* ═══ 2 · BUILD ═══ */}
        <Section id="build" tone="sub">
          <SectionHead eyebrow="2 · What was built" title={c.build.lead} />
          <ol className="grid gap-4 md:grid-cols-2">
            {c.build.steps.map((s, i) => (
              <Reveal as="li" key={s.h} delay={i * 0.05} className="rounded-card border border-line bg-white p-6">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-brand-ink">Step {i + 1}</p>
                <h3 className="mt-2 text-[18px] font-semibold leading-snug tracking-[-0.015em] text-ink">{s.h}</h3>
                <p className="mt-2 text-small leading-relaxed text-ink-secondary">{s.p}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.1} className="mt-8">
            <p className="eyebrow mb-3">Connected to</p>
            <ul className="flex flex-wrap gap-2">
              {c.build.stack.map((x) => (
                <li key={x} className="rounded-full border border-line-strong bg-white px-3.5 py-1.5 font-mono text-[12px] text-ink-secondary">{x}</li>
              ))}
            </ul>
          </Reveal>
        </Section>

        {/* ═══ 3 · RESULT ═══ */}
        <Section id="result">
          <SectionHead eyebrow="3 · The result" title={c.result.lead} />
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.result.stats.map((s, i) => (
              <Reveal key={s.k} delay={i * 0.05} className="rounded-card border border-line bg-ground-sub p-6">
                <dd className="text-[clamp(28px,3vw,36px)] font-bold leading-none tracking-[-0.03em] text-ink tnum">{s.v}</dd>
                <dt className="mt-3 text-[14px] font-semibold leading-snug text-ink">{s.k}</dt>
                {s.note && <p className="mt-1 text-[12.5px] text-ink-muted">{s.note}</p>}
              </Reveal>
            ))}
          </dl>
          <Reveal delay={0.1} className="mt-8 rounded-panel border border-line bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-control bg-brand-wash text-brand-ink"><FileCheck2 size={17} aria-hidden /></span><p className="text-[16px] font-semibold text-ink">The evidence</p></div>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {c.result.evidence.map((e) => (
                <li key={e} className="flex items-start gap-2.5 text-small leading-relaxed text-ink-secondary"><Check size={16} className="mt-0.5 shrink-0 text-brand-ink" aria-hidden />{e}</li>
              ))}
            </ul>
            {draft && <p className="mt-5 text-[12.5px] text-ink-muted">Sample figures. A published story shows the client's own numbers and the evidence they approved.</p>}
          </Reveal>
        </Section>

        {/* ═══ QUOTE (only when approved in writing) ═══ */}
        {c.quote && (
          <Section tone="sub" className="!py-14 md:!py-20">
            <Reveal className="on-dark relative mx-auto max-w-[840px] overflow-hidden rounded-[24px] bg-navy p-8 text-white sm:p-12">
              <Quote size={40} className="absolute right-8 top-8 text-brand-fill/30" aria-hidden />
              <blockquote className="relative">
                <p className="text-balance text-[clamp(20px,2.2vw,26px)] font-medium leading-snug tracking-[-0.015em]">&ldquo;{c.quote.text}&rdquo;</p>
                <footer className="mt-6 text-small text-ink-onspec"><span className="font-semibold text-white">{c.quote.name}</span> · {c.quote.role}, {c.client}</footer>
              </blockquote>
            </Reveal>
          </Section>
        )}

        {/* ═══ RELATED + CTA ═══ */}
        <Section id="next" tone={c.quote ? "paper" : "sub"}>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
            <Reveal>
              <p className="eyebrow">Go deeper</p>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {c.related.map((r) => (
                  <li key={r.href}><a href={r.href} className="flex items-center justify-between py-3.5 text-small font-semibold text-ink transition-colors hover:text-brand-ink">{r.label}<ArrowRight size={15} aria-hidden /></a></li>
                ))}
                <li><a href="/customers" className="flex items-center justify-between py-3.5 text-small font-semibold text-ink transition-colors hover:text-brand-ink">All customer stories<ArrowRight size={15} aria-hidden /></a></li>
              </ul>
            </Reveal>
            <Reveal delay={0.06} className="on-dark relative overflow-hidden rounded-[24px] bg-navy p-7 text-white sm:p-10">
              <div aria-hidden className="gridfield-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
              <div className="relative">
                <p className="eyebrow-dark">Book a call</p>
                <h2 className="mt-3 text-balance text-[clamp(24px,2.6vw,32px)] font-semibold leading-tight tracking-[-0.025em]">Run something like this? Tell us what you run.</h2>
                <p className="mt-3 max-w-[52ch] text-small text-ink-onspec">Thirty minutes with the people who scoped this build. We will say what to try first, and say so if it is not a fit.</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button href={contactHref} size="lg" track="case_cta_clicked" place="case_footer" params={{ case: c.slug }}>Book a call <ArrowRight size={18} aria-hidden /></Button>
                  <Button href={whatsapp(waText)} size="lg" variant="onDark" place="case_footer"><MessageCircle size={18} aria-hidden /> WhatsApp us</Button>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="mt-8"><Scheduler place={`case_${c.slug}`} title="Book a 30-minute call about your workflow" /></div>
        </Section>
      </PageShell>
    </>
  );
}
