import type { Metadata } from "next";
import { ArrowRight, Check, X, MessageSquare, Store, Clock, Languages, UserRound, BookOpen, ShieldCheck, Server, Ban } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Button, Reveal, Section, SectionHead } from "@/components/ui";
import { ConnectDemo } from "@/components/product-demos";
import { ConnectTryIt } from "@/components/connect-tryit";
import { SHOWCASE } from "@/components/product-data";
import { whatsapp } from "@/lib/site";

/* /connect — the VOVIX Connect pillar page (PLG spec: pain headline →
   try-it → result → "make it yours" → signup). Shape mirrors /payroll.
   Every claim here is in components/product-data.ts or on /products;
   nothing new is asserted. Early access: no customer names yet.         */

const SITE = "https://www.vovix.in";
const CONNECT = SHOWCASE.find((p) => p.id === "connect")!;

export const metadata: Metadata = {
  title: "VOVIX Connect — Answer every customer on WhatsApp, in Tamil or English",
  description: "An AI agent that answers your customers' questions on WhatsApp from your own catalogue, prices and hours, in the language they write in, and hands the conversation to you the moment it needs a person. Try the demo agent.",
  alternates: { canonical: "/connect" },
  openGraph: { title: "VOVIX Connect — customer conversations on WhatsApp, answered", description: "Replies in Tamil or English from your own catalogue, with a person one tap away.", url: `${SITE}/connect` },
};

const FOR = [
  { i: Store, h: "Shops, showrooms and service businesses", p: "Tiles, furniture, clinics, salons, sweets, repairs: anyone whose customers already ask on WhatsApp." },
  { i: Clock, h: "Owners who miss chats while serving customers", p: "The question arrives at 7 pm, the answer goes at 11 am, and the customer has bought elsewhere." },
  { i: Languages, h: "Customers who write in Tamil, English, or both", p: "The reply comes back in the language the customer used, including the mixed messages people actually send." },
  { i: UserRound, h: "Teams that want a person one tap away", p: "Price negotiations, complaints and anything the agent is not sure of go to a named person, with the thread attached." },
];

const FLOW = [
  ["Message", "A customer writes to your WhatsApp Business number, as they do today."],
  ["Understand", "The agent reads the question, in Tamil or English, and finds what it is about: price, stock, hours, delivery, booking."],
  ["Answer", "It replies from your catalogue, prices, hours and policies. Nothing it was not given."],
  ["Hand off", "When a person should decide, it tells the customer so and passes the whole thread to you or your staff."],
  ["Follow up", "Open conversations stay visible, so a missed chat stops turning into a missed sale."],
];

const DOES = [
  "Price and stock questions, from your catalogue",
  "Opening hours, location and directions",
  "Delivery areas, charges and lead times",
  "Appointment slots and simple bookings",
  "The same question for the hundredth time, patiently",
];
const HANDS_OVER = [
  "Discounts and anything about negotiating price",
  "Complaints, refunds and anything upset",
  "Questions your catalogue does not answer",
  "Anything it is not confident about",
  "Whenever the customer asks for a person",
];

const DATA = [
  { i: MessageSquare, h: "Your number, your customers", p: "Runs on your WhatsApp Business number. Nothing for customers to install, and the relationship stays yours." },
  { i: BookOpen, h: "Answers only from what you give it", p: "Catalogue, prices, hours and policies. If it is not in there, the agent says so and hands over rather than guessing." },
  { i: Ban, h: "Demos never message real people", p: "The try-it on this page is scripted from sample business data. No message is sent to any customer number from a demo." },
  { i: Server, h: "Hosted in India, logged", p: "Every conversation is logged, so you can see what was asked and answered, and who took over when." },
];

const FAQ: [string, string][] = [
  ["Does it message my customers on its own?", "No. It replies to messages customers send to your number. It does not start conversations or send promotions."],
  ["What languages does it answer in?", "Tamil and English, matching the language the customer writes in, including messages that mix the two."],
  ["Where do the answers come from?", "From your own catalogue, prices, hours and policies, which we set up with you from your website, Google Maps listing or a simple sheet. The agent does not answer from general knowledge."],
  ["What happens when it does not know?", "It tells the customer a person will reply and passes the conversation to you or a named staff member, with the whole thread attached, so nobody repeats themselves."],
  ["Do I need a new WhatsApp number?", "No. It runs on your existing WhatsApp Business number."],
  ["Is the demo on this page the real agent?", "Not yet. The try-it is scripted from three sample businesses so you can see the shape of a conversation. The live demo agent will replace it when it is ready."],
  ["What does it cost?", "VOVIX Connect is in early access. Pricing is confirmed in writing after a short walkthrough, where we also check that your questions are the kind it answers well."],
];

