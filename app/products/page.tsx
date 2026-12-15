import type { Metadata } from "next";
import { Check, ArrowRight, Factory, MessageSquare } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Section, Reveal, Chip, Button } from "@/components/ui";
import { PAYROLL_BOOK_URL } from "@/lib/site";
import { SHOWCASE } from "@/components/product-data";
import { PayrollDemo, ConnectDemo } from "@/components/product-demos";

const DEMOS = { payroll: PayrollDemo, connect: ConnectDemo } as const;

export const metadata: Metadata = {
  title: "Products — VOVIX Payroll & VOVIX Connect",
  description: "VOVIX Payroll (managed payroll and statutory compliance for Tamil Nadu factories) and VOVIX Connect (customer conversations answered on WhatsApp in Tamil and English).",
  alternates: { canonical: "/products" },
};

const SITE = "https://www.vovix.in";
const ld = {
  "@context": "https://schema.org", "@type": "ItemList", name: "VOVIX products",
  itemListElement: [
    { "@type": "ListItem", position: 1, item: { "@type": "SoftwareApplication", name: "VOVIX Payroll", applicationCategory: "BusinessApplication", operatingSystem: "Web", url: `${SITE}/payroll`, description: "Managed payroll, statutory compliance and workforce operations for Tamil Nadu factories with 20 to 150 employees." } },
    { "@type": "ListItem", position: 2, item: { "@type": "SoftwareApplication", name: "VOVIX Connect", applicationCategory: "BusinessApplication", operatingSystem: "WhatsApp", url: `${SITE}/connect`, description: "An AI agent that answers customer questions on WhatsApp in Tamil and English from the business's own catalogue, prices and hours, and hands over to a person when needed.", provider: { "@id": `${SITE}/#organization` } } },
  ],
};

/* The first screen: one card per product, each with its strongest three
   points and a way to see it working before anyone is asked for details.
   The long sections below keep the demos and the full point lists.     */
const CARDS = [
  { id: "payroll", icon: Factory, promise: "Payroll run for you every month, every filing proven.", audience: "Tamil Nadu factories with 20 to 150 employees",
    points: ["Vovix runs the month; the owner approves on one screen", "PF, ESI, PT, LWF and TDS each carry their own proof", "Registers and the inspector pack come from payroll data"],
    see: { l: "See how a month runs", href: "/payroll#month" }, act: { l: "Book a payroll walkthrough", href: PAYROLL_BOOK_URL, signup: "payroll" as const } },
  { id: "connect", icon: MessageSquare, promise: "Every customer answered on WhatsApp, in Tamil or English.", audience: "Shops, showrooms and service businesses that sell over WhatsApp",
    points: ["Answers from your own catalogue, prices and hours", "A person takes over with one tap, thread attached", "Runs on your WhatsApp Business number"],
    see: { l: "Try the demo agent", href: "/connect#try" }, act: { l: "Request a Connect walkthrough", href: "/contact?topic=VOVIX+Connect#form" } },
];

const EXTRA: Record<string, { h: string; items: string[] }> = {
  payroll: { h: "Built for", items: ["Tamil Nadu factories with 20 to 150 employees", "Owners who want one screen: can I pay everyone on the 7th?", "Plants with biometric attendance, shifts and overtime", "Teams who need registers and a proof pack when the inspector comes"] },
  connect: { h: "Built for", items: ["Shops, showrooms and service businesses that sell over WhatsApp", "Owners who miss chats while serving customers in person", "Teams answering the same questions about price, stock, hours and delivery", "Businesses that want a person one tap away, never a dead end"] },
};

