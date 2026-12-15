"use client";

import { useEffect } from "react";

/* Mounted once in the root layout. One delegated pointer listener feeds
   every .spotlight element its cursor position (--mx, --my), so cards
   need no handlers of their own. Touch and reduced-motion skip it.     */
export function Effects() {
  useEffect(() => {
    if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last: PointerEvent | null = null;
    const paint = () => {
      raf = 0;
      if (!last) return;
      const el = (last.target as Element | null)?.closest?.<HTMLElement>(".spotlight");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${last.clientX - r.left}px`);
      el.style.setProperty("--my", `${last.clientY - r.top}px`);
    };
    const on = (e: PointerEvent) => { last = e; if (!raf) raf = requestAnimationFrame(paint); };
    document.addEventListener("pointermove", on, { passive: true });
    return () => { document.removeEventListener("pointermove", on); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
