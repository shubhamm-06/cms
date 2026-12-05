import type { ReactNode } from "react";
import {
  GENERAL,
  REVIEWS_BY_GROUP,
  SLUG_OVERRIDES,
  splitReviewPreview,
  type Testimonial,
  type TestimonialGroupKey,
} from "@/src/data/testimonials";
import { TestimonialArrows } from "@/src/features/catalogue/testimonial-arrows";
import { cn } from "@/src/lib/utils/cn";

/**
 * "What our guests say" on `/property/[slug]`: hand-picked Airbnb reviews from static data,
 * shown as one scroll-snap row of short quote cards on every breakpoint. Review text is
 * server rendered; the only client code is the md+ arrow buttons, which get just the row id.
 * "Read more" is a visually hidden checkbox, so expanding a card needs no JS.
 *
 * The reviews come from the host profile, not this exact listing, so the section never shows
 * an overall score and never emits Review/AggregateRating structured data.
 */

const minReviews = 3;
const maxReviews = 6;
const scrollerId = "guest-reviews-row";

/** Checked in order, so the first matching group wins. */
const groupKeywords: [TestimonialGroupKey, RegExp][] = [
  ["panjim", /panjim|panaji|miramar|fontainhas|tonca|caranzalem/i],
  ["bogmalo", /bogmalo|casa[\s-]?verde|dabolim/i],
  ["varca", /varca|verca/i],
  ["majorda", /majorda/i],
];

const avatarTints = [
  "bg-public-coral-soft text-public-coral-ink",
  "bg-public-sand text-public-tag-ink",
  "bg-public-cream text-public-taupe",
];

type TestimonialProperty = {
  slug: string | null;
  public_name: string | null;
  area: string | null;
  region: string | null;
  short_location_line: string | null;
};

/**
 * Override, then a keyword match on the fields the page already loads (slug first, as the most
 * reliable), then the general pool. A group under three reviews is topped up from GENERAL.
 */
export function resolveTestimonials(property: TestimonialProperty): Testimonial[] {
  const override = property.slug ? SLUG_OVERRIDES[property.slug] : undefined;
  let group: TestimonialGroupKey | "general" = override ?? "general";

  if (!override) {
    const fields = [property.slug, property.area, property.public_name, property.short_location_line, property.region];
    outer: for (const field of fields) {
      if (!field) continue;
      for (const [key, pattern] of groupKeywords) {
        if (pattern.test(field)) {
          group = key;
          break outer;
        }
      }
    }
  }

  const own = group === "general" ? [] : REVIEWS_BY_GROUP[group];
  const reviews = own.length >= minReviews ? own : [...own, ...GENERAL.slice(0, minReviews - own.length)];
  return reviews.slice(0, maxReviews);
}

/** One short star path, defined once per section and reused by every card with `<use>`. */
const starId = "guest-review-star";
const starPath = "M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z";

/** The `<use>` target every card's stars point at. Render it once per page that shows cards. */
export function ReviewStarDefs() {
  return (
    <svg aria-hidden="true" className="absolute h-0 w-0">
      <path d={starPath} id={starId} />
    </svg>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <svg
      aria-label={`${rating} out of 5 stars`}
      className="h-3 w-[64px] text-public-amber"
      fill="currentColor"
      role="img"
      viewBox="0 0 108 20"
    >
      {[0, 1, 2, 3, 4].map((index) => (
        <use className={index < rating ? undefined : "text-public-control"} href={`#${starId}`} key={index} x={index * 22} />
      ))}
    </svg>
  );
}

/** Shared by "Read more" and "Show less": one line directly under the quote. */
const toggleLabel =
  "mt-1 w-fit rounded-sm font-medium text-public-ink underline underline-offset-2 peer-focus-visible:ring-2 peer-focus-visible:ring-public-coral";

/**
 * Every card is the same fixed size; text size, line height and colour are set on the card and
 * inherited. Collapsed, the quote is a fixed five lines (clamped as a safety net). The ticked
 * checkbox keeps that height, drops the clamp, shows the remainder and lets the box scroll, so
 * neither the card nor its neighbours move.
 */
