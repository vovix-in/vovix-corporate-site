import {
  ArrowRight, Hammer, PlayCircle, LifeBuoy, Workflow, ScanText, Database, Plug, Radar, LayoutDashboard, Layers,
  Server, UserCheck, Building2, MapPin, MessageCircle,
} from "lucide-react";
import { Navbar } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Button, Reveal, Section, SectionHead } from "@/components/ui";
import { HeroPayroll } from "@/components/hero-payroll";
import { VisitorRouter } from "@/components/router";
import { Photo, type PhotoName } from "@/components/photo";
import { ProductShowcase } from "@/components/product-showcase";
import { whatsapp, PAYROLL_BOOK_URL } from "@/lib/site";
import { approvedCases } from "@/lib/case-studies";

/* Homepage — v7. The PLG spec's list, in its order: payroll-first hero
   (v6, kept) with the visitor router under it; the two products; how we
   work; proof; services; trust strip; final WhatsApp CTA; footer.
   The sections cut from here were moved, not deleted: engine diagram,
   integrations, pipeline and security → /platform; six-step process and
   use cases → /services; FAQ → /contact; company facts → /about.        */

const PRODUCT_CARDS: { photo: PhotoName; name: string; tag: string; status: string; live: boolean; desc: string; href: string; cta: string }[] = [
  { photo: "payroll-desk", name: "VOVIX Payroll", tag: "Payroll & compliance", status: "Early access", live: false, desc: "Managed payroll for Tamil Nadu factories: attendance to payslips, PF, ESI, PT, LWF and TDS, each filing with its proof.", href: "/payroll", cta: "Try it: see a month run" },
  { photo: "connect-phone", name: "VOVIX Connect", tag: "Customer conversations", status: "Early access", live: false, desc: "Answers your customers on WhatsApp in Tamil or English from your own catalogue, and hands over to you when it matters.", href: "/connect", cta: "Try it: ask the demo agent" },
];

const HOW = [
  { i: Hammer,     h: "Build",   p: "We map the process with you, scope it in writing, and build it against your real systems: TallyPrime, your bank's formats, your WhatsApp number." },
  { i: PlayCircle, h: "Run",     p: "For our products, we run the month and you approve it. For client builds, it runs unattended with retries, logging and a person in the loop where one must decide." },
  { i: LifeBuoy,   h: "Support", p: "A named person on WhatsApp and email, Mon–Sat, in Tamil or English. The team is in Chennai; the people who scoped the work are the people who answer." },
];

const SERVICES = [
  { id: "workflow",    i: Workflow,        h: "Workflow automation",          p: "Approvals, reconciliation and scheduled jobs that run themselves." },
  { id: "ai-docs",     i: ScanText,        h: "AI document intelligence",     p: "Invoices and statements read into data, with a review queue." },
  { id: "data",        i: Database,        h: "Data engineering & pipelines", p: "Ingest, reconcile and deliver, with schema checks and lineage." },
  { id: "api",         i: Plug,            h: "API & system integration",     p: "CRMs, payment gateways, accounting platforms kept in agreement." },
  { id: "ingest",      i: Radar,           h: "Web data monitoring",          p: "Scoped, rate-limited collection with change detection and alerts." },
  { id: "tools",       i: LayoutDashboard, h: "Custom internal tools",        p: "Dashboards and operational apps your team owns and understands." },
  { id: "white-label", i: Layers,          h: "White-label engineering",      p: "Unbranded backends and integrations delivered under mutual NDA." },
];

const TICKER = [
  "PF ECR", "ESI", "Professional tax", "LWF", "TDS · 24Q", "Tamil payslips", "TallyPrime",
  "WhatsApp Business", "Bank files", "Maker–checker", "Audit trail", "AWS Mumbai", "Tamil & English",
];

/* Trust strip: facts the site already states elsewhere, nothing new.
   DPIIT recognition and Meta Tech Provider status (named in the spec)
   are not shown until Hari confirms the certificates.                   */
