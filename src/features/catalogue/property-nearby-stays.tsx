import Image from "next/image";
import Link from "next/link";
import { House } from "lucide-react";
import { nearbyStayMeta, pickNearbyStays } from "@/src/features/catalogue/nearby-stays";
import { NearbyStaysPager } from "@/src/features/catalogue/nearby-stays-pager";
import { loadPublicCatalogue, type CatalogueProperty } from "@/src/features/catalogue/public-catalogue-data";
import type { PropertyDetail } from "@/src/features/catalogue/public-property-detail-data";
import { hideOnAdTraffic } from "@/src/lib/ad-traffic";
import { getPropertyImageUrl } from "@/src/lib/utils/property-image-url";

/**
 * "More stays nearby" on `/property/[slug]`: one scroll-snap row of compact photo cards, read from
 * the same cached, anon-safe catalogue `/booking` uses. Every card is a server-rendered link, so
 * crawlers see them all; the only client code is the md+ pager, which gets just the row id. Below
 * `md` the row is swipe only, about 1.6 cards wide so the next card peeks in.
 *
 * The root carries `max-md:order-last` because the detail page is a flex column below `md` whose
 * other sections use `order-*`. It renders nothing when the catalogue fails or has no other stay.
 */

const scrollerId = "nearby-stays-row";
const headingId = "nearby-stays-heading";
/** Card photo is about 210px wide at the 1180px container, so sizes track the per-view counts. */
const imageSizes = "(min-width: 1180px) 210px, (min-width: 1024px) 18vw, (min-width: 768px) 30vw, 56vw";

function NearbyStayCard({ property }: { property: CatalogueProperty }) {
  const name = property.public_name || "Curated stay";
  const imageUrl = getPropertyImageUrl(property.cover_storage_path) ?? getPropertyImageUrl(property.images[0]?.storage_path);
  const meta = nearbyStayMeta(property);

  return (
    // Per view: about 1.6 below md, 3 from md, 5 from lg. Widths subtract the gaps (0.75rem, then 1rem).
    // Below md the row bleeds to the screen edge (2rem, 3rem from sm), which the 1.6 counts as visible.
    <li className="w-[calc((100%+2rem-0.45rem)/1.6)] shrink-0 sm:w-[calc((100%+3rem-0.45rem)/1.6)] snap-start md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-4rem)/5)]">
      {/* The colour sits on the inner elements: globals.css sets `a { color: inherit }` unlayered. */}
      <Link className="group block min-w-0 rounded-xl outline-none" href={`/property/${property.slug}`}>
        {/* The ring is drawn inside the photo: the scroll row clips anything outside its box. */}
        <div className="relative aspect-square overflow-hidden rounded-xl bg-public-cream group-focus-visible:ring-2 group-focus-visible:ring-inset group-focus-visible:ring-public-coral">
          {imageUrl ? (
            // The card text names the stay, so the photo is decorative.
            <Image alt="" className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]" fill loading="lazy" sizes={imageSizes} src={imageUrl} />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-public-cream to-public-sand">
              <House aria-hidden="true" className="h-8 w-8 text-public-taupe-soft" />
            </div>
          )}
        </div>
        <h3 className="mt-2.5 line-clamp-2 min-w-0 text-[15px] font-semibold leading-[1.35] text-public-ink [overflow-wrap:anywhere] group-hover:underline group-hover:underline-offset-2 group-focus-visible:underline group-focus-visible:underline-offset-2">
          {name}
        </h3>
        {meta ? <p className="mt-0.5 line-clamp-2 min-w-0 text-[13px] leading-5 text-public-muted [overflow-wrap:anywhere]">{meta}</p> : null}
      </Link>
    </li>
  );
}

export async function PropertyNearbyStays({ property }: { property: PropertyDetail }) {
  const { failed, properties } = await loadPublicCatalogue();
  if (failed) return null;

  const { hasNearby, stays } = pickNearbyStays(properties, property);
  if (stays.length === 0) return null;

  return (
    <section
      aria-labelledby={headingId}
      // Hidden for paid-click visitors (src/lib/ad-traffic.ts); it stays in the server HTML for crawlers.
      className={`mt-12 border-t border-public-hairline pt-10 max-md:order-last sm:mt-14 sm:pt-12 ${hideOnAdTraffic}`}
    >
      <div className="flex items-center justify-between gap-4">
        {/* Same size as the page's other section headings (SectionHeading in property-detail-page). */}
        <h2 className="min-w-0 text-[21px] font-bold leading-tight tracking-[-0.01em] text-public-ink sm:text-[23px]" id={headingId}>
          {hasNearby ? "More stays nearby" : "More stays in Goa"}
        </h2>
        <NearbyStaysPager targetId={scrollerId} />
      </div>

      {/* Bleeds to the screen edge below md so the swipe row runs edge to edge; the overflow stays in this box. */}
      <ul
        className="-mx-4 mt-5 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 [scrollbar-width:none] motion-safe:scroll-smooth sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:scroll-px-0 md:gap-4 md:px-0 [&::-webkit-scrollbar]:hidden"
        id={scrollerId}
      >
        {stays.map((stay) => (
          <NearbyStayCard key={stay.slug} property={stay} />
        ))}
      </ul>
    </section>
  );
}