export function TestimonialCard({
  className,
  footer,
  index,
  review,
}: {
  /** Overrides the default card size (merged, so a width or height here wins). */
  className?: string;
  /** Extra line under the guest name, for pages that show where the stay was. */
  footer?: ReactNode;
  index: number;
  review: Testimonial;
}) {
  const { preview, rest } = splitReviewPreview(review.text);
  const toggleId = `guest-review-more-${index}`;

  return (
    <figure className={cn("relative flex h-64 w-[18.5rem] shrink-0 snap-start flex-col rounded-2xl border border-public-hairline bg-white p-4 text-sm leading-6 text-public-body [overflow-wrap:anywhere]", className)}>
      <div className="flex items-center justify-between gap-3">
        <Stars rating={review.rating} />
        <span className="text-[12px] leading-4 text-public-muted">{review.month}</span>
      </div>
      {/* The checkbox comes first so the quote and both labels can follow it as peers. */}
      {rest ? <input aria-label="Show full review" className="peer sr-only" id={toggleId} type="checkbox" /> : null}
      {/* Focusable when there is more to read, so keyboard users can scroll the expanded quote. */}
      <blockquote
        className="mt-2 h-30 outline-none line-clamp-5 focus-visible:ring-2 focus-visible:ring-public-coral peer-checked:block peer-checked:overflow-y-auto peer-checked:pr-2 peer-checked:[-webkit-line-clamp:none] peer-checked:[&_[data-more]]:hidden peer-checked:[&_[data-rest]]:inline"
        tabIndex={rest ? 0 : undefined}
      >
        {preview}
        {rest ? (
          <>
            <span data-more="">…</span>
            <span className="hidden" data-rest="">
              {rest}
            </span>
          </>
        ) : null}
      </blockquote>
      {rest ? (
        <>
          <label className={cn(toggleLabel, "block peer-checked:hidden")} htmlFor={toggleId}>
            Read more
          </label>
          <label className={cn(toggleLabel, "hidden peer-checked:block")} htmlFor={toggleId}>
            Show less
          </label>
        </>
      ) : null}
      <figcaption className="mt-auto flex items-center gap-2 pt-3">
        <span
          aria-hidden="true"
          className={cn(
            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold",
            avatarTints[index % avatarTints.length],
          )}
        >
          {review.name.charAt(0).toUpperCase()}
        </span>
        <span className="truncate font-medium text-public-ink">
          {review.name}
          {review.place ? `, ${review.place}` : ""}
        </span>
      </figcaption>
      {footer}
    </figure>
  );
}

export function PropertyTestimonials({
  property,
}: {
  /** Still passed by the page; unused since the page's own Airbnb section links the listing. */
  airbnbListingUrl?: string | null;
  property: TestimonialProperty;
}) {
  const reviews = resolveTestimonials(property);
  if (reviews.length === 0) return null;

  return (
    <section
      aria-labelledby="guest-reviews-heading"
      // content-visibility implies paint containment, which clips overflow, so the mobile
      // edge-to-edge bleed lives on the section itself rather than on the scroll row.
      className="-mx-4 px-4 [contain-intrinsic-size:auto_320px] [content-visibility:auto] sm:-mx-6 sm:px-6 sm:[contain-intrinsic-size:auto_322px] md:mx-0 md:px-0"
    >
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2
            className="text-[19px] font-bold leading-tight tracking-[-0.01em] text-public-ink sm:text-[21px]"
            id="guest-reviews-heading"
          >
            What our guests say
          </h2>
          <p className="mt-1 text-[14px] leading-5 text-public-muted">Real reviews from past stays, via Airbnb</p>
        </div>
        <TestimonialArrows targetId={scrollerId} />
      </div>
      <ReviewStarDefs />

      <div
        aria-label="Guest reviews"
        className={cn(
          "-mx-4 mt-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 motion-safe:scroll-smooth sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:scroll-px-0 md:px-0",
          "rounded-sm outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-public-coral [&::-webkit-scrollbar]:hidden",
        )}
        id={scrollerId}
        role="region"
        tabIndex={0}
      >
        {reviews.map((review, index) => (
          <TestimonialCard index={index} key={`${review.month}-${review.name}-${index}`} review={review} />
        ))}
      </div>
    </section>
  );
}
