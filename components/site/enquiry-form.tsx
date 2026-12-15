"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import { track } from "@/lib/analytics";

/* Project enquiry — Figma component 2:4429 (desktop) / 2:4484 (mobile).
   The Figma states (blank, validation, filled, complete) are kept, but the
   prototype's sample data and simulated send are not: this form posts the
   visitor's own words to /api/contact and shows the confirmation only when
   the server says the message was delivered. On any failure the typed text
   stays in the fields and the visitor can retry or send it from their own
   mail app.                                                              */

const TO = "admin@vovix.in";
const EMAIL_RE = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/;

/* A CTA can land here with ?topic=VOVIX+Payroll (PAYROLL_BOOK_URL) or
   ?topic=VOVIX+Connect; the request is then a walkthrough, not a project. */
const TOPICS: Record<string, { eyebrow: string; work: string; workHint: string; systems: string; systemsHint: string; submit: string }> = {
  "VOVIX Payroll": {
    eyebrow: "Walkthrough request / VOVIX Payroll",
    work: "Tell us about your payroll", workHint: "Headcount, shifts, and anything we should know before the walkthrough.",
    systems: "How is payroll done today?", systemsHint: "For example: Excel, our accountant, or payroll software.",
    submit: "Request a walkthrough",
  },
  "VOVIX Connect": {
    eyebrow: "Walkthrough request / VOVIX Connect",
    work: "What do customers ask you most?", workHint: "For example: price and stock, delivery to their area, opening hours.",
    systems: "Your business and website", systemsHint: "For example: a textile shop, with a link to your site or Maps listing.",
    submit: "Request a walkthrough",
  },
};
const PROJECT = {
  eyebrow: "Project enquiry",
  work: "What work needs to move?", workHint: "Describe one recurring task or handoff.",
  systems: "Which systems are involved?", systemsHint: "For example: a shared inbox and accounting software.",
  submit: "Submit enquiry",
};

type Field = "email" | "work" | "systems";
type Status = "idle" | "invalid" | "sending" | "sent" | "failed";

