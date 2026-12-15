import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell, PageIntro, SectionHead, RuledItems } from "@/components/site/blocks";
import { Btn, Container, Eyebrow } from "@/components/site/primitives";
import { SERVICES, serviceBySlug } from "@/lib/services";

/* Service detail template — Figma "Workflow automation" (2:5277 / 2:5337) and
   its five siblings: introduction, "From input to outcome." stages on ice,
   "Before we build" question, project invitation, footer. */

export const dynamicParams = false;
export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = serviceBySlug(params.slug);
  if (!s) return {};
  return { title: s.title, description: s.description, alternates: { canonical: `/services/${s.slug}` } };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = serviceBySlug(params.slug);
  if (!s) notFound();
  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.description,
    serviceType: s.title,
    provider: { "@id": "https://www.vovix.in/#organization" },
    url: `https://www.vovix.in/services/${s.slug}`,
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.vovix.in/" },
      { "@type": "ListItem", position: 2, name: "Engineering services", item: "https://www.vovix.in/services" },
      { "@type": "ListItem", position: 3, name: s.title, item: `https://www.vovix.in/services/${s.slug}` },
    ],
  };
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([ld, crumbs]) }} />
      <PageIntro eyebrow="Engineering service" title={s.title} lead={s.problem} photo={s.photo} photoPosition={s.photoPosition} />

      <section aria-labelledby="outcome" className="bg-vx-ice">
        <Container className="pb-[30px] pt-[30px] lg:pb-[31px] lg:pt-[48px]">
          <SectionHead eyebrow="What we would map together" tone="blue" title="From input to outcome." id="outcome" />
          <RuledItems statement className="mt-7 lg:mt-[50px]" items={[
            { label: "01 / Intake", title: s.stages[0] },
            { label: "02 / Engineering", title: s.stages[1] },
            { label: "03 / Delivery", title: s.stages[2] },
          ]} />
          <Btn href="/services" variant="outline" size="sm" className="mt-8 !text-[13px] !leading-[20px] lg:mt-6">All services</Btn>
        </Container>
      </section>

      <section aria-labelledby="question" className="bg-vx-paper">
        <Container className="pb-9 pt-[30px] lg:pb-[54px] lg:pt-[43px]">
          <Eyebrow>Before we build</Eyebrow>
          <h2 id="question" className="mt-[13px] max-w-[1100px] font-display text-[29px] font-bold leading-[33px] tracking-[-0.057em] text-vx-ink lg:text-[43px] lg:leading-[47px] lg:tracking-[-0.038em]">{s.question}</h2>
          <p className="mt-[14px] max-w-[850px] text-[14px] leading-[22px] text-vx-subdued lg:text-[17px] lg:leading-[26px]">{s.answer}</p>
        </Container>
      </section>
    </SiteShell>
  );
}
