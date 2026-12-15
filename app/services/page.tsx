import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell, PageIntro, SectionHead } from "@/components/site/blocks";
import { Btn, Container, Eyebrow } from "@/components/site/primitives";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Engineering services — workflow automation, document intelligence and integration",
  description:
    "Seven VOVIX engineering services: workflow automation, document intelligence, data engineering, systems integration, web data monitoring, custom software and white-label engineering.",
  alternates: { canonical: "/services" },
};

const itemsLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: SERVICES.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: `https://www.vovix.in/services/${s.slug}` })),
};

export default function ServicesDirectory() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemsLd) }} />
      <PageIntro
        eyebrow="Engineering services"
        title="We build the work between systems."
        lead="Workflow automation, AI document processing and connected data systems, scoped around the work your team actually does."
        photo="v11-team-planning" photoPosition="50% 40%"
      />
      <section aria-labelledby="directory" className="bg-vx-white">
        <Container className="pb-[70px] pt-9 lg:pb-[110px] lg:pt-[57px]">
          <SectionHead eyebrow="Find the work you need done" title="Seven ways we can help." id="directory" />
          <ol className="mt-[26px] lg:mt-[45px]">
            {SERVICES.map((s, i) => (
              /* id keeps the pre-v11 anchors (/services#workflow, #ai-docs …) working */
              <li key={s.slug} id={s.anchor} className="scroll-mt-6 border-t border-vx-line">
                <div className="grid grid-cols-[33px_1fr] gap-y-3 pb-5 pt-[18px] lg:grid-cols-[86px_489px_1fr_132px] lg:items-start lg:gap-x-[22px] lg:pb-[19px] lg:pt-3">
                  <Eyebrow as="span" className="lg:pt-[6px]">{String(i + 1).padStart(2, "0")}</Eyebrow>
                  <h3 className="-mt-1.5 font-display text-[23px] font-bold leading-[28px] tracking-[-0.036em] text-vx-ink lg:mt-0 lg:text-[34px] lg:leading-[38px] lg:tracking-[-0.024em]">
                    <Link href={`/services/${s.slug}`} className="rounded-[3px] hover:text-vx-violet">{s.title}</Link>
                  </h3>
                  <p className="col-start-2 text-[14px] leading-[21px] text-vx-subdued lg:col-start-3 lg:max-w-[480px] lg:pt-[7px] lg:text-[17px] lg:leading-[24px]">{s.problem}</p>
                  <div className="col-start-2 pt-1 lg:col-start-4 lg:pt-[13px]">
                    <Btn href={`/services/${s.slug}`} variant="outline" size="sm" className="w-[132px] !text-[11px] !leading-[18px]">
                      View service<span className="sr-only">: {s.title}</span>
                    </Btn>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </SiteShell>
  );
}
