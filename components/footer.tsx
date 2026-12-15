import Link from "next/link";
import { Container } from "./site/primitives";
import { ProjectInvitation } from "./site/invitation";

/* Corporate footer — Figma components "Corporate footer · Desktop" (14:173)
   and "Corporate footer · Mobile" (14:212). A site directory on charcoal:
   brand and direct contact, then Engineering, Products and Company, then
   the legal strip. Mobile order: brand/contact, Engineering + Products,
   Company, legal. */

const GROUPS = [
  { h: "Engineering", links: [["Services", "/services"], ["Platform", "/platform"], ["White-label engineering", "/services/white-label-engineering"]] },
  { h: "Products", links: [["VOVIX Payroll", "/payroll"], ["VOVIX Connect", "/connect"]] },
  { h: "Company", links: [["About VOVIX", "/about"], ["Contact", "/contact"]] },
] as const;

const label = "font-mono text-[10px] font-medium uppercase leading-[16px] tracking-[0.02em] text-vx-quiet";

export function Footer({ cta = false }: { cta?: boolean }) {
  return (
    <>
      {cta && <ProjectInvitation />}
      <footer className="on-dark bg-vx-dark text-vx-cream" aria-label="Site footer">
        <Container className="pt-[34px] lg:pt-[34px]">
          <div className="grid gap-y-10 lg:grid-cols-[478fr_287fr_276fr_287fr] lg:gap-y-0">
            <div>
              <Link href="/" aria-label="VOVIX home" className="inline-block rounded-[4px]">
                <picture className="contents">
                  <source srcSet="/assets/site/vovix-lockup-light.webp" type="image/webp" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/site/vovix-lockup-light.png" alt="VOVIX — Automate Your Alpha" width={480} height={175}
                    className="block h-[52px] w-auto sm:h-[56px]" loading="lazy" decoding="async" />
                </picture>
              </Link>
              <p className="mt-4 max-w-[350px] text-[17px] leading-[25px] text-vx-quiet sm:text-[18px] sm:leading-[26px]">
                Engineering for the work between systems.
              </p>
              <p className={`${label} mt-6 lg:mt-[37px]`}>Start a conversation</p>
              <a href="mailto:admin@vovix.in" className="mt-[3px] inline-flex min-h-[44px] items-center text-[21px] font-bold leading-[29px] text-vx-contact underline-offset-4 hover:underline sm:text-[23px]">
                admin@vovix.in
              </a>
            </div>
            <nav aria-label="Footer" className="contents">
              <div className="grid grid-cols-2 gap-x-6 gap-y-9 lg:contents">
                {GROUPS.map((g) => (
                  <div key={g.h} className={`lg:pt-5 ${g.h === "Company" ? "col-span-2 lg:col-span-1" : ""}`}>
                    <h2 className={label}>{g.h}</h2>
                    <ul className={`mt-[6px] lg:block lg:space-y-[2px] ${g.h === "Company" ? "flex gap-x-7" : "space-y-[2px]"}`}>
                      {g.links.map(([l, href]) => (
                        <li key={href}>
                          <Link href={href} className="inline-flex min-h-[44px] items-center text-[13px] font-bold leading-[19px] text-vx-cream sm:text-[15px] sm:leading-[21px] underline-offset-4 hover:text-vx-signal hover:underline">
                            {l}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </nav>
          </div>
          <div className="mt-8 flex flex-col-reverse gap-1 border-t border-vx-darkrule pb-6 pt-2 sm:flex-row sm:items-center sm:justify-between sm:py-4 lg:mt-[44px]">
            <p className="whitespace-pre-wrap font-mono text-[8px] font-medium uppercase leading-[14px] tracking-[0.02em] text-vx-quiet sm:text-[10px] sm:leading-[16px]">VOVIX PRIVATE LIMITED  /  CHENNAI, INDIA</p>
            <ul className="flex gap-5">
              <li><Link href="/legal/privacy" className="inline-flex min-h-[44px] items-center text-[12px] font-bold leading-[18px] text-vx-quiet hover:text-vx-cream hover:underline">Privacy</Link></li>
              <li><Link href="/legal/terms" className="inline-flex min-h-[44px] items-center text-[12px] font-bold leading-[18px] text-vx-quiet hover:text-vx-cream hover:underline">Terms</Link></li>
            </ul>
          </div>
        </Container>
      </footer>
    </>
  );
}
