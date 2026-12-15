import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Photo } from "@/components/photo";
import { Button, Chip, Reveal, Section } from "@/components/ui";
import { publishedCases, PRODUCT_LABEL } from "@/lib/case-studies";
import { whatsapp } from "@/lib/site";

/* /customers — the index of customer stories. It exists only once there is
   a story to show (approved, or a draft in development / preview builds);
   otherwise it 404s, and nothing on the site links to it.               */

export const metadata: Metadata = {
  title: "Customer stories — What VOVIX built and what it changed",
  description: "Real engagements, told as problem, build and result, with the build details and the evidence. Published only with the client's written approval.",
  alternates: { canonical: "/customers" },
};

export default function Customers() {
  const cases = publishedCases();
  if (cases.length === 0) notFound();

  return (
    <PageShell variant="editorial"
      eyebrow="Customer stories"
      title={<>What we built, and what it <em className="serif-green">changed.</em></>}
      crumbs={[["Home", "/"], ["Company", "/about"], ["Customer stories"]]}
      lead="Each story is told the same way: the problem as the business had it, what was built and connected, and the result with its evidence. We publish a story only with the client's written approval of the exact page."
    >
      <Section className="!pt-10 md:!pt-14">
        <ul className="grid gap-5 md:grid-cols-2">
          {cases.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={i * 0.06}>
              <a href={`/customers/${c.slug}`} className="group flex h-full flex-col overflow-hidden rounded-panel border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-fill/40 hover:shadow-lifted">
                <div className="relative aspect-[16/9] overflow-hidden bg-ground-sub">
                  <Photo name={c.photo} sizes="(min-width: 768px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <Chip>{PRODUCT_LABEL[c.product]}</Chip>
                    {c.status === "draft" && <Chip>Illustrative · draft</Chip>}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">{c.sector} · {c.location}</p>
                  <h2 className="mt-2 text-[20px] font-semibold leading-snug tracking-[-0.02em] text-ink">{c.title}</h2>
                  <p className="mt-3 text-small text-ink-secondary">{c.summary}</p>
                  <p className="mt-auto flex items-center gap-1.5 pt-5 text-small font-semibold text-brand-ink">Read the story <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-0.5" /></p>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="sub" className="!py-14 md:!py-20">
        <Reveal className="flex flex-col gap-6 rounded-panel border border-line bg-white p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="eyebrow">Your story next?</p>
            <h2 className="mt-2 text-[clamp(22px,2.4vw,28px)] font-semibold leading-tight tracking-[-0.02em] text-ink">Tell us what you run. We will say what to try first.</h2>
            <p className="mt-2 max-w-[56ch] text-small text-ink-secondary">A walkthrough, or a WhatsApp message in Tamil or English. We say so if it is not a fit.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Button href={whatsapp("Hi Vovix, I read your customer stories and run a ______. What should I try first?")} size="lg" place="customers_cta"><MessageCircle size={18} aria-hidden /> WhatsApp us</Button>
            <Button href="/contact" size="lg" variant="secondary" track="cta_click" place="customers_cta">Book a walkthrough</Button>
          </div>
        </Reveal>
      </Section>
    </PageShell>
  );
}