export default function Products() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageShell
        eyebrow="Products"
        title={<>Two products. Each one you can <em className="serif-green">try</em> before you talk to anyone.</>}
        lead="Built on the automation backbone we deliver for clients, then run and supported by VOVIX: managed payroll with every filing proven, and customer conversations answered on WhatsApp."
      >
        <Section id="pick" className="!pt-10 !pb-8 md:!pt-14 md:!pb-10">
          <ul className="grid gap-5 md:grid-cols-2">
            {CARDS.map((c, i) => {
              const p = SHOWCASE[i];
              return (
                <Reveal as="li" key={c.id} delay={i * 0.06} className="flex flex-col rounded-panel border border-line bg-white p-6 shadow-raised sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-control bg-brand-wash text-brand-ink"><c.icon size={21} aria-hidden /></span>
                    <Chip live={p.live}>{p.status}</Chip>
                  </div>
                  <p className="mt-5 font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand-ink">{p.tag}</p>
                  <h2 className="mt-1.5 text-[26px] font-semibold tracking-[-0.02em] text-ink">{p.name}</h2>
                  <p className="mt-2 text-[18px] font-semibold leading-snug tracking-[-0.01em] text-ink">{c.promise}</p>
                  <p className="mt-2 text-small text-ink-muted">For {c.audience}.</p>
                  <ul className="mt-5 space-y-2">
                    {c.points.map((x) => <li key={x} className="flex gap-2.5 text-small text-ink-secondary"><Check size={16} className="mt-[3px] shrink-0 text-brand-ink" aria-hidden />{x}</li>)}
                  </ul>
                  <div className="mt-auto flex flex-col gap-3 pt-7 sm:flex-row">
                    <Button href={c.see.href} track="cta_click" place={`products_pick_${c.id}`}>{c.see.l} <ArrowRight size={16} aria-hidden /></Button>
                    {"signup" in c.act
                      ? <Button href={c.act.href} external={false} variant="secondary" signup={c.act.signup} place={`products_pick_${c.id}`}>{c.act.l}</Button>
                      : <Button href={c.act.href} external={false} variant="secondary" track="cta_click" place={`products_pick_${c.id}`}>{c.act.l}</Button>}
                  </div>
                  <a href={`#${c.id}`} className="mt-4 text-[13px] font-semibold text-ink-secondary underline-offset-4 hover:text-ink hover:underline">Everything {p.name} does ↓</a>
                </Reveal>
              );
            })}
          </ul>
        </Section>
        {SHOWCASE.map((p, i) => (
          <Section key={p.id} id={p.id} tone={i % 2 ? "sub" : "paper"}>
            <div className="grid items-start gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 [&>*]:min-w-0">
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <Chip live={p.live}>{p.status}</Chip>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">{p.tag}</span>
                </div>
                <h2 className="text-h2 text-ink">{p.name}</h2>
                <p className="mt-3 text-[20px] font-semibold leading-snug tracking-[-0.01em] text-ink">{p.title}</p>
                <p className="mt-4 text-lead text-ink-secondary">{p.body}</p>
                <ul className="mt-6 space-y-2.5">
                  {p.points.map((b) => (
                    <li key={b} className="flex gap-2.5 text-small text-ink-secondary"><Check size={16} className="mt-[3px] shrink-0 text-brand-ink" aria-hidden />{b}</li>
                  ))}
                </ul>
                <div className="mt-7 rounded-card border border-line bg-white p-5">
                  <p className="eyebrow mb-2">{EXTRA[p.id].h}</p>
                  <ul className="space-y-1.5">
                    {EXTRA[p.id].items.map((x) => <li key={x} className="text-[13.5px] text-ink-secondary">— {x}</li>)}
                  </ul>
                </div>
                {"note" in p && p.note && <p className="mt-5 border-l-2 border-state-warn/60 pl-3 text-[12.5px] leading-relaxed text-ink-muted">{p.note}</p>}
                {p.id === "payroll"
                  ? <Button href={PAYROLL_BOOK_URL} external={false} size="lg" className="mt-7" signup="payroll" place={`products_${p.id}`}>{p.cta.l} <ArrowRight size={17} aria-hidden /></Button>
                  : <Button href={p.cta.href} size="lg" className="mt-7" track="cta_click" place={`products_${p.id}`}>{p.cta.l} <ArrowRight size={17} aria-hidden /></Button>}
              </Reveal>
              <Reveal delay={0.1} className={i % 2 ? "lg:order-1" : ""}>{(() => { const D = DEMOS[p.id]; return <D />; })()}</Reveal>
            </div>
          </Section>
        ))}
      </PageShell>
    </>
  );
}
