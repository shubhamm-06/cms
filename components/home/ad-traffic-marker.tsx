"use client";

import { useLayoutEffect } from "react";
import { adTrafficScript, applyAdTraffic } from "@/src/lib/ad-traffic";

/**
 * Marks `<html>` with `data-ad-traffic` for paid-click visitors (see `src/lib/ad-traffic.ts`).
 * Render it before the header. On a full page load the inline script runs during HTML parsing, before
 * first paint, so hidden items never flash. On client-side navigations scripts do not run, so the layout
 * effect applies the same function before the new route paints. The script is inert (`text/plain`) on
 * the client; `suppressHydrationWarning` accepts that type difference.
 */
export function AdTrafficMarker() {
  useLayoutEffect(() => {
    applyAdTraffic(window);
  }, []);

  return (
    <script
      dangerouslySetInnerHTML={{ __html: adTrafficScript }}
      suppressHydrationWarning
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
    />
  );
}
