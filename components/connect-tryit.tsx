"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCheck, MessageCircle, UserRound, Globe, Send } from "lucide-react";
import { Button, Chip, Illustrative, LogoMark } from "./ui";
import { track, secondsSinceLanding } from "@/lib/analytics";
import { whatsapp, CONNECT_SIGNUP_URL } from "@/lib/site";

/* The Connect try-it (PLG spec: "pick business type, ask a question, see
   the AI reply in Tamil or English"). Until the Connect demo agent exists
   as a public endpoint, the replies are scripted from sample business
   data, which the card says. No message is sent to anyone.

   Events: first pick fires tryit_started; the first reply shown fires
   tryit_result_viewed (product connect, tryit demo_agent). "Make it mine"
   either hands off to the Connect signup with business type and website
   (data-signup="connect", so the journey is appended) or, while that URL
   is not configured, opens WhatsApp with the same details (result_sent). */

type Q = { q: string; lang: "ta" | "en"; a: string; source?: string; handoff?: string };
type Business = { id: string; name: string; place: string; label: string; qs: Q[] };

const BUSINESSES: Business[] = [
  {
    id: "tiles", label: "Tiles & sanitaryware showroom", name: "Saravana Tiles", place: "Tambaram",
    qs: [
      { lang: "ta", q: "2×2 vitrified tiles ஸ்டாக் இருக்கா? விலை என்ன?", a: "வணக்கம்! ஆம், 2×2 vitrified tiles ஸ்டாக்கில் உள்ளது, ₹48/sq ft முதல். Glossy, matt இரண்டும் இருக்கு. எத்தனை sq ft தேவை?", source: "catalogue · stock" },
      { lang: "en", q: "Do you deliver to Chromepet? Any charge?", a: "Yes, we deliver to Chromepet. Free above ₹20,000, otherwise ₹500. Orders confirmed before 2 pm go out the next morning.", source: "delivery policy" },
      { lang: "en", q: "Can you give a discount on 1,200 sq ft?", a: "For an order that size the owner decides the price. I've sent Saravanan your quantity; he'll reply here within the hour.", handoff: "Handed to Saravanan (owner) · thread attached" },
    ],
  },
  {
    id: "clinic", label: "Dental clinic", name: "Anbu Dental", place: "Velachery",
    qs: [
      { lang: "ta", q: "இன்று appointment கிடைக்குமா? பல் வலி.", a: "இன்று மாலை 5:30 மற்றும் 6:15 slots காலியாக உள்ளன. எது வசதி? வலி அதிகமாக இருந்தால் 5:30-க்கு வந்துவிடுங்கள்.", source: "calendar" },
      { lang: "en", q: "How much for a root canal?", a: "Root canal treatment is ₹4,500 to ₹7,000 depending on the tooth; a crown is separate. The doctor confirms after an X-ray on the first visit, which is ₹300.", source: "price list" },
      { lang: "en", q: "Do you accept my insurance?", a: "We take some insurance plans and the front desk checks each one. I've passed your question to Priya at reception; she'll confirm here shortly.", handoff: "Handed to Priya (reception) · thread attached" },
    ],
  },
  {
    id: "sweets", label: "Sweets & bakery", name: "Kaveri Sweets", place: "Anna Nagar",
    qs: [
      { lang: "ta", q: "1 கிலோ மைசூர் பாக்கு விலை என்ன? Gift box இருக்கா?", a: "மைசூர் பாக்கு கிலோ ₹520. 500g மற்றும் 1kg gift box-ல் கிடைக்கும் (+₹40). நாளைக்கு தேவையா?", source: "catalogue" },
      { lang: "en", q: "Can I order a 2 kg eggless cake for Saturday?", a: "Yes. A 2 kg eggless cake is ₹1,400 to ₹1,900 by flavour. For Saturday, confirm by Friday noon. Which flavour, and any message on it?", source: "orders · lead time" },
      { lang: "en", q: "I want 50 boxes for a wedding. Can you customise?", a: "Bulk and custom boxes are handled by the owner. I've sent Lakshmi your request for 50 boxes; she'll message you here with options today.", handoff: "Handed to Lakshmi (owner) · thread attached" },
    ],
  },
];

