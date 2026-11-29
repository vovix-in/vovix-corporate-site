/* Analytics, consent and the visitor journey, in one place.

   Configuration is by public env vars, all optional:
     NEXT_PUBLIC_GA_ID         GA4 measurement id (G-XXXXXXX)
     NEXT_PUBLIC_CLARITY_ID    Microsoft Clarity project id
     NEXT_PUBLIC_SCHEDULER_URL Embeddable booking page (Google Calendar
                               appointment schedule, Cal.com, Calendly…)

   Nothing third-party loads until the visitor allows it in the consent
   banner. The choice is kept in localStorage, so it survives reloads but
   never leaves the browser. A Global Privacy Control signal counts as a
   "no" and the banner is not shown.

   track() is safe to call anywhere on the client: when GA4 is not loaded
   (no id, or consent withheld) the event is dropped after being pushed to
   window.dataLayer, so a tag manager added later still sees it.

   The journey helpers at the bottom carry a visit from vovix.in into a
   Vovix product (payroll.vovix.in, Connect) so it counts as one journey:
   the ref code that brought the visitor, where it came from, and a random
   visitor id that exists only once analytics consent is granted. The
   product apps read the same query parameters; see docs/analytics-events.md. */

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID ?? "";
export const SCHEDULER_URL = process.env.NEXT_PUBLIC_SCHEDULER_URL ?? "";
export const ANALYTICS_CONFIGURED = Boolean(GA_ID || CLARITY_ID);

export type Consent = "granted" | "denied";
const KEY = "vx_consent";
const EVENT = "vx-consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

export function readConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  // GPC is an explicit opt-out signal; honour it without asking.
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return "denied";
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch { return null; }
}

export function writeConsent(c: Consent) {
  try { localStorage.setItem(KEY, c); } catch { /* private mode: the choice lasts for this page only */ }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: c }));
}

export function onConsentChange(fn: (c: Consent) => void) {
  const h = (e: Event) => fn((e as CustomEvent<Consent>).detail);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}

/* ── Event vocabulary ──────────────────────────────────────────────────
   Keep names snake_case and stable: they become GA4 event names and,
   later, key events. The list follows the PLG spec's "Events to track"
   table; the ones marked (site) fire here, the ones marked (product) are
   sent by the product apps with the same names.                          */
export type EventName =
  | "page_viewed"             // (site) every page; params: page, source, ref, lang
  | "router_selected"         // (site) "What do you run?" tile picked; params: choice
  | "tryit_started"           // (site) a try-it begins; params: product, tryit
  | "tryit_result_viewed"     // (site) first result shown, the site's aha; params: product, tryit, seconds_since_landing
  | "result_sent"             // (site) "Send me this" completed; params: product, channel (whatsapp | email)
  | "product_signup_clicked"  // (site) hand-off to a product signup; params: product, ref
  | "whatsapp_clicked"        // (site) a WhatsApp link used; params: page, place
  | "case_viewed"             // (site) case study opened; params: case
  | "case_cta_clicked"        // (site) case study CTA; params: case
  | "ref_visit"               // (site) first page of a visit that carried a ref code; params: ref, ref_source
  | "crosssell_shown"         // (product) cross-sell block shown inside a product; params: from_product, to_product
  | "crosssell_clicked"       // (product) cross-sell link used; params: from_product, to_product
  | "cta_click"               // (site) any primary/secondary CTA; params: place, label, href
  | "lead_submit"             // (site) contact form submitted; params: topic, outcome
  | "payroll_stage_view"      // (site) a /payroll stage scrolled into view; params: stage
  | "scheduler_open";         // (site) the booking embed became visible; params: place

export function track(name: EventName, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined") return;
  (window.dataLayer ||= []).push({ event: name, ...params });
  window.gtag?.("event", name, params);
}

/* ── Journey: ref code, traffic source, visitor id, time to aha ─────── */

const REF_KEY = "vx_ref";   // localStorage: { ref, source, at }
const VID_KEY = "vx_vid";   // localStorage: random id, created only after consent
const T0_KEY = "vx_t0";     // sessionStorage: landing time of this visit

