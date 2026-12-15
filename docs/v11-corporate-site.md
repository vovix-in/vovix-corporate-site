# v11 corporate site — Figma "Porcelain and Violet"

Source: Figma file `e7o4X7YaeJi3PWNAtlxgdD`, page "Corporate website · Porcelain and Violet" (2:4132),
variables "VOVIX Corporate · Color", mode Porcelain / Violet.

## Routes

| Page | URL | Figma desktop / mobile |
|---|---|---|
| Homepage | `/` | 2:4485 / 2:4601 |
| Services directory | `/services` (old anchors `#workflow`, `#data`, `#api`, `#ingest`, `#tools`, `#white-label` still land on the matching row) | 2:4939 / 2:5026 |
| Workflow automation | `/services/workflow-automation` | 2:5277 / 2:5337 |
| Data engineering | `/services/data-engineering` | 2:5737 / 2:5797 |
| Systems integration | `/services/systems-integration` | 2:5967 / 2:6027 |
| Web data monitoring | `/services/web-data-monitoring` | 2:6197 / 2:6257 |
| Custom software | `/services/custom-software` | 2:6427 / 2:6487 |
| White-label engineering | `/services/white-label-engineering` | 2:6657 / 2:6717 |
| Product directory | `/products` (`#payroll`, `#connect`) | 2:6887 / 2:6938 |
| VOVIX Payroll | `/payroll` | 2:7081 / 2:7134 |
| VOVIX Connect | `/connect` | 2:7283 / 2:7336 |
| Platform | `/platform` | 2:7485 / 2:7556 |
| Company | `/about` (URL kept; nav label "Company") | 2:7759 / 2:7818 |
| Contact | `/contact` (`?topic=VOVIX+Payroll#form`, `?topic=VOVIX+Connect`) | 2:7985 / 2:8043 |

Kept as they were: `/payroll/pricing` (now also holds the PF estimate, `#pf-estimate`), `/customers`,
`/legal/privacy`, `/legal/terms`, the `.html` redirects and `/demo` rewrites in `next.config`.

## Where things live

- Tokens: `tailwind.config.ts` (`vx.*`), `app/globals.css`. Fonts: Space Grotesk, DM Sans, IBM Plex Mono via @fontsource (`app/layout.tsx`).
- Shared: `components/nav.tsx`, `components/footer.tsx`, `components/site/` (`primitives`, `blocks`, `invitation`, `invoice-walkthrough`, `product-page`, `enquiry-form`).
- Service copy: `lib/services.ts` (one entry per service page).
- Photos: `public/media/photos/v11-*`, registered in `components/photo.tsx`. Logo: `public/assets/site/vovix-lockup(-light).{png,webp}`, cut from the original lockup `public/assets/logo-vovix-lockup.png` (the logo the site used before v11); the light version recolours only the navy for the charcoal footer. Header 32/36/44 px tall, footer 52/56 px, as before.

## Deliberate differences from the Figma file

- The real VOVIX logo replaces the Figma "VOVIX" text wordmark (header and footer).
- The enquiry form is a real form: no "Use sample details", no simulated send. It posts to `/api/contact`,
  shows the confirmation only on a 200, keeps the visitor's text on failure and offers a mail-app draft.
  The workflow field is a textarea. Field-level errors are added under the Figma form-level message.
  Submit stays enabled after a validation error (a disabled button hides why it is disabled).
- `/api/contact` requires a name; the design asks only for an email, so the email's local part is sent as the name.
- Product pages carry a "Before you start" block with the published product terms (funds, DSC, portal uploads,
  advice, early access, demo data) and links to pricing and the walkthrough.
- Footer Privacy and Terms are same-tab internal links (Figma opens www.vovix.in URLs in a new tab).
- "Visit VOVIX Payroll / Connect" go to https://payroll.vovix.in and https://connect.vovix.in (not in Figma; verified live).

## v11.1 — document processing removed

VOVIX no longer offers document processing (the VOVIX Lens product was retired). So, against the Figma file:

- The Document intelligence service page (Figma 2:5507 / 2:5567) is not built; `/services/document-intelligence`
  redirects to `/services`, which lists six services.
- The homepage "Follow one invoice." walkthrough is "Follow one pay run.": the same layout and interaction, with a
  VOVIX Payroll month (attendance, overtime exception, owner approval, PF challan matched to the bank debit) and the
  factory-floor photo. Its button goes to `/payroll`.
- Hero, Company, services and site-wide metadata no longer mention document processing.
