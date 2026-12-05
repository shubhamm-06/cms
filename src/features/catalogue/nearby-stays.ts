/**
 * Ordering and labels for "More stays nearby" on `/property/[slug]`. Pure module with no alias
 * imports so the Node test runner can load it directly.
 */

/** Most stays the section shows. */
export const MAX_NEARBY_STAYS = 10;

type NearbyCandidate = {
  area: string | null;
  bedrooms: number | null;
  id: string | null;
  max_guests: number | null;
  public_property_type: string | null;
  region: string | null;
  slug: string | null;
};

export type NearbyStays<T extends NearbyCandidate> = {
  /** Whether at least one stay shares the locality or region; otherwise the section is a general list. */
  hasNearby: boolean;
  stays: T[];
};

function normalise(value: string | null | undefined) {
  return value?.trim().toLowerCase() ?? "";
}

/**
 * Other published stays, same locality first, then same region, then the rest, at most ten.
 * Each tier keeps the catalogue's own order (featured, then display order, then name).
 */
export function pickNearbyStays<T extends NearbyCandidate>(
  properties: T[],
  current: { area: string | null; id: string | null; region: string | null; slug: string | null },
): NearbyStays<T> {
  const area = normalise(current.area);
  const region = normalise(current.region);
  const others = properties.filter((property) => property.slug && property.slug !== current.slug && property.id !== current.id);

  const tier = (property: T) => {
    if (area && normalise(property.area) === area) return 0;
    if (region && normalise(property.region) === region) return 1;
    return 2;
  };
  // Array.prototype.sort is stable, so each tier keeps the catalogue order.
  const ordered = others.map((property) => ({ property, tier: tier(property) })).sort((a, b) => a.tier - b.tier);

  return {
    hasNearby: ordered.some((entry) => entry.tier < 2),
    stays: ordered.slice(0, MAX_NEARBY_STAYS).map((entry) => entry.property),
  };
}

function plural(count: number, singular: string) {
  return `${count} ${count === 1 ? singular : `${singular}s`}`;
}

/** "Locality · 4 guests · 2 bedrooms"; a studio (by type, or zero bedrooms) reads "Studio" instead of bedrooms. */
export function nearbyStayMeta(property: NearbyCandidate) {
  const isStudio = /studio/i.test(property.public_property_type ?? "") || property.bedrooms === 0;

  return [
    property.area?.trim() || property.region?.trim() || null,
    property.max_guests != null ? plural(property.max_guests, "guest") : null,
    isStudio ? "Studio" : property.bedrooms != null ? plural(property.bedrooms, "bedroom") : null,
  ]
    .filter(Boolean)
    .join(" · ");
}
