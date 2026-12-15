import type { ReactNode } from "react";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { Navbar } from "./nav";
import { Footer } from "./footer";
import { Photo, type PhotoName } from "./photo";
import { SubNav } from "./sub-nav";

/* PageShell — v9.
   v8 gave every inner page the same header: photo, dark wash, eyebrow,
   H1, lead. v9 gives each kind of page its own shape, chosen with
   `variant`:

     split      product pages — text left, a framed photo right with a
                glass card of highlights floating over it (dark aurora).
     index      services, platform — an oversized headline beside a
                numbered table of contents, then a wide photo band.
     editorial  company pages — centred display type, then a full-width
                photo that settles into place on scroll, with a facts bar.
     compact    utility pages — light, two columns, a custom `aside`
                (pricing, contact, legal, product index).

   Every variant carries breadcrumbs (with BreadcrumbList JSON-LD), and
   `sections` adds a sticky in-page nav with scroll-spy (components/sub-nav).
   Titles accept nodes: wrap one or two words in <em className="serif-green">
   for the editorial serif accent.                                       */

export type Crumb = [label: string, href?: string];
type Variant = "split" | "index" | "editorial" | "compact";
type IndexEntry = { label: string; href: string; desc?: string };

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children: ReactNode;
  actions?: ReactNode;
  photo?: PhotoName;
  variant?: Variant;
  crumbs?: Crumb[];
  /** split: short lines shown in a glass card over the photo. */
  highlights?: string[];
  /** index: the numbered contents list beside the headline. */
  index?: IndexEntry[];
  /** editorial: a facts bar over the bottom of the photo. */
  facts?: [k: string, v: string][];
  /** compact / split: replaces the default right column. */
  aside?: ReactNode;
  /** Sticky in-page nav: [label, section id]. */
  sections?: [label: string, id: string][];
  /** Off where the page already ends on its own call to action. */
  footerCta?: boolean;
};

const SITE = "https://www.vovix.in";

