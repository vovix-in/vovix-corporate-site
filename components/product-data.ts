/* Shared product copy — server-safe (no "use client"), used by the
   homepage showcase and the /products page. Claims here are checked
   against payroll.vovix.in and the Connect product; keep them in sync. */
export const SHOWCASE = [
  {
    id: "payroll", name: "VOVIX Payroll", tag: "Payroll & compliance",
    status: "Early access", live: false,
    title: "Your factory's payroll, run every month, with every statutory filing proven.",
    body: "Managed payroll, compliance and workforce operations for Tamil Nadu factories with 20 to 150 employees. Vovix runs the month, the owner approves, and PF, ESI, PT, LWF and TDS each carry their own evidence.",
    flow: ["Attendance", "Calculate", "Approve", "Pay", "Prove"],
    points: [
      "Biometric punches reconciled to shifts, overtime at 2x, every exception queued for a person with an owner and a deadline",
      "Maker–checker by design: Vovix prepares, the owner approves, nothing is paid without sign-off",
      "A seven-state proof ledger per filing: a challan counts as done only when the bank debit matches it",
      "Tamil Nadu Factories Rules registers and an inspector-ready proof pack generated from payroll data",
      "Tamil-first employee app with offline payslips; salaries and challans are paid from your own bank",
    ],
    cta: { l: "Book a payroll walkthrough", href: "https://payroll.vovix.in/book-demo" },
    note: "Vovix uploads the PF and ESI files on the EPFO and ESIC portals with your written authorisation, never by API. Your business pays salaries and every challan from its own bank; Vovix does not hold or move funds, and your DSC stays with you.",
  },
  {
    id: "connect", name: "VOVIX Connect", tag: "Customer conversations",
    status: "Early access", live: false,
    title: "Answer every customer on WhatsApp, in Tamil or English, without losing the thread.",
    body: "An AI agent that answers your customers' questions on WhatsApp from your own catalogue, prices and hours, in the language they write in, and hands the conversation to you the moment it needs a person.",
    flow: ["Message", "Understand", "Answer", "Hand off", "Follow up"],
    points: [
      "Replies in Tamil or English, matching the language the customer writes in",
      "Answers come from your catalogue, prices, hours and policies, not from guesswork",
      "A person takes over with one tap, with the whole thread attached",
      "Runs on your WhatsApp Business number; nothing for customers to install",
      "Every conversation logged, so missed chats stop turning into missed sales",
    ],
    cta: { l: "See VOVIX Connect", href: "/connect" },
    note: "Early access. Demo conversations use sample business data; no messages are sent to real customer numbers.",
  },
] as const;
