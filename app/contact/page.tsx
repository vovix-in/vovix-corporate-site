import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, MessageCircle, Factory, MessageSquare, Workflow, ArrowRight } from "lucide-react";
import { Faq, FAQ } from "@/components/faq";
import { SectionHead } from "@/components/ui";
import { whatsapp, WHATSAPP_DISPLAY, PAYROLL_BOOK_URL } from "@/lib/site";
import { PageShell } from "@/components/page-shell";
import { Section, Reveal, Button } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { Scheduler } from "@/components/scheduler";
import { Availability } from "@/components/availability";

export const metadata: Metadata = {
  title: "Contact — Book a walkthrough or discuss a project",
  description: "Three ways in: a VOVIX Payroll walkthrough, a VOVIX Connect walkthrough, or an engineering project enquiry. Phone, email and WhatsApp too.",
  alternates: { canonical: "/contact" },
};

const DETAILS = [
  { i: Mail, k: "Email", v: "admin@vovix.in", href: "mailto:admin@vovix.in" },
  { i: Phone, k: "Phone", v: "+91 90806 40562", href: "tel:+919080640562" },
  { i: MessageCircle, k: "WhatsApp", v: WHATSAPP_DISPLAY, href: whatsapp("Hi Vovix, I have a question about ______.") },
  { i: MapPin, k: "Office", v: "Guduvancheri, Tamil Nadu, India" },
  { i: Clock, k: "Hours", v: "Mon–Fri, 9am – 6pm IST" },
];

/* Three routes in, each saying what happens next. The Payroll walkthrough
   is booked on the product site, which asks the right questions; the
   other two use the form below with the topic preselected.             */
const ROUTES = [
  { i: Factory, h: "Payroll walkthrough", p: "A 30-minute look at a real month in VOVIX Payroll: the run, the owner's approval screen and the proof ledger for your plant.", next: "Takes you to the booking form on payroll.vovix.in. We confirm a slot within one business day.", cta: "Book on the Payroll site", href: PAYROLL_BOOK_URL, signup: "payroll" },
  { i: MessageSquare, h: "Connect walkthrough", p: "See the WhatsApp agent answer your customers' questions in Tamil or English from your own catalogue, and hand over when it should.", next: "Tell us your business type and paste a link. We reply within one business day with a demo on your number.", cta: "Request a Connect walkthrough", href: "/contact?topic=VOVIX+Connect#form" },
  { i: Workflow, h: "Engineering project", p: "A workflow to automate, documents to read into data, two systems to connect, or a white-label build under NDA.", next: "Describe one process you repeat every week. You get a straight answer on feasibility, a timeline and a first slice, or an honest not-a-fit.", cta: "Describe the project", href: "#form" },
];

/* The FAQ lived on the home page until v7. */
const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function Contact() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    <PageShell variant="compact" eyebrow="Contact" footerCta={false}
      title={<>Tell us what you run. We&rsquo;ll say <em className="serif-green">what to try first.</em></>}
      lead="Three ways in, each with a clear next step. Or just message us on WhatsApp in Tamil or English."
      aside={<Availability />}>
      <Section id="routes" className="!pt-10 !pb-6 md:!pt-14 md:!pb-8">
        <ul className="grid gap-4 md:grid-cols-3">
          {ROUTES.map((r, i) => (
            <Reveal as="li" key={r.h} delay={i * 0.06} className="spotlight flex flex-col rounded-panel border border-line bg-white p-6 transition-shadow hover:shadow-lifted">
              <span className="flex h-10 w-10 items-center justify-center rounded-control bg-brand-wash text-brand-ink"><r.i size={19} aria-hidden /></span>
              <h2 className="mt-4 text-[19px] font-semibold leading-snug tracking-[-0.015em] text-ink">{r.h}</h2>
              <p className="mt-2 text-small text-ink-secondary">{r.p}</p>
              <p className="mt-3 text-[13px] leading-relaxed text-ink-muted"><span className="font-semibold text-ink">What happens next:</span> {r.next}</p>
              <div className="mt-auto pt-5">
                <Button href={r.href} external={false} variant={i === 0 ? "primary" : "secondary"} className="w-full" {...(r.signup ? { signup: r.signup } : { track: "cta_click" })} place="contact_routes">{r.cta} <ArrowRight size={16} aria-hidden /></Button>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>
      <Section id="form" className="scroll-mt-20 !pt-6 md:!pt-8">
        <div className="mb-12 empty:hidden"><Scheduler place="contact" /></div>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.9fr]">
          <Reveal>
            <div className="rounded-panel border border-line bg-white p-6 shadow-lifted sm:p-8">
              <h2 className="text-h3 text-ink">Write to us</h2>
              <p className="mb-6 mt-2 text-small text-ink-secondary">Pick what it is about, then describe it in a few sentences. You get a straight answer on feasibility, a timeline, and what a first delivery slice looks like, or an honest &ldquo;not a fit&rdquo;. First reply within one business day.</p>
              <ContactForm />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-panel border border-line bg-ground-sub p-7">
              <p className="eyebrow mb-5">Contact details</p>
              <div className="space-y-5">
                {DETAILS.map((d) => (
                  <div key={d.k} className="flex gap-3">
                    <d.i size={17} className="mt-0.5 shrink-0 text-brand-ink" aria-hidden />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">{d.k}</p>
                      {d.href
                        ? <a href={d.href} className="text-small font-semibold text-ink hover:text-brand-ink">{d.v}</a>
                        : <p className="text-small font-semibold text-ink">{d.v}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {[["First reply", "Typically within one business day (IST, Mon–Fri)."],
                ["Scope first", "A written understanding before we commit to any build."],
                ["Partners", "White-label work starts with a mutual NDA, signed before you share client details."]].map(([h, p]) => (
                <div key={h} className="rounded-card border border-line bg-white p-5">
                  <p className="text-[14.5px] font-bold text-ink">{h}</p>
                  <p className="mt-1 text-[13px] leading-snug text-ink-secondary">{p}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="faq" tone="sub">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
          <SectionHead className="!mb-0" eyebrow="FAQ" title="Questions we hear first." />
          <Reveal><Faq /></Reveal>
        </div>
      </Section>
    </PageShell>
    </>
  );
}
