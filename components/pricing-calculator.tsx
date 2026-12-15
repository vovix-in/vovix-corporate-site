"use client";

import { useRef, useState } from "react";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { Button, Chip } from "./ui";
import { CONFIRMED, MIN_EMPLOYEES, MAX_EMPLOYEES, RATE, MIN_MONTHLY, FOUNDER, TERMS, GST_NOTE, SOURCE_URL, standardFor, founderFor, inr } from "./pricing-data";
import { track, secondsSinceLanding } from "@/lib/analytics";
import { PAYROLL_BOOK_URL } from "@/lib/site";

/* The one pricing card. A headcount slider turns the published rate into
   the monthly figure a factory owner actually wants to see, on both the
   standard plan and the founder plan.                                   */

export function PricingCalculator() {
  const [n, setN] = useState(60);
  const standard = standardFor(n);
  const founder = founderFor(n);
  const atMinimum = n * RATE < MIN_MONTHLY;
  const started = useRef(false);

  // The first move of the slider is both the start of the try-it and its
  // first result: the monthly figure updates in place.
  const onChange = (v: number) => {
    setN(v);
    if (started.current) return;
    started.current = true;
    track("tryit_started", { product: "payroll", tryit: "pricing_calculator" });
    track("tryit_result_viewed", { product: "payroll", tryit: "pricing_calculator", seconds_since_landing: secondsSinceLanding() });
  };

  return (
    <div className="overflow-hidden rounded-panel border border-line bg-white shadow-lifted">
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] [&>*]:min-w-0">
        {/* Left: the number */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Chip live>Early access</Chip>
            {!CONFIRMED && <Chip>As published on payroll.vovix.in</Chip>}
          </div>
          <p className="mt-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">VOVIX Payroll · standard plan</p>
          <p className="mt-2 flex items-baseline gap-2">
            <span className="text-[clamp(28px,2.8vw,38px)] font-bold leading-none tracking-[-0.035em] text-ink tnum">{inr(RATE)}</span>
            <span className="text-[15px] text-ink-secondary">per employee, per month</span>
          </p>
          <p className="mt-2 text-small text-ink-muted">{GST_NOTE} Minimum {inr(MIN_MONTHLY)} a month. No setup fee.</p>

          <div className="mt-8">
            <div className="flex items-baseline justify-between">
              <label htmlFor="headcount" className="text-[14px] font-semibold text-ink">People paid in the month</label>
              <output htmlFor="headcount" className="font-mono text-[15px] font-bold text-ink tnum">{n}</output>
            </div>
            <input id="headcount" type="range" min={MIN_EMPLOYEES} max={MAX_EMPLOYEES} step={1} value={n}
                   onChange={(e) => onChange(Number(e.target.value))}
                   className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-line accent-brand-fill" aria-valuetext={`${n} employees`} />
            <div className="mt-1.5 flex justify-between font-mono text-[10.5px] text-ink-muted"><span>{MIN_EMPLOYEES}</span><span>{MAX_EMPLOYEES}</span></div>
          </div>

          <dl className="mt-8 divide-y divide-line border-y border-line">
            <div className="flex items-baseline justify-between py-3">
              <dt className="text-small text-ink-secondary">Standard plan, {n} people{atMinimum ? " (monthly minimum applies)" : ""}</dt>
              <dd className="text-[22px] font-bold text-ink tnum">{inr(standard)}</dd>
            </div>
            <div className="flex items-baseline justify-between py-3">
              <dt className="text-small text-ink-secondary">Founder plan, {n} people</dt>
              <dd className="text-[16px] font-semibold text-ink tnum">{inr(founder)}</dd>
            </div>
            <div className="flex items-baseline justify-between py-3">
              <dt className="text-small text-ink-secondary">Setup fee</dt>
              <dd className="text-[16px] font-semibold text-ink tnum">{inr(0)}</dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href={PAYROLL_BOOK_URL} external={false} size="lg" signup="payroll" place="pricing_card">Book a payroll walkthrough <ArrowRight size={18} aria-hidden /></Button>
            <Button href="/payroll#month" size="lg" variant="secondary" track="cta_click" place="pricing_card">See how a month runs</Button>
          </div>
        </div>

        {/* Right: the founder plan and the terms */}
        <div className="border-t border-line bg-ground-sub p-6 sm:p-8 lg:border-l lg:border-t-0">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">Founder plan</p>
          <p className="mt-3 flex items-baseline gap-2">
            <span className="text-[32px] font-bold leading-none tracking-[-0.03em] text-ink tnum">{inr(FOUNDER.price)}</span>
            <span className="text-small text-ink-secondary">a month, flat</span>
          </p>
          <p className="mt-3 text-[13.5px] leading-relaxed text-ink-secondary">
            For the first {FOUNDER.factories} factories that join. Covers up to {FOUNDER.upTo} people on the payroll, then {inr(FOUNDER.beyond)} a month for each person beyond. Locked for {FOUNDER.lockMonths} months from your first month.
          </p>
          <ul className="mt-6 space-y-2">
            {TERMS.map((x) => (
              <li key={x} className="flex items-start gap-2 text-[13.5px] leading-snug text-ink-secondary"><Check size={15} className="mt-0.5 shrink-0 text-brand-ink" aria-hidden />{x}</li>
            ))}
          </ul>
          <p className="mt-6 text-[12.5px] leading-relaxed text-ink-muted">
            The full terms are on the product site:{" "}
            <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-brand-ink hover:underline">payroll.vovix.in/pricing <ExternalLink size={12} aria-hidden /><span className="sr-only"> (opens in a new tab)</span></a>
          </p>
        </div>
      </div>
    </div>
  );
}
