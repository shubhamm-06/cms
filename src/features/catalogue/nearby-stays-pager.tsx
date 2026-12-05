"use client";

import { useEffect, useState } from "react";

/**
 * Page counter and previous/next buttons for "More stays nearby". Receives only the scroller's id:
 * the cards stay server rendered. One page is one full row width (cards plus gap), so a press moves
 * exactly one page and scroll-snap settles on a card edge. Smoothness comes from the row's
 * `motion-safe:scroll-smooth`, which reduced-motion users do not get. Nothing renders for a single
 * page, and below `md` the row is swipe only.
 */
export function NearbyStaysPager({ targetId }: { targetId: string }) {
  const [state, setState] = useState({ page: 1, pages: 1 });

  useEffect(() => {
    const row = document.getElementById(targetId);
    if (!row) return;

    const update = () => {
      const gap = parseFloat(getComputedStyle(row).columnGap || "0") || 0;
      const step = row.clientWidth + gap;
      const maxScroll = row.scrollWidth - row.clientWidth;
      const pages = maxScroll <= 2 ? 1 : Math.ceil(maxScroll / step - 0.02) + 1;
      const page = row.scrollLeft >= maxScroll - 2 ? pages : Math.min(pages, Math.round(row.scrollLeft / step) + 1);
      setState((previous) => (previous.page === page && previous.pages === pages ? previous : { page, pages }));
    };

    // The observer also reports once on observe, which sets the initial state.
    const observer = new ResizeObserver(update);
    observer.observe(row);
    row.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, [targetId]);

  if (state.pages <= 1) return null;

  const scroll = (direction: 1 | -1) => {
    const row = document.getElementById(targetId);
    if (!row) return;

    row.scrollBy({ left: direction * (row.clientWidth + (parseFloat(getComputedStyle(row).columnGap || "0") || 0)) });
  };

  const button =
    "flex h-8 w-8 items-center justify-center rounded-full border border-public-control bg-white text-public-ink outline-none transition-colors hover:border-public-ink focus-visible:ring-2 focus-visible:ring-public-coral focus-visible:ring-offset-2 disabled:opacity-40 disabled:hover:border-public-control";

  return (
    <div className="hidden shrink-0 items-center gap-3 md:flex">
      <span aria-live="polite" className="text-[13px] tabular-nums leading-5 text-public-muted">
        {`${state.page} / ${state.pages}`}
      </span>
      <div className="flex gap-2">
        <button aria-label="Previous stays" className={button} disabled={state.page <= 1} onClick={() => scroll(-1)} type="button">
          <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button aria-label="Next stays" className={button} disabled={state.page >= state.pages} onClick={() => scroll(1)} type="button">
          <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
