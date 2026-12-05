import assert from "node:assert/strict";
import test from "node:test";
import { isSouthGoaStaySlug, ratingLabel, southGoaStayExtras, southGoaStaySlugs, stayAmenityPills, stayKind } from "./south-goa-stay-extras.ts";

test("rating labels follow the 4.8 and 4.5 thresholds", () => {
  assert.equal(ratingLabel(5), "Excellent");
  assert.equal(ratingLabel(4.8), "Excellent");
  assert.equal(ratingLabel(4.79), "Very Good");
  assert.equal(ratingLabel(4.5), "Very Good");
  assert.equal(ratingLabel(4.49), "Good");
});

test("stay kind is a studio only for studio types", () => {
  assert.equal(stayKind("Studio"), "studio");
  assert.equal(stayKind("Villa"), "villa");
  assert.equal(stayKind(null), "villa");
});

test("studio pills never include a pool", () => {
  assert.equal(stayAmenityPills.studio.some((pill) => /pool/i.test(pill)), false);
});

test("every listed slug has extras, and no rating, review count or price is invented", () => {
  assert.equal(southGoaStaySlugs.length, 8);
  for (const slug of southGoaStaySlugs) {
    assert.equal(isSouthGoaStaySlug(slug), true);
    const extras = southGoaStayExtras[slug];
    assert.equal(extras.rating, null);
    assert.equal(extras.reviewCount, null);
    assert.equal(extras.startingPrice, null);
    assert.ok(extras.distanceLabel);
  }
  assert.equal(isSouthGoaStaySlug("constructor"), false);
});
