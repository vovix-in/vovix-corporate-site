import type { Metadata } from "next";
import Link from "next/link";
import { ProductPage } from "@/components/site/product-page";
import { PAYROLL_BOOK_URL } from "@/lib/site";

/* /payroll — VOVIX Payroll. Figma 2:7081 (desktop) / 2:7134 (mobile).
   The published product terms (funds, DSC, portal uploads, advice) are
   kept under "Before you start"; pricing stays at /payroll/pricing.  */

const SITE = "https://www.vovix.in";
const LIVE_PAYROLL = "https://payroll.vovix.in";

export const metadata: Metadata = {
  title: "VOVIX Payroll — Managed payroll and statutory compliance for Tamil Nadu factories",
  description: "Managed payroll and statutory compliance for Tamil Nadu factories, with a clear path from attendance to owner approval and filing evidence.",
  alternates: { canonical: "/payroll" },
  openGraph: { title: "VOVIX Payroll — Run payroll with proof.", description: "Managed payroll and statutory compliance for Tamil Nadu factories.", url: `${SITE}/payroll` },
};

const ld = {
  "@context": "https://schema.org", "@type": "SoftwareApplication",
  name: "VOVIX Payroll", applicationCategory: "BusinessApplication", operatingSystem: "Web",
  url: `${SITE}/payroll`, sameAs: LIVE_PAYROLL,
  description: "Managed payroll, statutory compliance and workforce operations for Tamil Nadu factories with 20 to 150 employees.",
  provider: { "@id": `${SITE}/#organization` },
  areaServed: { "@type": "State", name: "Tamil Nadu" },
};

export default function Payroll() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ProductPage
        eyebrow="VOVIX Payroll / Managed payroll"
        title="Run payroll with proof."
        lead="Managed payroll and statutory compliance for Tamil Nadu factories, with a clear path from attendance to owner approval and filing evidence."
        photo="v11-factory-floor"
        photoAlt="Illustrative photograph: factory workers in navy uniforms walk through a shop-floor aisle towards the camera, some carrying yellow hard hats, with machinery on both sides"
        steps={[
          { title: "Attendance", body: "Review shift and attendance data." },
          { title: "Approval", body: "The owner reviews the payroll before payment." },
          { title: "Evidence", body: "Keep the filing records and supporting proof together." },
        ]}
        visit={{ label: "Visit VOVIX Payroll", href: LIVE_PAYROLL, place: "payroll_page" }}
        terms={<>
          <p>Early access, for Tamil Nadu factories with 20 to 150 employees. Vovix uploads the PF and ESI files on the EPFO and ESIC portals with your written authorisation, never by API. Your business pays salaries and every challan from its own bank; Vovix does not hold or move funds, and your DSC stays with you.</p>
          <p>VOVIX Payroll prepares workings from the data your business provides. Amounts should be reviewed and approved by you before payment or filing, and the workings are not a substitute for professional advice.</p>
          <p>
            <Link href="/payroll/pricing" className="font-semibold text-vx-ink underline decoration-vx-line underline-offset-4 hover:decoration-vx-ink">See payroll pricing</Link>
            <span aria-hidden> · </span>
            <Link href={PAYROLL_BOOK_URL} data-signup="payroll" data-place="payroll_terms" className="font-semibold text-vx-ink underline decoration-vx-line underline-offset-4 hover:decoration-vx-ink">Book a payroll walkthrough</Link>
          </p>
        </>}
      />
    </>
  );
}
