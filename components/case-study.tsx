"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/* Fires case_viewed once when a customer story is opened. The story page
   itself is a server component; this is the only client piece it needs.
   CTAs on the page carry data-event="case_cta_clicked" instead.       */
// Once per page load, even when React StrictMode re-runs effects in development.
let fired = "";

export function CaseViewed({ slug }: { slug: string }) {
  useEffect(() => {
    if (fired === slug) return;
    fired = slug;
    track("case_viewed", { case: slug });
  }, [slug]);
  return null;
}
