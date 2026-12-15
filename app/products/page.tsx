import type { Metadata } from "next";
import { SiteShell, PageIntro, PhotoCard } from "@/components/site/blocks";
import { Btn, Container } from "@/components/site/primitives";

/* /products — product directory. Figma 2:6887 (desktop) / 2:6938 (mobile). */

const SITE = "https://www.vovix.in";

export const metadata: Metadata = {
  title: "Products — VOVIX Payroll & VOVIX Connect",
  description: "VOVIX Payroll (managed payroll and statutory compliance for Tamil Nadu factories) and VOVIX Connect (WhatsApp enquiries answered in Tamil or English from your catalogue).",
  alternates: { canonical: "/products" },
};

const ld = {
  "@context": "https://schema.org", "@type": "ItemList", name: "VOVIX products",
  itemListElement: [
    { "@type": "ListItem", position: 1, url: `${SITE}/payroll`, name: "VOVIX Payroll" },
    { "@type": "ListItem", position: 2, url: `${SITE}/connect`, name: "VOVIX Connect" },
  ],
};

const PRODUCTS = [
  { id: "payroll", photo: "v11-factory-floor" as const, label: "Managed payroll", title: "VOVIX Payroll", href: "/payroll", cta: "See VOVIX Payroll",
    p: "Managed payroll and statutory compliance for Tamil Nadu factories, with a clear path from attendance to owner approval and filing evidence." },
  { id: "connect", photo: "v11-textile-shop" as const, label: "Customer enquiries", title: "VOVIX Connect", href: "/connect", cta: "See VOVIX Connect",
    p: "Answer WhatsApp enquiries in Tamil or English from your catalogue, and hand conversations to the team when needed." },
];

export default function Products() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageIntro eyebrow="VOVIX Products" title="Software we build, run and support."
        lead="Explore two ways VOVIX puts its engineering to work: managed payroll and customer conversations." />
      <section aria-label="Compare products" className="bg-vx-white">
        <Container className="grid gap-[71px] pb-[85px] pt-7 lg:grid-cols-2 lg:gap-x-4 lg:pb-[109px] lg:pt-[49px]">
          {PRODUCTS.map((x) => (
            <article key={x.id} id={x.id} aria-labelledby={`${x.id}-title`} className="scroll-mt-24">
              <PhotoCard photo={x.photo} label={x.label} title={x.title} className="h-[269px] lg:h-[341px]"
                titleClass="text-[34px] leading-[39px] tracking-[-0.043em] lg:text-[48px] lg:leading-[53px] lg:tracking-[-0.03em]" />
              <h2 id={`${x.id}-title`} className="sr-only">{x.title}</h2>
              <p className="mt-4 max-w-[639px] text-[15px] leading-[22px] text-vx-subdued lg:mt-[24px] lg:text-[17px] lg:leading-[25px]">{x.p}</p>
              <Btn href={x.href} variant="dark" className="mt-[17px] !h-[46px] !text-[12px] !leading-[19px] lg:mt-6">{x.cta}</Btn>
            </article>
          ))}
        </Container>
      </section>
    </SiteShell>
  );
}
