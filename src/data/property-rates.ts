const socorroVilla = "3bhk-private-pool-villa-socorro-north-goa";

const blockedDates: Record<string, string[]> = {
<<<<<<< HEAD
  [socorroVilla]: ["2026-12-23", "2026-12-24", "2026-12-25", "2026-12-26", "2026-12-27", "2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03"],
=======
  [socorroVilla]: ["2026-12-23", "2026-12-24", "2026-12-25", "2026-12-26"],
>>>>>>> 1af65b04d1f7941163c3e9b752675965aa1cf41c
};

export function hasBlockedNight(slug: string, checkIn: string, checkOut: string) {
  return (blockedDates[slug] ?? []).some((day) => checkIn <= day && day < checkOut);
}

type NightlyPrice = { rate: number; was?: number };

export function isNegotiable(slug: string) {
  return slug === socorroVilla;
}

const rates: Record<string, (NightlyPrice & { start: string; end: string })[]> = {
  [socorroVilla]: [
    { start: "2026-12-12", end: "2026-12-17", rate: 12000 },
    { start: "2026-12-18", end: "2026-12-20", rate: 15000 },
    { start: "2026-12-21", end: "2026-12-24", rate: 16000 },
    { start: "2026-12-25", end: "2026-12-27", rate: 18000, was: 20000 },
    { start: "2026-12-28", end: "2026-12-29", rate: 21000, was: 25000 },
    { start: "2026-12-30", end: "2026-12-30", rate: 25000, was: 30000 },
    { start: "2026-12-31", end: "2027-01-01", rate: 30000, was: 35000 },
    { start: "2027-01-02", end: "2027-01-02", rate: 25000, was: 30000 },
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
  let wasTotal = 0;
  const periods = hasRates(slug) ? rates[slug] : [];
  for (let day = Date.parse(`${checkIn}T00:00:00Z`), end = Date.parse(`${checkOut}T00:00:00Z`); day < end; day += 86400000) {
    const date = new Date(day).toISOString().slice(0, 10);
    const period = periods.find((entry) => entry.start <= date && date <= entry.end);
    const rate = period?.rate ?? base;
    wasTotal += period?.was ?? rate;
    const group = breakdown.find((entry) => entry.rate === rate);
    if (group) group.nights += 1;
    else breakdown.push({ rate, nights: 1 });
    total += rate;
  }
  return { total, breakdown, wasTotal: wasTotal > total ? wasTotal : undefined };
}

/** The earliest discounted period with a night still open from `today` on, or null when there is none. */
export function getOfferRate(slug: string, today: string): { rate: number; was: number } | null {
  let earliest: { start: string; rate: number; was: number } | null = null;
  for (const { start, end, rate, was } of hasRates(slug) ? rates[slug] : []) {
    if (was == null || end < today || (earliest && earliest.start <= start)) continue;
    const firstNight = Date.parse(`${start > today ? start : today}T00:00:00Z`);
    for (let day = firstNight; day <= Date.parse(`${end}T00:00:00Z`); day += 86400000) {
      if (blockedDates[slug]?.includes(new Date(day).toISOString().slice(0, 10))) continue;
      earliest = { start, rate, was };
      break;
    }
  }
  return earliest && { rate: earliest.rate, was: earliest.was };
}

export function getFromRate(slug: string, base: number, today: string): NightlyPrice {
  let lowest: NightlyPrice = { rate: base };
  for (const entry of hasRates(slug) ? rates[slug] : []) {
    if (entry.end >= today && entry.rate < lowest.rate) {
      lowest = { rate: entry.rate, was: entry.was };
    }
  }
  return lowest;
}

export function getFromPrice(slug: string, base: number, today: string) {
  return getFromRate(slug, base, today).rate;
}
