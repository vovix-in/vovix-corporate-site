# PF ceiling calculator: a public estimate endpoint on payroll.vovix.in

Plan for the try-it on the vovix.in Payroll page. The PLG spec's rule is to
reuse Payroll's own calculation, never copy it, so the numbers live in the
Payroll repo and vovix.in only asks for them. This page is the brief for
both repos; nothing here is built yet.

## What the visitor sees

On /payroll: "How many workers? What do most of them earn?" Two inputs, one
result in under a minute: the employer's PF cost per month and per year for
that plant, and what changes if the statutory wage ceiling moves. Then the
investment ask, "Get a free check of last month's payroll", which hands off
to the shadow-payroll flow on payroll.vovix.in with the journey attached
(see analytics-events.md).

## Open question before building: what is the "extra PF" number?

The spec's aha row says the calculator "shows their extra PF per month".
Two readings, and the endpoint should serve both:

1. **Cost at today's rules**: employer PF (EPF + EPS), admin and EDLI
   charges for the headcount and wage band, per month and per year. The
   number a first-time owner has never seen added up.
2. **Impact of a ceiling change**: the same figure if the wage ceiling
   rises (the long-discussed move from ₹15,000 to ₹21,000), shown as the
   difference. This is the "labour-code changes" trigger from the visitor
   router.

Decision for Hari and the Payroll team: default to reading 1 with reading 2
as a toggle, or lead with the difference. The endpoint takes `ceiling_to`
either way.

## Endpoint (Payroll repo)

```
GET https://payroll.vovix.in/api/public/v1/pf-estimate
    ?workers=60&wage_band=12000-15000&ceiling_to=21000
```

Query parameters

| Param | Required | Meaning |
|---|---|---|
| `workers` | yes | 1 to 2000, integer |
| `wage_band` | yes | one of the bands the endpoint publishes (below) |
| `ceiling_to` | no | alternative wage ceiling in rupees; omitted means today's |

Response, JSON, all amounts in whole rupees per month unless named yearly

```json
{
  "inputs": { "workers": 60, "wage_band": "12000-15000", "band_midpoint": 13500 },
  "current": {
    "ceiling": 15000,
    "per_worker": { "employee_pf": 1620, "employer_epf": 495, "employer_eps": 1125, "admin": 68, "edli": 68 },
    "employer_monthly": 105360, "employer_yearly": 1264320
  },
  "with_ceiling": { "ceiling": 21000, "employer_monthly": 105360, "employer_yearly": 1264320, "difference_monthly": 0 },
  "assumptions": ["Rates as notified by EPFO on the as_of date", "Band midpoint used as the wage", "Every worker treated as PF-eligible"],
  "as_of": "2026-11-01",
  "disclaimer": "Indicative estimate from sample assumptions, not a payroll run."
}
```

Figures above are placeholders for shape only; the Payroll repo computes
them from its own rate table, which is the single source.

```
GET https://payroll.vovix.in/api/public/v1/pf-estimate/bands
→ { "bands": [ { "id": "under-12000", "label": "Under ₹12,000" }, { "id": "12000-15000", "label": "₹12,000 – ₹15,000" }, … ] }
```

The site reads the bands from here rather than hard-coding them, so a change
in Payroll reaches vovix.in without a deploy.

Behaviour

- No authentication. CORS allows `https://www.vovix.in` and `https://vovix.in`
  only (plus localhost in development).
- Rate limit by IP: 30 requests a minute, 300 a day, HTTP 429 with
  `Retry-After`. The spec's guardrail against demo abuse.
- `Cache-Control: public, max-age=3600`; responses depend only on the query.
- Validation errors return 400 with `{ "error": "workers_out_of_range" }`
  style codes, never stack traces.
- Logs count calls and bands, nothing about the caller beyond the IP used
  for the limit, and that is not kept past the window.
- Versioned under `/v1/`; a rate change is not a version change.

## Site side (this repo) — built 29 Nov 2026

`components/pf-estimate.tsx` on /payroll (#pf-estimate), with `lib/pf-estimate.ts`
as the client. Behaviour as planned below, with two additions:

- Until `NEXT_PUBLIC_PAYROLL_API` is set, or when the endpoint fails, the card
  estimates from the published EPF scheme rates in `lib/pf-estimate.ts`
  (`source: "published-rates"`), says so under "Assumptions", and never
  claims the number came from VOVIX Payroll. `FALLBACK = false` turns that
  off and shows "unavailable" instead. Once the endpoint is live the
  published-rates path should go, so the site has one source of numbers.
- The "extra PF" open question is answered by showing both: the cost today
  as the big number, and the ₹21,000-ceiling scenario as a difference line.
- The hand-off button uses `NEXT_PUBLIC_PAYROLL_SIGNUP_URL` with
  `signup="payroll"`; while empty it goes to the walkthrough form.
- "Send me this" offers WhatsApp (wa.me with the estimate prefilled) and
  email (contact API, mail-app fallback). Both fire `result_sent`.

Original plan:

- A client component on /payroll calls the endpoint on input change,
  debounced, and renders the result; the first result fires
  `tryit_started` and `tryit_result_viewed` with `seconds_since_landing`.
- If the endpoint is unreachable or returns 429, the card says the estimate
  is unavailable right now and keeps the "free payroll check" button, so the
  page still has a next step.
- The "Send me this result" step collects a phone number or email, posts it
  to the existing contact API with the estimate attached, and fires
  `result_sent` with `channel`.
- The hand-off button carries `signup="payroll"` so the journey is appended.
- Env var `NEXT_PUBLIC_PAYROLL_API` for the base URL, empty in development
  until the endpoint exists, in which case the card is hidden.

## Order of work

1. Payroll repo: confirm the "extra PF" reading, publish the bands and the
   estimate endpoint behind the rate limit, with a fixture test per band.
2. This repo: the calculator card, the send-me-this step, the hand-off.
3. Both: one end-to-end check from a cold visit with `?ref=cs-test` through
   to the shadow-payroll flow receiving `src`, `ref` and `vid`.
