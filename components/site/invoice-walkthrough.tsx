"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Photo } from "@/components/photo";
import { Eyebrow } from "./primitives";

/* Interactive invoice walkthrough — Figma "Workflow example" (2:4265 desktop,
   2:4374 mobile). Four stages of one sample invoice. Selecting a stage swaps
   the number, caption, heading, explanation, data rows and outcome together.
   Sample data only: nothing is processed. A WAI-ARIA tab set (arrow keys,
   Home/End) with the stage panel as the tabpanel. */

const STAGES = [
  {
    id: "intake", label: "Intake", n: "01", caption: "Original document",
    heading: "One invoice arrives.",
    body: "The file enters the workflow with its original source attached.",
    rows: [["Invoice", "DEMO-104"], ["Supplier", "Demo Parts Co."], ["Stated total", "₹7,800"]],
    status: "Ready for validation",
  },
  {
    id: "validate", label: "Validate", n: "02", caption: "Rule check",
    heading: "The numbers disagree.",
    body: "Ten units at ₹800 gives ₹8,000. The stated invoice total is ₹7,800.",
    rows: [["Stated total", "₹7,800"], ["Calculated total", "₹8,000"], ["Difference", "₹200"]],
    status: "Held for review",
  },
  {
    id: "review", label: "Review", n: "03", caption: "Human decision",
    heading: "Someone checks the source.",
    body: "A reviewer checks the source and records that a corrected invoice was received in this sample.",
    rows: [["Reviewer", "Accounts team"], ["Corrected total", "₹8,000"], ["Decision", "Approved for export"]],
    status: "Approved by reviewer",
  },
  {
    id: "deliver", label: "Deliver", n: "04", caption: "Delivery record",
    heading: "The approved record can move.",
    body: "The approved record is prepared for the agreed accounting destination, with the review decision attached.",
    rows: [["Invoice", "DEMO-104"], ["Approved total", "₹8,000"], ["Destination", "Accounting export"]],
    status: "Ready for export",
  },
] as const;

export function InvoiceWalkthrough() {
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
        <Photo name="v11-ledger-review" position="55% 55%" sizes="(min-width: 1024px) 535px, 100vw"
          alt="Illustrative photograph: a finance reviewer checks a printed invoice with a pen and ruler under a desk lamp" />
        <div aria-hidden className="absolute inset-0" style={{ backgroundImage: "linear-gradient(180deg, rgba(25,25,34,0.02) 0%, rgba(25,25,34,0.25) 40%, rgba(25,25,34,0.97) 100%)" }} />
        <Eyebrow tone="cream" className="absolute left-[13px] top-4 !text-[8px] !leading-[13px] sm:!text-[10px] sm:!leading-[15px] lg:left-[23px]">Illustrative workflow / Finance operations</Eyebrow>
        <p aria-hidden className="absolute left-[13px] top-[70px] font-display text-[82px] font-bold leading-[84px] tracking-[-0.055em] text-vx-signal lg:left-[23px] lg:top-[178px] lg:text-[132px] lg:leading-[137px] lg:tracking-[-0.053em]">
          {s.n}
        </p>
        <Eyebrow tone="cream" className="absolute left-[15px] top-[167px] lg:left-[27px] lg:top-[345px]">{s.caption}</Eyebrow>
      </div>

      {/* Stage details */}
      <div className="px-[13px] pb-6 pt-[13px] lg:px-[23px] lg:pb-7">
        <div role="tablist" aria-label="Invoice workflow stages" className="grid grid-cols-4 gap-[5px] lg:flex">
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
