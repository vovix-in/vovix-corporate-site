import { Mail, Phone, MapPin, MessageCircle, ArrowRight, ArrowUp, Search } from "lucide-react";
import { whatsapp, WHATSAPP_DISPLAY, PAYROLL_BOOK_URL } from "@/lib/site";
import { approvedCases } from "@/lib/case-studies";
import { Button, Logo } from "./ui";

/* Footer — v9. A closing call to action (off where the page already ends
   on one), the sitemap columns, the office with its map, the disclaimers,
   and the tagline set large as the page's last word.                    */

const COLS = [
  { h: "Products", links: [
    { l: "VOVIX Payroll", href: "/payroll" },
    { l: "Payroll pricing", href: "/payroll/pricing" },
    { l: "VOVIX Connect", href: "/connect" },
    { l: "All products", href: "/products" },
  ]},
  { h: "Services", links: [
    { l: "Workflow automation", href: "/services#workflow" },
    { l: "AI document intelligence", href: "/services#ai-docs" },
    { l: "Data pipelines", href: "/services#data" },
    { l: "API & system integration", href: "/services#api" },
    { l: "White-label engineering", href: "/services#white-label" },
  ]},
  { h: "Company", links: [
    { l: "About VOVIX", href: "/about" },
    ...(approvedCases().length > 0 ? [{ l: "Customer stories", href: "/customers" }] : []),
    { l: "Platform", href: "/platform" },
    { l: "Security", href: "/platform#security" },
    { l: "How we work", href: "/services#process" },
    { l: "Contact", href: "/contact" },
  ]},
];

const DISCLAIMERS = [
  ["Photography", "Photographs on this site are illustrative scene-setters generated for VOVIX. They do not depict VOVIX employees, clients or premises."],
  ["Engagements", "VOVIX builds software to automate tasks and support operational decisions. Site content is general and not bespoke professional, legal or tax advice unless separately agreed. Outcomes depend on your process, volume and adoption."],
  ["VOVIX Payroll", "Vovix prepares payroll and statutory workings from the data your business provides and does not hold or move funds. Amounts should be reviewed and approved by you before payment or filing. Statutory workings are not a substitute for advice from your auditor or labour consultant."],
];

