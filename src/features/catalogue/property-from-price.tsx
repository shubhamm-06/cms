"use client";

import { useSyncExternalStore } from "react";
import { getFromRate, getOfferRate, hasRates, isNegotiable } from "@/src/data/property-rates";
import { formatMoney } from "@/src/lib/utils/money";

const kolkataDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" });
function today() { return kolkataDate.format(new Date()); }
function subscribe(callback: () => void) {
  const timer = window.setInterval(callback, 60000);
  document.addEventListener("visibilitychange", callback);
  return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", callback); };
}
function serverToday() { return ""; }

function skipSubscription() { return () => {}; }

function useKolkataToday(slug: string) {
  const rated = hasRates(slug);
  return useSyncExternalStore(rated ? subscribe : skipSubscription, rated ? today : serverToday, serverToday);
}

/** The discounted price to show while no dates are selected; null falls back to the From price. */
export function useOfferRate(slug: string) {
  const date = useKolkataToday(slug);
  return date ? getOfferRate(slug, date) : null;
}

export function useFromRate(slug: string, base: number) {
  const date = useKolkataToday(slug);
  return date ? getFromRate(slug, base, date) : { rate: base };
}

export function PreviousPrice({ was, className = "text-[0.78em]" }: { was: number; className?: string }) {
  return <span className={`font-normal text-public-muted line-through ${className}`}>
    <span className="sr-only">previous price </span>{formatMoney(was)}
  </span>;
}

export function Negotiable({ slug }: { slug: string }) {
  return isNegotiable(slug) ? <span className="text-[13px] font-medium text-public-body">Negotiable</span> : null;
}

export function NewYearNote() {
  return <p className="mt-1 text-[13px] leading-5 text-public-muted">One villa, so each New Year date can be booked only once.</p>;
}

export function CataloguePrice({ slug, base }: { slug: string; base: number }) {
  const offer = useOfferRate(slug);
  const from = useFromRate(slug, base);
  const { rate, was } = offer ?? from;
  return <>
    <div className="text-[17px] font-extrabold leading-tight tracking-[-0.01em] text-public-ink">
      {offer ? "Approx. " : <>From {hasRates(slug) && "approx. "}</>}{was != null && <PreviousPrice was={was} />} {formatMoney(rate)}
    </div>
    <div className="flex flex-wrap items-baseline gap-x-2 text-[12.5px] leading-5 text-public-muted">
      per night <Negotiable slug={slug} />
    </div>
    {was != null && <NewYearNote />}
  </>;
}
