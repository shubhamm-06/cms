"use client";

import { getStayQuote, hasRates } from "@/src/data/property-rates";
import { usePropertyEnquiry } from "@/src/features/catalogue/property-enquiry-context";
import { countNights, meetsMinimumStay } from "@/src/features/catalogue/property-enquiry-message";
import { Negotiable, NewYearNote, PreviousPrice, useFromRate, useOfferRate } from "@/src/features/catalogue/property-from-price";
import { formatMoney } from "@/src/lib/utils/money";

export function StayPrice({ pricePerNight, className = "" }: { pricePerNight: number | null; className?: string }) {
  const { checkIn, checkOut, propertySlug, minimumNights } = usePropertyEnquiry();
  const from = useFromRate(propertySlug, pricePerNight ?? 0);
  const offerRate = useOfferRate(propertySlug);
  if (pricePerNight == null) return null;
  const nights = countNights(checkIn, checkOut);
  const quote = meetsMinimumStay(checkIn, checkOut, minimumNights) ? getStayQuote(propertySlug, pricePerNight, checkIn, checkOut) : null;
  const rated = hasRates(propertySlug);
  const offer = checkIn && checkOut ? null : offerRate;
  const nightly = offer ?? from;
  const was = quote ? quote.wasTotal : nightly.was;
  const nightLabel = `${nights} ${nights === 1 ? "night" : "nights"}`;
  return <div className={className}>
    <div className="flex flex-wrap items-baseline gap-x-2 [overflow-wrap:anywhere]">
      {!quote && !offer && <span className="text-[15px] text-public-muted">From</span>}
      {rated && <span className="text-[15px] text-public-muted">{quote || offer ? "Approx." : "approx."}</span>}
      <span className="inline-flex flex-wrap items-baseline gap-x-2 text-[26px] font-extrabold leading-tight tracking-[-0.01em] text-public-ink">
        {was != null && <PreviousPrice was={was} />}
        {formatMoney(quote?.total ?? nightly.rate)}
      </span>
      <span className="text-[15px] text-public-muted">{!quote ? "per night" : `for ${nightLabel}`}</span>
      <Negotiable slug={propertySlug} />
    </div>
    {was != null && <NewYearNote />}
    {rated && quote && <div className="mt-1 text-[13px] leading-5 text-public-muted">{quote.breakdown.map(({ rate, nights: count }) => <p key={rate}>{count} {count === 1 ? "night" : "nights"} × {formatMoney(rate)}</p>)}</div>}
    {rated && quote && <p className="mt-1 text-[13px] leading-5 text-public-muted">Estimated total. Our team confirms the final rate.</p>}
  </div>;
}
