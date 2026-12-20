import assert from "node:assert/strict";
import test from "node:test";
import { getFromPrice, getStayQuote, hasRates } from "./property-rates.ts";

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
  assert.deepEqual(getStayQuote(slug, 15000, "2026-12-30", "2027-01-02"), { total: 100000, breakdown: [{ rate: 30000, nights: 1 }, { rate: 35000, nights: 2 }] });
  assert.equal(getStayQuote(slug, 15000, "2026-12-17", "2026-12-19")?.total, 27000);
  assert.equal(getStayQuote(slug, 15000, "2027-01-02", "2027-01-04")?.total, 45000);
  assert.equal(getStayQuote("unknown", 15000, "2026-12-30", "2027-01-02")?.total, 45000);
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
