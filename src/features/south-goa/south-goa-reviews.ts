import { REVIEWS_BY_GROUP, type Testimonial } from "../../data/testimonials.ts";
import type { SouthGoaStaySlug } from "./south-goa-stay-extras.ts";

/**
 * Which stored reviews `/south-goa-stays` shows. `src/data/testimonials.ts` is grouped by area
 * from the host's Airbnb profile, not by listing, so no review belongs to one stay slug. Only the
 * three South Goa areas are used; Panjim and the general pool are never shown here.
 *
 * Pure module with relative imports only so the Node test runner can load it directly.
 */

export type ReviewArea = "varca" | "majorda" | "bogmalo";

/** Stays each area's reviews can speak for. A review is shown only while one of them is published. */
export const reviewAreaStays: Record<ReviewArea, SouthGoaStaySlug[]> = {
  varca: ["3bhk-villa-varca-pool-south-goa"],
  majorda: ["3bhk-villa-majorda-shared-pool"],
  bogmalo: [
    "casa-verde-sea-view-suite-bogmalo",
    "casa-verde-upper-floor-sea-view-suite-bogmalo",
    "terrace-studio-bogmalo",
    "breezy-balcony-studio-with-pool-near-goa-airport-bogmalo",
    "casa-verde-airport-side-studio-bogmalo",
    "casa-verde-cozy-studio-bogmalo",
  ],
};

/** Plain label for an area whose reviews cannot be tied to a single stay. */
export const reviewAreaLabel: Record<ReviewArea, string> = {
  bogmalo: "Bogmalo studios",
  majorda: "Majorda",
  varca: "Varca",
};

/** How many reviews each area contributes (8 in all), so the row mixes the villas and the studios. */
const reviewQuota: Record<ReviewArea, number> = { bogmalo: 3, majorda: 2, varca: 3 };
const areaOrder: ReviewArea[] = ["varca", "majorda", "bogmalo"];

export type SouthGoaReview = { area: ReviewArea; review: Testimonial };

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Nov 2026" as a sortable number; unreadable months sort last. */
export function monthValue(month: string) {
  const [name, year] = month.trim().split(/\s+/);
  const index = months.indexOf(name);

  return index === -1 || !/^\d{4}$/.test(year ?? "") ? -1 : Number(year) * 12 + index;
}

/**
 * Newest first inside each area (ties keep file order), each area capped at its quota, then all
 * merged newest first. Review text is passed through untouched.
 */
export function selectSouthGoaReviews(source: Record<string, Testimonial[]> = REVIEWS_BY_GROUP): SouthGoaReview[] {
  const picked = areaOrder.flatMap((area) =>
    [...(source[area] ?? [])]
      .sort((a, b) => monthValue(b.month) - monthValue(a.month))
      .slice(0, reviewQuota[area])
      .map((review) => ({ area, review })),
  );

  return picked.sort((a, b) => monthValue(b.review.month) - monthValue(a.review.month));
}
