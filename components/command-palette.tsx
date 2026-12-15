"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, CornerDownLeft, Search, Box, Wrench, FileText, Zap } from "lucide-react";
import type { IndexItem } from "@/lib/site-index";

/* ⌘K / Ctrl+K / "/" — jump anywhere on the site from the keyboard.
   Opened by the shortcut or by any element carrying data-palette (the
   nav's search button). A modal dialog with a combobox and listbox, so
   screen readers hear the active option; focus returns where it was.  */

const ICON = { Products: Box, Services: Wrench, Pages: FileText, Actions: Zap } as const;
const ORDER: IndexItem["group"][] = ["Products", "Services", "Pages", "Actions"];
const isExt = (h: string) => /^(https?:|mailto:|tel:)/.test(h);

function score(item: IndexItem, q: string) {
  if (!q) return 1;
  const label = item.label.toLowerCase();
  const hay = `${label} ${item.hint} ${item.keywords ?? ""}`.toLowerCase();
  let s = 0;
  for (const w of q.toLowerCase().split(/\s+/).filter(Boolean)) {
    if (label.startsWith(w)) s += 4;
    else if (label.includes(w)) s += 3;
    else if (hay.includes(w)) s += 1;
    else return 0;
  }
  return s;
}

export function CommandPalette({ items }: { items: IndexItem[] }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const back = useRef<HTMLElement | null>(null);

  const results = useMemo(() => {
    const hits = items.map((it) => ({ it, s: score(it, q) })).filter((x) => x.s > 0);
    if (q) hits.sort((a, b) => b.s - a.s);
    else hits.sort((a, b) => ORDER.indexOf(a.it.group) - ORDER.indexOf(b.it.group));
    return hits.map((x) => x.it);
  }, [items, q]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest?.("input, textarea, select, [contenteditable=true]");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing && !open)) {
        e.preventDefault();
        back.current = document.activeElement as HTMLElement;
        setOpen((o) => !o);
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = (e.target as Element)?.closest?.("[data-palette]");
      if (t) { e.preventDefault(); back.current = t as HTMLElement; setOpen(true); }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, [open]);

  useEffect(() => {
    if (!open) { back.current?.focus?.(); return; }
    setQ(""); setActive(0);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => input.current?.focus());
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  useEffect(() => { setActive(0); }, [q]);
  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  const go = (it: IndexItem) => {
    setOpen(false);
    if (isExt(it.href) && /^https?:/.test(it.href)) window.open(it.href, "_blank", "noopener,noreferrer");
    else window.location.href = it.href;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter" && results[active]) { e.preventDefault(); go(results[active]); }
    else if (e.key === "Tab") e.preventDefault(); // focus stays in the dialog
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]" role="presentation" onKeyDown={onKeyDown}>
      <button aria-label="Close search" tabIndex={-1} className="fade-in absolute inset-0 bg-navy-deep/45 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
      <div role="dialog" aria-modal="true" aria-label="Search the VOVIX site"
           className="relative w-full max-w-[620px] overflow-hidden rounded-panel border border-white/60 bg-white shadow-floating [animation:paletteIn_.24s_var(--ease-out)_both]">
        <div className="flex items-center gap-3 border-b border-line px-5">
          <Search size={18} className="shrink-0 text-ink-muted" aria-hidden />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pages, products, services…"
                 role="combobox" aria-expanded="true" aria-controls="palette-list" aria-autocomplete="list"
                 aria-activedescendant={results[active] ? `pal-${active}` : undefined}
                 className="h-14 w-full bg-transparent text-body text-ink outline-none placeholder:text-ink-muted" />
          <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[10.5px] text-ink-muted sm:block">Esc</kbd>
        </div>

        <ul ref={list} id="palette-list" role="listbox" aria-label="Results" className="max-h-[min(56vh,440px)] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-4 py-10 text-center text-small text-ink-muted">Nothing matches &ldquo;{q}&rdquo;. Try &ldquo;payroll&rdquo;, &ldquo;WhatsApp&rdquo; or &ldquo;pricing&rdquo;.</li>}
          {ORDER.map((g) => {
            const rows = results.filter((r) => r.group === g);
            if (!rows.length) return null;
            const Icon = ICON[g];
            return (
              <li key={g} role="presentation">
                <p className="px-3 pb-1.5 pt-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-muted">{g}</p>
                <ul role="presentation">
                  {rows.map((it) => {
                    const idx = results.indexOf(it);
                    const on = idx === active;
                    return (
                      <li key={it.href + it.label} id={`pal-${idx}`} data-i={idx} role="option" aria-selected={on}
                          onMouseMove={() => setActive(idx)} onClick={() => go(it)}
                          className={`flex cursor-pointer items-center gap-3 rounded-control px-3 py-2.5 ${on ? "bg-ground-sub" : ""}`}>
                        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-control ${on ? "bg-navy text-brand-fill" : "bg-brand-wash text-brand-ink"}`}><Icon size={15} aria-hidden /></span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[14.5px] font-semibold text-ink">{it.label}</span>
                          <span className="block truncate text-[12.5px] text-ink-muted">{it.hint}</span>
                        </span>
                        {on && (isExt(it.href) ? <ArrowUpRight size={15} className="text-ink-muted" aria-hidden /> : <CornerDownLeft size={15} className="text-ink-muted" aria-hidden />)}
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between gap-4 border-t border-line bg-ground-sub px-5 py-2.5 font-mono text-[10.5px] text-ink-muted">
          <span className="flex items-center gap-3"><span><kbd>↑</kbd> <kbd>↓</kbd> to move</span><span><kbd>↵</kbd> to open</span></span>
          <span>VOVIX · {results.length} results</span>
        </div>
      </div>
    </div>
  );
}
