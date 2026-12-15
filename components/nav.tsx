"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowRight, ChevronDown, Menu, X, Factory, MessageSquare, Search,
  Workflow, ScanText, Database, Plug, Radar, LayoutDashboard, Layers, MessageCircle,
} from "lucide-react";
import { Button, Logo } from "./ui";
import { Photo } from "./photo";
import { PAYROLL_BOOK_URL, whatsapp } from "@/lib/site";

/* Navigation — v9, the floating island.
   The bar is a detached pill that floats over each page's hero and turns
   to frosted glass once the page scrolls. It marks the section you are in,
   opens mega panels on hover intent or click, and carries the ⌘K search
   (components/command-palette.tsx). The header keeps a fixed footprint
   (--nav-h) and pulls the page up beneath it, so every hero pads by that
   height. It is named for View Transitions, so it holds still between
   pages while the content cross-fades.                                 */

export const PRODUCTS = [
  { name: "VOVIX Payroll", desc: "Managed payroll and statutory compliance for Tamil Nadu factories", href: "/payroll", icon: Factory, tag: "Payroll & compliance" },
  { name: "VOVIX Connect", desc: "Customer conversations answered on WhatsApp", href: "/connect", icon: MessageSquare, tag: "Customer conversations" },
];

const SERVICES = [
  { name: "Workflow automation", desc: "Approvals and reconciliation that run themselves", href: "/services#workflow", icon: Workflow },
  { name: "AI document intelligence", desc: "Invoices and statements read into data", href: "/services#ai-docs", icon: ScanText },
  { name: "Data engineering & pipelines", desc: "Ingest, reconcile and deliver", href: "/services#data", icon: Database },
  { name: "API & system integration", desc: "Systems kept in agreement", href: "/services#api", icon: Plug },
  { name: "Web data ingestion & monitoring", desc: "Change detection and alerts", href: "/services#ingest", icon: Radar },
  { name: "Custom software & internal tools", desc: "Dashboards your team owns", href: "/services#tools", icon: LayoutDashboard },
  { name: "White-label automation", desc: "Behind your brand, under NDA", href: "/services#white-label", icon: Layers },
];

const LINKS: [string, string][] = [["Pricing", "/payroll/pricing"], ["Platform", "/platform"], ["Company", "/about"]];
const PAYROLL = "/payroll";
const WALKTHROUGH = PAYROLL_BOOK_URL;
const isExt = (h: string) => /^https?:\/\//.test(h);
const ext = (h: string) => (isExt(h) ? { target: "_blank", rel: "noopener noreferrer" } : {});

type Menu = "products" | "services" | null;

/* Which top-level item the current page belongs to. */
function section(path: string): string {
  if (path.startsWith("/payroll/pricing")) return "/payroll/pricing";
  if (path.startsWith("/payroll")) return "/payroll";
  if (path.startsWith("/connect") || path.startsWith("/products")) return "products";
  if (path.startsWith("/services")) return "services";
  if (path.startsWith("/platform")) return "/platform";
  if (path.startsWith("/about") || path.startsWith("/customers")) return "/about";
  return "";
}

