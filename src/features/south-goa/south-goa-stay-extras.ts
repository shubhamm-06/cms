/**
 * Static, per-slug presentation extras for the `/south-goa-stays` cards. Everything the admin
 * already edits (name, area, guests, bedrooms, photos, type) still comes from the public
 * catalogue views; this file only holds what those views do not carry.
 *
 * `rating`, `reviewCount` and `startingPrice` are deliberately empty. Never invent them: when
 * they are null the card hides the rating box and shows "Rate on WhatsApp". Fill a value here
 * only once it is real. `startingPrice` overrides the admin price; with it empty, the card still
 * shows an admin price when that stay has `show_price` on and a starting price saved.
 *
 * Pure module with no alias imports so the Node test runner can load it directly.
 */

/** Anchor id of the stays section; the hero button scrolls to it. */
export const southGoaStaysSectionId = "stays";

/** Only these stays appear, in this order. */
export const southGoaStaySlugs = [
  "3bhk-villa-varca-pool-south-goa",
  "3bhk-villa-majorda-shared-pool",
  "casa-verde-sea-view-suite-bogmalo",
  "casa-verde-upper-floor-sea-view-suite-bogmalo",
  "terrace-studio-bogmalo",
  "breezy-balcony-studio-with-pool-near-goa-airport-bogmalo",
  "casa-verde-airport-side-studio-bogmalo",
  "casa-verde-cozy-studio-bogmalo",
] as const;

export type SouthGoaStaySlug = (typeof southGoaStaySlugs)[number];
export type StayKind = "villa" | "studio";
export type StayBadge = "Pet Friendly" | "Breakfast Included";

export type SouthGoaStayExtras = {
  /** Second dark tag after Villa/Studio. */
  badges: StayBadge[];
  /** White pill on the photo, for example "700 m to beach". */
  distanceLabel: string;
  /** Out of 5, for example 4.7. */
  rating: number | null;
  reviewCount: number | null;
  /** Rupees per night. */
  startingPrice: number | null;
};

const villa = (distanceLabel: string): SouthGoaStayExtras => ({
  badges: ["Pet Friendly"],
  distanceLabel,
  rating: null,
  reviewCount: null,
  startingPrice: null,
});

const studio = (): SouthGoaStayExtras => ({
  badges: ["Breakfast Included"],
  distanceLabel: "3.7 km to airport",
  rating: null,
  reviewCount: null,
  startingPrice: null,
});

export const southGoaStayExtras: Record<SouthGoaStaySlug, SouthGoaStayExtras> = {
  "3bhk-villa-varca-pool-south-goa": villa("700 m to beach"),
  "3bhk-villa-majorda-shared-pool": villa("2 km to beach"),
  "casa-verde-sea-view-suite-bogmalo": studio(),
  "casa-verde-upper-floor-sea-view-suite-bogmalo": studio(),
  "terrace-studio-bogmalo": studio(),
  "breezy-balcony-studio-with-pool-near-goa-airport-bogmalo": studio(),
  "casa-verde-airport-side-studio-bogmalo": studio(),
  "casa-verde-cozy-studio-bogmalo": studio(),
};

/** Amenity pills by stay kind. Studios never show a pool pill. */
export const stayAmenityPills: Record<StayKind, string[]> = {
  studio: ["Free Breakfast", "Wi-Fi", "AC", "Work Table", "Parking"],
  villa: ["Shared Pool", "Wi-Fi", "Kitchen", "Parking", "Pet Friendly"],
};

export function isSouthGoaStaySlug(slug: string): slug is SouthGoaStaySlug {
  return Object.hasOwn(southGoaStayExtras, slug);
}

export function stayKind(publicPropertyType: string | null | undefined): StayKind {
  return /studio/i.test(publicPropertyType ?? "") ? "studio" : "villa";
}

/** Label for the rating box: Excellent 4.8+, Very Good 4.5+, otherwise Good. */
export function ratingLabel(rating: number) {
  if (rating >= 4.8) return "Excellent";
  if (rating >= 4.5) return "Very Good";

  return "Good";
}
