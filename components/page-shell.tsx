import type { ReactNode } from "react";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { Navbar } from "./nav";
import { Footer } from "./footer";
import { Photo, type PhotoName } from "./photo";
import { SubNav } from "./sub-nav";

/* PageShell — v10.
   Light, compact page headers in the manner of an enterprise IT site:
   white and pale-grey surfaces, a restrained type scale, one photo at
   most. Each kind of page still gets its own composition via `variant`:

     split      product pages — text left, framed photo right, a white
                card of highlights over the photo's corner.
     index      services, platform — headline beside a numbered
                "On this page" list.
     editorial  company pages — text left, photo right, a strip of
                company facts underneath.
     compact    utility pages — text left, a custom `aside` right
                (pricing, contact, legal, product index).

   Every variant carries breadcrumbs (with BreadcrumbList JSON-LD), and
   `sections` adds a sticky in-page nav with scroll-spy (components/sub-nav).
   Wrap a word or two of the title in <em className="serif-green"> to set
   it in the brand green.                                               */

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

const H1 = "rise text-balance font-bold leading-[1.12] tracking-[-0.025em] text-ink [animation-delay:.06s]";
const H1_SIZE = "text-[clamp(30px,3.4vw,46px)]";
const LEAD = "rise mt-5 max-w-[60ch] text-pretty text-[17px] leading-[1.65] text-ink-secondary [animation-delay:.12s]";
const ACTIONS = "rise mt-8 flex flex-wrap gap-3 [animation-delay:.18s]";

function HeroFrame({ children, trail }: { children: ReactNode; trail: Crumb[] }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-[linear-gradient(180deg,#F4F7F9_0%,#FFFFFF_100%)]">
      <div aria-hidden className="dotfield absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(9,165,76,0.08),transparent_70%)]" />
      <div className="shell pb-14 pt-8 md:pb-20 md:pt-10">
        <Breadcrumbs crumbs={trail} dark={false} />
        <div className="mt-8 md:mt-10">{children}</div>
      </div>
    </section>
  );
}

function Text({ eyebrow, title, lead, actions }: Pick<Props, "eyebrow" | "title" | "lead" | "actions">) {
  return (
    <div>
      <Kicker dark={false}>{eyebrow}</Kicker>
      <h1 className={`${H1} ${H1_SIZE} mt-4 max-w-[22ch]`}>{title}</h1>
      {lead && <p className={LEAD}>{lead}</p>}
      {actions && <div className={ACTIONS}>{actions}</div>}
    </div>
  );
}

function Framed({ photo, children }: { photo: PhotoName; children?: ReactNode }) {
  return (
    <div className="rise relative [animation-delay:.14s]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] border border-line shadow-lifted">
        <Photo name={photo} priority sizes="(min-width: 1024px) 44vw, 100vw" />
      </div>
      {children}
    </div>
  );
}

export function PageShell({
  eyebrow, title, lead, children, actions, photo, variant, crumbs, highlights, index, facts, aside, sections, footerCta = true,
}: Props) {
  const v: Variant = variant ?? (photo ? "split" : "compact");
  const trail: Crumb[] = crumbs ?? [["Home", "/"], [eyebrow.split(" · ")[0]]];
  const text = <Text eyebrow={eyebrow} title={title} lead={lead} actions={actions} />;

  let body: ReactNode;
  if (v === "split") {
    body = (
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {text}
        {aside ?? (photo && (
          <Framed photo={photo}>
            {highlights && highlights.length > 0 && (
              <ul className="relative -mt-10 ml-4 mr-4 rounded-card border border-line bg-white p-4 shadow-lifted sm:absolute sm:-bottom-8 sm:-left-8 sm:m-0 sm:w-[330px]">
                {highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 py-1 text-[13.5px] font-medium leading-snug text-ink">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-wash text-brand-ink"><Check size={11} strokeWidth={3} aria-hidden /></span>{h}
                  </li>
                ))}
              </ul>
            )}
          </Framed>
        ))}
      </div>
    );
  } else if (v === "index") {
    body = (
      <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        {text}
        {index && (
          <nav aria-label="On this page" className="rise self-start rounded-card border border-line bg-white p-5 shadow-raised [animation-delay:.16s]">
            <p className="eyebrow mb-2 px-1">On this page</p>
            <ol className="divide-y divide-line">
              {index.map((e, i) => (
                <li key={e.href}>
                  <a href={e.href} className="group flex items-center gap-3 px-1 py-2.5">
                    <span className="tnum flex h-7 w-7 shrink-0 items-center justify-center rounded-control bg-ground-sub text-[12px] font-semibold text-ink-secondary transition-colors group-hover:bg-brand-wash group-hover:text-brand-ink">{i + 1}</span>
                    <span className="flex-1">
                      <span className="block text-[14.5px] font-semibold text-ink group-hover:text-brand-ink">{e.label}</span>
                      {e.desc && <span className="block text-[12.5px] text-ink-muted">{e.desc}</span>}
                    </span>
                    <ArrowRight size={14} aria-hidden className="text-ink-muted opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>
    );
  } else if (v === "editorial") {
    body = (
      <>
        <div className={`grid items-center gap-12 ${photo ? "lg:grid-cols-[1.05fr_0.95fr] lg:gap-16" : ""}`}>
          {text}
          {photo && <Framed photo={photo} />}
        </div>
        {facts && (
          <dl className="rise mt-12 grid grid-cols-2 overflow-hidden rounded-card border border-line bg-white shadow-raised md:grid-cols-4 [animation-delay:.2s]">
            {facts.map(([k, val], i) => (
              <div key={k} className={`px-5 py-4 ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-muted">{k}</dt>
                <dd className="mt-1 text-[16px] font-semibold text-ink">{val}</dd>
              </div>
            ))}
          </dl>
        )}
      </>
    );
  } else {
    body = (
      <div className={`grid gap-10 ${aside ? "lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-16" : ""}`}>
        {text}
        {aside && <div className="rise [animation-delay:.16s]">{aside}</div>}
      </div>
    );
  }

  const hero = <HeroFrame trail={trail}>{body}</HeroFrame>;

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
