/* PF estimate for the /payroll try-it.

   Source of truth is the public endpoint on payroll.vovix.in described in
   docs/pf-calculator-endpoint.md (set NEXT_PUBLIC_PAYROLL_API). Until it is
   deployed, or when it is unreachable, the card falls back to an estimate
   from the published EPF scheme rates below. The fallback is statutory
   arithmetic, not VOVIX Payroll's rate table or rounding, and the card says
   so; set FALLBACK to false to hide the try-it instead when the API is down. */

export const PAYROLL_API = (process.env.NEXT_PUBLIC_PAYROLL_API ?? "").replace(/\/$/, "");
export const FALLBACK = true;

export type Band = { id: string; label: string; midpoint: number };

/* PF wages are basic + DA, which is why the bands sit below take-home pay.
   The endpoint publishes its own list at /pf-estimate/bands; these are the
   fallback and the shape the card expects.                                 */
export const BANDS: Band[] = [
  { id: "under-10000", label: "Under ₹10,000",       midpoint: 8500 },
  { id: "10000-15000", label: "₹10,000 – ₹15,000",   midpoint: 12500 },
  { id: "15000-21000", label: "₹15,000 – ₹21,000",   midpoint: 18000 },
  { id: "above-21000", label: "Above ₹21,000",       midpoint: 25000 },
];

export const MIN_WORKERS = 1;
export const MAX_WORKERS = 2000;
export const CEILING_NOW = 15000;
export const CEILING_NEXT = 21000;

export type Estimate = {
  inputs: { workers: number; wage_band: string; band_midpoint: number };
  current: {
    ceiling: number;
    per_worker: { employee_pf: number; employer_epf: number; employer_eps: number; admin: number; edli: number };
    employer_monthly: number; employer_yearly: number;
  };
  with_ceiling: { ceiling: number; employer_monthly: number; employer_yearly: number; difference_monthly: number };
  assumptions: string[];
  as_of: string;
  disclaimer: string;
  source: "payroll" | "published-rates";
};

export type EstimateError = "rate_limited" | "unavailable" | "invalid";

/* Published EPF scheme rates (EPFO), applied to PF wages up to the ceiling:
   employee 12%; employer 12% split as EPS 8.33% and EPF the remainder;
   EPF administrative charges 0.5%; EDLI 0.5%. Whole rupees per worker.     */
const RATES = { employee: 0.12, employer: 0.12, eps: 0.0833, admin: 0.005, edli: 0.005 };
const RATES_AS_OF = "2026-04-01";

function perWorker(wage: number, ceiling: number) {
  const w = Math.min(wage, ceiling);
  const employee_pf = Math.round(w * RATES.employee);
  const employer_eps = Math.round(w * RATES.eps);
  const employer_epf = Math.round(w * RATES.employer) - employer_eps;
  const admin = Math.round(w * RATES.admin);
  const edli = Math.round(w * RATES.edli);
  return { employee_pf, employer_epf, employer_eps, admin, edli, employer: employer_epf + employer_eps + admin + edli };
}

export function localEstimate(workers: number, bandId: string, ceilingTo = CEILING_NEXT): Estimate | EstimateError {
  const band = BANDS.find((b) => b.id === bandId);
  if (!band || !Number.isInteger(workers) || workers < MIN_WORKERS || workers > MAX_WORKERS) return "invalid";
  const now = perWorker(band.midpoint, CEILING_NOW);
  const next = perWorker(band.midpoint, ceilingTo);
  const employer_monthly = now.employer * workers;
  const next_monthly = next.employer * workers;
  return {
    inputs: { workers, wage_band: band.id, band_midpoint: band.midpoint },
    current: {
      ceiling: CEILING_NOW,
      per_worker: { employee_pf: now.employee_pf, employer_epf: now.employer_epf, employer_eps: now.employer_eps, admin: now.admin, edli: now.edli },
      employer_monthly, employer_yearly: employer_monthly * 12,
    },
    with_ceiling: { ceiling: ceilingTo, employer_monthly: next_monthly, employer_yearly: next_monthly * 12, difference_monthly: next_monthly - employer_monthly },
    assumptions: [
      `Published EPF scheme rates as of ${RATES_AS_OF}: employee 12%, employer 12% (EPS 8.33%), admin 0.5%, EDLI 0.5%`,
      `PF wages (basic + DA) taken as the band midpoint, ₹${band.midpoint.toLocaleString("en-IN")}`,
      "Every worker treated as PF-eligible; contributions capped at the wage ceiling",
    ],
    as_of: RATES_AS_OF,
    disclaimer: "Indicative estimate from published rates and sample assumptions, not a payroll run.",
    source: "published-rates",
  };
}

export async function fetchBands(signal?: AbortSignal): Promise<Band[]> {
  if (!PAYROLL_API) return BANDS;
  try {
    const res = await fetch(`${PAYROLL_API}/api/public/v1/pf-estimate/bands`, { signal });
    if (!res.ok) return BANDS;
    const json = await res.json();
    const bands = Array.isArray(json?.bands) ? json.bands : [];
    return bands.length ? bands.map((b: Band) => ({ id: String(b.id), label: String(b.label), midpoint: Number(b.midpoint ?? 0) })) : BANDS;
  } catch { return BANDS; }
}

export async function fetchEstimate(workers: number, bandId: string, signal?: AbortSignal): Promise<Estimate | EstimateError> {
  if (!PAYROLL_API) return FALLBACK ? localEstimate(workers, bandId) : "unavailable";
  try {
    const q = new URLSearchParams({ workers: String(workers), wage_band: bandId, ceiling_to: String(CEILING_NEXT) });
    const res = await fetch(`${PAYROLL_API}/api/public/v1/pf-estimate?${q}`, { signal });
    if (res.status === 429) return "rate_limited";
    if (res.status === 400) return "invalid";
    if (!res.ok) throw new Error(String(res.status));
    const json = await res.json();
    return { ...json, source: "payroll" } as Estimate;
  } catch (e) {
    if ((e as Error)?.name === "AbortError") throw e;
    return FALLBACK ? localEstimate(workers, bandId) : "unavailable";
  }
}

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

/* The plain-text version of a result, for WhatsApp and email. */
export function estimateText(e: Estimate, bandLabel: string) {
  const w = e.inputs.workers;
  const lines = [
    `PF estimate from vovix.in/payroll`,
    `${w} workers, PF wages ${bandLabel}`,
    `Employer PF cost today (ceiling ${inr(e.current.ceiling)}): ${inr(e.current.employer_monthly)}/month, ${inr(e.current.employer_yearly)}/year`,
    `If the ceiling moves to ${inr(e.with_ceiling.ceiling)}: ${inr(e.with_ceiling.employer_monthly)}/month (${e.with_ceiling.difference_monthly >= 0 ? "+" : ""}${inr(e.with_ceiling.difference_monthly)}/month)`,
    `Per worker today: employee ${inr(e.current.per_worker.employee_pf)}, employer ${inr(e.current.per_worker.employer_epf + e.current.per_worker.employer_eps + e.current.per_worker.admin + e.current.per_worker.edli)}`,
    e.disclaimer,
  ];
  return lines.join("\n");
}
