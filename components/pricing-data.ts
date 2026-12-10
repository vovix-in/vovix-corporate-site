/* VOVIX Payroll pricing — the single place the numbers live on this site.

   ┌──────────────────────────────────────────────────────────────────┐
   │ The figures below are the ones published on payroll.vovix.in/     │
   │ pricing on 10 Dec 2026, so both sites say the same thing. That    │
   │ page is the authoritative price list: when it changes, change     │
   │ this file the same day. CONFIRMED stays false until Hari confirms │
   │ the list in writing; while false the page shows a note and the    │
   │ Offer JSON-LD carries no price, so search never indexes a number  │
   │ that could still move.                                            │
   └──────────────────────────────────────────────────────────────────┘ */

export const CONFIRMED = false;
export const SOURCE_URL = "https://payroll.vovix.in/pricing";
export const SOURCE_DATE = "10 Dec 2026";

export const CURRENCY = "INR";

/* Standard: per person paid in the month, with a monthly minimum. */
export const RATE = 129;
export const MIN_MONTHLY = 2999;

/* Founder plan: a flat monthly fee for the first factories to join. */
export const FOUNDER = {
  price: 5999,       // a month, flat
  upTo: 100,         // people on the payroll covered by the flat fee
  beyond: 99,        // a month for each person beyond upTo
  factories: 10,     // how many factories it is open to
  lockMonths: 12,    // price locked from the first month
  noticeMonths: 3,   // notice before moving to the standard price
};

/* No setup fee: a free parallel run and the device export set up by Vovix. */
export const ONBOARDING = 0;

/* The calculator's slider range; not a service limit. */
export const MIN_EMPLOYEES = 10;
export const MAX_EMPLOYEES = 200;

export const GST_NOTE = "Prices are before GST at 18%.";

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

/* Standard plan for a month in which n people were paid. */
export function standardFor(n: number) {
  return Math.max(n * RATE, MIN_MONTHLY);
}

/* Founder plan for the same month. */
export function founderFor(n: number) {
  return FOUNDER.price + Math.max(0, n - FOUNDER.upTo) * FOUNDER.beyond;
}

/* Kept for callers that want "the" monthly figure: the standard plan. */
export const monthlyFor = standardFor;
export const rateFor = () => RATE;

export const TERMS = [
  "Billed monthly, after you approve the month",
  "No minimum period; stop with 30 days' notice",
  `Founder price locked for ${FOUNDER.lockMonths} months, then the standard price with ${FOUNDER.noticeMonths} months' notice`,
  "No setup fee: a free parallel run, and your device export set up for you",
];

export const INCLUDED = [
  "Biometric punch reconciliation to shifts, overtime at 2x, exception queue",
  "Gross-to-net for every employee with PF, ESI, PT, LWF and TDS worked",
  "Variance check against the previous month, explained line by line",
  "Owner approval screen with maker-checker and a full audit trail",
  "Bank payment file in your bank's bulk-upload format",
  "PF ECR, ESI contribution, PT, LWF and TDS workings and challans prepared",
  "Compliance proof ledger: challan and bank debit matched per filing",
  "Tamil Nadu Factories Rules registers and the inspector-ready pack",
  "Tamil-first payslips and the employee app with offline access",
  "A named Vovix operator and support on WhatsApp and email, Mon–Sat",
];

export const NOT_INCLUDED = [
  { h: "Statutory dues and salaries", p: "You pay PF, ESI, PT, LWF, TDS and net salaries from your own accounts. Vovix never holds or moves funds." },
  { h: "Your digital signature", p: "Your DSC stays with your business; Vovix never signs for you. Vovix uploads the PF and ESI files on the EPFO and ESIC portals with your written authorisation." },
  { h: "Registrations and advice", p: "New PF, ESI or PT registrations, and legal or tax advice, are outside the service. We work alongside your auditor." },
  { h: "Hardware", p: "Biometric devices stay yours. We read their exports; we do not supply or service them." },
];

export const FAQ: [string, string][] = [
  ["How is the monthly fee calculated?", `${inr(RATE)} for each person paid in the month, with a minimum of ${inr(MIN_MONTHLY)} a month. Joiners and exits during the month are included in the run at no extra charge.`],
  ["What is the founder plan?", `A flat ${inr(FOUNDER.price)} a month for the first ${FOUNDER.factories} factories that join, covering up to ${FOUNDER.upTo} people on the payroll, plus ${inr(FOUNDER.beyond)} a month for each person beyond that. The price is locked for ${FOUNDER.lockMonths} months from your first month; after that it moves to the standard price with ${FOUNDER.noticeMonths} months' notice.`],
  ["Is there a setup fee?", "No. Getting started is a free parallel run of your previous month, with your biometric device export set up for you, so the first live month is already checked before you approve it."],
  ["Is there a minimum?", `A minimum of ${inr(MIN_MONTHLY)} a month on the standard plan, not a minimum headcount. Below about 25 people, a managed service may not make sense for either side; we will say so on the walkthrough.`],
  ["Is there a contract?", "No minimum period. You are billed monthly after you approve the month, and either side can stop with 30 days' notice."],
  ["What about GST and invoices?", `${GST_NOTE} A GST invoice is issued each month for the month you approved.`],
  ["Do we pay for the employee app?", "No. Payslips, the employee app and the inspector pack are part of the service, not add-ons."],
];
