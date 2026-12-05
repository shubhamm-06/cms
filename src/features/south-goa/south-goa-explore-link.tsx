"use client";

import type { MouseEvent } from "react";
import { southGoaStaysSectionId } from "@/src/features/south-goa/south-goa-stay-extras";

/** Smooth-scrolls to the stays list. The section's own `scroll-mt-*` supplies the sticky-header offset. */
function scrollToStays(event: MouseEvent<HTMLAnchorElement>) {
  const target = document.getElementById(southGoaStaysSectionId);
  if (!target) return;

  event.preventDefault();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  window.history.replaceState(null, "", `#${southGoaStaysSectionId}`);
}

export function SouthGoaExploreLink() {
  return (
    <a
      className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-public-coral-ink px-8 shadow-[0_10px_26px_rgba(214,62,67,0.3)] outline-none transition duration-200 hover:bg-public-tag-ink focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-public-forest motion-safe:hover:-translate-y-0.5 sm:w-auto"
      href={`#${southGoaStaysSectionId}`}
      onClick={scrollToStays}
    >
      <span className="text-[15px] font-bold text-white">Explore stays</span>
    </a>
  );
}
