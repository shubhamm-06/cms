import type { PropertyDetail } from "@/src/features/catalogue/public-property-detail-data";

function capacityParts(property: PropertyDetail) {
  const count = (value: number | null, noun: string) => (value != null ? `${value} ${value === 1 ? noun : `${noun}s`}` : null);
  return [
    count(property.max_guests, "guest"),
    count(property.bedrooms, "bedroom"),
    count(property.beds, "bed"),
    count(property.bathrooms, "bathroom"),
  ].filter((part): part is string => Boolean(part));
}

/** "8 guests · 3 bedrooms · 3 beds · 3.5 bathrooms", skipping empty fields. */
export function buildPropertySpecs(property: PropertyDetail) {
  return capacityParts(property).join(" · ");
}

/** "Villa in Socorro, North Goa", skipping empty fields. */
export function buildPropertySubtitle(property: PropertyDetail) {
  const type = property.public_property_type?.trim();
  const place = [...new Set([property.area?.trim(), property.region?.trim()].filter(Boolean))].join(", ");
  if (!place) return type ?? "";
  return `${type || "Stay"} in ${place}`;
}

export function buildPropertyGlance(property: PropertyDetail) {
  const base = [
    property.public_property_type?.trim(),
    property.area?.trim(),
    ...capacityParts(property),
  ].filter(Boolean);
  // Reuse complete public sentences verbatim. Never calculate distances or infer included services.
  // TODO(public-facts): Dedicated airport-distance and breakfast-inclusion facts are not exposed by the views.
  const descriptionFacts = [property.short_description, property.full_description, property.tagline]
    .filter((text): text is string => Boolean(text?.trim()))
    .flatMap((text) => text.split(/(?<=[.!?])\s+|\n+/))
    .map((text) => text.trim())
    .filter((text) => /\b(?:\d+(?:\.\d+)?\s*(?:km|metres?|meters?|minutes?|mins?)\b|breakfast\b)/i.test(text));
  const facts = [
    property.distance_from_beach?.trim() ? `Beach: ${property.distance_from_beach.trim()}` : null,
    ...property.property_highlights.map((text) => text.trim()).filter(Boolean),
    ...descriptionFacts,
  ].filter((text): text is string => Boolean(text));
  return [...base, ...new Set(facts)].slice(0, base.length + 2).join(" · ");
}