const ld = [
  {
    "@context": "https://schema.org", "@type": "SoftwareApplication",
    name: "VOVIX Connect", applicationCategory: "BusinessApplication", operatingSystem: "WhatsApp",
    url: `${SITE}/connect`,
    description: "An AI agent that answers customer questions on WhatsApp in Tamil and English from the business's own catalogue, prices and hours, and hands over to a person when needed.",
    provider: { "@id": `${SITE}/#organization` },
    inLanguage: ["ta", "en"],
  },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
];

export default function Connect() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageShell footerCta={false} photo="connect-phone"
        eyebrow="VOVIX Connect · Early access"
        title={CONNECT.title}
        crumbs={[["Home", "/"], ["Products", "/products"], ["VOVIX Connect"]]}
        highlights={["Replies in Tamil or English from your own catalogue", "Hands over to a person when it matters", "Your number, your data"]}
        sections={[["Try it", "try"], ["Who it's for", "for"], ["How it works", "how"], ["Conversation", "demo"], ["Where the line is", "answers"], ["Your data", "data"], ["FAQ", "faq"]]}
        lead={CONNECT.body}
        actions={<>
          <Button href="#try" size="lg" track="cta_click" place="connect_hero">Try the demo agent <ArrowRight size={18} aria-hidden /></Button>
          <Button href="/contact?topic=VOVIX+Connect" size="lg" variant="onDark" track="cta_click" place="connect_hero">Talk to us</Button>
        </>}
      >
        {/* ═══ TRY IT ═══ */}
        <Section id="try" className="!py-14 md:!py-20">
          <SectionHead className="!mb-8 md:!mb-10" eyebrow="Try it first" title="See how it answers a customer like yours."
            lead="Three sample businesses, the questions their customers actually send, and the reply each gets. Then paste your own link and we set it up from there." />
          <Reveal><ConnectTryIt /></Reveal>
        </Section>

        {/* ═══ WHO IT'S FOR ═══ */}
        <Section id="for" tone="sub" className="!py-14 md:!py-20">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FOR.map((f, i) => (
              <Reveal key={f.h} delay={i * 0.05} className="rounded-card border border-line bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-control bg-brand-wash text-brand-ink"><f.i size={18} aria-hidden /></span>
                <p className="mt-4 text-[16px] font-bold leading-snug text-ink">{f.h}</p>
                <p className="mt-2 text-small leading-relaxed text-ink-secondary">{f.p}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ═══ HOW IT WORKS ═══ */}
        <Section id="how">
          <SectionHead eyebrow="How it works" title="Five steps, every conversation." lead="The same shape whether the customer asks about tiles, a tooth or a cake." />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
            {FLOW.map(([h, p], i) => (
              <Reveal as="li" key={h} delay={i * 0.05} className="relative lg:pr-6">
                <div className="flex items-center">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-mono text-[13px] font-bold ${i === 0 ? "bg-navy text-brand-fill" : "bg-brand-wash text-brand-ink"}`}>0{i + 1}</span>
                  {i < FLOW.length - 1 && <span aria-hidden className="ml-3 hidden h-px flex-1 bg-line-strong lg:block" />}
                </div>
                <h3 className="mt-5 text-[18px] font-semibold text-ink">{h}</h3>
                <p className="mt-2 text-small leading-relaxed text-ink-secondary">{p}</p>
              </Reveal>
            ))}
          </ol>
        </Section>

        {/* ═══ LIVE DEMO ═══ */}
        <Section id="demo" tone="navy" className="overflow-hidden">
          <div aria-hidden className="gridfield-dark pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
          <div className="relative grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 [&>*]:min-w-0">
            <div>
              <SectionHead dark className="!mb-6" eyebrow="A whole conversation" title="Tamil in, Tamil out. English in, English out. One tap to a person." />
              <ul className="space-y-2.5">
                {CONNECT.points.map((b) => (
                  <li key={b} className="flex gap-2.5 text-small text-ink-onspec"><Check size={16} className="mt-[3px] shrink-0 text-brand-fill" aria-hidden />{b}</li>
                ))}
              </ul>
              <p className="mt-6 border-l-2 border-brand-fill/60 pl-3 text-[12.5px] leading-relaxed text-white/60">{CONNECT.note}</p>
            </div>
            <Reveal delay={0.1}><ConnectDemo /></Reveal>
          </div>
        </Section>

        {/* ═══ WHAT IT ANSWERS / HANDS OVER ═══ */}
        <Section id="answers" tone="sub">
          <SectionHead eyebrow="Where the line is" title="What it answers, and what it hands to you." lead="An agent that knows its limits is the one customers trust. These are the limits." />
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal className="rounded-card border border-line bg-white p-7">
              <p className="eyebrow mb-4">Answers on its own</p>
              <ul className="space-y-3">{DOES.map((x) => <li key={x} className="flex gap-2.5 text-small text-ink"><Check size={16} className="mt-[2px] shrink-0 text-brand-ink" aria-hidden />{x}</li>)}</ul>
            </Reveal>
            <Reveal delay={0.08} className="rounded-card border border-line bg-white p-7">
              <p className="eyebrow mb-4">Hands to a person</p>
              <ul className="space-y-3">{HANDS_OVER.map((x) => <li key={x} className="flex gap-2.5 text-small text-ink"><X size={16} className="mt-[2px] shrink-0 text-state-warn" aria-hidden />{x}</li>)}</ul>
            </Reveal>
          </div>
        </Section>

        {/* ═══ DATA ═══ */}
        <Section id="data">
          <SectionHead eyebrow="Your number, your data" title="Facts, not badges." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DATA.map((d, i) => (
              <Reveal key={d.h} delay={i * 0.05} className="rounded-card border border-line bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-control bg-brand-wash text-brand-ink"><d.i size={18} aria-hidden /></span>
                <p className="mt-4 text-[16px] font-bold leading-snug text-ink">{d.h}</p>
                <p className="mt-2 text-small leading-relaxed text-ink-secondary">{d.p}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-[13px] text-ink-muted"><ShieldCheck size={14} className="mr-1 inline text-brand-ink" aria-hidden />How personal data is handled, in full, is in the <a href="/legal/privacy" className="font-semibold text-brand-ink hover:underline">privacy policy</a>.</p>
        </Section>

        {/* ═══ FAQ ═══ */}
        <Section id="faq" tone="sub">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
            <SectionHead className="!mb-0" eyebrow="FAQ" title="What business owners ask first." />
            <Reveal>
              <div className="divide-y divide-line rounded-card border border-line bg-white">
                {FAQ.map(([q, a]) => (
                  <details key={q} className="group px-6 py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15.5px] font-semibold text-ink [&::-webkit-details-marker]:hidden">{q}<span className="text-ink-muted transition-transform group-open:rotate-45" aria-hidden>+</span></summary>
                    <p className="mt-3 text-small leading-relaxed text-ink-secondary">{a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </Section>

        {/* ═══ CTA ═══ */}
        <Section id="contact" className="!pt-4">
          <div className="on-dark aurora-dark relative overflow-hidden rounded-[28px] px-6 py-12 text-center text-white sm:px-10 lg:py-16">
            <div aria-hidden className="gridfield-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
            <div className="relative mx-auto max-w-[640px]">
              <h2 className="text-balance text-[clamp(28px,3.4vw,40px)] font-semibold leading-[1.1] tracking-[-0.03em]">Send us one question your customers keep asking.</h2>
              <p className="mt-4 text-pretty text-lead text-ink-onspec">We will show you the reply VOVIX Connect would give, from your own catalogue, before you commit to anything.</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href={whatsapp("Hi Vovix, my customers keep asking: ______. I want to see how VOVIX Connect would answer it.")} size="lg" place="connect_cta">WhatsApp us the question</Button>
                <Button href="/contact?topic=VOVIX+Connect#form" size="lg" variant="onDark" track="cta_click" place="connect_cta">Book a walkthrough</Button>
              </div>
            </div>
          </div>
        </Section>
      </PageShell>
    </>
  );
}
