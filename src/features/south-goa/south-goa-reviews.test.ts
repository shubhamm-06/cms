import assert from "node:assert/strict";
import test from "node:test";
import { REVIEWS_BY_GROUP } from "../../data/testimonials.ts";
import { monthValue, reviewAreaStays, selectSouthGoaReviews } from "./south-goa-reviews.ts";
import { southGoaStaySlugs } from "./south-goa-stay-extras.ts";

test("months sort chronologically across years", () => {
  assert.ok(monthValue("Dec 2025") < monthValue("Jan 2026"));
  assert.ok(monthValue("Nov 2026") > monthValue("Aug 2026"));
  assert.equal(monthValue("nonsense"), -1);
});

test("selection is at most 8 stored reviews, newest first, from the three South Goa areas only", () => {
  const picked = selectSouthGoaReviews();
  assert.equal(picked.length, 8);
  for (let i = 1; i < picked.length; i += 1) {
    assert.ok(monthValue(picked[i - 1].review.month) >= monthValue(picked[i].review.month));
  }
  assert.deepEqual([...new Set(picked.map((item) => item.area))].sort(), ["bogmalo", "majorda", "varca"]);

  const stored = new Set([...REVIEWS_BY_GROUP.varca, ...REVIEWS_BY_GROUP.majorda, ...REVIEWS_BY_GROUP.bogmalo]);
  for (const { review } of picked) assert.ok(stored.has(review), "every review is the stored object, text untouched");
  assert.equal(picked.some(({ review }) => REVIEWS_BY_GROUP.panjim.includes(review)), false);
});

test("every area stay is one of the page's stays, and no stay is listed twice", () => {
  const all = Object.values(reviewAreaStays).flat();
  assert.equal(new Set(all).size, all.length);
  for (const slug of all) assert.ok((southGoaStaySlugs as readonly string[]).includes(slug));
  assert.equal(all.length, southGoaStaySlugs.length);
});
