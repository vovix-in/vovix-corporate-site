import type { PhotoName } from "@/components/photo";
import { PAYROLL_BOOK_URL } from "@/lib/site";

/* Customer stories ("case studies" in the PLG spec).

   The spec's rule is real proof only: no invented testimonials, logos or
   numbers, and client names and results only with written approval. So
   every story here carries a status:

     draft     the template filled with an illustrative example, or a real
               engagement waiting for the client's written sign-off. Drafts
               are built only in development or when
               NEXT_PUBLIC_SHOW_DRAFT_CASES=1 is set (a Vercel preview, say),
               are marked noindex, and are labelled on the page.
     approved  written approval is on file (approvedOn says when). Only these
               build in production, appear on /customers, in the sitemap and
               behind the home page's proof link.

   To publish a story: fill in a new entry below from the real engagement,
   get the client's written approval of the exact page, set status to
   "approved" with the date, and bump the sitemap comment.                */

export type CaseStatus = "draft" | "approved";
export type CaseProduct = "payroll" | "connect" | "services";

export type CaseStudy = {
  slug: string;
  status: CaseStatus;
  /** ISO date of the client's written approval. Required once status is "approved". */
  approvedOn?: string;
  /** The client as they agreed to be named. For a draft, an anonymised description. */
  client: string;
  sector: string;
  location: string;
  /** Size in the client's own terms: employees, shifts, branches, messages a day. */
  size: string;
  product: CaseProduct;
  /** Month or range the story covers, e.g. "Oct 2026" or "Aug–Oct 2026". */
  period: string;
  title: string;
  /** Two sentences at most; shown on cards and as the page's meta description. */
  summary: string;
  photo: PhotoName;
  problem: { lead: string; points: string[] };
  build: { lead: string; steps: { h: string; p: string }[]; stack: string[] };
  result: { lead: string; stats: { v: string; k: string; note?: string }[]; evidence: string[] };
  /** Only ever a quote the client approved in writing, word for word. */
  quote?: { text: string; name: string; role: string };
  related: { label: string; href: string }[];
};

export const PRODUCT_LABEL: Record<CaseProduct, string> = {
  payroll: "VOVIX Payroll",
  connect: "VOVIX Connect",
  services: "Engineering services",
};

/* Drafts render in development, and on any deployment that opts in. */
export const SHOW_DRAFTS = process.env.NEXT_PUBLIC_SHOW_DRAFT_CASES === "1" || process.env.NODE_ENV === "development";

export const CASES: CaseStudy[] = [
  {
    slug: "example-precision-plant",
    status: "draft",
    client: "A precision-components plant (illustrative example)",
    sector: "Auto components",
    location: "Chennai, Tamil Nadu",
    size: "86 employees across two shifts",
    product: "payroll",
    period: "Oct 2026",
    title: "A plant that filed PF and ESI on time for the first month in a year",
    summary: "An illustrative run of the template: a two-shift components plant moves from a spreadsheet payroll and late challans to a month that closes with every filing proven. The figures are sample data, not a client's.",
    photo: "payroll-desk",
    problem: {
      lead: "Payroll took the owner and an accountant four days a month, and the statutory side still slipped.",
      points: [
        "Attendance came off two biometric devices as exports that were reconciled by hand against shift rosters.",
        "PF and ESI challans were generated after salaries were paid, so a late challan meant interest and a damages notice.",
        "No one could say, on a given day, which filings for which month were done, paid and verified.",
        "The labour consultant's advice lived in WhatsApp messages; nothing was attached to the month it applied to.",
      ],
    },
    build: {
      lead: "VOVIX Payroll ran the month as a managed service; the plant's part was to approve it.",
      steps: [
        { h: "Attendance in, automatically", p: "Both device exports and the shift roster are ingested on a schedule, matched employee by employee, and the mismatches go to a review queue instead of a spreadsheet." },
        { h: "A payroll run with a state", p: "Each run moves draft → review → approved. The owner approves on a phone; maker-checker is enforced, and every change is logged with who made it." },
        { h: "Filings with evidence attached", p: "PF ECR, ESI, PT and LWF are prepared from the approved run. The challan, the bank debit and the acknowledgement are attached to the filing as evidence, so 'done' means proven." },
        { h: "A monthly compliance view", p: "One screen shows every filing for every month with its state and evidence, readable by the owner, the accountant and the auditor." },
      ],
      stack: ["Biometric device exports", "Shift rosters (Excel)", "Bank salary file", "EPFO ECR", "ESIC", "TN Professional Tax", "TN Labour Welfare Fund", "WhatsApp approvals"],
    },
    result: {
      lead: "The first managed month closed on the 5th with every filing proven, and the owner's part took under an hour.",
      stats: [
        { v: "4 days → 1 hr", k: "Owner and accountant time per month", note: "Approval and exceptions only" },
        { v: "5 / 5", k: "Statutory filings proven with evidence", note: "PF, ESI, PT, LWF, TDS" },
        { v: "0", k: "Late challans in the month", note: "Previous year: 7" },
        { v: "12", k: "Attendance mismatches caught before pay", note: "Each resolved in the review queue" },
      ],
      evidence: [
        "PF ECR filed and challan paid before the 15th; acknowledgement attached to the filing.",
        "ESI contribution paid before the 15th; challan and bank debit attached.",
        "Professional Tax and LWF paid on schedule with receipts attached.",
        "Audit trail of the run: 3 approvals, 12 exception resolutions, 0 edits after approval.",
      ],
    },
    related: [
      { label: "How a payroll month runs", href: "/payroll" },
      { label: "Estimate your PF cost", href: "/payroll/pricing#pf-estimate" },
      { label: "Payroll pricing", href: "/payroll/pricing" },
    ],
  },
];

/* The stories a build may render: approved ones always, drafts only when SHOW_DRAFTS. */
export const publishedCases = () => CASES.filter((c) => c.status === "approved" || SHOW_DRAFTS);
export const approvedCases = () => CASES.filter((c) => c.status === "approved");
export const caseBySlug = (slug: string) => publishedCases().find((c) => c.slug === slug);

/* Where "Book a call" goes for a story: the Payroll booking page for payroll
   stories, otherwise the contact form with the topic preselected.        */
export const caseContactHref = (c: CaseStudy) => {
  if (c.product === "payroll") return PAYROLL_BOOK_URL;
  const topic = c.product === "connect" ? "VOVIX Connect" : "Workflow automation";
  return `/contact?topic=${encodeURIComponent(topic).replace(/%20/g, "+")}#form`;
};
