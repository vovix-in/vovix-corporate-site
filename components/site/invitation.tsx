import { Btn, Container, Eyebrow } from "./primitives";

/* Closing project invitation (Figma "Project invitation", lavender #E9E1FA).
   Every page ends with it, just above the corporate footer. */
export function ProjectInvitation({
  eyebrow = "Discuss a project",
  title = "Bring us one real workflow.",
  label = "Discuss a project",
  href = "/contact",
  place = "invitation",
}: { eyebrow?: string; title?: string; label?: string; href?: string; place?: string }) {
  return (
    <section aria-labelledby="invitation-title" className="bg-vx-invite text-vx-invite-ink">
      <Container className="flex flex-col gap-7 py-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:py-[35px] lg:pb-[46px]">
        <div className="max-w-[935px]">
          <Eyebrow tone="invite">{eyebrow}</Eyebrow>
          <h2 id="invitation-title" className="mt-[14px] font-display text-[clamp(40px,4.4vw,63px)] font-bold leading-[1.09] tracking-[-0.049em]">
            {title}
          </h2>
        </div>
        <Btn href={href} track="cta_click" place={place} className="self-start lg:self-center lg:w-[172px]">{label}</Btn>
      </Container>
    </section>
  );
}
