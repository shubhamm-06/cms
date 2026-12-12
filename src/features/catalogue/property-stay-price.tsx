"use client";

import { usePropertyEnquiry } from "@/src/features/catalogue/property-enquiry-context";
import { countNights, getStayTotal } from "@/src/features/catalogue/property-enquiry-message";
import { formatMoney } from "@/src/lib/utils/money";

export function StayPrice({ pricePerNight, className = "" }: { pricePerNight: number | null; className?: string }) {
  const { checkIn, checkOut } = usePropertyEnquiry();
  if (pricePerNight == null) return null;
  const nights = countNights(checkIn, checkOut);
  const total = getStayTotal(pricePerNight, checkIn, checkOut);
  const nightLabel = `${nights} ${nights === 1 ? "night" : "nights"}`;
  return <div className={className}>
    <div className="flex flex-wrap items-baseline gap-x-2 [overflow-wrap:anywhere]">
      <span className="text-[15px] text-public-muted">Approx.</span>
      <span className="text-[26px] font-extrabold leading-tight tracking-[-0.01em] text-public-ink">{formatMoney(total ?? pricePerNight)}</span>
      <span className="text-[15px] text-public-muted">{total == null ? "per night" : `for ${nightLabel}`}</span>
    </div>
    {total != null && <p className="mt-1 text-[13px] leading-5 text-public-muted">Estimated total. Our team confirms the final rate.</p>}
  </div>;
}
