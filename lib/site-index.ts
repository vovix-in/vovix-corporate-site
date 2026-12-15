import { PAYROLL_BOOK_URL, whatsapp } from "./site";

/* One index of where things are on the site. The command palette (⌘K)
   searches it; keep it in step with the nav and footer when pages move. */

export type IndexItem = { label: string; hint: string; href: string; group: "Pages" | "Products" | "Services" | "Actions"; keywords?: string };

export const SITE_INDEX: IndexItem[] = [
  { group: "Products", label: "VOVIX Payroll", hint: "Managed payroll for Tamil Nadu factories", href: "/payroll", keywords: "pf esi pt lwf tds payslip factory compliance salary" },
  { group: "Products", label: "Payroll pricing", hint: "Per employee, per month", href: "/payroll/pricing", keywords: "cost price plan founder" },
  { group: "Products", label: "Estimate your PF cost", hint: "Payroll pricing · calculator", href: "/payroll/pricing#pf-estimate", keywords: "provident fund calculator" },
  { group: "Products", label: "VOVIX Connect", hint: "Customer conversations answered on WhatsApp", href: "/connect", keywords: "whatsapp chat agent bot tamil" },
  { group: "Products", label: "All products", hint: "Payroll and Connect side by side", href: "/products" },

  { group: "Services", label: "Workflow automation", hint: "Approvals, reconciliation, scheduled jobs", href: "/services/workflow-automation" },
  { group: "Services", label: "AI document intelligence", hint: "Invoices and statements read into data", href: "/services/document-intelligence", keywords: "ocr tally invoice" },
  { group: "Services", label: "Data engineering & pipelines", hint: "Ingest, reconcile, deliver", href: "/services/data-engineering", keywords: "etl" },
  { group: "Services", label: "API & system integration", hint: "CRMs, gateways, accounting platforms", href: "/services/systems-integration" },
  { group: "Services", label: "Web data ingestion & monitoring", hint: "Change detection and alerts", href: "/services/web-data-monitoring", keywords: "scraping" },
  { group: "Services", label: "Custom software & internal tools", hint: "Dashboards and operational apps", href: "/services/custom-software" },
  { group: "Services", label: "White-label automation", hint: "Delivered behind your brand under NDA", href: "/services/white-label-engineering", keywords: "agency partner" },

  { group: "Pages", label: "Home", hint: "vovix.in", href: "/" },
  { group: "Pages", label: "Follow one invoice", hint: "Home · interactive sample", href: "/#example", keywords: "demo walkthrough invoice" },
  { group: "Pages", label: "Engineering services", hint: "Seven ways we can help", href: "/services" },
  { group: "Pages", label: "Platform", hint: "The engine under every product", href: "/platform", keywords: "architecture integrations" },
  { group: "Pages", label: "About VOVIX", hint: "Company", href: "/about", keywords: "team founder chennai" },
  { group: "Pages", label: "Customer stories", hint: "What we built, and what it changed", href: "/customers" },
  { group: "Pages", label: "Contact", hint: "Book a walkthrough or discuss a project", href: "/contact" },
  { group: "Pages", label: "Privacy policy", hint: "Legal", href: "/legal/privacy" },
  { group: "Pages", label: "Terms of use", hint: "Legal", href: "/legal/terms" },

  { group: "Actions", label: "Book a payroll walkthrough", hint: "Contact form", href: PAYROLL_BOOK_URL, keywords: "demo meeting call" },
  { group: "Actions", label: "Message us on WhatsApp", hint: "Tamil or English", href: whatsapp(), keywords: "chat" },
  { group: "Actions", label: "Email admin@vovix.in", hint: "A person replies", href: "mailto:admin@vovix.in", keywords: "mail" },
  { group: "Actions", label: "Call +91 90806 40562", hint: "Phone", href: "tel:+919080640562", keywords: "phone" },
];
