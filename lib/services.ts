import type { PhotoName } from "@/components/photo";

/* The seven engineering services — copy from the approved Figma pages
   (Corporate website · Porcelain and Violet). `anchor` is the id the service
   had on the single-page /services before v11; the directory keeps it so old
   links such as /services#ai-docs still land on the right row. */

export type Service = {
  slug: string;
  anchor: string;
  title: string;
  problem: string;
  stages: [string, string, string];
  question: string;
  answer: string;
  photo: PhotoName;
  photoPosition?: string;
  description: string;
};

export const SERVICES: Service[] = [
  {
    slug: "workflow-automation", anchor: "workflow", title: "Workflow automation",
    problem: "Approvals, reconciliations and recurring work still depend on someone remembering.",
    stages: ["Scheduled job, business event or approval request", "Workflow rules, retries and an approval queue", "Completed workflow with an exception trail"],
    question: "What happens when a job fails?",
    answer: "Design the workflow to record the failure, retry appropriate steps and give the team an exception to resolve.",
    photo: "v11-team-planning", photoPosition: "50% 40%",
    description: "Workflow automation from VOVIX: approvals, reconciliations and recurring work engineered with rules, retries, an approval queue and an exception trail.",
  },
  {
    slug: "document-intelligence", anchor: "ai-docs", title: "Document intelligence",
    problem: "Your team reads invoices, reports or forms and types the same fields into another tool.",
    stages: ["PDF, scan or structured form", "Extraction, rule validation and a review queue", "Approved fields ready for the agreed destination"],
    question: "Can an operator see what triggered a review?",
    answer: "The workflow can hold the item with its source and the field or rule that needs attention.",
    photo: "v11-ledger-review", photoPosition: "60% 50%",
    description: "AI document processing from VOVIX: invoices, reports and forms extracted, validated against your rules and reviewed before the fields move on.",
  },
  {
    slug: "data-engineering", anchor: "data", title: "Data engineering",
    problem: "Reporting depends on disconnected sources that arrive in inconsistent formats.",
    stages: ["Files, databases or API feeds", "Ingestion, schemas, transformation and reconciliation", "Validated data with delivery and lineage"],
    question: "How do we find out when data is late?",
    answer: "Set monitoring and delivery checks as part of the scope so the owner can see which source or stage needs attention.",
    photo: "v11-ledger-review", photoPosition: "60% 50%",
    description: "Data engineering from VOVIX: files, databases and API feeds ingested, transformed and reconciled into validated data with delivery checks and lineage.",
  },
  {
    slug: "systems-integration", anchor: "api", title: "Systems integration",
    problem: "Your accounting, payment and operational systems contain different versions of the same record.",
    stages: ["APIs, webhooks and existing exports", "Mappings, reconciliation rules and safe retries", "Records delivered to the right system with visibility"],
    question: "What happens when a system rejects a record?",
    answer: "Capture the error alongside the source record, so the team can see what failed and decide when to retry.",
    photo: "v11-industrial-engineers", photoPosition: "70% 50%",
    description: "Systems integration from VOVIX: accounting, payment and operational systems connected with mappings, reconciliation rules and safe retries.",
  },
  {
    slug: "web-data-monitoring", anchor: "ingest", title: "Web data monitoring",
    problem: "Teams spend time checking the same sites and portals for changes.",
    stages: ["Agreed public sources or your authorized systems", "Scoped collection, change checks and alerts", "Updates and exception reports to the agreed destination"],
    question: "What do we agree before monitoring starts?",
    answer: "Set the sources, permissions, rate limits, and which changes are worth alerting someone about.",
    photo: "v11-team-planning", photoPosition: "50% 40%",
    description: "Web data monitoring from VOVIX: agreed sources checked for changes, with scoped collection, alerts and exception reports to your team.",
  },
  {
    slug: "custom-software", anchor: "tools", title: "Custom software",
    problem: "Your team relies on spreadsheets or shared inboxes as operational interfaces.",
    stages: ["Existing records, roles and team workflows", "A purpose-built interface with the right permissions", "An internal tool that supports the work people already do"],
    question: "What should the first version cover?",
    answer: "Start with one repeated task, the people who own it, and the information that needs to reach the next person.",
    photo: "v11-team-planning", photoPosition: "50% 40%",
    description: "Custom software from VOVIX: internal tools that replace spreadsheets and shared inboxes, built around your records, roles and team workflows.",
  },
  {
    slug: "white-label-engineering", anchor: "white-label", title: "White-label engineering",
    problem: "Your agency needs engineering delivery behind an existing client relationship.",
    stages: ["A scoped brief, agreed ownership and a mutual NDA", "Delivery behind your brand with clear handoff points", "An agreed implementation and documentation for your team"],
    question: "When do we share client details?",
    answer: "A mutual NDA comes first. Start with a general description of the engagement.",
    photo: "v11-team-planning", photoPosition: "50% 40%",
    description: "White-label engineering from VOVIX: delivery behind your agency's brand under a mutual NDA, with clear handoff points and documentation.",
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
