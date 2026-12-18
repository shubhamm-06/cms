"use client";

import { hasRates } from "@/src/data/property-rates";
import { FromPrice } from "@/src/features/catalogue/property-from-price";
import { formatMoney } from "@/src/lib/utils/money";

/**
 * The stay card's no-dates price ("From [approx.] ₹X per night") as three styleable parts, for the mobile
 * title line and the sticky bar. It reads the same sources as `StayPrice`: `FromPrice` (date-based rates from
 * `src/data/property-rates.ts`, Kolkata date) for a property with rates, else the stored nightly price. Like
 * the card, `approx.` appears only when the price comes from date-based rates.
 */
export function PropertyFromPriceLabel({
  amountClassName,
  labelClassName,
  pricePerNight,
  slug,
  unit,
  unitClassName,
}: {
  amountClassName?: string;
  labelClassName?: string;
  pricePerNight: number;
  slug: string;
  unit: string;
  unitClassName?: string;
}) {
  const rated = hasRates(slug);

  return (
    <>
      <span className={labelClassName}>{rated ? "From approx." : "From"}</span>{" "}
      <span className={amountClassName}>{rated ? <FromPrice base={pricePerNight} slug={slug} /> : formatMoney(pricePerNight)}</span>
      <span className={unitClassName}>{unit}</span>
    </>
  );
}
