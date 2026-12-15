"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "./site/primitives";

/* Global header — Figma "Global header" (homepage 2:4487). Light porcelain bar,
   the action is violet on the homepage and charcoal on inner pages (as drawn),
   72 px on desktop, with the VOVIX logo, four destinations and the violet
   "Discuss a project" action. On mobile the design keeps Services, Products and
   a violet "Contact" action in the bar; Platform and Company are in the footer
   directory. A 1 px rule sits inside the side margins. */

const LINKS = [
  { l: "Services", href: "/services", mobile: true },
  { l: "Products", href: "/products", mobile: true },
  { l: "Platform", href: "/platform", mobile: false },
  { l: "Company", href: "/about", mobile: false },
] as const;

// Which header item a path belongs to, for aria-current.
function section(path: string) {
  if (path.startsWith("/services")) return "/services";
  if (path.startsWith("/products") || path.startsWith("/payroll") || path.startsWith("/connect")) return "/products";
  if (path.startsWith("/platform")) return "/platform";
  if (path.startsWith("/about")) return "/about";
  return "";
}

export function Navbar() {
  const path = usePathname() ?? "/";
  const active = section(path);
  return (
    <header className="vt-nav relative z-40 bg-vx-paper">
      <Container>
        <nav aria-label="Main" className="flex h-[64px] items-center justify-between gap-3 border-b border-vx-line lg:h-[72px]">
          <Link href="/" aria-label="VOVIX home" className="-ml-1 flex shrink-0 items-center rounded-[4px] p-1">
            <picture className="contents">
              <source srcSet="/assets/site/vovix-lockup.webp" type="image/webp" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/site/vovix-lockup.png" alt="VOVIX — Automate Your Alpha" width={480} height={175}
                className="block h-[32px] w-auto min-[360px]:h-[36px] lg:h-[44px]" fetchPriority="high" decoding="async" />
            </picture>
          </Link>
          <ul className="flex items-center min-[360px]:gap-0.5 lg:gap-[7px]">
            {LINKS.map((x) => (
              <li key={x.href} className={x.mobile ? "" : "hidden lg:block"}>
                <Link href={x.href} aria-current={active === x.href ? "page" : undefined}
                  className={`inline-flex h-[44px] items-center rounded-[5px] px-[6px] text-[11px] font-bold leading-[17px] text-vx-ink min-[360px]:px-[9px] transition-colors hover:bg-vx-white min-[380px]:px-[11px] lg:h-[47px] lg:min-w-[101px] lg:justify-center lg:px-[13px] lg:text-[13px] lg:leading-[20px] ${
                    active === x.href ? "underline decoration-vx-violet decoration-2 underline-offset-[6px]" : ""}`}>
                  {x.l}
                </Link>
              </li>
            ))}
            <li className="ml-0.5 min-[360px]:ml-1 lg:ml-[14px]">
              <Link href="/contact" data-event="cta_click" data-place="nav"
                className={`inline-flex h-[44px] items-center justify-center rounded-[5px] px-[10px] text-[11px] min-[360px]:px-[13px] font-bold leading-[17px] transition-colors ${
                  path === "/" ? "bg-vx-violet text-white hover:bg-vx-violet-hover" : "bg-vx-dark text-vx-cream hover:bg-[#2B2B37]"} lg:h-[47px] lg:w-[154px] lg:text-[13px] lg:leading-[20px]`}>
                <span className="lg:hidden">Contact</span>
                <span className="hidden lg:inline">Discuss a project</span>
              </Link>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}