export function Navbar() {
  const path = usePathname() ?? "/";
  const here = section(path);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<Menu>(null);
  const [sheet, setSheet] = useState(false);
  const [mac, setMac] = useState(true);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const hoverT = useRef<ReturnType<typeof setTimeout>>();
  // Hover intent: a cursor merely passing over (or the page scrolling under it) shouldn't open a mega menu.
  const hoverOpen = (m: Menu) => { clearTimeout(hoverT.current); hoverT.current = setTimeout(() => setOpen(m), m ? 140 : 80); };

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!sheet) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sheetRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setSheet(false); toggleRef.current?.focus(); }
      if (e.key === "Tab" && sheetRef.current) {
        const f = Array.from(sheetRef.current.querySelectorAll<HTMLElement>("a,button"));
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); toggleRef.current?.focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); toggleRef.current?.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); };
  }, [sheet]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    const onClick = (e: MouseEvent) => { if (barRef.current && !barRef.current.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, [open]);

  const item = (on: boolean) =>
    `relative flex items-center gap-1 rounded-full px-3 py-2 text-[14.5px] font-medium transition-colors xl:px-3.5 ${on ? "text-ink" : "text-ink-secondary hover:text-ink"}`;
  const dot = <span aria-hidden className="absolute bottom-[3px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand-fill" />;

  const trigger = (id: Exclude<Menu, null>, label: string) => (
    <button
      className={`${item(open === id || here === id)} ${open === id ? "bg-ground-sub" : ""}`}
      aria-expanded={open === id} aria-controls={`mega-${id}`}
      onClick={() => { clearTimeout(hoverT.current); setOpen(open === id ? null : id); }} onMouseEnter={() => hoverOpen(id)} onMouseLeave={() => clearTimeout(hoverT.current)}
    >
      {label} <ChevronDown size={14} aria-hidden className={`transition-transform duration-200 ${open === id ? "rotate-180" : ""}`} />
      {here === id && dot}
    </button>
  );

  const link = (label: string, href: string, strong = false) => (
    <a key={href} href={href} onMouseEnter={() => hoverOpen(null)} aria-current={here === href ? "page" : undefined}
       className={`${item(here === href)} ${strong ? "font-semibold !text-ink" : ""}`}>
      {label}{here === href && dot}
    </a>
  );

  return (
    <>
      {/* Announcement — a real, current product fact, not a promo */}
      <div className="on-dark relative z-[51] bg-navy-deep text-white">
        <a href={PAYROLL} data-event="cta_click" data-place="announcement"
           className="shell flex items-center justify-center gap-3 py-2 text-[12.5px] sm:text-[13px]">
          <span className="rounded-full bg-brand-fill/15 px-2 py-px font-mono text-[10px] font-bold uppercase tracking-wider text-brand-fill ring-1 ring-brand-fill/30">New</span>
          <span className="truncate text-white/85">VOVIX Payroll runs your factory&rsquo;s payroll every month, with PF, ESI, PT, LWF and TDS proven</span>
          <span className="hidden shrink-0 font-semibold text-brand-fill sm:inline">Learn more →</span>
        </a>
      </div>

      <header className="pointer-events-none sticky top-0 z-50 -mb-[var(--nav-h)] h-[var(--nav-h)]">
        <div ref={barRef} onMouseLeave={() => hoverOpen(null)} className="shell pointer-events-auto relative pt-2.5 md:pt-3">
          <nav aria-label="Primary"
               className={`vt-nav flex h-[58px] items-center justify-between gap-4 rounded-full border pl-4 pr-2 transition-[background-color,box-shadow,border-color] duration-300 md:h-[64px] md:pl-5 ${
                 scrolled || open || sheet ? "glass border-line shadow-lifted" : "border-white/70 bg-white shadow-[0_8px_30px_rgba(4,27,37,0.12)]"
               }`}>
            <a href="/" className="flex shrink-0 items-center" aria-label="VOVIX home">
              <Logo height={34} className="md:hidden" priority />
              <Logo height={40} className="hidden md:block" priority />
            </a>

            <div className="hidden items-center lg:flex">
              {link("Payroll", PAYROLL, true)}
              {trigger("products", "Products")}
              {trigger("services", "Services")}
              {LINKS.map(([l, h]) => link(l, h))}
            </div>

            <div className="flex items-center gap-1.5 md:gap-2">
              <button data-palette aria-label="Search the site" aria-keyshortcuts="Meta+K Control+K"
                      className="flex h-10 items-center gap-2 rounded-full border border-line bg-white/60 px-3 text-[13px] text-ink-muted transition-colors hover:border-line-strong hover:text-ink">
                <Search size={15} aria-hidden />
                <kbd className="hidden whitespace-nowrap rounded border border-line bg-ground-sub px-1 font-mono text-[10px] xl:inline">{mac ? "⌘K" : "Ctrl K"}</kbd>
              </button>
              <a href="/contact" className="hidden whitespace-nowrap rounded-full px-3 py-2 text-[14px] font-medium text-ink-secondary hover:text-ink 2xl:inline">Discuss a project</a>
              <Button href={WALKTHROUGH} external={false} size="sm" className="hidden whitespace-nowrap !rounded-full !px-4 !py-2.5 lg:inline-flex" signup="payroll" place="nav">Book a walkthrough</Button>
              <button ref={toggleRef} className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white lg:hidden"
                      onClick={() => setSheet(!sheet)} aria-label={sheet ? "Close menu" : "Open menu"} aria-expanded={sheet} aria-controls="mobile-nav">
                {sheet ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </nav>

          {/* Mega panels (desktop) — float under the pill */}
          {open === "products" && (
            <div id="mega-products" className="menu-in absolute inset-x-4 top-full mt-2 overflow-hidden rounded-panel border border-line bg-white shadow-floating sm:inset-x-6 max-lg:hidden">
              <div className="grid grid-cols-[1fr_1fr_0.9fr]">
                {PRODUCTS.map((p, i) => (
                  <a key={p.name} href={p.href} {...ext(p.href)} className="spotlight group flex flex-col gap-4 border-r border-line p-6 transition-colors hover:bg-ground-sub/60">
                    <div className="relative aspect-[16/9] overflow-hidden rounded-card">
                      <Photo name={i === 0 ? "payroll-desk" : "connect-phone"} sizes="380px" className="transition-transform duration-700 group-hover:scale-105" />
                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">Early access</span>
                    </div>
                    <span>
                      <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand-ink">{p.tag}</span>
                      <span className="mt-1 flex items-center gap-1.5 text-[17px] font-semibold text-ink">{p.name}<ArrowRight size={15} className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden /></span>
                      <span className="mt-1 block text-small text-ink-muted">{p.desc}</span>
                    </span>
                  </a>
                ))}
                <div className="flex flex-col bg-ground-sub p-6">
                  <p className="eyebrow mb-4">Platform</p>
                  <ul className="space-y-1 text-[14.5px]">
                    {[["How the engine works", "/platform#engine"], ["Integrations", "/platform#works-with"], ["Security & data handling", "/platform#security"], ["Payroll pricing", "/payroll/pricing"], ["All products", "/products"]].map(([l, h]) => (
                      <li key={l}><a href={h} className="group flex items-center justify-between rounded-control px-2 py-2 font-medium text-ink-secondary hover:bg-white hover:text-ink">{l}<ArrowRight size={14} className="opacity-0 transition-opacity group-hover:opacity-100" aria-hidden /></a></li>
                    ))}
                  </ul>
                  <a href={whatsapp()} target="_blank" rel="noopener noreferrer" data-place="nav_mega" className="mt-auto flex items-center gap-2 pt-6 text-small font-semibold text-brand-ink hover:underline">
                    <MessageCircle size={15} aria-hidden /> Not sure which? Ask on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          )}
          {open === "services" && (
            <div id="mega-services" className="menu-in absolute inset-x-4 top-full mt-2 overflow-hidden rounded-panel border border-line bg-white shadow-floating sm:inset-x-6 max-lg:hidden">
              <div className="grid grid-cols-[2.1fr_1fr]">
                <div className="p-6">
                  <p className="eyebrow mb-3 px-2.5">Engineering services</p>
                  <div className="grid grid-cols-2 gap-1">
                    {SERVICES.map((s) => (
                      <a key={s.name} href={s.href} className="group flex items-start gap-3 rounded-card p-2.5 transition-colors hover:bg-ground-sub">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-brand-wash text-brand-ink transition-colors group-hover:bg-navy group-hover:text-brand-fill"><s.icon size={17} aria-hidden /></span>
                        <span>
                          <span className="block text-[14.5px] font-semibold text-ink">{s.name}</span>
                          <span className="block text-[12.5px] text-ink-muted">{s.desc}</span>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
                <div className="on-dark aurora-dark flex flex-col p-7 text-white">
                  <span className="kicker-dark self-start"><span className="kicker-dot" />How we engage</span>
                  <p className="mt-5 text-[19px] font-semibold leading-snug">A written scope first, <span className="serif-green text-[22px]">including</span> what we&rsquo;d advise you not to automate yet.</p>
                  <p className="mt-3 text-small text-ink-onspec">Direct, or white-label behind your brand under mutual NDA.</p>
                  <a href="/services#estimate" className="mt-auto inline-flex items-center gap-1.5 pt-6 text-small font-semibold text-brand-fill">Estimate a timeline <ArrowRight size={15} aria-hidden /></a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mobile sheet — full screen, under the pill */}
        <div id="mobile-nav" ref={sheetRef} hidden={!sheet}
             className="pointer-events-auto fixed inset-0 -z-10 overflow-y-auto bg-white pt-[calc(var(--nav-h)+48px)] lg:hidden">
          <div className="shell flex min-h-full flex-col pb-8">
            <p className="eyebrow mb-2 mt-4">Products</p>
            {PRODUCTS.map((p) => (
              <a key={p.name} href={p.href} onClick={() => setSheet(false)} {...ext(p.href)} className="slide-in flex items-center gap-3 border-b border-line py-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-card bg-brand-wash text-brand-ink"><p.icon size={19} aria-hidden /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[17px] font-semibold text-ink">{p.name}</span>
                  <span className="block text-[13px] text-ink-muted">{p.desc}</span>
                </span>
                <ArrowRight size={17} className="text-ink-muted" aria-hidden />
              </a>
            ))}
            <ul className="mt-4">
              {[["Services", "/services"], ...LINKS, ["Contact", "/contact"]].map(([l, h], i) => (
                <li key={l}>
                  <a href={h} onClick={() => setSheet(false)} style={{ animationDelay: `${0.03 * (i + 2)}s` }}
                     className="slide-in flex items-center justify-between py-3 text-[26px] font-semibold tracking-[-0.03em] text-ink">
                    {l}<ArrowRight size={20} className="text-ink-muted" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <Button href={WALKTHROUGH} external={false} size="lg" className="w-full" signup="payroll" place="nav_mobile">Book a payroll walkthrough</Button>
              <Button href="/contact" size="lg" variant="secondary" className="mt-3 w-full">Discuss a project</Button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

