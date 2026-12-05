"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";

export type StaySlide = { alt: string; src: string };

/**
 * Photo slider for one stay card: a native scroll-snap strip, so phones swipe with no gesture
 * code, plus arrows (from `sm`) and dots. It stops at the first and last photo and never autoplays.
 *
 * Only the first photo is rendered at first. A neighbouring photo is added the moment the visitor
 * shows intent (hover, touch, focus, scroll, arrow or dot), so a card the visitor never touches
 * downloads exactly one image. Each photo keeps its empty slot until then, so the strip never
 * changes width.
 */
export function SouthGoaStaySlider({ name, sizes, slides }: { name: string; sizes: string; slides: StaySlide[] }) {
  const strip = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [rendered, setRendered] = useState<ReadonlySet<number>>(() => new Set([0]));
  const last = slides.length - 1;

  function wake(...positions: number[]) {
    setRendered((current) => {
      const next = new Set(current);
      positions.forEach((position) => {
        if (position >= 0 && position <= last) next.add(position);
      });

      return next.size === current.size ? current : next;
    });
  }

  function goTo(position: number) {
    const element = strip.current;
    if (!element || position < 0 || position > last) return;
    wake(position);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ behavior: reduceMotion ? "instant" : "smooth", left: position * element.clientWidth });
  }

  const arrow =
    "absolute top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-public-ink shadow-[0_2px_10px_rgba(0,0,0,0.25)] outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-public-coral disabled:invisible sm:inline-flex";

  return (
    <div aria-label={`Photos of ${name}`} aria-roledescription="carousel" className="absolute inset-0" role="group">
      <div
        className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onFocus={() => wake(index + 1)}
        onPointerEnter={() => wake(index + 1)}
        onScroll={(event) => {
          const { clientWidth, scrollLeft } = event.currentTarget;
          const position = Math.round(scrollLeft / clientWidth);
          setIndex(position);
          wake(position - 1, position, position + 1);
        }}
        onTouchStart={() => wake(index + 1)}
        ref={strip}
      >
        {slides.map((slide, position) => (
          <div
            aria-label={`${position + 1} of ${slides.length}`}
            aria-roledescription="slide"
            className="relative h-full w-full shrink-0 snap-center"
            key={slide.src}
            role="group"
          >
            {rendered.has(position) ? <Image alt={slide.alt} className="object-cover" fill sizes={sizes} src={slide.src} /> : null}
          </div>
        ))}
      </div>

      {slides.length > 1 ? (
        <>
          <button aria-label="Previous photo" className={`${arrow} left-3`} disabled={index === 0} onClick={() => goTo(index - 1)} type="button">
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button aria-label="Next photo" className={`${arrow} right-3`} disabled={index === last} onClick={() => goTo(index + 1)} type="button">
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
          <div className="absolute inset-x-0 bottom-2 z-10 flex justify-center">
            <div className="flex items-center rounded-full bg-black/25 px-1 backdrop-blur-sm">
              {slides.map((slide, position) => (
                <button
                  aria-current={position === index ? "true" : undefined}
                  aria-label={`Show photo ${position + 1}`}
                  className="group/dot flex h-6 w-6 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white"
                  key={slide.src}
                  onClick={() => goTo(position)}
                  type="button"
                >
                  <span className={`h-1.5 rounded-full bg-white transition-all ${position === index ? "w-4" : "w-1.5 opacity-60"}`} />
                </button>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
