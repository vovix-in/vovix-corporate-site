"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Mail, Phone } from "lucide-react";
import { whatsapp, WHATSAPP_DISPLAY } from "@/lib/site";

/* The contact page's live status: are we in office hours in Chennai right
   now, and when is the next reply likely. Hours come from the contact
   page (Mon–Fri, 9am–6pm IST). Rendered as "office hours" on the server,
   then resolved against the visitor's clock once mounted.               */

const OPEN = 9, CLOSE = 18; // IST, Mon–Fri
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function istNow() {
  const d = new Date();
  const ist = new Date(d.getTime() + (d.getTimezoneOffset() + 330) * 60000);
  return { day: ist.getDay(), h: ist.getHours() + ist.getMinutes() / 60, label: ist.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }) };
}

function status() {
  const { day, h, label } = istNow();
  const weekday = day >= 1 && day <= 5;
  if (weekday && h >= OPEN && h < CLOSE) return { open: true, line: "Open now", sub: `It is ${label} in Chennai. A person replies today.` };
  let next = day, sameDay = weekday && h < OPEN;
  if (!sameDay) { do { next = (next + 1) % 7; } while (next === 0 || next === 6); }
  const when = sameDay ? "today" : next === (day + 1) % 7 ? "tomorrow" : DAYS[next];
  return { open: false, line: "Outside office hours", sub: `It is ${label} in Chennai. Write now; we reply from 9am IST ${when}.` };
}

export function Availability() {
  const [s, setS] = useState<ReturnType<typeof status> | null>(null);
  useEffect(() => { setS(status()); const t = setInterval(() => setS(status()), 60000); return () => clearInterval(t); }, []);

  const rows = [
    { i: MessageCircle, k: "WhatsApp", v: WHATSAPP_DISPLAY, href: whatsapp("Hi Vovix, I have a question about ______."), ext: true },
    { i: Mail, k: "Email", v: "admin@vovix.in", href: "mailto:admin@vovix.in" },
    { i: Phone, k: "Phone", v: "+91 90806 40562", href: "tel:+919080640562" },
  ];

  return (
    <div className="overflow-hidden rounded-panel border border-line bg-white shadow-lifted">
      <div className="flex items-start gap-3 border-b border-line p-5" aria-live="polite">
        <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0">
          {s?.open && <span className="absolute inset-0 animate-ping rounded-full bg-brand-fill/60" aria-hidden />}
          <span className={`relative h-2.5 w-2.5 rounded-full ${s ? (s.open ? "bg-brand-fill" : "bg-silver") : "bg-line-strong"}`} aria-hidden />
        </span>
        <span>
          <span className="block text-[15px] font-semibold text-ink">{s?.line ?? "Office hours"}</span>
          <span className="mt-0.5 block text-[13px] text-ink-secondary">{s?.sub ?? "Mon–Fri, 9am – 6pm IST. First reply within one business day."}</span>
        </span>
      </div>
      <ul className="divide-y divide-line">
        {rows.map((r) => (
          <li key={r.k}>
            <a href={r.href} {...(r.ext ? { target: "_blank", rel: "noopener noreferrer", "data-place": "contact_hero" } : {})}
               className="group flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-ground-sub">
              <span className="flex h-9 w-9 items-center justify-center rounded-control bg-brand-wash text-brand-ink transition-colors group-hover:bg-navy group-hover:text-brand-fill"><r.i size={16} aria-hidden /></span>
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">{r.k}</span>
                <span className="block text-small font-semibold text-ink">{r.v}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
