import type { ReactNode } from "react";
import { Navbar } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Photo, type PhotoName } from "@/components/photo";
import { ProjectInvitation } from "./invitation";
import { Container, Eyebrow } from "./primitives";

/* Page building blocks shared by the v11 pages. Geometry follows the Figma
   frames: 1440 desktop (56 px margins) and 390 mobile (20 px margins). */

/* Header, main, closing project invitation and corporate footer. */
export function SiteShell({ children, invitation = true }: { children: ReactNode; invitation?: boolean }) {
  return (
    <>
      <Navbar />
      <main id="main">{children}</main>
      {invitation && <ProjectInvitation />}
      <Footer />
    </>
  );
}

export const h1Class = "font-display text-[clamp(44px,5.2vw,75px)] font-bold leading-[0.98] tracking-[-0.054em] text-vx-ink lg:leading-[76px]";
export const leadClass = "text-[15px] leading-[22px] text-vx-subdued sm:text-[17px] sm:leading-[26px] lg:text-[18px] lg:leading-[27px]";
export const h2Class = "font-display text-[clamp(38px,4.24vw,61px)] font-bold leading-[1.02] tracking-[-0.044em] text-vx-ink lg:leading-[65px]";

/* Page introduction: eyebrow, H1 and lead on the left, photograph on the
   right (desktop) or below (mobile). Without a photo the text runs wider. */
export function PageIntro({ eyebrow, title, lead, photo, photoPosition, photoAlt, children, wide = false }: {
  eyebrow: string; title: ReactNode; lead: ReactNode; photo?: PhotoName; photoPosition?: string; photoAlt?: string;
  children?: ReactNode; wide?: boolean;
}) {
  return (
    <section aria-labelledby="page-title" className="bg-vx-paper">
      <Container className={`grid gap-8 pb-8 pt-[31px] lg:pt-[42px] ${photo ? "lg:grid-cols-[minmax(0,730px)_544px] lg:justify-between lg:gap-10 lg:pb-[53px]" : "lg:pb-[48px]"}`}>
        <div className="lg:pt-[10px]">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 id="page-title" className={`mt-4 ${h1Class} ${wide || !photo ? "max-w-[1130px]" : "max-w-[730px]"} text-balance`}>{title}</h1>
          <p className={`mt-4 ${leadClass} ${wide || !photo ? "max-w-[790px]" : "max-w-[620px]"}`}>{lead}</p>
          {children}
        </div>
        {photo && (
          <div className="relative aspect-[350/216] overflow-hidden rounded-[7px] bg-vx-dark sm:aspect-[544/390] lg:mt-0 lg:h-[390px] lg:w-[544px]">
            <Photo name={photo} position={photoPosition} alt={photoAlt} priority sizes="(min-width: 1024px) 544px, 100vw" />
          </div>
        )}
      </Container>
    </section>
  );
}

/* Section heading: mono eyebrow then display H2. */
export function SectionHead({ eyebrow, title, id, tone = "label", dark = false, className = "", titleClass = h2Class }: {
  eyebrow: string; title: ReactNode; id: string; tone?: "label" | "blue" | "signal"; dark?: boolean; className?: string; titleClass?: string;
}) {
  return (
    <div className={className}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 id={id} className={`mt-[14px] ${titleClass} ${dark ? "!text-vx-cream" : ""}`}>{title}</h2>
    </div>
  );
}

/* Items under a 1 px rule, laid out in columns on desktop and stacked on
   mobile. `label` + `statement` is the service-stage style; `title` +
   `body` is the product, platform and company style. */
export type Item = { label?: string; title: string; body?: string };
export function RuledItems({ items, cols = 3, dark = false, labelTone = "blue", statement = false, className = "" }: {
  items: Item[]; cols?: 2 | 3; dark?: boolean; labelTone?: "blue" | "label" | "signal"; statement?: boolean; className?: string;
}) {
  const grid = cols === 3 ? "lg:grid-cols-3 lg:gap-x-[27px]" : "lg:grid-cols-2 lg:gap-x-[51px] lg:gap-y-[37px]";
  return (
    <ul className={`grid gap-y-6 lg:gap-y-0 ${grid} ${className}`}>
      {items.map((it) => (
        <li key={it.title} className={`border-t pt-3 ${dark ? "border-vx-darkrule" : "border-vx-line"} ${cols === 3 ? "lg:max-w-[420px]" : ""}`}>
          {it.label && <Eyebrow tone={labelTone}>{it.label}</Eyebrow>}
          {statement ? (
            <p className="mt-[13px] font-display text-[24px] font-bold leading-[28px] tracking-[-0.02em] text-vx-ink lg:max-w-[408px] lg:text-[31px] lg:leading-[36px] lg:tracking-[-0.016em]">{it.title}</p>
          ) : (
            <>
              <h3 className={`font-display text-[22px] font-bold leading-[26px] tracking-[-0.03em] lg:text-[28px] lg:leading-[34px] lg:tracking-[-0.025em] ${dark ? "text-vx-cream" : "text-vx-ink"} ${it.label ? "mt-2" : ""}`}>{it.title}</h3>
              {it.body && <p className={`mt-2 text-[14px] leading-[21px] lg:mt-[7px] lg:text-[16px] lg:leading-[23px] ${dark ? "text-vx-quiet" : "text-vx-subdued"}`}>{it.body}</p>}
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

/* Photo card with a bottom veil and a label + title set on the photo
   (homepage and product-directory product cards). */
export function PhotoCard({ photo, label, title, position, className = "", titleClass = "" }: {
  photo: PhotoName; label: string; title: string; position?: string; className?: string; titleClass?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-[7px] bg-vx-dark ${className}`}>
      <Photo name={photo} position={position} sizes="(min-width: 1024px) 660px, 100vw" alt="" />
      <div aria-hidden className="absolute inset-0" style={{ backgroundImage: "linear-gradient(180deg, rgba(25,25,34,0) 0%, rgba(25,25,34,0.2) 48%, rgba(25,25,34,0.98) 100%)" }} />
      <div className="absolute inset-x-[14px] bottom-[14px] lg:bottom-[9px]">
        <Eyebrow tone="signal">{label}</Eyebrow>
        <p className={`mt-[11px] font-display font-bold tracking-[-0.03em] text-vx-cream ${titleClass}`}>{title}</p>
      </div>
    </div>
  );
}
