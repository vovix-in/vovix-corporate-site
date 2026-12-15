/* Site-wide contact constants. WhatsApp is the secondary, human option on
   every page (the PLG spec); the number is the one Hari gave on 29 Nov 2026. */

export const WHATSAPP_NUMBER = "919710859794";          // international format, digits only
export const WHATSAPP_DISPLAY = "+91 97108 59794";

export const WHATSAPP_DEFAULT = "Hi Vovix, I run a ______ and would like to know what to try first.";

/* A wa.me link with a prefilled message. Clicks on it are tracked as
   whatsapp_clicked by the analytics layer; no handler needed.            */
export const whatsapp = (text: string = WHATSAPP_DEFAULT) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

/* Where "Book a payroll walkthrough" goes: the contact form on this site
   with the VOVIX Payroll topic preselected, which asks the same questions
   as the product's booking page (headcount, how payroll is done today).
   Visitors stay on vovix.in. Links carrying signup="payroll" still fire
   product_signup_clicked; the journey (src, ref, vid) is only appended
   when a link leaves this site.                                          */
export const PAYROLL_BOOK_URL = "/contact?topic=VOVIX+Payroll#form";

/* Where the Payroll try-it hands off: the shadow-payroll ("free check of
   last month's payroll") flow on payroll.vovix.in. Empty until the Payroll
   repo serves it; the card then sends visitors to the booking page
   instead, so there is never a dead link.                                 */
export const PAYROLL_SIGNUP_URL = process.env.NEXT_PUBLIC_PAYROLL_SIGNUP_URL ?? "";
export const PAYROLL_CHECK_FALLBACK = PAYROLL_BOOK_URL;

/* Where the Connect try-it hands off: the Connect sign-up that takes a
   business type and website link. Empty until the Connect repo serves it;
   the card then opens WhatsApp with the same details instead.            */
export const CONNECT_SIGNUP_URL = process.env.NEXT_PUBLIC_CONNECT_SIGNUP_URL ?? "";
