"use client";

import { useEffect, useRef, useState } from "react";

/* Sticky in-page navigation for long pages, with scroll-spy.
   A zero-height sticky row: the pill straddles the hero's lower edge at
   first, then rides just under the floating nav. The active link is the
   last section whose top has passed the nav; it is scrolled into view
   inside the pill on narrow screens.                                   */
export function SubNav({ items }: { items: [label: string, id: string][] }) {
  const [active, setActive] = useState(items[0]?.[1]);
  const [stuck, setStuck] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = items.map(([, id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = 160;
      let cur = els[0]?.id;
      for (const el of els) if (el.getBoundingClientRect().top <= line) cur = el.id;
      setActive(cur);
      const s = sentinel.current?.getBoundingClientRect().top ?? 999;
      setStuck(s < 100);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [items]);

  useEffect(() => {
    const a = rail.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    const r = rail.current;
    if (a && r) r.scrollTo({ left: a.offsetLeft - r.clientWidth / 2 + a.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <>
      <div ref={sentinel} aria-hidden />
      <div className="sticky top-[calc(var(--nav-h)+30px)] z-40 h-0">
        <div className="shell flex justify-center">
          <nav aria-label="Sections on this page"
               className={`-translate-y-1/2 max-w-full rounded-full border p-1 transition-shadow duration-300 ${stuck ? "glass border-line shadow-lifted" : "border-line bg-white shadow-raised"}`}>
            <div ref={rail} className="no-scrollbar flex gap-0.5 overflow-x-auto">
              {items.map(([label, id]) => (
                <a key={id} href={`#${id}`} data-id={id} aria-current={active === id ? "location" : undefined}
                   className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                     active === id ? "bg-navy text-white" : "text-ink-secondary hover:bg-ground-sub hover:text-ink"
                   }`}>
                  {label}
                </a>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
