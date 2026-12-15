import type { Metadata } from "next";
import { SiteShell, PageIntro, SectionHead, RuledItems } from "@/components/site/blocks";
import { Btn, Container, Eyebrow } from "@/components/site/primitives";

/* /about — Company. Figma 2:7759 (desktop) / 2:7818 (mobile).
   The URL stays /about (nav label "Company", footer "About VOVIX"). */

export const metadata: Metadata = {
  title: "About VOVIX Private Limited — Engineering from Chennai",
  description: "VOVIX Private Limited builds workflow automation and connected data systems for businesses and technology partners, and runs VOVIX Payroll and VOVIX Connect, from Chennai.",
  alternates: { canonical: "/about" },
};

const ENGAGE = [
  { title: "Scope in writing", body: "Map the work, the systems it touches, and the first useful delivery." },
  { title: "Build against the real workflow", body: "Test the normal path and the situations that need a human decision." },
  { title: "Agree who operates it", body: "Set ownership for monitoring, review, and support when the workflow is running." },
];

export default function About() {
  return (
    <SiteShell>
      <PageIntro eyebrow="About VOVIX" title="Engineering from Chennai."
        lead="VOVIX Private Limited builds workflow automation and connected data systems for businesses and technology partners, and runs VOVIX Payroll and VOVIX Connect."
        photo="v11-team-planning" photoPosition="60% 40%"
        photoAlt="Illustrative photograph: three colleagues discuss drawings and documents around a table in an office at dusk" />

      <section aria-labelledby="engage-title" className="bg-vx-paper">
        <Container className="pb-12 pt-9 lg:pb-[45px] lg:pt-[58px]">
          <SectionHead id="engage-title" eyebrow="How we engage"
            titleClass="font-display font-bold text-[47px] leading-[46px] tracking-[-0.063em] text-vx-ink lg:text-[71px] lg:leading-[75px] lg:tracking-[-0.042em]"
            title={<>Scope. Build. <br className="sm:hidden" />Operate.</>} />
          <RuledItems items={ENGAGE} className="mt-[40px] lg:mt-[48px]" />

          <div className="mt-10 flex flex-col items-start gap-[18px] rounded-[5px] bg-vx-ice p-[14px] pb-[25px] lg:mt-[60px] lg:min-h-[130px] lg:flex-row lg:items-center lg:justify-between lg:pb-[14px]">
            <div>
              <Eyebrow tone="blue" className="!text-[9px] !leading-[14px]">For agencies and technology partners</Eyebrow>
              <h2 className="mt-4 font-display text-[25px] font-bold leading-[31px] tracking-[-0.066em] text-vx-ink lg:text-[41px] lg:leading-[43px] lg:tracking-[-0.04em]">White-label engineering</h2>
            </div>
            <Btn href="/services/white-label-engineering" variant="dark" size="sm" className="!text-[11px] !leading-[18px]">Explore partner delivery</Btn>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
