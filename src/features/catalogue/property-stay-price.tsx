"use client";

import { getStayQuote, hasRates } from "@/src/data/property-rates";
import { usePropertyEnquiry } from "@/src/features/catalogue/property-enquiry-context";
import { countNights, meetsMinimumStay } from "@/src/features/catalogue/property-enquiry-message";
import { FromPrice } from "@/src/features/catalogue/property-from-price";
import { formatMoney } from "@/src/lib/utils/money";

export function StayPrice({ pricePerNight, className = "" }: { pricePerNight: number | null; className?: string }) {
  const { checkIn, checkOut, propertySlug, minimumNights } = usePropertyEnquiry();
  if (pricePerNight == null) return null;
  const nights = countNights(checkIn, checkOut);
  const quote = meetsMinimumStay(checkIn, checkOut, minimumNights) ? getStayQuote(propertySlug, pricePerNight, checkIn, checkOut) : null;
  const rated = hasRates(propertySlug);
  const nightLabel = `${nights} ${nights === 1 ? "night" : "nights"}`;
  return <div className={className}>
    <div className="flex flex-wrap items-baseline gap-x-2 [overflow-wrap:anywhere]">
      {!quote && <span className="text-[15px] text-public-muted">From</span>}
      {rated && <span className="text-[15px] text-public-muted">{quote ? "Approx." : "approx."}</span>}
      <span className="text-[26px] font-extrabold leading-tight tracking-[-0.01em] text-public-ink">{quote ? formatMoney(quote.total) : rated ? <FromPrice base={pricePerNight} slug={propertySlug} /> : formatMoney(pricePerNight)}</span>
      <span className="text-[15px] text-public-muted">{!quote ? "per night" : `for ${nightLabel}`}</span>
    </div>
    {rated && quote && <div className="mt-1 text-[13px] leading-5 text-public-muted">{quote.breakdown.map(({ rate, nights: count }) => <p key={rate}>{count} {count === 1 ? "night" : "nights"} × {formatMoney(rate)}</p>)}</div>}
    {rated && quote && <p className="mt-1 text-[13px] leading-5 text-public-muted">Estimated total. Our team confirms the final rate.</p>}
  </div>;
}