function Breadcrumbs({ crumbs, dark }: { crumbs: Crumb[]; dark: boolean }) {
  const ld = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, ...(href ? { item: `${SITE}${href}` } : {}) })),
  };
  return (
    <nav aria-label="Breadcrumb" className="rise">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ol className={`flex flex-wrap items-center gap-1 text-[13px] ${dark ? "text-white/60" : "text-ink-muted"}`}>
        {crumbs.map(([l, h], i) => (
          <li key={l} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={13} aria-hidden className="opacity-60" />}
            {h && i < crumbs.length - 1
              ? <a href={h} className={`rounded px-1 py-0.5 transition-colors ${dark ? "hover:text-white" : "hover:text-ink"}`}>{l}</a>
              : <span aria-current="page" className={`px-1 py-0.5 font-medium ${dark ? "text-white/90" : "text-ink"}`}>{l}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Kicker({ children, dark }: { children: ReactNode; dark: boolean }) {
  return <p className={`rise ${dark ? "kicker-dark" : "kicker"}`}><span className="kicker-dot" aria-hidden />{children}</p>;
}

const H1 = "rise text-balance font-semibold leading-[1.02] tracking-[-0.04em] [animation-delay:.06s]";

export function PageShell({
  eyebrow, title, lead, children, actions, photo, variant, crumbs, highlights, index, facts, aside, sections, footerCta = true,
}: Props) {
  const v: Variant = variant ?? (photo ? "split" : "compact");
  const trail: Crumb[] = crumbs ?? [["Home", "/"], [eyebrow.split(" · ")[0]]];
  const dark = v === "split";

  let hero: ReactNode;

  if (v === "split") {
    hero = (
      <section className="on-dark aurora-dark relative isolate overflow-hidden text-white">
        <div aria-hidden className="gridfield-dark absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_70%)]" />
        <div className="shell relative grid items-center gap-12 pb-16 pt-[calc(var(--nav-h)+40px)] md:pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-[calc(var(--nav-h)+56px)]">
          <div>
            <Breadcrumbs crumbs={trail} dark />
            <div className="mt-8"><Kicker dark>{eyebrow}</Kicker></div>
            <h1 className={`${H1} mt-5 max-w-[18ch] text-[clamp(38px,5.4vw,68px)]`}>{title}</h1>
            {lead && <p className="rise mt-6 max-w-[56ch] text-pretty text-lead font-normal text-white/75 [animation-delay:.12s]">{lead}</p>}
            {actions && <div className="rise mt-9 flex flex-wrap gap-3 [animation-delay:.18s]">{actions}</div>}
          </div>
          {aside ?? (photo && (
            <div className="rise relative [animation-delay:.14s]">
              <div aria-hidden className="absolute -inset-6 -z-10 rounded-[40px] bg-[radial-gradient(closest-side,rgba(9,165,76,0.35),transparent)] blur-2xl" />
              <div className="relative aspect-[4/3.2] overflow-hidden rounded-[28px] ring-1 ring-white/15 shadow-floating">
                <Photo name={photo} priority sizes="(min-width: 1024px) 46vw, 100vw" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent" />
              </div>
              {highlights && highlights.length > 0 && (
                <ul className="glass absolute -bottom-6 left-4 right-4 rounded-card border border-white/70 p-4 text-ink shadow-floating sm:left-auto sm:right-[-12px] sm:w-[320px] lg:-left-10 lg:right-auto">
                  {highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 py-1 text-[13.5px] font-medium leading-snug">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-fill text-navy"><Check size={11} strokeWidth={3} aria-hidden /></span>{h}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>
    );
  } else if (v === "index") {
    hero = (
      <section className="aurora-light relative isolate overflow-hidden border-b border-line">
        <div aria-hidden className="dotfield absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_80%_0%,black,transparent_70%)]" />
        <div className="shell pt-[calc(var(--nav-h)+40px)] lg:pt-[calc(var(--nav-h)+56px)]">
          <Breadcrumbs crumbs={trail} dark={false} />
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
            <div>
              <Kicker dark={false}>{eyebrow}</Kicker>
              <h1 className={`${H1} mt-5 text-[clamp(40px,6.2vw,84px)] text-ink`}>{title}</h1>
              {lead && <p className="rise mt-7 max-w-[60ch] text-pretty text-lead font-normal text-ink-secondary [animation-delay:.12s]">{lead}</p>}
              {actions && <div className="rise mt-9 flex flex-wrap gap-3 [animation-delay:.18s]">{actions}</div>}
            </div>
            {index && (
              <nav aria-label="On this page" className="rise self-end [animation-delay:.16s]">
                <p className="eyebrow mb-3">On this page</p>
                <ol className="divide-y divide-line border-y border-line">
                  {index.map((e, i) => (
                    <li key={e.href}>
                      <a href={e.href} className="group flex items-baseline gap-4 py-3 transition-colors hover:text-brand-ink">
                        <span className="tnum font-mono text-[11px] font-semibold text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                        <span className="flex-1">
                          <span className="block text-[15px] font-semibold text-ink group-hover:text-brand-ink">{e.label}</span>
                          {e.desc && <span className="block text-[12.5px] text-ink-muted">{e.desc}</span>}
                        </span>
                        <ArrowRight size={15} aria-hidden className="-translate-x-1 self-center text-ink-muted opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </div>
          {photo && (
            <div className="media-settle relative mt-14 aspect-[16/7] overflow-hidden rounded-t-[28px] md:mt-20 md:aspect-[16/5.5]">
              <Photo name={photo} priority sizes="(min-width: 1200px) 1200px, 100vw" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-navy/40 via-transparent to-transparent" />
            </div>
          )}
          {!photo && <div className="h-16 md:h-24" />}
        </div>
      </section>
    );
  } else if (v === "editorial") {
    hero = (
      <section className="aurora-light relative isolate overflow-hidden">
        <div className="shell pt-[calc(var(--nav-h)+40px)] lg:pt-[calc(var(--nav-h)+56px)]">
          <Breadcrumbs crumbs={trail} dark={false} />
          <div className="mx-auto mt-10 max-w-[980px] text-center md:mt-14">
            <Kicker dark={false}>{eyebrow}</Kicker>
            <h1 className={`${H1} mx-auto mt-6 text-[clamp(42px,7vw,96px)] text-ink`}>{title}</h1>
            {lead && <p className="rise mx-auto mt-7 max-w-[62ch] text-pretty text-lead font-normal text-ink-secondary [animation-delay:.12s]">{lead}</p>}
            {actions && <div className="rise mt-9 flex flex-wrap justify-center gap-3 [animation-delay:.18s]">{actions}</div>}
          </div>
        </div>
        {photo ? (
          <div className="shell mt-14 md:mt-20">
            <div className="media-settle on-dark relative aspect-[4/3] overflow-hidden rounded-[28px] text-white sm:aspect-[16/8] md:aspect-[16/6.5]">
              <Photo name={photo} priority sizes="(min-width: 1200px) 1200px, 100vw" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/10 to-transparent" />
              {facts && (
                <dl className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-white/15 md:inset-x-5 md:bottom-5 md:grid-cols-4">
                  {facts.map(([k, val]) => (
                    <div key={k} className="glass-dark px-4 py-3 md:px-5 md:py-4">
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/60">{k}</dt>
                      <dd className="mt-1 text-[15px] font-semibold md:text-[17px]">{val}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        ) : <div className="h-14 md:h-20" />}
      </section>
    );
  } else {
    hero = (
      <section className="aurora-light relative isolate overflow-hidden border-b border-line">
        <div aria-hidden className="dotfield absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_80%_0%,black,transparent_70%)]" />
        <div className="shell pb-14 pt-[calc(var(--nav-h)+40px)] md:pb-20 lg:pt-[calc(var(--nav-h)+56px)]">
          <Breadcrumbs crumbs={trail} dark={false} />
          <div className={`mt-8 grid gap-10 ${aside ? "lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-16" : ""}`}>
            <div>
              <Kicker dark={false}>{eyebrow}</Kicker>
              <h1 className={`${H1} mt-5 max-w-[20ch] text-[clamp(36px,5vw,64px)] text-ink`}>{title}</h1>
              {lead && <p className="rise mt-6 max-w-[62ch] text-pretty text-lead font-normal text-ink-secondary [animation-delay:.12s]">{lead}</p>}
              {actions && <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:.18s]">{actions}</div>}
            </div>
            {aside && <div className="rise [animation-delay:.16s]">{aside}</div>}
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <Navbar />
      <main id="main">
        {hero}
        {sections && sections.length > 0 && <SubNav items={sections} />}
        {children}
      </main>
      <Footer cta={footerCta} />
    </>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-[70ch] [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:scroll-mt-32 [&_h2]:text-[21px] [&_h2]:font-semibold [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_li]:mb-2 [&_li]:text-[15px] [&_li]:text-ink-secondary [&_p]:mb-4 [&_p]:text-[15px] [&_p]:leading-relaxed [&_p]:text-ink-secondary [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-5">{children}</div>;
}

/* Right column of the legal pages: when it changed, and the sibling document. */
export function LegalAside({ updated, other }: { updated: string; other: [label: string, href: string] }) {
  return (
    <div className="rounded-panel border border-line bg-white/80 p-6 shadow-raised backdrop-blur">
      <p className="eyebrow">Last updated</p>
      <p className="mt-1 text-[17px] font-semibold text-ink">{updated}</p>
      <div className="my-5 h-px bg-line" />
      <p className="text-small text-ink-secondary">Questions about this page? Write to <a href="mailto:admin@vovix.in" className="font-semibold text-brand-ink hover:underline">admin@vovix.in</a>.</p>
      <a href={other[1]} className="mt-4 inline-flex items-center gap-1.5 text-small font-semibold text-ink hover:text-brand-ink">Read the {other[0]} <ArrowRight size={14} aria-hidden /></a>
    </div>
  );
}
