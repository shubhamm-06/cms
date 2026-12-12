"use client";

import { useSyncExternalStore } from "react";
import { getFromPrice } from "@/src/data/property-rates";
import { formatMoney } from "@/src/lib/utils/money";

const kolkataDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" });
function today() { return kolkataDate.format(new Date()); }
function subscribe(callback: () => void) {
  const timer = window.setInterval(callback, 60000);
  document.addEventListener("visibilitychange", callback);
  return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", callback); };
}
function serverToday() { return ""; }

export function FromPrice({ slug, base }: { slug: string; base: number }) {
  const date = useSyncExternalStore(subscribe, today, serverToday);
  return <>{formatMoney(date ? getFromPrice(slug, base, date) : base)}</>;
}
