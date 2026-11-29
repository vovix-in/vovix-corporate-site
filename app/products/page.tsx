import type { Metadata } from "next";
import { Check, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Section, Reveal, Chip, Button } from "@/components/ui";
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
    { "@type": "ListItem", position: 2, item: { "@type": "SoftwareApplication", name: "VOVIX Connect", applicationCategory: "BusinessApplication", operatingSystem: "WhatsApp", url: `${SITE}/products#connect`, description: "An AI agent that answers customer questions on WhatsApp in Tamil and English from the business's own catalogue, prices and hours, and hands over to a person when needed.", provider: { "@id": `${SITE}/#organization` } } },
  ],
};

const EXTRA: Record<string, { h: string; items: string[] }> = {
  payroll: { h: "Built for", items: ["Tamil Nadu factories with 20 to 150 employees", "Owners who want one screen: can I pay everyone on the 7th?", "Plants with biometric attendance, shifts and overtime", "Teams who need registers and a proof pack when the inspector comes"] },
  connect: { h: "Built for", items: ["Shops, showrooms and service businesses that sell over WhatsApp", "Owners who miss chats while serving customers in person", "Teams answering the same questions about price, stock, hours and delivery", "Businesses that want a person one tap away, never a dead end"] },
};

export default function Products() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageShell photo="payroll-desk"
        eyebrow="Products"
        title="Software we engineer, run and maintain."
        lead="Two products built on the same automation backbone we deliver for clients: managed payroll with every filing proven, and customer conversations answered on WhatsApp."
        actions={SHOWCASE.map((p) => <Button key={p.id} href={`#${p.id}`} variant="onDark" size="sm">{p.name}</Button>)}
      >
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
                <Button href={p.cta.href} size="lg" className="mt-7" track="cta_click" place={`products_${p.id}`}>{p.cta.l} <ArrowRight size={17} aria-hidden /></Button>
              </Reveal>
              <Reveal delay={0.1} className={i % 2 ? "lg:order-1" : ""}>{(() => { const D = DEMOS[p.id]; return <D />; })()}</Reveal>
            </div>
          </Section>
        ))}
      </PageShell>
    </>
  );
}
