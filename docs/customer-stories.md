# Customer stories (case studies)

Built 30 Nov 2026 as the "case study template" item of the PLG spec's build
order. The spec's rule is real proof only: no invented testimonials, logos or
numbers, and client names and results only with written approval. The
template is built so that rule is enforced by the code, not by remembering it.

## Where things live

| Piece | File |
|---|---|
| Story content and the status gate | `lib/case-studies.ts` |
| Index page (`/customers`) | `app/customers/page.tsx` |
| Story page (`/customers/[slug]`) | `app/customers/[slug]/page.tsx` |
| `case_viewed` tracker | `components/case-study.tsx` |
| Event vocabulary | `docs/analytics-events.md` (`case_viewed`, `case_cta_clicked`) |

## The shape of a story

Every story is told the same way, which is the spec's "problem → build →
result, with real build details":

1. **At a glance** strip: client, sector, where, size, product, period.
2. **The problem** as the business had it: a one-line lead and numbered points.
3. **What was built**: a lead, up to four steps, and the systems it connected to.
4. **The result**: a lead, up to four stats with a note each, and the evidence
   list (filings, acknowledgements, audit-trail counts, whatever proves it).
5. **Quote**: only a quote the client approved word for word. Omit otherwise.
6. **Go deeper** links and **Book a call** (contact form with the topic set,
   WhatsApp, and the scheduler embed when `NEXT_PUBLIC_SCHEDULER_URL` is set).

## Draft versus approved

- `status: "draft"` builds only in development, or on a deployment with
  `NEXT_PUBLIC_SHOW_DRAFT_CASES=1` (set it on a Vercel preview to review a
  story with the client). Drafts carry `noindex`, show an amber
  "Illustrative · draft" banner, and never enter the sitemap, the footer or
  the home page's proof link.
- `status: "approved"` with `approvedOn` builds everywhere. Once at least one
  story is approved, `/customers` exists in production, the footer's Company
  column gains "Customer stories", the home proof section gets a "Customer
  stories" button, and the sitemap lists the index and each story.
- With no approved story and drafts off, `/customers` and every story 404.
  Nothing on the site links there, so there are no dead links.

The entry `example-precision-plant` is the template filled with sample data
(the same illustrative plant as the payload on `/platform`). It stays a
draft permanently; copy it to start a real story and leave it in place as the
reference.

## Publishing a real story

1. Copy the example entry in `lib/case-studies.ts`, give it a slug, and fill
   it from the engagement: the client's own words for the problem, what was
   actually built and connected, the real numbers, and the evidence that
   proves them. Pick a photo from `components/photo.tsx` (or add a real one).
2. Deploy a preview with `NEXT_PUBLIC_SHOW_DRAFT_CASES=1` and send the client
   the preview URL of the exact page.
3. On written approval (email is fine; keep it), set `status: "approved"` and
   `approvedOn` to that date. Add the quote only if they approved the wording.
4. Bump the comment in `app/sitemap.ts`; the story's `lastModified` comes from
   `approvedOn`.
5. Merge. The index, footer link, home proof button and sitemap switch on by
   themselves.

## Analytics

- `case_viewed { case }` fires once when a story opens.
- `case_cta_clicked { case, place }` fires on "Book a call" in the hero
  (`case_hero`) and the footer card (`case_footer`).
- WhatsApp links on the pages fire `whatsapp_clicked` through the delegated
  handler as everywhere else; the scheduler fires `scheduler_open` with
  `place: case_<slug>`.
