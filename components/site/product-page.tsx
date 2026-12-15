import type { ReactNode } from "react";
import type { PhotoName } from "@/components/photo";
import { SiteShell, PageIntro, RuledItems } from "./blocks";
import { Btn, Container, Eyebrow } from "./primitives";

/* Product template — Figma "VOVIX Payroll" (2:7081 / 2:7134) and
   "VOVIX Connect" (2:7283 / 2:7336): introduction with photo, then the
   ice "What the product handles" walkthrough and its two actions. The
   published product terms sit under the actions so they stay on the page. */

export function ProductPage({ eyebrow, title, lead, photo, photoAlt, photoPosition, steps, visit, terms }: {
  eyebrow: string; title: ReactNode; lead: string; photo: PhotoName; photoAlt: string; photoPosition?: string;
  steps: { title: string; body: string }[];
  visit: { label: string; href: string; place: string };
  terms: ReactNode;
}) {
  return (
    <SiteShell>
      <PageIntro eyebrow={eyebrow} title={title} lead={lead} photo={photo} photoAlt={photoAlt} photoPosition={photoPosition} />
      <section aria-labelledby="handles-title" className="bg-vx-ice">
        <Container className="pb-10 pt-8 lg:pb-16 lg:pt-[52px]">
          <Eyebrow tone="blue">What the product handles</Eyebrow>
          <h2 id="handles-title" className="mt-[13px] font-display text-[42px] font-bold leading-[41px] tracking-[-0.055em] text-vx-ink lg:mt-[15px] lg:text-[69px] lg:leading-[73px] lg:tracking-[-0.033em]">
            See how the <br className="sm:hidden" />work moves.
          </h2>
          <RuledItems items={steps} className="mt-[38px] lg:mt-[41px]" />
          <div className="mt-[34px] flex flex-col items-start gap-1 sm:flex-row sm:items-start sm:gap-[72px] lg:mt-[39px]">
            <Btn href={visit.href} variant="dark" className="!h-[46px]" track="product_visit" place={visit.place}>{visit.label}</Btn>
            <Btn href="/products" variant="outline" size="sm" className="!h-[42px] !text-[11px] !leading-[18px]">Compare products</Btn>
          </div>
          <div className="mt-10 max-w-[860px] border-t border-vx-line pt-4 lg:mt-12">
            <Eyebrow tone="blue">Before you start</Eyebrow>
            <div className="mt-2 space-y-2 text-[13px] leading-[20px] text-vx-subdued lg:text-[14px] lg:leading-[21px]">{terms}</div>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