export type RefSource = "client_site" | "product" | "referral" | "other";

/* Ref codes carry their origin as a prefix so the source is never guessed:
     cs-<client>    "Website by Vovix" footer on a client site
     pr-<product>   credit link inside a Vovix product (payroll, connect)
     rf-<code>      a customer's referral link
   Anything else is kept verbatim and classed "other".                    */
export function refSourceOf(ref: string): RefSource {
  if (ref.startsWith("cs-")) return "client_site";
  if (ref.startsWith("pr-")) return "product";
  if (ref.startsWith("rf-")) return "referral";
  return "other";
}

export type Journey = { ref: string; refSource: RefSource | ""; source: string; secondsSinceLanding: number; newRef: boolean };

const clean = (s: string | null) => (s ?? "").replace(/[^\w.-]/g, "").slice(0, 64);

/* Call once per page load. Records a ref code from the URL, remembers the
   traffic source, stamps the landing time for time-to-aha, and reports
   whether this is the first page of a visit that carried a ref.          */
export function captureJourney(): Journey {
  const none: Journey = { ref: "", refSource: "", source: "direct", secondsSinceLanding: 0, newRef: false };
  if (typeof window === "undefined") return none;
  const q = new URLSearchParams(location.search);
  let referrerHost = "";
  try { referrerHost = document.referrer ? new URL(document.referrer).hostname : ""; } catch { /* opaque referrer */ }
  const external = referrerHost && referrerHost !== location.hostname ? referrerHost : "";
  const source = clean(q.get("utm_source")) || external || "direct";

  let newRef = false;
  const fromUrl = clean(q.get("ref"));
  if (fromUrl) {
    try { localStorage.setItem(REF_KEY, JSON.stringify({ ref: fromUrl, source, at: Date.now() })); } catch { /* private mode */ }
    newRef = true;
  }
  let ref = fromUrl;
  if (!ref) {
    try { ref = clean(JSON.parse(localStorage.getItem(REF_KEY) ?? "null")?.ref ?? ""); } catch { /* ignore */ }
  }

  let t0 = 0;
  try {
    t0 = Number(sessionStorage.getItem(T0_KEY)) || 0;
    if (!t0) { t0 = Date.now(); sessionStorage.setItem(T0_KEY, String(t0)); }
  } catch { t0 = Date.now(); }

  return { ref, refSource: ref ? refSourceOf(ref) : "", source, secondsSinceLanding: Math.round((Date.now() - t0) / 1000), newRef };
}

export function secondsSinceLanding(): number {
  try { const t0 = Number(sessionStorage.getItem(T0_KEY)); return t0 ? Math.round((Date.now() - t0) / 1000) : 0; } catch { return 0; }
}

/* The visitor id exists only while analytics consent is granted. It is a
   random value with no meaning outside this browser and the Vovix
   products that receive it in a signup link.                             */
export function visitorId(create = false): string {
  if (typeof window === "undefined") return "";
  try {
    const have = localStorage.getItem(VID_KEY);
    if (have) return have;
    if (!create || readConsent() !== "granted") return "";
    const id = crypto.randomUUID();
    localStorage.setItem(VID_KEY, id);
    return id;
  } catch { return ""; }
}

export function clearVisitorId() {
  try { localStorage.removeItem(VID_KEY); } catch { /* ignore */ }
}

/* Adds the journey to a product signup URL so the product can count the
   same visitor: ?src=vovix.in&ref=<code>&vid=<id>. Params already on the
   URL win; a product app reads src, ref and vid.                         */
export function withJourney(href: string): string {
  if (typeof window === "undefined") return href;
  try {
    const u = new URL(href, location.origin);
    const { ref } = captureJourney();
    if (!u.searchParams.has("src")) u.searchParams.set("src", "vovix.in");
    if (ref && !u.searchParams.has("ref")) u.searchParams.set("ref", ref);
    const vid = visitorId();
    if (vid && !u.searchParams.has("vid")) u.searchParams.set("vid", vid);
    return u.toString();
  } catch { return href; }
}