export function EnquiryForm() {
  const uid = useId();
  const [topic, setTopic] = useState<string | null>(null);
  const [values, setValues] = useState<Record<Field, string>>({ email: "", work: "", systems: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState("");
  const doneRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("topic");
    if (t && t in TOPICS) setTopic(t);
  }, []);
  useEffect(() => { if (status === "sent") doneRef.current?.focus(); }, [status]);

  const copy = (topic && TOPICS[topic]) || PROJECT;
  const walkthrough = !!topic;
  const set = (k: Field) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
    if (status === "invalid" || status === "failed") setStatus("idle");
  };

  const subject = () => `${walkthrough ? "Walkthrough request" : "Project enquiry"} — ${topic ?? "Engineering project"}`;
  const body = () => [
    `Email: ${values.email.trim()}`,
    `${copy.systems} ${values.systems.trim() || "(not given)"}`,
    "",
    values.work.trim() || "(no message)",
  ].join("\n");
  const mailto = () => `mailto:${TO}?subject=${encodeURIComponent(subject())}&body=${encodeURIComponent(body())}`;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = values.email.trim();
    const work = values.work.trim();
    const next: Partial<Record<Field, string>> = {};
    if (!EMAIL_RE.test(email)) next.email = email ? "Enter a valid email address, like name@company.com." : "Add your work email.";
    if (!walkthrough && work.length < 20) next.work = work ? "Add a little more detail: a sentence or two (20 characters or more)." : "Describe one workflow.";
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("invalid");
      const first = (["email", "work"] as Field[]).find((k) => next[k]);
      (formRef.current?.elements.namedItem(first!) as HTMLElement | null)?.focus();
      return;
    }

    setStatus("sending");
    const website = String(new FormData(e.currentTarget).get("website") ?? "");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // The API needs a name; the design asks only for an email, so the
          // address's local part stands in and the full address is in Reply-To.
          name: email.split("@")[0],
          email,
          topic: topic ?? "Engineering project",
          message: [work, values.systems.trim() && `\n${copy.systems} ${values.systems.trim()}`].filter(Boolean).join("\n"),
          website,
        }),
      });
      if (res.ok) {
        track("lead_submit", { topic: topic ?? "Engineering project", outcome: "sent" });
        setStatus("sent");
        return;
      }
      const code = await res.json().then((j) => j?.error as string | undefined).catch(() => undefined);
      setFailure(code === "rate_limited"
        ? "Too many attempts from this connection. Wait a few minutes and try again, or email us directly."
        : "We couldn’t send this right now. Your details are still here: try again, or send them from your own email app.");
    } catch {
      setFailure("The connection dropped before the enquiry was sent. Your details are still here: try again, or send them from your own email app.");
    }
    track("lead_submit", { topic: topic ?? "Engineering project", outcome: "failed" });
    setStatus("failed");
  };

  const reset = () => {
    setValues({ email: "", work: "", systems: "" });
    setErrors({});
    setStatus("idle");
  };

  const input = (k: Field) =>
    `mt-[5px] block w-full rounded-[4px] border bg-vx-paper px-2 py-[11px] text-[14px] leading-[22px] text-vx-ink outline-none transition-colors placeholder:text-vx-subdued focus:border-vx-violet focus:ring-2 focus:ring-vx-violet/25 sm:text-[15px] ${
      errors[k] ? "border-vx-label" : "border-vx-line"}`;
  const hasText = !!(values.email || values.work || values.systems);

  return (
    <div className="overflow-hidden rounded-[8px] border border-vx-line bg-vx-white px-[13px] pb-[22px] pt-[19px] sm:px-5">
      <p className="font-mono text-[10px] font-medium uppercase leading-[15px] tracking-[0.045em] text-vx-label">{copy.eyebrow}</p>

      {status === "sent" ? (
        <div className="pb-2 pt-[30px]" aria-live="polite">
          <h2 ref={doneRef} tabIndex={-1} className="font-display text-[36px] font-bold leading-[38px] tracking-[-0.046em] text-vx-ink outline-none lg:text-[47px] lg:leading-[49px] lg:tracking-[-0.035em]">
            {walkthrough ? "Request sent." : "Enquiry sent."}
          </h2>
          <p className="mt-4 max-w-[738px] text-[15px] leading-[23px] text-vx-subdued lg:text-[17px] lg:leading-[25px]">
            It reached the VOVIX inbox. We reply from {TO}, typically within one business day.
          </p>
          <button type="button" onClick={reset} className="mt-7 inline-flex h-11 items-center rounded-[5px] bg-vx-dark px-[13px] text-[12px] font-bold leading-[19px] text-vx-cream hover:bg-[#2B2B37]">
            Send another enquiry
          </button>
        </div>
      ) : (
        <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby={`${uid}-status`} className="mt-[22px]">
          <div className="space-y-[22px]">
            <div>
              <label htmlFor={`${uid}-email`} className="text-[14px] font-bold leading-[22px] text-vx-ink">Work email</label>
              <input id={`${uid}-email`} name="email" type="email" autoComplete="email" inputMode="email" required
                placeholder="name@company.com" value={values.email} onChange={set("email")}
                aria-invalid={!!errors.email} aria-describedby={errors.email ? `${uid}-email-err` : undefined} className={input("email")} />
              {errors.email && <p id={`${uid}-email-err`} className="mt-1 text-[12px] font-semibold leading-[18px] text-vx-label">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor={`${uid}-work`} className="text-[14px] font-bold leading-[22px] text-vx-ink">
                {copy.work}{walkthrough && <span className="font-normal text-vx-subdued"> (optional)</span>}
              </label>
              <textarea id={`${uid}-work`} name="work" rows={2} required={!walkthrough}
                placeholder={copy.workHint} value={values.work} onChange={set("work")}
                aria-invalid={!!errors.work} aria-describedby={errors.work ? `${uid}-work-err` : undefined}
                className={`${input("work")} min-h-[47px] resize-y`} />
              {errors.work && <p id={`${uid}-work-err`} className="mt-1 text-[12px] font-semibold leading-[18px] text-vx-label">{errors.work}</p>}
            </div>
            <div>
              <label htmlFor={`${uid}-systems`} className="text-[14px] font-bold leading-[22px] text-vx-ink">
                {copy.systems} <span className="font-normal text-vx-subdued">(optional)</span>
              </label>
              <input id={`${uid}-systems`} name="systems" placeholder={copy.systemsHint} value={values.systems} onChange={set("systems")} className={input("systems")} />
            </div>
            {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor={`${uid}-website`}>Website</label>
              <input id={`${uid}-website`} name="website" tabIndex={-1} autoComplete="off" />
            </div>
          </div>

          <div id={`${uid}-status`} role="status" aria-live="polite" className="mt-[22px] min-h-[20px] text-[12px] leading-[20px] sm:text-[14px]">
            {status === "invalid" && (
              <p className="text-vx-label">{walkthrough ? "Add an email before continuing." : "Add an email and describe a workflow before continuing."}</p>
            )}
            {status === "failed" && (
              <p className="text-vx-label">
                {failure}{" "}
                <a href={mailto()} className="font-bold underline underline-offset-2">Open in my email app</a>
              </p>
            )}
            {status === "sending" && <p className="text-vx-subdued">Sending…</p>}
            {(status === "idle") && <p className="text-vx-subdued">We reply from {TO}, typically within one business day.</p>}
          </div>

          <div className="mt-[26px] flex flex-wrap gap-[17px] sm:gap-[21px]">
            <button type="submit" disabled={status === "sending"}
              className="inline-flex h-11 items-center rounded-[5px] bg-vx-dark px-[13px] text-[12px] font-bold leading-[19px] text-vx-cream hover:bg-[#2B2B37] disabled:cursor-wait disabled:opacity-70">
              {status === "sending" ? "Sending…" : status === "failed" ? "Try again" : copy.submit}
            </button>
            {hasText && status !== "sending" && (
              <button type="button" onClick={reset}
                className="inline-flex h-11 items-center rounded-[5px] border border-vx-line px-[13px] text-[11px] font-bold leading-[18px] text-vx-ink hover:border-vx-ink">
                Clear form
              </button>
            )}
            {walkthrough && (
              <button type="button" onClick={() => { setTopic(null); window.history.replaceState(null, "", "/contact#form"); }}
                className="inline-flex h-11 items-center px-1 text-[12px] font-semibold text-vx-subdued underline underline-offset-4 hover:text-vx-ink">
                This is a project, not a walkthrough
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