export function ConnectTryIt() {
  const [biz, setBiz] = useState<Business>(BUSINESSES[0]);
  const [asked, setAsked] = useState<Q | null>(null);
  const [phase, setPhase] = useState<"idle" | "typing" | "answered">("idle");
  const [site, setSite] = useState("");
  const started = useRef(false);
  const seen = useRef(false);

  const start = () => { if (started.current) return; started.current = true; track("tryit_started", { product: "connect", tryit: "demo_agent" }); };
  const pickBiz = (b: Business) => { start(); setBiz(b); setAsked(null); setPhase("idle"); };
  const ask = (q: Q) => { start(); setAsked(q); setPhase("typing"); };

  useEffect(() => {
    if (phase !== "typing") return;
    const t = setTimeout(() => {
      setPhase("answered");
      if (!seen.current) { seen.current = true; track("tryit_result_viewed", { product: "connect", tryit: "demo_agent", seconds_since_landing: secondsSinceLanding(), business: biz.id }); }
    }, 1100);
    return () => clearTimeout(t);
  }, [phase, biz.id]);

  const cleanSite = site.trim();
  const signupHref = CONNECT_SIGNUP_URL
    ? `${CONNECT_SIGNUP_URL}${CONNECT_SIGNUP_URL.includes("?") ? "&" : "?"}business_type=${encodeURIComponent(biz.label)}${cleanSite ? `&website=${encodeURIComponent(cleanSite)}` : ""}`
    : whatsapp(`Hi Vovix, I run a ${biz.label.toLowerCase()}${cleanSite ? ` (${cleanSite})` : ""} and want to try VOVIX Connect on my WhatsApp number.`);

  return (
    <div className="overflow-hidden rounded-panel border border-line bg-white shadow-lifted">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.9fr] [&>*]:min-w-0">
        {/* Controls */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2"><Chip live>Try it</Chip><Chip>Sample business data</Chip></div>
          <h3 className="mt-5 text-[clamp(22px,2.4vw,28px)] font-semibold leading-tight tracking-[-0.025em] text-ink">Pick a business. Ask what a customer would ask.</h3>
          <p className="mt-2 text-small text-ink-secondary">The agent answers from that business's own catalogue, prices and hours, in the language of the question, and hands over when a person should decide.</p>

          <fieldset className="mt-7">
            <legend className="text-[14px] font-semibold text-ink">What kind of business?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {BUSINESSES.map((b) => {
                const on = b.id === biz.id;
                return (
                  <label key={b.id} className={`cursor-pointer rounded-full border px-3.5 py-2 text-[13.5px] font-semibold transition-colors ${on ? "border-navy bg-navy text-white" : "border-line-strong bg-white text-ink hover:border-navy"}`}>
                    <input type="radio" name="connect-biz" value={b.id} checked={on} onChange={() => pickBiz(b)} className="sr-only" />{b.label}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-6">
            <p className="text-[14px] font-semibold text-ink">Ask, in Tamil or English</p>
            <div className="mt-3 grid gap-2">
              {biz.qs.map((q) => {
                const on = asked?.q === q.q;
                return (
                  <button key={q.q} type="button" lang={q.lang} onClick={() => ask(q)}
                          className={`flex items-center justify-between gap-3 rounded-control border px-4 py-3 text-left text-[14px] transition-colors ${on ? "border-brand-fill bg-brand-wash text-ink" : "border-line-strong bg-white text-ink hover:border-navy"}`}>
                    <span>{q.q}</span>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-ink-muted" lang="en">{q.lang === "ta" ? "தமிழ்" : "EN"}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Investment: make it yours */}
          <div className={`mt-7 rounded-card border border-line bg-ground-sub p-4 transition-opacity ${phase === "answered" ? "" : "opacity-60"}`}>
            <p className="text-[13px] font-semibold text-ink">Make it yours</p>
            <p className="mt-1 text-[12.5px] text-ink-secondary">Paste your website or Google Maps link. We set the agent up from what is already there.</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <label className="relative flex-1">
                <Globe size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" aria-hidden />
                <input value={site} onChange={(e) => setSite(e.target.value)} inputMode="url" placeholder="yourbusiness.in or maps link" aria-label="Your website or Google Maps link"
                       className="w-full rounded-control border border-line-strong bg-white py-2.5 pl-9 pr-3 text-[14px] outline-none focus:border-cyan-ink focus:ring-2 focus:ring-cyan-fill/40" />
              </label>
              {CONNECT_SIGNUP_URL
                ? <Button href={signupHref} signup="connect" place="connect_tryit" size="md">Try it on my number <ArrowRight size={16} aria-hidden /></Button>
                : <a href={signupHref} target="_blank" rel="noopener noreferrer" data-event="result_sent" data-product="connect" data-channel="whatsapp" data-tryit="demo_agent" data-place="connect_tryit"
                     className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-control bg-brand-fill px-5 py-3 text-small font-bold text-white shadow-glow transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-hover"><MessageCircle size={16} aria-hidden /> Send to Vovix</a>}
            </div>
            <p className="mt-2 text-[11.5px] text-ink-muted">{CONNECT_SIGNUP_URL ? "Opens VOVIX Connect sign-up with your business type and link filled in." : "Opens WhatsApp with your business type and link in the message. Nothing is sent until you press send."}</p>
          </div>
        </div>

        {/* Phone */}
        <div className="relative flex items-start justify-center border-t border-line bg-gradient-to-br from-ground-sub via-white to-brand-wash/60 px-4 py-8 lg:border-l lg:border-t-0" aria-live="polite">
          <div className="absolute right-4 top-3"><Illustrative /></div>
          <div className="w-full max-w-[340px] overflow-hidden rounded-[30px] border-[6px] border-navy bg-navy shadow-floating">
            <div className="flex items-center gap-2.5 bg-navy px-4 pb-3 pt-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white"><LogoMark size={26} /></span>
              <div className="min-w-0">
                <p className="text-[13px] font-bold leading-tight text-white">{biz.name} · {biz.place}</p>
                <p className="text-[10.5px] leading-tight text-white/60">{phase === "typing" ? "typing…" : "answered by VOVIX Connect"}</p>
              </div>
            </div>
            <div className="flex h-[400px] flex-col justify-end gap-2 overflow-hidden bg-[#EEF3EF] px-3 pb-3 pt-4"
                 style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(7,40,54,0.05) 1px, transparent 0)", backgroundSize: "16px 16px" }}>
              {!asked && (
                <p className="mb-auto mt-auto text-center text-[12.5px] text-ink-muted">Pick a question on the left.<br />The reply appears here, in the same language.</p>
              )}
              {asked && (
                <div lang={asked.lang} className="fade-in max-w-[86%] self-end rounded-[12px] rounded-tr-sm bg-[#D7F5E2] px-3 py-2 text-[12.5px] text-ink shadow-raised">
                  {asked.q}<span className="ml-2 inline-flex translate-y-px text-cyan-ink"><CheckCheck size={12} aria-hidden /></span>
                </div>
              )}
              {phase === "typing" && (
                <div className="fade-in flex w-14 items-center justify-center gap-1 self-start rounded-[12px] rounded-tl-sm bg-white px-3 py-2.5 shadow-raised" aria-label="typing">
                  {[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-ink-muted" style={{ animation: `typing 1s ${i * 0.15}s infinite` }} />)}
                </div>
              )}
              {asked && phase === "answered" && (
                <>
                  <div lang={asked.lang} className="fade-in max-w-[86%] self-start rounded-[12px] rounded-tl-sm bg-white px-3 py-2 text-[12.5px] text-ink shadow-raised">
                    <p>{asked.a}</p>
                    {asked.source && <p className="mt-1.5 border-t border-line pt-1.5 font-mono text-[9.5px] uppercase tracking-wider text-ink-muted" lang="en">From your {asked.source}</p>}
                  </div>
                  {asked.handoff && (
                    <div className="fade-in mx-auto mt-1 flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                      <UserRound size={11} className="text-brand-ink" aria-hidden /> {asked.handoff}
                    </div>
                  )}
                </>
              )}
            </div>
            <div className="flex items-center gap-2 bg-[#EEF3EF] px-3 pb-3">
              <span className="flex-1 rounded-full bg-white px-3 py-2 text-[12px] text-ink-muted">Reply in Tamil or English…</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-fill text-white"><Send size={15} aria-hidden /></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
