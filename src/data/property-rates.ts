const blockedDates: Record<string, string[]> = {
  "3bhk-private-pool-villa-socorro-north-goa": ["2026-12-23", "2026-12-24", "2026-12-25"],
};

export function hasBlockedNight(slug: string, checkIn: string, checkOut: string) {
  return (blockedDates[slug] ?? []).some((day) => checkIn <= day && day < checkOut);
}

const rates: Record<string, { start: string; end: string; rate: number }[]> = {
  "3bhk-private-pool-villa-socorro-north-goa": [
    { start: "2026-12-12", end: "2026-12-17", rate: 12000 },
    { start: "2026-12-18", end: "2026-12-20", rate: 15000 },
    { start: "2026-12-21", end: "2026-12-24", rate: 16000 },
    { start: "2026-12-25", end: "2026-12-27", rate: 20000 },
    { start: "2026-12-28", end: "2026-12-29", rate: 25000 },
    { start: "2026-12-30", end: "2026-12-30", rate: 30000 },
    { start: "2026-12-31", end: "2027-01-01", rate: 35000 },
    { start: "2027-01-02", end: "2027-01-02", rate: 30000 },
  ],
};

export function hasRates(slug: string) {
  return Object.hasOwn(rates, slug);
}

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const time = Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value;
}

/** Checkout is exclusive. Invalid or incomplete stays have no quote. */
export function getStayQuote(slug: string, base: number, checkIn: string, checkOut: string) {
  if (!validDate(checkIn) || !validDate(checkOut) || checkOut <= checkIn || hasBlockedNight(slug, checkIn, checkOut)) return null;
  const breakdown: { rate: number; nights: number }[] = [];
  let total = 0;
  for (let day = Date.parse(`${checkIn}T00:00:00Z`), end = Date.parse(`${checkOut}T00:00:00Z`); day < end; day += 86400000) {
    const date = new Date(day).toISOString().slice(0, 10);
    const rate = (hasRates(slug) ? rates[slug] : []).find((entry) => entry.start <= date && date <= entry.end)?.rate ?? base;
    const group = breakdown.find((entry) => entry.rate === rate);
    if (group) group.nights += 1;
    else breakdown.push({ rate, nights: 1 });
    total += rate;
  }
  return { total, breakdown };
}

export function getFromPrice(slug: string, base: number, today: string) {
  return Math.min(base, ...(hasRates(slug) ? rates[slug] : []).filter((entry) => entry.end >= today).map((entry) => entry.rate));
}
