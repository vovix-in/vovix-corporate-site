import type { Metadata } from "next";
import { SiteShell, PhotoCard } from "@/components/site/blocks";
import { Btn, Container, Eyebrow } from "@/components/site/primitives";
import { Photo } from "@/components/photo";
import { PayrollWalkthrough } from "@/components/site/payroll-walkthrough";

/* Homepage — Figma "Homepage · Desktop" (2:4485) and "Homepage · Mobile" (2:4601). */

export const metadata: Metadata = {
  title: { absolute: "VOVIX | Workflow automation, connected systems, VOVIX Payroll and VOVIX Connect" },
  description:
    "VOVIX builds workflow automation and connected systems for the work your business runs every day, and runs VOVIX Payroll and VOVIX Connect. Engineering from Chennai.",
  alternates: { canonical: "/" },
};

const ROUTES = [
  { h: "Engineer a workflow", p: "Explore engineering services.", href: "/services" },
  { h: "Find a product", p: "Compare Payroll and Connect.", href: "/products" },
  { h: "Build behind your brand", p: "See white-label delivery.", href: "/services/white-label-engineering" },
];

const PRODUCTS = [
  { photo: "v11-factory-floor" as const, label: "Managed payroll", title: "VOVIX Payroll", href: "/payroll", cta: "Explore VOVIX Payroll",
    p: "Managed payroll and statutory compliance for Tamil Nadu factories, with a clear path from attendance to owner approval and filing evidence." },
  { photo: "v11-textile-shop" as const, label: "Customer enquiries", title: "VOVIX Connect", href: "/connect", cta: "Explore VOVIX Connect",
    p: "Answer WhatsApp enquiries in Tamil or English from your catalogue, and hand conversations to the team when needed." },
];

