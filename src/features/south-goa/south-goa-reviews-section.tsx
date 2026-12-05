import Link from "next/link";
import { TestimonialCard, ReviewStarDefs } from "@/src/features/catalogue/property-testimonials";
import { TestimonialArrows } from "@/src/features/catalogue/testimonial-arrows";
import { loadPublicCatalogue } from "@/src/features/catalogue/public-catalogue-data";
import { reviewAreaLabel, reviewAreaStays, selectSouthGoaReviews } from "@/src/features/south-goa/south-goa-reviews";

const rowId = "south-goa-reviews-row";

/** One card per row slot: one and a bit on phones, two from `sm`, three from `lg`. */
const cardSize = "h-72 w-[85%] sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]";

/**
 * Guest reviews for the South Goa stays, as stored in `src/data/testimonials.ts`. The data is
 * grouped by area from the host's Airbnb profile, so a review is shown only while a stay in its
 * area is published, and links to a stay only where the area has exactly one (Varca, Majorda).
 * Bogmalo has six studios and the reviews do not say which, so those show the area, not a link.
 *
 * Text is server rendered and untouched. There is deliberately no average rating and no
 * Review/AggregateRating structured data: the profile covers listings beyond this page.
 */
export async function SouthGoaReviewsSection() {
  const { properties } = await loadPublicCatalogue();
  const names = new Map(properties.map((property) => [property.slug, property.public_name]));
  const reviews = selectSouthGoaReviews().filter(({ area }) => reviewAreaStays[area].some((slug) => names.has(slug)));
  if (reviews.length === 0) return null;

  return (
    <section aria-labelledby="south-goa-reviews-heading" className="bg-white">
      <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-14 md:px-8 lg:py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="max-w-[640px] text-balance text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-public-ink sm:text-[30px]" id="south-goa-reviews-heading">
            What guests say about our South Goa stays
          </h2>
          <TestimonialArrows targetId={rowId} />
        </div>
        <ReviewStarDefs />

        <div
          aria-label="Guest reviews"
          className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto rounded-sm px-4 outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-public-coral motion-safe:scroll-smooth sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:scroll-px-0 md:px-0 [&::-webkit-scrollbar]:hidden"
          id={rowId}
          role="region"
          tabIndex={0}
        >
          {reviews.map(({ area, review }, index) => {
            const stays = reviewAreaStays[area];
            const slug = stays.length === 1 ? stays[0] : null;
            const stayName = slug ? names.get(slug) : null;

            return (
              <TestimonialCard
                className={cardSize}
                footer={
                  <p className="mt-1.5 truncate text-[13.5px] leading-5 text-public-muted">
                    {"via Airbnb · "}
                    {slug && stayName ? (
                      <Link className="underline underline-offset-2" href={`/property/${slug}`}>
                        <span className="text-public-ink">{stayName}</span>
                      </Link>
                    ) : (
                      reviewAreaLabel[area]
                    )}
                  </p>
                }
                index={index}
                key={`${review.month}-${review.name}-${review.place ?? ""}-${index}`}
                review={review}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