const ext = (h: string) => (/^https?:\/\//.test(h) ? { target: "_blank", rel: "noopener noreferrer" } : {});

export function Footer({ cta = true }: { cta?: boolean }) {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ground-sub">
      {cta && (
        <div className="shell pt-16 md:pt-20">
          <div className="on-dark aurora-dark relative overflow-hidden rounded-[28px] px-6 py-10 text-white sm:px-10 md:px-14 md:py-14">
            <div aria-hidden className="gridfield-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
            <div className="relative grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <p className="kicker-dark"><span className="kicker-dot" aria-hidden />Not sure where to start?</p>
                <h2 className="mt-5 max-w-[20ch] text-balance text-[clamp(30px,4vw,48px)] font-semibold leading-[1.04] tracking-[-0.035em]">
                  Tell us what you run. We&rsquo;ll show you <em className="serif-green">what to try first.</em>
                </h2>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch xl:flex-row xl:justify-end">
                <Button href={whatsapp()} size="lg" place="footer_cta"><MessageCircle size={18} aria-hidden /> WhatsApp us</Button>
                <Button href={PAYROLL_BOOK_URL} external={false} size="lg" variant="onDark" signup="payroll" place="footer_cta">Book a walkthrough</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="shell pb-8 pt-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.1fr_0.9fr]">
          <div>
            <a href="/" aria-label="VOVIX home" className="inline-block"><Logo height={56} /></a>
            <p className="mt-4 max-w-[38ch] text-small text-ink-secondary">
              VOVIX Private Limited engineers intelligent automation, AI document processing and connected data systems — and runs two products of its own.
            </p>
            <ul className="mt-6 space-y-2.5 text-small">
              <li><a href="mailto:admin@vovix.in" className="inline-flex items-center gap-2 font-semibold text-ink hover:text-brand-ink"><Mail size={15} className="text-brand-ink" aria-hidden />admin@vovix.in</a></li>
              <li><a href="tel:+919080640562" className="inline-flex items-center gap-2 font-semibold text-ink hover:text-brand-ink"><Phone size={15} className="text-brand-ink" aria-hidden />+91 90806 40562</a></li>
              <li><a href={whatsapp()} target="_blank" rel="noopener noreferrer" data-place="footer" className="inline-flex items-center gap-2 font-semibold text-ink hover:text-brand-ink"><MessageCircle size={15} className="text-brand-ink" aria-hidden />WhatsApp {WHATSAPP_DISPLAY}</a></li>
            </ul>
            <button data-palette className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-[13px] font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink">
              <Search size={14} aria-hidden /> Search the site <kbd className="rounded border border-line px-1 font-mono text-[10px]">/</kbd>
            </button>
          </div>
          {COLS.map((c) => (
            <nav key={c.h} aria-label={c.h}>
              <p className="eyebrow mb-4">{c.h}</p>
              <ul className="space-y-2.5">
                {c.links.map((x) => (
                  <li key={x.l}>
                    <a href={x.href} {...ext(x.href)} className="group inline-flex items-center gap-1 text-small text-ink-secondary transition-colors hover:text-ink">
                      {x.l}<ArrowRight size={13} aria-hidden className="-translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Office — lazy Google Maps embed (no API key; loads only when scrolled near) */}
        <div className="mt-14 grid overflow-hidden rounded-panel border border-line bg-white md:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col justify-center gap-2 p-6 sm:p-8">
            <p className="eyebrow">Visit or write to us</p>
            <p className="text-[17px] font-semibold text-ink">VOVIX Private Limited</p>
            <p className="text-small text-ink-secondary">S. No 61/8a, Door No: S8, &lsquo;B&rsquo; Block, 2nd Floor, Thanigaivel Flats, Sirpi Nagar, Guduvancheri, Tamil Nadu 603202</p>
            <a href="https://www.google.com/maps/search/?api=1&query=Sirpi+Nagar+Guduvancheri+Tamil+Nadu+603202" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-small font-semibold text-brand-ink hover:underline">
              Open in Google Maps <MapPin size={14} aria-hidden />
            </a>
          </div>
          <iframe title="Map showing Guduvancheri, Tamil Nadu" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Sirpi+Nagar,+Guduvancheri,+Tamil+Nadu+603202&z=14&output=embed"
            className="h-[220px] w-full border-0 grayscale-[40%] md:h-full md:min-h-[220px]" />
        </div>

        <div className="mt-10 space-y-2.5 border-t border-line pt-8">
          {DISCLAIMERS.map(([t, body]) => (
            <p key={t} className="text-[12.5px] leading-relaxed text-ink-muted">
              <strong className="font-semibold text-ink-secondary">{t}:</strong> {body}
            </p>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-ink-muted">
          <p>© {new Date().getFullYear()} VOVIX Private Limited · Guduvancheri, Tamil Nadu, India</p>
          <div className="flex items-center gap-5">
            <a href="/legal/privacy" className="hover:text-ink">Privacy</a>
            <a href="/legal/terms" className="hover:text-ink">Terms</a>
            <a href="#main" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 font-semibold text-ink-secondary hover:text-ink">Back to top <ArrowUp size={13} aria-hidden /></a>
          </div>
        </div>
      </div>

      {/* The tagline, set as the page's last word. Decorative: the logo carries the same line. */}
      <p aria-hidden className="wordmark-outline pointer-events-none -mb-[0.22em] select-none whitespace-nowrap text-center text-[clamp(56px,12.5vw,190px)] font-extrabold leading-none tracking-[-0.05em]">
        Automate your alpha
      </p>
    </footer>
  );
}
