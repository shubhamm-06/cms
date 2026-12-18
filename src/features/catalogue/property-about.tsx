"use client";

import { ChevronRight } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { ShowMoreDialog } from "@/components/ui/show-more-dialog";

/**
 * "About this stay": the tagline, then the description clamped to five lines,
 * with "Show more" opening the full text in the shared dialog.
 *
 * The button appears only when the text is really clamped. That can only be
 * measured in the browser, so the server render guesses from the text length
 * (the guess is right for most listings) and a layout effect corrects it before
 * paint, which keeps layout shift to the rare wrong guess.
 */

const likelyClampedLength = 320;

export function PropertyAbout({
  glance,
  heading,
  paragraphs,
  tagline,
}: {
  /** The "At a glance" facts, shown here below `md` only; from `md` they sit under the page title. */
  glance: string | null;
  heading: string;
  /** Description blocks in reading order; each keeps its own line breaks. */
  paragraphs: string[];
  tagline: string | null;
}) {
  const body = useRef<HTMLDivElement>(null);
  const [clamped, setClamped] = useState(() => paragraphs.join("\n\n").length > likelyClampedLength);

  useLayoutEffect(() => {
    const element = body.current;
    if (!element) return;

    const measure = () => setClamped(element.scrollHeight > element.clientHeight + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section>
      <h2 className="mb-4 text-[21px] font-bold leading-tight tracking-[-0.01em] text-public-ink sm:text-[23px]">{heading}</h2>
      {glance ? <p className="mb-4 text-[15px] leading-6 text-public-muted [overflow-wrap:anywhere] md:hidden">{glance}</p> : null}
      {tagline ? (
        <p className="mb-3.5 text-[16.5px] font-semibold leading-[1.6] text-public-ink sm:text-[17.5px]">{tagline}</p>
      ) : null}
      {paragraphs.length > 0 ? (
        <div
          className="line-clamp-6 whitespace-pre-line text-[15.5px] leading-[1.7] text-public-body sm:text-base md:line-clamp-5"
          ref={body}
        >
          {paragraphs.join("\n\n")}
        </div>
      ) : null}
      {clamped ? (
        <ShowMoreDialog
          title={heading}
          trigger={
            <button
              // Below md: a full-width grey button. From md: the existing underlined link.
              className="mt-4 flex min-h-12 w-full items-center justify-center gap-1 rounded-lg bg-public-hover text-[15px] font-semibold text-public-ink outline-none focus-visible:ring-2 focus-visible:ring-public-coral focus-visible:ring-offset-2 md:mt-3 md:inline-flex md:min-h-11 md:w-auto md:justify-start md:bg-transparent md:underline md:underline-offset-4 md:hover:text-public-coral-hover"
              type="button"
            >
              Show more
              <ChevronRight aria-hidden="true" className="hidden h-4 w-4 md:block" />
            </button>
          }
        >
          {tagline ? (
            <p className="mb-4 text-[17px] font-semibold leading-[1.6] text-public-ink">{tagline}</p>
          ) : null}
          <div className="grid gap-4">
            {/* Blank lines inside a field are paragraph breaks; single line breaks are kept. */}
            {paragraphs.flatMap((text) => text.split(/\n\s*\n/)).map((paragraph) => (
              <p className="whitespace-pre-line text-[15.5px] leading-[1.7] text-public-body sm:text-base" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
        </ShowMoreDialog>
      ) : null}
    </section>
  );
}
