import { ArrowRight, Factory, MessageSquare, FileSpreadsheet, Workflow } from "lucide-react";
import { Section, Reveal } from "./ui";

/* The visitor router (PLG spec, "Visitor router"): sits directly under the
   payroll-first hero and sends everyone who is not a factory to the page
   with their own try-it. One tile = one destination. Each click fires
   router_selected with the tile's choice, through the delegated
   data-event handler in components/analytics.tsx.

   The spec's fourth tile ("Local business with no website") waits on the
   website-preview service page; until then the fourth tile is the
   automation audience that /services already serves.                     */

export const ROUTES = [
  { choice: "factory",           i: Factory,         h: "A factory",                              p: "Payroll run every month, every PF, ESI, PT, LWF and TDS filing proven.",           cta: "See VOVIX Payroll",      href: "/payroll" },
  { choice: "whatsapp_business", i: MessageSquare,   h: "A business answering customers on WhatsApp", p: "An AI agent that replies in Tamil or English from your own catalogue, and hands over to you.", cta: "See VOVIX Connect", href: "/products#connect" },
  { choice: "ca_firm",           i: FileSpreadsheet, h: "A CA firm or accounts team",             p: "Invoices and statements read into TallyPrime, with a review queue for anything uncertain.", cta: "See document intelligence", href: "/services#ai-docs" },
  { choice: "agency",            i: Workflow,        h: "An agency or product team",              p: "Custom automation and integrations, built direct or white-label under NDA.",        cta: "See engineering services", href: "/services" },
] as const;

export function VisitorRouter() {
  return (
    <Section id="router" tone="sub" className="!py-10 md:!py-14">
      <div className="mb-6 flex flex-col gap-2 md:mb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Not a factory?</p>
          <h2 className="mt-2 text-[clamp(22px,2.6vw,30px)] font-semibold leading-tight tracking-[-0.025em] text-ink">What do you run?</h2>
        </div>
        <p className="max-w-[44ch] text-small text-ink-secondary">Pick one. Each goes to a page where you can see the product work before anyone asks for your details.</p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
        {ROUTES.map((r, i) => (
          <Reveal as="li" key={r.choice} delay={i * 0.05}>
            <a href={r.href} data-event="router_selected" data-choice={r.choice}
               className="group flex h-full flex-col rounded-card border border-line bg-white p-5 shadow-raised transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lifted">
              <span className="flex h-11 w-11 items-center justify-center rounded-control bg-brand-wash text-brand-ink transition-colors group-hover:bg-navy group-hover:text-brand-fill"><r.i size={20} aria-hidden /></span>
              <span className="mt-4 text-[17px] font-semibold leading-snug tracking-[-0.01em] text-ink">{r.h}</span>
              <span className="mt-2 text-[13.5px] leading-relaxed text-ink-secondary">{r.p}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-small font-semibold text-brand-ink">{r.cta} <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden /></span>
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