const TRUST = [
  { i: Building2, h: "Registered on Startup India", p: "VOVIX Private Limited, incorporated 2026, Tamil Nadu." },
  { i: Server,    h: "Hosted in India",             p: "VOVIX Payroll runs on AWS Mumbai, one isolated tenant per factory. AES-256 at rest, TLS in transit." },
  { i: UserCheck, h: "A person approves",            p: "Maker-checker on every payroll run and a full audit trail. Low-confidence fields go to review." },
  { i: MapPin,    h: "Founder-led, from Chennai",    p: "The people who scope the work build it and answer the phone, in Tamil or English." },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">

        {/* ═══ 1 · HERO (payroll-first, v6) + ROUTER ═══ */}
        <HeroPayroll />

        {/* Capability ticker — facts the site states elsewhere, in place of a logo wall we cannot show yet. */}
        <section aria-label="What VOVIX works with" className="border-b border-line bg-white">
          <div className="marquee overflow-hidden py-5">
            <ul className="marquee-track flex w-max items-center gap-10 pr-10">
              {[...TICKER, ...TICKER].map((t, i) => (
                <li key={i} aria-hidden={i >= TICKER.length || undefined} className="flex items-center gap-10 whitespace-nowrap font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  {t}<span className="h-1.5 w-1.5 rounded-full bg-brand-fill/60" aria-hidden />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <VisitorRouter />

        {/* ═══ 2 · PRODUCTS LIVE NOW ═══ */}
        <Section id="our-products">
          <div className="mb-12 flex flex-col gap-6 md:mb-14 lg:flex-row lg:items-end lg:justify-between">
            <SectionHead className="!mb-0" eyebrow="Our products" title={<>Two products. Each one you can <em className="serif-green">try</em> before you talk to anyone.</>}
              lead="Built, run and supported by VOVIX. Each page shows the product working on sample data, then asks for your details only when you want the result." />
            <Reveal><Button href="/products" variant="secondary">All products</Button></Reveal>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {PRODUCT_CARDS.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06}>
                <a href={p.href} data-event="cta_click" data-place="home_product_card" data-product={p.name}
                   className="spotlight group flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-white shadow-raised transition-all duration-300 hover:-translate-y-1 hover:shadow-floating">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Photo name={p.photo} sizes="(min-width: 768px) 50vw, 100vw" className="transition-transform duration-700 group-hover:scale-105" />
                    <span className={`absolute left-4 top-4 rounded-full px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-wider ${p.live ? "bg-brand-fill text-navy" : "bg-white/90 text-ink"}`}>{p.status}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand-ink">{p.tag}</p>
                    <h3 className="mt-2 text-[26px] font-semibold tracking-[-0.03em] text-ink">{p.name}</h3>
                    <p className="mt-2 text-small leading-relaxed text-ink-secondary">{p.desc}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-small font-semibold text-brand-ink">{p.cta} <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden /></span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ═══ 3 · HOW WE WORK ═══ */}
        <Section id="how-we-work" tone="sub">
          <SectionHead eyebrow="How we work" title={<>Build. Run. <em className="serif-green">Support.</em></>}
            lead="One team in Chennai, working in Tamil and English. Nothing is handed to a vendor you have not met." />
          <ol className="grid gap-5 md:grid-cols-3">
            {HOW.map((s, i) => (
              <Reveal as="li" key={s.h} delay={i * 0.06} className="spotlight rounded-panel border border-line bg-white p-7">
                <div className="flex items-center justify-between">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-full ${i === 0 ? "bg-navy text-brand-fill" : "bg-brand-wash text-brand-ink"}`}><s.i size={19} aria-hidden /></span>
                  <span className="tnum font-mono text-[40px] font-semibold leading-none tracking-[-0.04em] text-ground-sunken">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.015em] text-ink">{s.h}</h3>
                <p className="mt-2 text-small leading-relaxed text-ink-secondary">{s.p}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-8 text-small text-ink-muted">The full six-step engagement process, from discovery to operation, is on the <a href="/services#process" className="font-semibold text-brand-ink hover:underline">services page</a>.</Reveal>
        </Section>

        {/* ═══ 4 · PROOF ═══ */}
        <Section id="proof">
          {approvedCases().length > 0 ? (
            <div className="mb-12 flex flex-col gap-6 md:mb-14 lg:flex-row lg:items-end lg:justify-between">
              <SectionHead className="!mb-0" eyebrow="Proof" title="The products, working. Not screenshots."
                lead="Client stories are published only with written approval. Here are the products running on sample data; the stories carry the real numbers." />
              <Reveal><Button href="/customers" variant="secondary" track="cta_click" place="home_proof">Customer stories</Button></Reveal>
            </div>
          ) : (
            <SectionHead eyebrow="Proof" title="The products, working. Not screenshots."
              lead="We show client names and results only with written approval, and we have none to show yet. Until then, here are the products running on sample data." />
          )}
          <ProductShowcase />
        </Section>

        {/* ═══ 5 · SERVICES ═══ */}
        <Section id="services" tone="sub">
          <div className="mb-12 flex flex-col gap-6 md:mb-14 lg:flex-row lg:items-end lg:justify-between">
            <SectionHead className="!mb-0" eyebrow="Engineering services" title={<>The same engine, built around <em className="serif-green">your</em> workflow.</>}
              lead="Beyond the products, we build automation, AI and data systems for businesses and agencies, scoped in writing and engineered to run unattended." />
            <Reveal><Button href="/services" variant="secondary">All services</Button></Reveal>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
            {SERVICES.map((s, i) => (
              <Reveal as="li" key={s.id} delay={i * 0.03} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}>
                {i === 0 ? (
                  <a href={`/services#${s.id}`} className="on-dark group relative flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-panel text-white">
                    <div className="absolute inset-0 -z-0"><Photo name="svc-workflow" sizes="(min-width: 1024px) 50vw, 100vw" className="transition-transform duration-700 group-hover:scale-105" /></div>
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/50 to-transparent" />
                    <div className="relative p-7">
                      <span className="flex h-11 w-11 items-center justify-center rounded-control bg-brand-fill text-navy"><s.i size={20} aria-hidden /></span>
                      <span className="mt-5 block text-[26px] font-semibold leading-tight tracking-[-0.03em]">{s.h}</span>
                      <span className="mt-2 block max-w-[40ch] text-small text-white/75">{s.p}</span>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-small font-semibold text-brand-fill">Explore <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden /></span>
                    </div>
                  </a>
                ) : (
                  <a href={`/services#${s.id}`} className="spotlight group flex h-full flex-col rounded-panel border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lifted">
                    <span className="flex h-10 w-10 items-center justify-center rounded-control bg-brand-wash text-brand-ink transition-colors group-hover:bg-navy group-hover:text-brand-fill"><s.i size={18} aria-hidden /></span>
                    <span className="mt-4 text-[16.5px] font-semibold leading-snug tracking-[-0.01em] text-ink">{s.h}</span>
                    <span className="mt-1.5 text-[13.5px] leading-relaxed text-ink-secondary">{s.p}</span>
                  </a>
                )}
              </Reveal>
            ))}
            <Reveal as="li" delay={0.24} className="sm:col-span-2">
              <a href="/services#estimate" className="on-dark aurora-dark group flex h-full flex-col justify-between gap-6 rounded-panel p-6 text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lifted sm:flex-row sm:items-end">
                <span>
                  <span className="kicker-dark"><span className="kicker-dot" aria-hidden />Try it</span>
                  <span className="mt-4 block text-[20px] font-semibold leading-snug tracking-[-0.02em]">Roughly what would your build take?</span>
                  <span className="mt-1.5 block text-[13.5px] leading-relaxed text-white/75">Pick what it connects to and get a timeline range, no sign-up.</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-small font-semibold text-brand-fill">Open the scope builder <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden /></span>
              </a>
            </Reveal>
          </ul>
        </Section>

        {/* ═══ 6 · TRUST STRIP ═══ */}
        <section id="trust" aria-label="Trust" className="border-y border-line bg-white">
          <div className="shell py-10 md:py-12">
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TRUST.map((t) => (
                <li key={t.h} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-brand-wash text-brand-ink"><t.i size={18} aria-hidden /></span>
                  <span>
                    <span className="block text-[15px] font-semibold text-ink">{t.h}</span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-ink-secondary">{t.p}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[12.5px] text-ink-muted">More on hosting, encryption and review on the <a href="/platform#security" className="font-semibold text-brand-ink hover:underline">platform page</a>.</p>
          </div>
        </section>

        {/* ═══ 7 · FINAL CTA ═══ */}
        <Section id="contact" className="!pt-16">
          <div className="on-dark aurora-dark relative overflow-hidden rounded-[28px] text-white">
            <div aria-hidden className="gridfield-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
            <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(9,165,76,0.22),transparent_70%)]" />
            <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:p-14">
              <div>
                <p className="kicker-dark"><span className="kicker-dot" aria-hidden />Not sure where to start?</p>
                <h2 className="mt-5 text-balance text-[clamp(32px,4.2vw,52px)] font-semibold leading-[1.04] tracking-[-0.038em]">Tell us what you run. We&rsquo;ll show you <em className="serif-green">what to try first.</em></h2>
                <p className="mt-5 text-pretty text-lead font-normal text-ink-onspec">One message on WhatsApp, in Tamil or English. A person replies, usually within one business day, and says plainly if we are not the right fit.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href={whatsapp()} size="lg" place="home_final_cta"><MessageCircle size={18} aria-hidden /> WhatsApp us</Button>
                  <Button href={PAYROLL_BOOK_URL} external={false} size="lg" variant="onDark" signup="payroll" place="home_final_cta">Book a payroll walkthrough</Button>
                </div>
                <p className="mt-4 text-[12.5px] text-white/55">Prefer email? <a href="mailto:admin@vovix.in" className="font-semibold text-white/80 hover:text-brand-fill">admin@vovix.in</a> · Mon–Sat, IST.</p>
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-card lg:aspect-[5/4]"><Photo name="team-cta" sizes="(min-width: 1024px) 40vw, 100vw" /></div>
            </div>
          </div>
        </Section>
      </main>
      <Footer cta={false} />
    </>
  );
}
