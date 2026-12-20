"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { hasBlockedNight } from "@/src/data/property-rates";
import { useState, useSyncExternalStore } from "react";
import { usePropertyEnquiry } from "@/src/features/catalogue/property-enquiry-context";
import { addOneDay, countNights, isCheckoutTooSoon, parseDateInputValue, toDateInputValue } from "@/src/features/catalogue/property-enquiry-message";
import { cn } from "@/src/lib/utils/cn";

const weekdays = ["S", "M", "T", "W", "T", "F", "S"];

/** "Today" is read on the client after hydration, so a server in another time zone cannot mismatch. */
export function useToday() {
  return useSyncExternalStore(
    () => () => undefined,
    () => toDateInputValue(new Date()),
    () => "",
  );
}

function monthStart(base: string, offset: number) {
  const date = parseDateInputValue(base) ?? new Date();
  return new Date(date.getFullYear(), date.getMonth() + offset, 1);
}

/** Leading blanks (Sunday-first) then every day of the month, as `YYYY-MM-DD`. */
function monthCells(first: Date) {
  const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  return [
    ...Array.from({ length: first.getDay() }, () => null),
    ...Array.from({ length: days }, (_, index) => toDateInputValue(new Date(first.getFullYear(), first.getMonth(), index + 1))),
  ];
}

function longDate(value: string) {
  return parseDateInputValue(value)?.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) ?? value;
}

export function PropertyStayCalendar({ onComplete, headingId }: { onComplete?: () => void; headingId?: string }) {
  const { checkIn, checkOut, minimumNights, propertySlug, setCheckIn, setCheckOut } = usePropertyEnquiry();
  const today = useToday();
  const [monthOffset, setMonthOffset] = useState(() => {
    const start = parseDateInputValue(checkIn);
    const now = new Date();
    return start ? Math.max(0, Math.min(17, (start.getFullYear() - now.getFullYear()) * 12 + start.getMonth() - now.getMonth())) : 0;
  });
  const nights = countNights(checkIn, checkOut);
  const first = monthStart(today, monthOffset);
  const monthLabel = first.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const heading = !checkIn ? "Select check-in date" : !checkOut ? "Select check-out date" : nights ? `${nights} ${nights === 1 ? "night" : "nights"}` : "Select your dates";
  const subline = checkIn && checkOut ? `${longDate(checkIn)} to ${longDate(checkOut)}` : checkIn ? `Check-in ${longDate(checkIn)}` : "Add your travel dates to ask about availability";
  function pick(day: string) {
    if (checkIn && !checkOut && day > checkIn ? hasBlockedNight(propertySlug, checkIn, day) : hasBlockedNight(propertySlug, day, addOneDay(day))) return;
    if (checkIn && !checkOut && isCheckoutTooSoon(checkIn, day, minimumNights)) return;
    if (!checkIn || checkOut || day <= checkIn) { setCheckIn(day); setCheckOut(""); return; }
    setCheckOut(day);
    onComplete?.();
  }
  return <>
    <h2 id={headingId} className="text-[21px] font-bold leading-tight tracking-[-0.01em] text-public-ink">{heading}</h2>
    <p className="mt-1 text-[14.5px] text-public-muted">{subline}</p>
    {minimumNights != null && minimumNights > 0 && <p className="mt-1 text-[13px] text-public-muted">Minimum {minimumNights} {minimumNights === 1 ? "night" : "nights"}</p>}
          <div className="mt-5" data-stay-focus tabIndex={-1}>
            <div className="mb-3 flex items-center justify-between">
              <button
                aria-label="Previous month"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full outline-none transition-colors hover:bg-public-hover focus-visible:ring-2 focus-visible:ring-public-coral disabled:cursor-default disabled:opacity-30"
                disabled={monthOffset === 0}
                onClick={() => setMonthOffset((offset) => Math.max(0, offset - 1))}
                type="button"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <p aria-live="polite" className="text-[15.5px] font-semibold text-public-ink">
                {today ? monthLabel : ""}
              </p>
              <button
                aria-label="Next month"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full outline-none transition-colors hover:bg-public-hover focus-visible:ring-2 focus-visible:ring-public-coral disabled:cursor-default disabled:opacity-30"
                disabled={monthOffset >= 17}
                onClick={() => setMonthOffset((offset) => Math.min(17, offset + 1))}
                type="button"
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div aria-hidden="true" className="grid grid-cols-7 text-center text-[12px] font-semibold text-public-muted">
              {weekdays.map((day, index) => (
                <span className="py-1.5" key={`${day}-${index}`}>
                  {day}
                </span>
              ))}
            </div>
            {/* A fixed six-row height keeps the page from jumping between months. */}
            <div className="grid min-h-[264px] grid-cols-7 content-start gap-y-1" role="group" aria-label={today ? `Dates in ${monthLabel}` : "Dates"}>
              {today
                ? monthCells(first).map((day, index) => {
                    if (!day) return <span key={`blank-${index}`} />;
                    const past = day < today;
                    const unavailable = past || Boolean(checkIn && !checkOut && isCheckoutTooSoon(checkIn, day, minimumNights)) || (checkIn && !checkOut && day > checkIn ? hasBlockedNight(propertySlug, checkIn, day) : hasBlockedNight(propertySlug, day, addOneDay(day)));
                    const isStart = day === checkIn;
                    const isEnd = day === checkOut;
                    const inRange = Boolean(checkIn && checkOut && day > checkIn && day < checkOut);
                    const label = parseDateInputValue(day)?.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

                    return (
                      <div className={cn("flex h-11 items-center justify-center", inRange && "bg-public-coral-soft", isStart && checkOut && "rounded-l-full bg-public-coral-soft", isEnd && "rounded-r-full bg-public-coral-soft")} key={day}>
                        <button
                          aria-label={`${label}${isStart ? ", check-in" : isEnd ? ", check-out" : ""}${unavailable ? ", unavailable" : ""}`}
                          aria-pressed={isStart || isEnd}
                          className={cn(
                            "inline-flex h-11 w-11 items-center justify-center rounded-full text-[14.5px] tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-public-coral",
                            unavailable ? "cursor-default text-public-faint line-through" : "text-public-ink hover:border hover:border-public-ink",
                            (isStart || isEnd) && "bg-public-coral font-semibold text-white hover:border-0",
                          )}
                          disabled={unavailable}
                          onClick={() => pick(day)}
                          type="button"
                        >
                          {parseDateInputValue(day)?.getDate()}
                        </button>
                      </div>
                    );
                  })
                : null}
            </div>
          </div>

          <div className="mt-2 flex justify-end">
            <button
              className="min-h-11 rounded-lg px-2 text-[14.5px] font-semibold text-public-ink underline underline-offset-4 outline-none hover:text-public-coral-hover focus-visible:ring-2 focus-visible:ring-public-coral disabled:cursor-default disabled:text-public-faint disabled:no-underline"
              disabled={!checkIn && !checkOut}
              onClick={() => {
                setCheckIn("");
                setCheckOut("");
              }}
              type="button"
            >
              Clear dates
            </button>
          </div>

  </>;
}
