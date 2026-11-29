"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, MessageCircle, Mail, Check, AlertCircle, Info } from "lucide-react";
import { Button, Chip } from "./ui";
import { track, secondsSinceLanding } from "@/lib/analytics";
import { whatsapp, PAYROLL_SIGNUP_URL, PAYROLL_CHECK_FALLBACK } from "@/lib/site";
import {
  BANDS, MIN_WORKERS, MAX_WORKERS, PAYROLL_API, fetchBands, fetchEstimate, estimateText, inr,
  type Band, type Estimate, type EstimateError,
} from "@/lib/pf-estimate";

/* The Payroll try-it (PLG spec: pain headline → try-it → result → "Send me
   this" → product signup). Two inputs, one number, no sign-up.

   Events: the first result fires tryit_started and tryit_result_viewed
   (the site's aha, with seconds_since_landing); "Send me this" fires
   result_sent with the channel; the hand-off button carries
   data-signup="payroll" when the shadow-payroll URL is configured, so the
   analytics layer appends src, ref and vid and fires product_signup_clicked. */

const SLIDER_MIN = 20;
const SLIDER_MAX = 150;

export function PfEstimate() {
  const [bands, setBands] = useState<Band[]>(BANDS);
  const [workers, setWorkers] = useState(60);
  const [band, setBand] = useState(BANDS[1].id);
  const [result, setResult] = useState<Estimate | null>(null);
  const [error, setError] = useState<EstimateError | null>(null);
  const [busy, setBusy] = useState(false);
  const touched = useRef(false);
  const firstResult = useRef(false);

  useEffect(() => {
    const ac = new AbortController();
    fetchBands(ac.signal).then((b) => { setBands(b); if (!b.some((x) => x.id === band)) setBand(b[Math.min(1, b.length - 1)].id); });
    return () => ac.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Estimate on every input change, debounced; the first result is the aha.
  useEffect(() => {
    if (!touched.current) return;
    const ac = new AbortController();
    const t = setTimeout(async () => {
      setBusy(true);
      try {
        const r = await fetchEstimate(workers, band, ac.signal);
        if (ac.signal.aborted) return;
        if (typeof r === "string") { setError(r); setResult(null); }
        else {
          setError(null); setResult(r);
          if (!firstResult.current) {
            firstResult.current = true;
            track("tryit_result_viewed", { product: "payroll", tryit: "pf_estimate", seconds_since_landing: secondsSinceLanding(), source: r.source });
          }
        }
      } catch { /* aborted by a newer input */ }
      finally { if (!ac.signal.aborted) setBusy(false); }
    }, 250);
    return () => { clearTimeout(t); ac.abort(); };
  }, [workers, band]);

  const touch = () => {
    if (touched.current) return;
    touched.current = true;
    track("tryit_started", { product: "payroll", tryit: "pf_estimate" });
  };
  const onWorkers = (v: number) => { touch(); setWorkers(Math.min(MAX_WORKERS, Math.max(MIN_WORKERS, Math.round(v) || MIN_WORKERS))); };
  const onBand = (v: string) => { touch(); setBand(v); };

  const bandLabel = bands.find((b) => b.id === band)?.label ?? band;
  const handoff = PAYROLL_SIGNUP_URL
    ? { href: PAYROLL_SIGNUP_URL, signup: "payroll" as const, label: "Get a free check of last month's payroll" }
    : { href: PAYROLL_CHECK_FALLBACK, track: "cta_click", label: "Get a free check of last month's payroll" };

  return (
    <div className="overflow-hidden rounded-panel border border-line bg-white shadow-lifted">
      <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] [&>*]:min-w-0">
        {/* Inputs */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Chip live>Try it</Chip>
            <Chip>No sign-up</Chip>
          </div>
          <h3 className="mt-5 text-[clamp(22px,2.4vw,28px)] font-semibold leading-tight tracking-[-0.025em] text-ink">How many workers, and what do most of them earn?</h3>
          <p className="mt-2 text-small text-ink-secondary">Two answers, and you see what PF costs your plant each month, and what changes if the wage ceiling moves.</p>

          <div className="mt-8">
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor="pf-workers" className="text-[14px] font-semibold text-ink">Workers on the rolls</label>
              <input id="pf-workers-n" type="number" inputMode="numeric" min={MIN_WORKERS} max={MAX_WORKERS} value={workers} aria-label="Workers on the rolls, exact number"
                     onChange={(e) => onWorkers(Number(e.target.value))}
                     className="w-[88px] rounded-control border border-line-strong px-3 py-1.5 text-right font-mono text-[15px] font-bold text-ink tnum outline-none focus:border-cyan-ink focus:ring-2 focus:ring-cyan-fill/40" />
            </div>
            <input id="pf-workers" type="range" min={SLIDER_MIN} max={SLIDER_MAX} step={1} value={Math.min(SLIDER_MAX, Math.max(SLIDER_MIN, workers))}
                   onChange={(e) => onWorkers(Number(e.target.value))} aria-valuetext={`${workers} workers`}
                   className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-line accent-brand-fill" />
            <div className="mt-1.5 flex justify-between font-mono text-[10.5px] text-ink-muted"><span>{SLIDER_MIN}</span><span>{SLIDER_MAX}+</span></div>
          </div>

          <fieldset className="mt-7">
            <legend className="text-[14px] font-semibold text-ink">PF wages for most workers <span className="font-normal text-ink-muted">(basic + DA, per month)</span></legend>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {bands.map((b) => {
                const on = b.id === band;
                return (
                  <label key={b.id} className={`flex cursor-pointer items-center gap-2 rounded-control border px-3 py-2.5 text-[13.5px] font-semibold transition-colors ${on ? "border-navy bg-navy text-white" : "border-line-strong bg-white text-ink hover:border-navy"}`}>
                    <input type="radio" name="pf-band" value={b.id} checked={on} onChange={() => onBand(b.id)} className="sr-only" />
                    <span className={`h-2 w-2 shrink-0 rounded-full ${on ? "bg-brand-fill" : "bg-line-strong"}`} aria-hidden />{b.label}
                  </label>
                );
              })}
            </div>
          </fieldset>
          {!touched.current && !result && (
            <p className="mt-6 flex items-center gap-2 text-[13px] text-ink-muted"><Info size={14} aria-hidden /> Move the slider or pick a band to see the number.</p>
          )}
        </div>

        {/* Result */}
        <div className="border-t border-line bg-ground-sub p-6 sm:p-8 lg:border-l lg:border-t-0" aria-live="polite">
          {!result && !error && (
            <div className="flex h-full min-h-[280px] flex-col justify-center text-center">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">Your plant's employer PF cost</p>
              <p className="mt-3 text-[clamp(36px,4.5vw,52px)] font-bold leading-none tracking-[-0.035em] text-ink/20 tnum">₹ —</p>
              <p className="mt-3 text-small text-ink-muted">per month, with the per-worker split and the ceiling scenario.</p>
            </div>
          )}
          {error && (
            <div className="flex h-full min-h-[280px] flex-col justify-center">
              <p className="flex items-start gap-2 text-small font-semibold text-ink"><AlertCircle size={17} className="mt-0.5 shrink-0 text-state-warn" aria-hidden />
                {error === "rate_limited" ? "Too many estimates from this connection right now. Try again in a minute." : error === "invalid" ? `Enter between ${MIN_WORKERS} and ${MAX_WORKERS} workers.` : "The estimate is unavailable right now."}</p>
              <p className="mt-3 text-small text-ink-secondary">The free payroll check still works: send one month's attendance and pay data and we return the numbers for your plant.</p>
              <div className="mt-6"><Button href={handoff.href} signup={"signup" in handoff ? handoff.signup : undefined} track={"track" in handoff ? handoff.track : undefined} place="pf_estimate_error">{handoff.label} <ArrowRight size={16} aria-hidden /></Button></div>
            </div>
          )}
          {result && !error && (
            <Result e={result} bandLabel={bandLabel} busy={busy} handoff={handoff} />
          )}
        </div>
      </div>
    </div>
  );
}

function Result({ e, bandLabel, busy, handoff }: { e: Estimate; bandLabel: string; busy: boolean; handoff: { href: string; label: string; signup?: "payroll"; track?: string } }) {
  const pw = e.current.per_worker;
  const employerPerWorker = pw.employer_epf + pw.employer_eps + pw.admin + pw.edli;
  const diff = e.with_ceiling.difference_monthly;
  return (
    <div className={`transition-opacity ${busy ? "opacity-60" : ""}`}>
      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">Employer PF cost · {e.inputs.workers} workers · {bandLabel}</p>
      <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
        <span className="text-[clamp(36px,4.5vw,52px)] font-bold leading-none tracking-[-0.035em] text-ink tnum">{inr(e.current.employer_monthly)}</span>
        <span className="text-[15px] text-ink-secondary">per month</span>
      </p>
      <p className="mt-1 text-small text-ink-secondary">{inr(e.current.employer_yearly)} a year, on top of wages. Today's ceiling is {inr(e.current.ceiling)}.</p>

      <dl className="mt-6 divide-y divide-line border-y border-line">
        <div className="flex items-baseline justify-between gap-4 py-3">
          <dt className="text-small text-ink-secondary">If the ceiling moves to {inr(e.with_ceiling.ceiling)}</dt>
          <dd className="text-right">
            <span className="block text-[17px] font-bold text-ink tnum">{inr(e.with_ceiling.employer_monthly)}<span className="text-[12px] font-medium text-ink-muted"> /mo</span></span>
            <span className={`block font-mono text-[12px] font-semibold tnum ${diff > 0 ? "text-state-warn" : "text-ink-muted"}`}>{diff > 0 ? `+${inr(diff)} a month more` : "no change for this band"}</span>
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-3">
          <dt className="text-small text-ink-secondary">Per worker, employer share</dt>
          <dd className="text-[15px] font-semibold text-ink tnum">{inr(employerPerWorker)} <span className="text-[12px] font-medium text-ink-muted">EPF {inr(pw.employer_epf)} · EPS {inr(pw.employer_eps)} · admin + EDLI {inr(pw.admin + pw.edli)}</span></dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-3">
          <dt className="text-small text-ink-secondary">Per worker, deducted from pay</dt>
          <dd className="text-[15px] font-semibold text-ink tnum">{inr(pw.employee_pf)}</dd>
        </div>
      </dl>

      <SendMe e={e} bandLabel={bandLabel} />

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button href={handoff.href} signup={handoff.signup} track={handoff.track} place="pf_estimate" size="lg">{handoff.label} <ArrowRight size={17} aria-hidden /></Button>
      </div>
      <p className="mt-3 text-[12px] leading-relaxed text-ink-muted">We run one real month in parallel with your current process and show you the difference, line by line.</p>

      <details className="mt-5 text-[12.5px] text-ink-muted">
        <summary className="cursor-pointer font-semibold text-ink-secondary">Assumptions{e.source === "published-rates" ? " · estimated from published EPFO rates" : " · from VOVIX Payroll"}</summary>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {e.assumptions.map((a) => <li key={a}>{a}</li>)}
          <li>{e.disclaimer}</li>
          {e.source === "published-rates" && <li>This number comes from the published EPF scheme rates, not from a VOVIX Payroll run. The walkthrough works it from your actual wage register.</li>}
        </ul>
      </details>
    </div>
  );
}

/* "Send me this result": WhatsApp opens a chat with the estimate prefilled;
   email posts it to the contact API, falling back to the visitor's mail app. */
function SendMe({ e, bandLabel }: { e: Estimate; bandLabel: string }) {
  const [mode, setMode] = useState<"idle" | "email">("idle");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "handed">("idle");
  const [err, setErr] = useState("");
  const text = estimateText(e, bandLabel);

  const onWhatsApp = () => track("result_sent", { product: "payroll", channel: "whatsapp", tryit: "pf_estimate" });

  const onEmail = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const f = new FormData(ev.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    if (!name) { setErr("Your name, so we know who to write to."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr("Enter a valid email address."); return; }
    setErr(""); setState("sending");
    const message = `Please send me this PF estimate.\n\n${text}`;
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic: "VOVIX Payroll", message, website: String(f.get("website") ?? "") }) });
      if (res.ok) { setState("sent"); track("result_sent", { product: "payroll", channel: "email", tryit: "pf_estimate" }); return; }
    } catch { /* fall through to the mail app */ }
    track("result_sent", { product: "payroll", channel: "email", tryit: "pf_estimate", outcome: "mail_app" });
    window.location.href = `mailto:admin@vovix.in?subject=${encodeURIComponent("PF estimate from vovix.in")}&body=${encodeURIComponent(`${name} (${email})\n\n${message}`)}`;
    setState("handed");
  };

  if (state === "sent") return <p className="mt-6 flex items-center gap-2 rounded-control bg-brand-wash px-4 py-3 text-small font-semibold text-brand-ink"><Check size={16} aria-hidden /> Sent. A copy is on its way to your inbox.</p>;
  if (state === "handed") return <p className="mt-6 flex items-center gap-2 rounded-control bg-brand-wash px-4 py-3 text-small font-semibold text-brand-ink"><Check size={16} aria-hidden /> Your mail app has the estimate ready to send.</p>;

  return (
    <div className="mt-6 rounded-card border border-line bg-white p-4">
      <p className="text-[13px] font-semibold text-ink">Send me this result</p>
      {mode === "idle" ? (
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <a href={whatsapp(text)} target="_blank" rel="noopener noreferrer" onClick={onWhatsApp} data-place="pf_estimate"
             className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-control border-[1.5px] border-navy px-4 text-small font-bold text-navy transition-colors hover:bg-navy hover:text-white">
            <MessageCircle size={16} aria-hidden /> On WhatsApp
          </a>
          <button type="button" onClick={() => setMode("email")}
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-control border-[1.5px] border-line-strong px-4 text-small font-bold text-ink transition-colors hover:border-navy">
            <Mail size={16} aria-hidden /> By email
          </button>
        </div>
      ) : (
        <form onSubmit={onEmail} className="mt-3 grid gap-2 sm:grid-cols-[1fr_1.3fr_auto]" noValidate>
          <input name="name" placeholder="Your name" autoComplete="name" aria-label="Your name" className="rounded-control border border-line-strong px-3 py-2 text-[14px] outline-none focus:border-cyan-ink focus:ring-2 focus:ring-cyan-fill/40" />
          <input name="email" type="email" placeholder="you@company.in" autoComplete="email" aria-label="Email address" className="rounded-control border border-line-strong px-3 py-2 text-[14px] outline-none focus:border-cyan-ink focus:ring-2 focus:ring-cyan-fill/40" />
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <Button type="submit" size="sm" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send"}</Button>
          {err && <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-state-crit sm:col-span-3"><AlertCircle size={14} aria-hidden />{err}</p>}
          <p className="text-[11.5px] text-ink-muted sm:col-span-3">Used only to send this estimate and to follow up on it once. See the <a href="/legal/privacy" className="underline">privacy policy</a>.</p>
        </form>
      )}
    </div>
  );
}
