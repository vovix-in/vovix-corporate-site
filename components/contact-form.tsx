"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Mail, Copy, Check, AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "./ui";
import { track } from "@/lib/analytics";

/* Submission path: the form posts to /api/contact, which delivers the
   enquiry to our inbox. We only show "sent" when the server confirms it.
   If that fails for any reason, we fall back to composing the email in
   the visitor's own mail app, with a copy-to-clipboard fallback if no
   client opens — so an enquiry is never silently lost.                */

const TO = "admin@vovix.in";
const TOPICS = [
  "Workflow automation", "AI document processing", "Data pipelines", "API & system integration",
  "Web data ingestion", "Custom software / internal tools", "White-label partnership",
  "VOVIX Payroll", "VOVIX Connect", "Something else",
];

/* The button says what the visitor is asking for. */
const SUBMIT: Record<string, string> = { "VOVIX Payroll": "Request a payroll walkthrough", "VOVIX Connect": "Request a Connect walkthrough" };

/* A walkthrough request asks the two things that decide the first reply;
   a project enquiry asks for the workflow in the visitor's own words.    */
const HEADCOUNT = ["Under 20", "20 – 49", "50 – 99", "100 – 150", "More than 150"];
const PAYROLL_TODAY = ["Excel or by hand", "Our accountant or CA", "Payroll software we run ourselves", "Another payroll provider", "Not sure"];
const BUSINESS_TYPE = ["Shop or showroom", "Clinic, salon or other service", "Restaurant or food", "Education or coaching", "Real estate or rentals", "Something else"];

