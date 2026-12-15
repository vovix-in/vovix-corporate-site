import Link from "next/link";
import type { ReactNode } from "react";

/* v11 primitives — Porcelain / Violet (Figma "VOVIX — Corporate Website",
   page "Corporate website · Porcelain and Violet").

   The desktop reference is 1440 px wide with 56 px side margins; mobile is
   390 px with 20 px margins. Container reproduces both and scales between. */

export function Container({ children, className = "", as: Tag = "div", id }: {
  children: ReactNode; className?: string; as?: "div" | "section" | "header" | "nav"; id?: string;
}) {
  return <Tag id={id} className={`mx-auto w-full max-w-site px-5 sm:px-8 lg:px-14 ${className}`}>{children}</Tag>;
}

/* Small IBM Plex Mono label above headings and on photographs. */
export function Eyebrow({ children, tone = "label", className = "", as: Tag = "p" }: {
  children: ReactNode; tone?: "label" | "blue" | "signal" | "quiet" | "cream" | "invite"; className?: string; as?: "p" | "span" | "h2";
}) {
  const color = { label: "text-vx-label", blue: "text-vx-blue", signal: "text-vx-signal", quiet: "text-vx-quiet", cream: "text-vx-cream", invite: "text-vx-invite-ink" }[tone];
  return <Tag className={`font-mono text-[10px] font-medium uppercase leading-[15px] tracking-[0.045em] sm:text-[11px] sm:leading-[16px] ${color} ${className}`}>{children}</Tag>;
}

/* Display type. Sizes follow the Figma scale at 1440 and 390 and interpolate. */
export const display = {
  hero: "font-display font-bold text-[clamp(52px,8.2vw,118px)] leading-[0.9] tracking-[-0.055em]",
  h1: "font-display font-bold text-[clamp(44px,6.2vw,90px)] leading-[0.95] tracking-[-0.05em]",
  h2: "font-display font-bold text-[clamp(38px,4.3vw,62px)] leading-[1.04] tracking-[-0.045em]",
  h2xl: "font-display font-bold text-[clamp(42px,5.7vw,82px)] leading-[1.01] tracking-[-0.05em]",
  h3: "font-display font-bold text-[clamp(26px,2.25vw,32px)] leading-[1.15] tracking-[-0.027em]",
  h4: "font-display font-bold text-[clamp(22px,1.7vw,24px)] leading-[1.2] tracking-[-0.02em]",
} as const;

type Variant = "violet" | "dark" | "outline" | "outline-dark";
const VARIANT: Record<Variant, string> = {
  violet: "bg-vx-violet text-white hover:bg-vx-violet-hover",
  dark: "bg-vx-dark text-vx-cream hover:bg-[#2B2B37]",
  outline: "border border-vx-line text-vx-ink hover:border-vx-ink hover:bg-vx-white",
  "outline-dark": "border border-vx-darkrule text-vx-cream hover:border-vx-quiet hover:bg-white/5",
};

export function Btn({ href, children, variant = "violet", size = "md", className = "", track, place, signup, external }: {
  href: string; children: ReactNode; variant?: Variant; size?: "md" | "sm"; className?: string;
  track?: string; place?: string; signup?: string; external?: boolean;
}) {
  const cls = `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[5px] px-[13px] font-bold transition-colors duration-150 ${
    size === "md" ? "h-[47px] text-[13px] leading-[20px] min-w-[100px] px-[18px]" : "h-[44px] text-[12px] leading-[19px] px-4"
  } ${VARIANT[variant]} ${className}`;
  const data = { ...(track ? { "data-event": track } : {}), ...(place ? { "data-place": place } : {}), ...(signup ? { "data-signup": signup } : {}) };
  const ext = external ?? /^https?:\/\//.test(href);
  if (ext || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={cls} {...data} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}{ext && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return <Link href={href} className={cls} {...data}>{children}</Link>;
}

/* A 1 px horizontal rule in the page's line colour. */
export function Rule({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return <hr className={`border-0 h-px ${dark ? "bg-vx-darkrule" : "bg-vx-line"} ${className}`} />;
}
