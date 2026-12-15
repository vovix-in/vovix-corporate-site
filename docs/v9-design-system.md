# VOVIX website v9 — from template to system

> **v10 update (December 2026).** Feedback on v9: the dark sections, very
> large headlines and editorial serif read as a startup or agency, not an
> IT company. v10 keeps the v9 structure (page-specific hero variants,
> ⌘K search, sub-nav) and changes the surface:
>
> - **Light everywhere.** Full-width white sticky header with an underline
>   for the active section; light hero bands (soft grey-to-white gradient,
>   dot grid); light CTA panels and footer. Navy sections became `sub`
>   grey. Dark is kept only inside product UI mock-ups.
> - **Restrained type.** Page H1 30–46px, section H2 26–36px, CTA H2 at
>   most ~34px. No italic serif: emphasis is the same sans in green ink.
>   Section padding 64/96px instead of 80/128px.
> - **Corporate cues.** Kicker is a short green rule + uppercase label;
>   home shows a static "works with" strip (same list as the platform
>   page) instead of a scrolling marquee; photos sit in bordered frames.

December 2026. Why every page used to look the same, what the current
large-company sites do instead, and how v9 applies it.

## The problem

v8 rendered every inner page through one header: full-bleed photo, dark
wash, mono eyebrow, H1, lead. Same white bar nav, same footer. Each page
was correct, but together they read as one template filled in eight times.

## What the reference sites do (Stripe, Linear, Ramp, Vercel, Rippling)

| Pattern | What it is | v9 |
| --- | --- | --- |
| Floating island nav | A detached pill that turns to frosted glass on scroll and marks the current section | `components/nav.tsx` |
| Command palette | ⌘K / Ctrl K / `/` search over pages, products, services and actions | `components/command-palette.tsx`, index in `lib/site-index.ts` |
| A header per page type | Product, index, editorial and utility pages each get their own composition | `PageShell variant=` |
| Breadcrumbs | Location plus BreadcrumbList JSON-LD | every inner page |
| Sticky section nav | A pill of in-page anchors with scroll-spy on long pages | `components/sub-nav.tsx` |
| Editorial accent type | One or two words per headline in an italic serif (Instrument Serif) | `.serif-green` |
| Bento grids | Uneven cards: one feature tile, several small tiles, one wide action | home → services |
| Spotlight cards | A soft light follows the cursor across a card and its border | `.spotlight` + `components/effects.tsx` |
| Native page transitions | Cross-document View Transitions; the nav holds still | `@view-transition` in `globals.css` |
| Scroll-driven CSS | Reading-progress hairline and hero media that settle in, no JS | `animation-timeline` behind `@supports` |
| Proof ticker | A marquee of real capabilities in place of a logo wall we can't show yet | home, under the hero |
| Closing footer | CTA band, sitemap, office, and the tagline set large | `components/footer.tsx` |

## Hero variants

| Variant | Used on | Shape |
| --- | --- | --- |
| `split` | /payroll, /connect, customer stories | Dark aurora; text left, framed photo right with a glass card of highlights |
| `index` | /services, /platform | Oversized headline beside a numbered "On this page" list, then a wide photo band |
| `editorial` | /about, /customers | Centred display type, then a full-width photo with a glass facts bar |
| `compact` | /contact, /payroll/pricing, /products, legal | Light, two columns, page-specific `aside` (live office-hours card on /contact, last-updated card on legal) |

## Rules kept from earlier versions

- Brand values are unchanged (see `VOVIX_COLOR_PATTERN.md`). Primary buttons are still navy on logo green.
- No invented proof: every fact in the ticker, facts bar and highlights is stated elsewhere on the site.
- Every motion effect switches off under `prefers-reduced-motion`; scroll-driven effects degrade to static where unsupported.
- The logo is never redrawn. The footer's large outline text is the tagline, not the wordmark.

## Adding a page

```tsx
<PageShell variant="index" eyebrow="…" title={<>Plain words, <em className="serif-green">accent</em>.</>}
  crumbs={[["Home", "/"], ["Section", "/section"], ["This page"]]}
  sections={[["Label", "section-id"], …]}>
```

Then add the page to `lib/site-index.ts` so the command palette finds it.