const MESSAGE: Record<string, { label: string; placeholder: string; required: boolean }> = {
  "VOVIX Payroll": { label: "Anything we should know before the walkthrough", placeholder: "e.g. Two shifts, biometric attendance, ESI applies to about half the people…", required: false },
  "VOVIX Connect": { label: "What do customers ask you most?", placeholder: "e.g. Price and stock of a model, delivery to their area, opening hours…", required: false },
};
const DEFAULT_MESSAGE = { label: "Describe the workflow or integration", placeholder: "e.g. We receive ~800 purchase invoices a month by email and key them into Tally by hand…", required: true };
const EXTRA_FIELDS = ["headcount", "payroll_today", "business_type", "link"];

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export function ContactForm({ dark = false, defaultTopic }: { dark?: boolean; defaultTopic?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "handed" | "copied">("idle");
  const [draft, setDraft] = useState("");
  const [topic, setTopic] = useState<string>(defaultTopic && (TOPICS as readonly string[]).includes(defaultTopic) ? defaultTopic : TOPICS[0]);

  // A CTA can land here with ?topic=VOVIX+Payroll so the visitor doesn't re-pick it.
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("topic");
    if (t && (TOPICS as readonly string[]).includes(t)) setTopic(t);
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const next: Errors = {};
    if (!v("name")) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) next.email = "Enter a valid email so we can reply.";
    const msg = MESSAGE[v("topic")] ?? DEFAULT_MESSAGE;
    if (msg.required && v("message").length < 20) next.message = "A sentence or two about the workflow helps us reply usefully (20+ characters).";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    const subject = `${v("topic").startsWith("VOVIX") ? "Walkthrough request" : "Project enquiry"} — ${v("topic")}${v("company") ? ` — ${v("company")}` : ""}`;
    const lines = [`Name: ${v("name")}`, `Email: ${v("email")}`];
    if (v("company")) lines.push(`Company: ${v("company")}`);
    lines.push(`Topic: ${v("topic")}`);
    if (v("headcount")) lines.push(`People on the payroll: ${v("headcount")}`);
    if (v("payroll_today")) lines.push(`Payroll today: ${v("payroll_today")}`);
    if (v("business_type")) lines.push(`Business type: ${v("business_type")}`);
    if (v("link")) lines.push(`Link: ${v("link")}`);
    lines.push("", v("message") || "(no message)");
    const body = lines.join("\n");
    setDraft(`To: ${TO}\nSubject: ${subject}\n\n${body}`);

    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(["name", "email", "company", "topic", "message", "website", ...EXTRA_FIELDS].map((k) => [k, v(k)]))),
      });
      if (res.ok) { form.reset(); setState("sent"); track("lead_submit", { topic: v("topic"), outcome: "sent" }); return; }
    } catch { /* network failure: fall through to the mail-app handoff */ }
    track("lead_submit", { topic: v("topic"), outcome: "mail_app" });
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setState("handed");
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(draft); setState("copied"); } catch { /* clipboard blocked: the text is visible to select */ }
  };

  const label = dark ? "text-white/80" : "text-ink";
  const input = `mt-1.5 block w-full rounded-control border px-3.5 py-3 text-[15px] outline-none transition-colors placeholder:text-ink-muted/70 focus:border-cyan-ink focus:ring-2 focus:ring-cyan-fill/40 ${
    dark ? "border-white/15 bg-white text-ink" : "border-line-strong bg-white text-ink"}`;
  const err = (k: keyof Errors) => errors[k] && (
    <p id={`${k}-err`} className={`mt-1.5 flex items-center gap-1.5 text-[12.5px] font-semibold ${dark ? "text-[#FFB4AE]" : "text-state-crit"}`}>
      <AlertCircle size={13} aria-hidden />{errors[k]}
    </p>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-describedby="form-note">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={`text-[13px] font-semibold ${label}`}>Name <span aria-hidden>*</span></label>
          <input id="cf-name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} className={input} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="cf-email" className={`text-[13px] font-semibold ${label}`}>Work email <span aria-hidden>*</span></label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} className={input} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="cf-company" className={`text-[13px] font-semibold ${label}`}>Company</label>
          <input id="cf-company" name="company" autoComplete="organization" className={input} />
        </div>
        <div>
          <label htmlFor="cf-topic" className={`text-[13px] font-semibold ${label}`}>What is this about?</label>
          <select id="cf-topic" name="topic" className={input} value={topic} onChange={(e) => setTopic(e.target.value)}>
            {TOPICS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
      {topic === "VOVIX Payroll" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cf-headcount" className={`text-[13px] font-semibold ${label}`}>People on the payroll</label>
            <select id="cf-headcount" name="headcount" className={input} defaultValue="">
              <option value="">Choose…</option>
              {HEADCOUNT.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="cf-payroll-today" className={`text-[13px] font-semibold ${label}`}>How is payroll done today?</label>
            <select id="cf-payroll-today" name="payroll_today" className={input} defaultValue="">
              <option value="">Choose…</option>
              {PAYROLL_TODAY.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>
      )}
      {topic === "VOVIX Connect" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cf-business-type" className={`text-[13px] font-semibold ${label}`}>What kind of business?</label>
            <select id="cf-business-type" name="business_type" className={input} defaultValue="">
              <option value="">Choose…</option>
              {BUSINESS_TYPE.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="cf-link" className={`text-[13px] font-semibold ${label}`}>Catalogue, website or Instagram link</label>
            <input id="cf-link" name="link" type="url" inputMode="url" placeholder="https://" className={input} />
          </div>
        </div>
      )}
      <div>
        <label htmlFor="cf-message" className={`text-[13px] font-semibold ${label}`}>{(MESSAGE[topic] ?? DEFAULT_MESSAGE).label}{(MESSAGE[topic] ?? DEFAULT_MESSAGE).required && <span aria-hidden> *</span>}</label>
        <textarea id="cf-message" name="message" rows={topic.startsWith("VOVIX") ? 3 : 5} required={(MESSAGE[topic] ?? DEFAULT_MESSAGE).required} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined}
          placeholder={(MESSAGE[topic] ?? DEFAULT_MESSAGE).placeholder} className={`${input} resize-y`} />
        {err("message")}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots that fill it are dropped server-side. */}
      <div className="hidden" aria-hidden>
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <Button type="submit" size="lg" disabled={state === "sending"}><Mail size={17} aria-hidden /> {state === "sending" ? "Sending…" : SUBMIT[topic] ?? "Discuss Your Project"}</Button>
        <p id="form-note" className={`text-[12.5px] leading-snug ${dark ? "text-white/60" : "text-ink-muted"}`}>
          Sends this message straight to {TO}. We reply to the email you enter.
        </p>
      </div>

      <div aria-live="polite">
        {state === "sent" && (
          <div className={`rise mt-2 flex items-start gap-3 rounded-card border p-4 ${dark ? "border-white/15 bg-white/[0.05]" : "border-line bg-ground-sub"}`}>
            <CheckCircle2 size={18} className={`mt-0.5 shrink-0 ${dark ? "text-brand-onspec" : "text-brand-ink"}`} aria-hidden />
            <div>
              <p className={`text-[13.5px] font-semibold ${dark ? "text-white" : "text-ink"}`}>Message sent — it is in our inbox.</p>
              <p className={`mt-1 text-[12.5px] ${dark ? "text-white/60" : "text-ink-muted"}`}>We will reply to the email address you entered.</p>
            </div>
          </div>
        )}
        {(state === "handed" || state === "copied") && (
          <div className={`rise mt-2 rounded-card border p-4 ${dark ? "border-white/15 bg-white/[0.05]" : "border-line bg-ground-sub"}`}>
            <p className={`text-[13.5px] font-semibold ${dark ? "text-white" : "text-ink"}`}>
              We could not send this from the site, so your message is ready in your email app — press send there to reach us.
            </p>
            <p className={`mt-1 text-[12.5px] ${dark ? "text-white/60" : "text-ink-muted"}`}>
              No email app opened? Copy the message and send it to <a className="font-semibold underline" href={`mailto:${TO}`}>{TO}</a>.
            </p>
            <button type="button" onClick={copy} className={`mt-3 inline-flex items-center gap-1.5 rounded-control border px-3 py-2 text-[12.5px] font-semibold ${dark ? "border-white/20 text-white hover:bg-white/10" : "border-line-strong text-ink hover:bg-white"}`}>
              {state === "copied" ? <><Check size={14} aria-hidden /> Copied</> : <><Copy size={14} aria-hidden /> Copy message</>}
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
