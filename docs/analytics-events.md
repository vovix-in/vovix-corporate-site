# Analytics events and the cross-product journey

One GA4 property is shared by vovix.in and the product apps (payroll.vovix.in,
Connect), so a visitor who starts on the corporate site and signs up inside a
product is counted as one journey. This page is the contract between the
repos. The event names follow the PLG spec's "Events to track" table.

## Events

| Event | Fired by | When | Params |
|---|---|---|---|
| `page_viewed` | site | every page load | `page`, `source`, `ref`, `lang` |
| `router_selected` | site | a "What do you run?" tile is picked | `choice` |
| `tryit_started` | site | a try-it begins (today: PF estimate, Connect demo agent, pricing calculator, scope builder) | `product`, `tryit` |
| `tryit_result_viewed` | site | first result shown, the site's aha | `product`, `tryit`, `seconds_since_landing` |
| `result_sent` | site | "Send me this" completed | `product`, `channel` (`whatsapp` or `email`) |
| `product_signup_clicked` | site | a link with `data-signup` is clicked | `product`, `ref`, `place` |
| `whatsapp_clicked` | site | any `wa.me` or `whatsapp.com` link | `page`, `place` |
| `case_viewed` | site | a customer story (`/customers/[slug]`) opened | `case` (slug) |
| `case_cta_clicked` | site | "Book a call" on a customer story | `case`, `place` (`case_hero`, `case_footer`) |
| `ref_visit` | site | first page of a visit that carried `?ref=` | `ref`, `ref_source` |
| `crosssell_shown`, `crosssell_clicked` | product | cross-sell block inside Payroll or Connect | `from_product`, `to_product` |
| `cta_click` | site | any primary or secondary CTA | `place`, `label`, `href` |
| `lead_submit` | site | contact form submitted | `topic`, `outcome` (`sent` only after /api/contact confirms; `failed` when it did not — the visitor's text is kept and a mail-app draft is offered) |
| `product_visit` | site | "Visit VOVIX Payroll / Connect" on /payroll or /connect (v11) | `place` (`payroll_page`, `connect_page`) |
| `email_click` | site | "Email VOVIX" on /contact (v11) | `place` |
| `payroll_stage_view` | site | a /payroll stage scrolls into view | `stage`, `index` |
| `scheduler_open` | site | the booking embed becomes visible | `place` |

Site events are declared in `lib/analytics.ts` (`EventName`) and sent with
`track()`. Nothing is sent before the visitor allows analytics; every event
is still pushed to `window.dataLayer`, so a tag manager added later sees it.

Suggested GA4 key events: `lead_submit`, `result_sent`, `product_signup_clicked`.

## Ref codes

A ref code names where a visitor came from. The prefix is the source, so it is
never guessed:

| Prefix | Source | Example |
|---|---|---|
| `cs-` | "Website by Vovix" footer on a client site | `cs-saravana-tiles` |
| `pr-` | credit link inside a Vovix product | `pr-payroll`, `pr-connect` |
| `rf-` | a customer's referral link | `rf-k7m2q` |

The code arrives as `?ref=` on any vovix.in URL, is kept in the browser
(`localStorage` key `vx_ref`), and is reported as `ref` on later events.
Codes are limited to letters, digits, `.`, `_` and `-`, 64 characters.

## Hand-off into a product

Any link into a product carries `data-signup="<product>"`, for example
`<Button href="https://payroll.vovix.in/start" signup="payroll">`. On click the
site appends the journey and fires `product_signup_clicked`:

```
https://payroll.vovix.in/start?src=vovix.in&ref=cs-saravana-tiles&vid=7f3c…
```

| Param | Meaning |
|---|---|
| `src` | always `vovix.in` |
| `ref` | the ref code above, if the visitor had one |
| `vid` | random visitor id, present only if the visitor allowed analytics on vovix.in |

### What the product app does

1. Read `src`, `ref` and `vid` on arrival and keep them for the session.
2. Send `sign_up` (GA4's own name) with `ref`, `src` and `vid` as params, from
   the same GA4 property. Set `user_id` only if the product has its own
   consent for it; `vid` on its own is enough to stitch the journey in
   explorations.
3. Store `ref` on the account record, so referral and client-credit
   rewards can be worked out later.
4. Send `crosssell_shown` and `crosssell_clicked` with `from_product` and
   `to_product` when showing the other product; link to the vovix.in try-it
   with `?ref=pr-<from_product>`.

GA4 treats `vovix.in` and its subdomains as one site by default (the `_ga`
cookie is set on `.vovix.in`), so no cross-domain linker is needed for
`payroll.vovix.in`. A product on another domain needs the linker and the
domain added to the GA4 property's cross-domain list.

## Time to aha

`seconds_since_landing` counts from the first page of the visit
(`sessionStorage` key `vx_t0`). The spec's target is a first try-it result
under 60 seconds.

## Privacy

Consent is a single choice in the banner (`localStorage` key `vx_consent`);
Global Privacy Control counts as a refusal. The visitor id (`vx_vid`) is
created only after consent and removed when consent is withdrawn. IPs are
anonymised and no advertising storage is enabled. The privacy page says all
of this in the visitor's terms.
