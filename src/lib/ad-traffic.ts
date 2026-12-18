/**
 * "Ad traffic mode" for `/property/[slug]`: a visitor who arrives from a paid click sees a focused page
 * (no owner-recruitment button, no links back to the catalogue, no "More stays nearby").
 *
 * Detection is client-side only, so the server page never reads `searchParams` and stays cacheable.
 * `applyAdTraffic` runs twice on purpose:
 *   1. as an inline script (`adTrafficScript`) while the HTML is parsed, so the attribute is on `<html>`
 *      before the first paint and nothing flashes; and
 *   2. from `AdTrafficMarker`'s layout effect, because scripts do not execute on client-side navigations.
 * The result is the `data-ad-traffic` attribute on `<html>`, persisted for the tab in sessionStorage.
 * Hiding is pure Tailwind: add `hideOnAdTraffic` to anything that should disappear in ad mode.
 */

/** Hides an element while `<html data-ad-traffic>` is set. The `html` prefix outranks `lg:inline-flex` and friends. */
export const hideOnAdTraffic = "[html[data-ad-traffic]_&]:hidden";

type AdTrafficWindow = {
  document: { documentElement: { setAttribute(name: string, value: string): void } };
  location: { search: string };
  sessionStorage: { getItem(key: string): string | null; setItem(key: string, value: string): void };
};

/**
 * Must stay self-contained (no imports, no module constants): `adTrafficScript` serialises it with
 * `toString()` and runs it as an inline script.
 */
export function applyAdTraffic(win: AdTrafficWindow): boolean {
  let isAd = false;

  try {
    const seen: Record<string, string> = {};
    new URLSearchParams(win.location.search).forEach((value, key) => {
      seen[key.toLowerCase()] = value;
    });

    const clickIds = ["gclid", "gbraid", "wbraid", "fbclid"];
    const paidMediums = ["cpc", "ppc", "paid", "paid_social"];
    isAd =
      clickIds.some((key) => key in seen) ||
      ("utm_medium" in seen && paidMediums.includes(seen.utm_medium.trim().toLowerCase()));
  } catch {
    // An unreadable URL means no ad signal; a stored flag may still apply below.
  }

  try {
    if (isAd) win.sessionStorage.setItem("cms-ad-traffic", "1");
    else isAd = win.sessionStorage.getItem("cms-ad-traffic") === "1";
  } catch {
    // Storage can be blocked (private mode, strict settings): the URL signal still works for this page view.
  }

  if (isAd) win.document.documentElement.setAttribute("data-ad-traffic", "");

  return isAd;
}

/** Inline-script body: the same function, so the script and the client effect can never disagree. */
export const adTrafficScript = `(${applyAdTraffic.toString()})(window)`;
