"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Photo } from "@/components/photo";
import { Eyebrow } from "./primitives";

/* Interactive pay-run walkthrough — Figma "Workflow example" layout (2:4265
   desktop, 2:4374 mobile), with the invoice sample replaced by one VOVIX
   Payroll month (document processing is no longer offered). Every step is a
   published VOVIX Payroll behaviour: punches reconciled to shifts, exceptions
   queued for a person, the owner approves before payment, and a challan is
   Verified only when the bank debit matches. Sample data only. A WAI-ARIA tab
   set (arrow keys, Home/End) with the stage panel as the tabpanel. */

const STAGES = [
  {
    id: "attendance", label: "Attendance", n: "01", caption: "Biometric punches",
    heading: "One month of punches arrives.",
    body: "Attendance comes in from the biometric device and is matched to each person’s shift.",
    rows: [["Employee", "DEMO-017"], ["Shift", "General shift"], ["Overtime punched", "10 hours"]],
    status: "Ready for checks",
  },
  {
    id: "check", label: "Check", n: "02", caption: "Exception",
    heading: "The hours disagree.",
    body: "The punches show 10 hours of overtime. The approved roster allows 8 for the month.",
    rows: [["Overtime punched", "10 hours"], ["Overtime rostered", "8 hours"], ["Difference", "2 hours"]],
    status: "Held as an exception",
  },
  {
    id: "approve", label: "Approve", n: "03", caption: "Owner decision",
    heading: "The owner signs off.",
    body: "A named person resolves the exception, then the owner approves the run. Nothing is paid before that.",
    rows: [["Exception owner", "Plant supervisor"], ["Overtime paid", "8 hours at 2x"], ["Decision", "Run approved by owner"]],
    status: "Approved for payment",
  },
  {
    id: "prove", label: "Prove", n: "04", caption: "Filing evidence",
    heading: "Each filing carries its proof.",
    body: "Your business pays from its own bank. The PF challan counts as done only when the bank debit matches it.",
    rows: [["Filing", "PF ECR · sample month"], ["Bank debit", "Matched to challan"], ["Status", "Verified"]],
    status: "Evidence filed",
  },
] as const;

export function PayrollWalkthrough() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = STAGES[active];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = STAGES.length - 1;
    const next = e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="overflow-hidden rounded-[8px] bg-vx-white lg:grid lg:grid-cols-[535fr_793fr]">
      {/* Photo column */}
      <div className="on-dark relative h-[222px] overflow-hidden bg-vx-dark lg:h-[440px]">
        <Photo name="v11-factory-floor" position="55% 45%" sizes="(min-width: 1024px) 535px, 100vw"
          alt="Illustrative photograph: factory workers in navy uniforms walk through a shop-floor aisle at the start of a shift" />
        <div aria-hidden className="absolute inset-0" style={{ backgroundImage: "linear-gradient(180deg, rgba(25,25,34,0.02) 0%, rgba(25,25,34,0.25) 40%, rgba(25,25,34,0.97) 100%)" }} />
        <Eyebrow tone="cream" className="absolute left-[13px] top-4 !text-[8px] !leading-[13px] sm:!text-[10px] sm:!leading-[15px] lg:left-[23px]">Illustrative workflow / Payroll operations</Eyebrow>
        <p aria-hidden className="absolute left-[13px] top-[70px] font-display text-[82px] font-bold leading-[84px] tracking-[-0.055em] text-vx-signal lg:left-[23px] lg:top-[178px] lg:text-[132px] lg:leading-[137px] lg:tracking-[-0.053em]">
          {s.n}
        </p>
        <Eyebrow tone="cream" className="absolute left-[15px] top-[167px] lg:left-[27px] lg:top-[345px]">{s.caption}</Eyebrow>
      </div>

      {/* Stage details */}
      <div className="px-[13px] pb-6 pt-[13px] lg:px-[23px] lg:pb-7">
        <div role="tablist" aria-label="Pay run stages" className="grid grid-cols-4 gap-[5px] lg:flex">
          {STAGES.map((x, i) => (
            <button
              key={x.id} ref={(el) => { tabs.current[i] = el; }}
              role="tab" id={`stage-tab-${x.id}`} aria-selected={i === active} aria-controls="stage-panel" tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)} onKeyDown={(e) => onKey(e, i)}
              className={`h-[44px] rounded-[5px] text-[10px] font-bold leading-[17px] transition-colors lg:w-[130px] lg:text-[12px] lg:leading-[19px] ${
                i === active ? "bg-vx-dark text-vx-cream" : "border border-vx-line bg-vx-paper text-vx-ink hover:border-vx-ink"}`}>
              {x.label}
            </button>
          ))}
        </div>

        <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${s.id}`} aria-live="polite" className="pt-[23px]">
          <p className="sr-only">Stage {s.n} of 04: {s.label}.</p>
          <h3 className="font-display text-[30px] font-bold leading-[32px] tracking-[-0.048em] text-vx-ink lg:text-[42px] lg:leading-[45px] lg:tracking-[-0.035em]">{s.heading}</h3>
          <p className="mt-3 min-h-[40px] text-[14px] leading-[20px] text-vx-subdued lg:mt-[10px] lg:min-h-[48px] lg:text-[16px] lg:leading-[24px]">{s.body}</p>
          <dl className="mt-5 lg:mt-[34px]">
            {s.rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[134px_1fr] items-baseline border-t border-vx-line pb-[14px] pt-[11px] lg:grid-cols-[268px_1fr] lg:pb-[20px]">
                <dt className="text-[12px] leading-[19px] text-vx-subdued lg:text-[14px]">{k}</dt>
                <dd className="text-[12px] font-bold leading-[19px] text-vx-ink lg:text-[15px]">{v}</dd>
              </div>
            ))}
          </dl>
          <Eyebrow className="mt-3 !text-[8px] !leading-[13px] sm:!text-[10px] sm:!leading-[15px] lg:mt-[17px]">{s.status}</Eyebrow>
        </div>
      </div>
    </div>
  );
}
