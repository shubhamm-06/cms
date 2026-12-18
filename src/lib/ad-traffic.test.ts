import assert from "node:assert/strict";
import { test } from "node:test";
import { adTrafficScript, applyAdTraffic } from "./ad-traffic.ts";

function fakeWindow(search: string, stored: Record<string, string> = {}, storageBlocked = false) {
  const attributes: Record<string, string> = {};
  return {
    attributes,
    stored,
    document: { documentElement: { setAttribute: (name: string, value: string) => void (attributes[name] = value) } },
    location: { search },
    sessionStorage: {
      getItem: (key: string) => {
        if (storageBlocked) throw new Error("blocked");
        return stored[key] ?? null;
      },
      setItem: (key: string, value: string) => {
        if (storageBlocked) throw new Error("blocked");
        stored[key] = value;
      },
    },
  };
}

test("click ids mark ad traffic and persist it", () => {
  for (const key of ["gclid", "gbraid", "wbraid", "fbclid"]) {
    const win = fakeWindow(`?${key}=test`);
    assert.equal(applyAdTraffic(win), true, key);
    assert.equal("data-ad-traffic" in win.attributes, true, key);
    assert.equal(win.stored["cms-ad-traffic"], "1", key);
  }
});

test("paid utm_medium values match case-insensitively", () => {
  for (const medium of ["cpc", "PPC", "Paid", "paid_social", " CPC "]) {
    assert.equal(applyAdTraffic(fakeWindow(`?utm_source=fb&utm_medium=${encodeURIComponent(medium)}`)), true, medium);
  }
});

test("organic and direct visits are untouched", () => {
  for (const search of ["", "?utm_source=newsletter", "?utm_medium=organic", "?utm_medium=email", "?photos=1"]) {
    const win = fakeWindow(search);
    assert.equal(applyAdTraffic(win), false, search);
    assert.deepEqual(win.attributes, {}, search);
    assert.deepEqual(win.stored, {}, search);
  }
});

test("a stored flag keeps ad mode on a plain URL (refresh and in-site navigation)", () => {
  const win = fakeWindow("", { "cms-ad-traffic": "1" });
  assert.equal(applyAdTraffic(win), true);
  assert.equal("data-ad-traffic" in win.attributes, true);
});

test("blocked storage still honours the URL signal and never throws", () => {
  assert.equal(applyAdTraffic(fakeWindow("?gclid=x", {}, true)), true);
  assert.equal(applyAdTraffic(fakeWindow("", {}, true)), false);
});

test("the inline script is the same self-contained function", () => {
  assert.ok(adTrafficScript.endsWith(")(window)"));
  const win = fakeWindow("?gclid=1");
  new Function("window", adTrafficScript)(win);
  assert.equal("data-ad-traffic" in win.attributes, true);
});
