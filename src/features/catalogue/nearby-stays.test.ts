import assert from "node:assert/strict";
import test from "node:test";
import { MAX_NEARBY_STAYS, nearbyStayMeta, pickNearbyStays } from "./nearby-stays.ts";

const stay = (slug: string, area: string | null, region: string | null, extra: object = {}) => ({
  area,
  bedrooms: 2,
  id: `id-${slug}`,
  max_guests: 4,
  public_property_type: "Villa",
  region,
  slug,
  ...extra,
});

const current = { area: "Bogmalo", id: "id-self", region: "South Goa", slug: "self" };

test("excludes the current property and orders locality, then region, then the rest", () => {
  const { hasNearby, stays } = pickNearbyStays(
    [stay("self", "Bogmalo", "South Goa"), stay("north", "Anjuna", "North Goa"), stay("region", "Varca", "South Goa"), stay("local", " bogmalo ", "South Goa")],
    current,
  );

  assert.deepEqual(stays.map((s) => s.slug), ["local", "region", "north"]);
  assert.equal(hasNearby, true);
});

test("keeps catalogue order inside a tier and caps at ten", () => {
  const many = Array.from({ length: 14 }, (_, index) => stay(`s${index}`, "Anjuna", "North Goa"));
  const { stays } = pickNearbyStays(many, current);

  assert.equal(stays.length, MAX_NEARBY_STAYS);
  assert.deepEqual(stays.map((s) => s.slug), many.slice(0, MAX_NEARBY_STAYS).map((s) => s.slug));
});

test("reports no nearby stays when nothing shares locality or region, and nothing when alone", () => {
  assert.equal(pickNearbyStays([stay("north", "Anjuna", "North Goa")], current).hasNearby, false);
  assert.equal(pickNearbyStays([stay("north", "Anjuna", "North Goa")], { ...current, area: null, region: null }).hasNearby, false);
  assert.deepEqual(pickNearbyStays([stay("self", "Bogmalo", "South Goa")], current).stays, []);
});

test("meta line uses locality, guests and bedrooms, and Studio for studios", () => {
  assert.equal(nearbyStayMeta(stay("a", "Varca", "South Goa")), "Varca · 4 guests · 2 bedrooms");
  assert.equal(nearbyStayMeta(stay("a", "Varca", "South Goa", { bedrooms: 1, max_guests: 1 })), "Varca · 1 guest · 1 bedroom");
  assert.equal(nearbyStayMeta(stay("a", "Bogmalo", "South Goa", { public_property_type: "Studio" })), "Bogmalo · 4 guests · Studio");
  assert.equal(nearbyStayMeta(stay("a", null, "South Goa", { bedrooms: 0 })), "South Goa · 4 guests · Studio");
  assert.equal(nearbyStayMeta(stay("a", null, null, { bedrooms: null, max_guests: null })), "");
});
