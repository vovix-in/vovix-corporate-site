import type { Metadata } from "next";
import { SiteShell, PageIntro } from "@/components/site/blocks";
import { Btn, Container, Eyebrow } from "@/components/site/primitives";
import { EnquiryForm } from "@/components/site/enquiry-form";

/* /contact — Figma 2:7985 (desktop) / 2:8043 (mobile). The form posts to
   /api/contact; /contact?topic=VOVIX+Payroll#form (PAYROLL_BOOK_URL) and
   ?topic=VOVIX+Connect turn it into a walkthrough request.              */

export const metadata: Metadata = {
  title: "Contact — Discuss a project or book a walkthrough",
  description: "Tell us what your team repeats, where the information starts, and where the result needs to go. Or email admin@vovix.in.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <SiteShell invitation={false}>
      <PageIntro eyebrow="Project enquiry" title="Bring one real workflow."
        lead="Tell us what your team repeats, where the information starts, and where the result needs to go." />
      <section id="form" aria-label="Enquiry and contact details" className="scroll-mt-[calc(var(--nav-h)+8px)] bg-vx-ice">
        <Container className="grid gap-[42px] pb-[74px] pt-[30px] lg:grid-cols-[790fr_462fr] lg:gap-[76px] lg:pb-[61px] lg:pt-[45px]">
          <EnquiryForm />
          <div className="lg:pt-[21px]">
            <Eyebrow tone="blue">Direct contact</Eyebrow>
            <h2 className="mt-[13px] font-display text-[33px] font-bold leading-[36px] tracking-[-0.045em] text-vx-ink lg:text-[44px] lg:leading-[47px] lg:tracking-[-0.034em]">Talk to VOVIX.</h2>
            <address className="mt-[14px] not-italic text-[15px] leading-[23px] text-vx-subdued lg:text-[17px] lg:leading-[27px]">
              <a href="mailto:admin@vovix.in" className="text-vx-ink underline decoration-vx-line underline-offset-4 hover:decoration-vx-ink">admin@vovix.in</a><br />
              Guduvancheri, Chennai, Tamil Nadu
            </address>
            <Btn href="mailto:admin@vovix.in" variant="outline" size="sm" track="email_click" place="contact_direct" className="mt-[34px] lg:mt-[26px]">Email VOVIX</Btn>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
