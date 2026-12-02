"use client";

import { useEffect, useState } from "react";

/**
 * Previous/next buttons for the guest reviews row on `/property/[slug]`. Receives only the
 * scroller's id: the reviews stay server rendered. Scrolls by one card (first card width plus
 * the row gap); smoothness comes from the row's `motion-safe:scroll-smooth`.
 */
export function TestimonialArrows({ targetId }: { targetId: string }) {
  const [edges, setEdges] = useState({ end: false, start: true });

  useEffect(() => {
    const row = document.getElementById(targetId);
    if (!row) return;

    const update = () =>
      setEdges({
        end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 2,
        start: row.scrollLeft <= 2,
      });
    // The observer also reports once on observe, which sets the initial state.
    const observer = new ResizeObserver(update);
    observer.observe(row);
    row.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, [targetId]);

  const scroll = (direction: 1 | -1) => {
    const row = document.getElementById(targetId);
    const card = row?.firstElementChild as HTMLElement | null;
    if (!row || !card) return;
    row.scrollBy({ left: direction * (card.offsetWidth + parseFloat(getComputedStyle(row).columnGap || "0")) });
  };

  const button =
    "flex h-9 w-9 items-center justify-center rounded-full border border-public-control bg-white text-public-ink outline-none transition-colors hover:border-public-ink focus-visible:ring-2 focus-visible:ring-public-coral focus-visible:ring-offset-2 disabled:opacity-40 disabled:hover:border-public-control";

  return (
    <div className="hidden shrink-0 gap-2 md:flex">
      <button aria-label="Previous reviews" className={button} disabled={edges.start} onClick={() => scroll(-1)} type="button">
        <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button aria-label="Next reviews" className={button} disabled={edges.end} onClick={() => scroll(1)} type="button">
        <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </div>
  );
}