export default function Home() {
  return (
    <SiteShell>
      {/* Hero · Work between systems */}
      <section aria-labelledby="hero-title" className="on-dark relative bg-vx-dark text-vx-cream">
        <div className="relative h-[414px] overflow-hidden lg:absolute lg:inset-x-0 lg:top-0 lg:h-[740px]">
          <Photo name="v11-industrial-engineers" priority sizes="100vw" position="62% 50%"
            alt="Illustrative photograph: two engineers, one in a white hard hat, check a tablet beside a CNC machine on a factory floor at dusk" />
          <div aria-hidden className="absolute inset-0 lg:hidden" style={{ backgroundImage: "linear-gradient(180deg, rgba(25,25,34,0) 0%, rgba(25,25,34,0.1) 46%, rgba(25,25,34,0.98) 100%)" }} />
          <div aria-hidden className="absolute inset-0 hidden lg:block" style={{ backgroundImage: "linear-gradient(90deg, rgba(25,25,34,0.96) 0%, rgba(25,25,34,0.77) 37%, rgba(25,25,34,0.12) 71%, rgba(25,25,34,0.01) 100%)" }} />
        </div>
        <Container className="relative -mt-[96px] pb-[50px] lg:mt-0 lg:min-h-[825px] lg:pb-0 lg:pt-[125px]">
          <Eyebrow tone="signal" className="!text-[9px] !leading-[14px] lg:!text-[11px] lg:!leading-[16px]">Chennai / Engineering for operations</Eyebrow>
          <h1 id="hero-title" className="mt-4 font-display text-[clamp(52px,8.2vw,118px)] font-bold leading-[1.02] tracking-[-0.058em] lg:mt-[22px] lg:leading-[106px] lg:tracking-[-0.055em]">
            Make complex<br />work run.
          </h1>
          <p className="mt-[23px] max-w-[542px] text-[16px] leading-[23px] lg:mt-[39px] lg:text-[21px] lg:leading-[31px]">
            VOVIX builds workflow automation and connected systems for the work your business runs every day, and runs VOVIX Payroll and VOVIX Connect.
          </p>
          <div className="mt-[30px] flex flex-col items-start gap-2 sm:flex-row sm:gap-[14px] lg:mt-[30px]">
            <Btn href="#example" track="cta_click" place="home_hero" className="w-[184px]">See the engineering</Btn>
            <Btn href="/contact" variant="outline-dark" track="cta_click" place="home_hero" className="w-[163px]">Discuss a project</Btn>
          </div>
          <p className="mt-[35px] font-mono text-[9px] font-medium uppercase leading-[14px] tracking-[0.05em] text-vx-quiet lg:absolute lg:bottom-[43px] lg:mt-0">
            Illustrative industrial scene
          </p>
        </Container>
      </section>

      {/* Three routes through VOVIX */}
      <section aria-labelledby="routes-title" className="bg-vx-paper">
        <Container className="pb-[38px] pt-[33px] lg:pb-[97px] lg:pt-[45px]">
          <Eyebrow>Start with what you need</Eyebrow>
          <h2 id="routes-title" className="mt-[11px] font-display text-[39px] font-bold leading-[39px] tracking-[-0.069em] text-vx-ink lg:mt-3 lg:text-[61px] lg:leading-[65px] lg:tracking-[-0.044em]">
            Three ways into VOVIX.
          </h2>
          <ul className="mt-[53px] lg:mt-[42px] lg:grid lg:grid-cols-3 lg:gap-x-[27px]">
            {ROUTES.map((r) => (
              <li key={r.h} className="relative border-t border-vx-line pb-[30px] pr-[80px] pt-[15px] lg:max-w-[420px] lg:pb-0 lg:pr-0">
                <h3 className="max-w-[408px] font-display text-[23px] font-bold leading-[28px] tracking-[-0.037em] text-vx-ink lg:text-[32px] lg:leading-[37px] lg:tracking-[-0.027em]">{r.h}</h3>
                <p className="mt-[7px] text-[13px] leading-[20px] text-vx-subdued lg:mt-[7px] lg:text-[16px]">{r.p}</p>
                <Btn href={r.href} variant="outline" size="sm" className="absolute right-0 top-4 w-[70px] !px-0 !text-[10px] !leading-[17px] lg:static lg:mt-2 lg:w-[96px] lg:!text-[12px] lg:!leading-[19px]">
                  <span className="lg:hidden">Open</span><span className="hidden lg:inline">Explore</span>
                  <span className="sr-only">: {r.h}</span>
                </Btn>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Follow one pay run */}
      <section id="example" aria-labelledby="example-title" className="scroll-mt-2 bg-vx-ice">
        <Container className="pb-[26px] pt-[34px] lg:pb-[34px] lg:pt-[50px]">
          <Eyebrow tone="blue">Follow the work / Interactive sample</Eyebrow>
          <h2 id="example-title" className="mt-[11px] font-display text-[49px] font-bold leading-[47px] tracking-[-0.055em] text-vx-ink lg:mt-[13px] lg:text-[82px] lg:leading-[83px] lg:tracking-[-0.051em]">
            Follow one <br className="lg:hidden" />pay run.
          </h2>
          <p className="mt-[17px] max-w-[805px] text-[15px] leading-[22px] text-vx-subdued lg:mt-5 lg:text-[18px] lg:leading-[26px]">
            Take one VOVIX Payroll month from attendance to the owner’s approval and the filing proof. See what happens when the hours disagree.
          </p>
          <div className="mt-[35px] lg:mt-[38px]">
            <PayrollWalkthrough />
          </div>
          <Btn href="/payroll" variant="outline" size="sm" className="mt-[22px] lg:mt-[31px]">Explore VOVIX Payroll</Btn>
        </Container>
      </section>

      {/* Two VOVIX products */}
      <section aria-labelledby="products-title" className="bg-vx-paper">
        <Container className="pb-[60px] pt-[39px] lg:pb-[85px] lg:pt-[58px]">
          <Eyebrow>Products we build and run</Eyebrow>
          <h2 id="products-title" className="mt-[10px] font-display text-[46px] font-bold leading-[45px] tracking-[-0.049em] text-vx-ink lg:mt-[11px] lg:text-[70px] lg:leading-[75px] lg:tracking-[-0.049em]">
            See the work <br className="lg:hidden" />in the products.
          </h2>
          <div className="mt-[26px] grid gap-[54px] lg:mt-[49px] lg:grid-cols-2 lg:gap-x-2">
            {PRODUCTS.map((x) => (
              <article key={x.title} aria-labelledby={`p-${x.href.slice(1)}`}>
                <PhotoCard photo={x.photo} label={x.label} title={x.title}
                  className="h-[282px] lg:h-[345px]" titleClass="text-[33px] leading-[37px] lg:text-[47px] lg:leading-[49px] lg:tracking-[-0.026em]" />
                <h3 id={`p-${x.href.slice(1)}`} className="sr-only">{x.title}</h3>
                <p className="mt-[13px] max-w-[652px] text-[14px] leading-[22px] text-vx-subdued lg:text-[16px] lg:leading-[23px]">{x.p}</p>
                <Btn href={x.href} variant="dark" size="sm" className="mt-[17px] lg:mt-[14px]">{x.cta}</Btn>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
