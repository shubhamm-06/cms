import assert from "node:assert/strict";
import test from "node:test";
import { getFromPrice, getFromRate, getOfferRate, getStayQuote, hasRates, isNegotiable } from "./property-rates.ts";

test("booked nights exclude stays but allow checkout on the first blocked date", () => {
  const slug = "3bhk-private-pool-villa-socorro-north-goa";
  assert.ok(getStayQuote(slug, 10000, "2026-12-22", "2026-12-23"));
  assert.ok(getStayQuote(slug, 10000, "2026-12-26", "2026-12-27"));
  assert.equal(getStayQuote(slug, 10000, "2026-12-22", "2026-12-26"), null);
  assert.equal(getStayQuote(slug, 10000, "2026-12-25", "2026-12-26"), null);
  assert.ok(getStayQuote("another-property", 10000, "2026-12-22", "2026-12-26"));
});

const slug = "3bhk-private-pool-villa-socorro-north-goa";
test("quotes nights across rate periods and years", () => {
  assert.deepEqual(getStayQuote(slug, 15000, "2026-12-30", "2027-01-02"), {
    total: 85000,
    wasTotal: 100000,
    breakdown: [{ rate: 25000, nights: 1 }, { rate: 30000, nights: 2 }],
  });
  assert.equal(getStayQuote(slug, 15000, "2026-12-17", "2026-12-19")?.total, 27000);
  const mixed = getStayQuote(slug, 15000, "2027-01-02", "2027-01-04");
  assert.equal(mixed?.total, 40000);
  assert.equal(mixed?.wasTotal, 45000);
  assert.equal(getStayQuote("unknown", 15000, "2026-12-30", "2027-01-02")?.total, 45000);
});
test("only stays with discounted nights have a previous total", () => {
  const quote = getStayQuote(slug, 15000, "2026-12-26", "2026-12-30");
  assert.equal(quote?.total, 78000);
  assert.equal(quote?.wasTotal, 90000);
  assert.equal(getStayQuote(slug, 15000, "2026-12-17", "2026-12-19")?.wasTotal, undefined);
  assert.equal(getStayQuote("unknown", 15000, "2026-12-30", "2027-01-02")?.wasTotal, undefined);
});
test("only the winning From rate supplies a previous price", () => {
  assert.deepEqual(getFromRate(slug, 40000, "2026-12-28"), { rate: 21000, was: 25000 });
  assert.deepEqual(getFromRate(slug, 15000, "2026-12-26"), { rate: 15000 });
  assert.equal(getFromRate(slug, 15000, "2026-12-12").was, undefined);
  assert.equal(getFromRate("unknown", 15000, "2026-12-26").was, undefined);
  assert.equal(getFromRate(slug, 18000, "2026-12-26").was, undefined);
  assert.equal(getFromRate(slug, 40000, "2026-12-12").was, undefined);
  assert.equal(isNegotiable(slug), true);
  assert.equal(isNegotiable("unknown"), false);
});
test("the offer is the earliest discounted period with an open night", () => {
  assert.deepEqual(getOfferRate(slug, "2026-12-12"), { rate: 18000, was: 20000 });
  assert.deepEqual(getOfferRate(slug, "2026-12-26"), { rate: 18000, was: 20000 });
  assert.deepEqual(getOfferRate(slug, "2026-12-28"), { rate: 21000, was: 25000 });
  assert.deepEqual(getOfferRate(slug, "2027-01-02"), { rate: 25000, was: 30000 });
  assert.equal(getOfferRate(slug, "2027-01-03"), null);
  assert.equal(getOfferRate("unknown", "2026-12-26"), null);
});
test("finds the lowest future rate including base", () => {
  assert.equal(getFromPrice(slug, 15000, "2026-12-12"), 12000);
  assert.equal(getFromPrice(slug, 40000, "2026-12-18"), 15000);
  assert.equal(getFromPrice(slug, 40000, "2027-01-03"), 40000);
  assert.equal(getFromPrice("unknown", 15000, "2026-12-12"), 15000);
  assert.equal(hasRates(slug), true);
  assert.equal(hasRates("unknown"), false);
});
test("rejects invalid or incomplete stays", () => {
  assert.equal(getStayQuote(slug, 15000, "2026-02-30", "2026-03-02"), null);
  assert.equal(getStayQuote(slug, 15000, "2026-12-30", "2026-12-30"), null);
  assert.equal(getStayQuote(slug, 15000, "", "2026-12-30"), null);
});
