"use client";

import { ChevronDown, Phone } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { FaAirbnb, FaWhatsapp } from "react-icons/fa6";
import { usePropertyEnquiry } from "@/src/features/catalogue/property-enquiry-context";
import { getPropertyEnquiryCtas } from "@/src/features/catalogue/property-enquiry-cta";
import { parseDateInputValue } from "@/src/features/catalogue/property-enquiry-message";
import { PropertyStayCalendar } from "@/src/features/catalogue/property-stay-calendar";
import { StayPrice } from "@/src/features/catalogue/property-stay-price";
import { trackAirbnbClick, trackPhoneClick } from "@/src/lib/analytics";
import { getPublicPhoneUrl } from "@/src/lib/public-whatsapp";

/**
 * Stay card for `/property/[slug]`, laid out from the `BookingWidget` of the
 * `Curate My Stay — Property Detail Page` screen in `reference/booking.html`.
 *
 * The reference's reserve/pay flow is replaced by CurateMyStay's real workflow:
 * the visitor picks dates and a guest count to build a WhatsApp message and
 * see an estimated room-only total. Nothing is booked, reserved, charged, checked for
 * availability or written anywhere. The selections never leave the browser
 * until the visitor opens WhatsApp themselves.
 *
 * The server passes only public display values and the nightly price.
 */

type PropertyEnquiryCardProps = {
  acceptBookingRequests: boolean;
  airbnbListingUrl: string | null;
  bookingEnquiryNote: string | null;
  checkInLabel: string | null;
  checkOutLabel: string | null;
  maxGuests: number | null;
  pricePerNight: number | null;
  priceNote: string | null;
};

/**
 * "2026-08-18" becomes "18 Aug", matching the compact reference field.
 * The WhatsApp message also includes the year.
 */
function formatFieldDate(dateInputValue: string) {
  const date = parseDateInputValue(dateInputValue);

  return date?.toLocaleDateString("en-GB", { day: "numeric", month: "short" }) || null;
}

function DateField({ errorId, field, invalid, label, value, open, calendarId, onOpen }: {
  errorId: string; field: "check-in" | "check-out"; invalid: boolean; label: string; value: string; open: boolean; calendarId: string; onOpen: () => void;
}) {
  return <button aria-controls={calendarId} aria-expanded={open} aria-haspopup="dialog" aria-describedby={invalid ? errorId : undefined} data-stay-date={field} onClick={onOpen} type="button" className="block w-full rounded-[11px] px-3.5 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-public-coral">
    <span className="block text-[10.5px] font-bold uppercase leading-[13px] tracking-[0.06em] text-public-ink">{label}</span>
    <span className={`mt-0.5 block truncate text-[14.5px] leading-[21px] ${value ? "text-public-ink" : "text-public-faint"}`}>{(value && formatFieldDate(value)) || "Add date"}</span>
  </button>;
}

/**
 * Guest picker shared by the stay card and the mobile date section; both read and write
 * the same enquiry context. Capacity only shapes the list and the message, so an
 * unconfigured `max_guests` falls back to a plain range rather than blocking.
 */
export function StayGuestSelect({ className = "", maxGuests }: { className?: string; maxGuests: number | null }) {
  const { guestCount, setGuestCount } = usePropertyEnquiry();
  const guestLimit = maxGuests && maxGuests > 0 ? maxGuests : 10;

  return (
    <label className={`relative block cursor-pointer px-3.5 py-2.5 has-[select:focus-visible]:ring-2 has-[select:focus-visible]:ring-inset has-[select:focus-visible]:ring-public-coral ${className}`}>
      <span className="block text-[10.5px] font-bold uppercase leading-[13px] tracking-[0.06em] text-public-ink">
        Guests
      </span>
      <select
        className="mt-0.5 block w-full cursor-pointer appearance-none truncate bg-transparent pr-6 text-[14.5px] leading-[21px] text-public-ink outline-none"
        onChange={(event) => setGuestCount(Number(event.target.value))}
        value={guestCount}
      >
        {Array.from({ length: guestLimit }, (_, index) => index + 1).map((count) => (
          <option key={count} value={count}>
            {`${count} ${count === 1 ? "guest" : "guests"}`}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3.5 h-4 w-4 text-public-muted" />
    </label>
  );
}

export function PropertyEnquiryCard({
  acceptBookingRequests,
  airbnbListingUrl,
  bookingEnquiryNote,
  checkInLabel,
  checkOutLabel,
  maxGuests,
  pricePerNight,
  priceNote,
}: PropertyEnquiryCardProps) {
  const { checkIn: selectedCheckIn, checkOut: selectedCheckOut, error, whatsappUrl, handleWhatsAppClick } = usePropertyEnquiry();

  const warningId = useId();
  const calendarId = useId();
  const headingId = useId();
  const [position, setPosition] = useState({ left: 0, top: 0, width: 0, maxHeight: 0 });
  const [openField, setOpenField] = useState<"check-in" | "check-out" | null>(null);
  const controlRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (!openField) return;
    function reposition() {
      const rect = controlRef.current?.getBoundingClientRect();
      if (!rect) return;
      const top = Math.max(72, Math.min(rect.bottom + 8, window.innerHeight - 490));
      setPosition({ left: rect.left, top, width: rect.width, maxHeight: Math.max(120, window.innerHeight - top - 12) });
    }
    reposition();
    window.addEventListener("resize", reposition);
    window.addEventListener("scroll", reposition, true);
    function outside(event: PointerEvent) { if (!controlRef.current?.contains(event.target as Node)) setOpenField(null); }
    function escape(event: KeyboardEvent) { if (event.key === "Escape") { setOpenField(null); triggerRef.current?.focus(); } }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { window.removeEventListener("resize", reposition); window.removeEventListener("scroll", reposition, true); document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [openField]);
  function openCalendar(field: "check-in" | "check-out") {
    triggerRef.current = controlRef.current?.querySelector<HTMLButtonElement>(`[data-stay-date="${field}"]`) ?? null;
    setOpenField(field);
  }
  const phoneHref = getPublicPhoneUrl();
  const { airbnbUrl } = getPropertyEnquiryCtas(acceptBookingRequests, airbnbListingUrl);

  const stayTimeRows = [
    checkInLabel ? { label: "Check-in", value: checkInLabel } : null,
    checkOutLabel ? { label: "Check-out", value: checkOutLabel } : null,
  ].filter((row) => row !== null);

  return (
    <div className="scroll-mt-24 scroll-mb-[calc(100px+env(safe-area-inset-bottom))] rounded-[20px] border border-public-control bg-white p-5 shadow-[0_6px_16px_rgba(0,0,0,0.12)] sm:p-6" data-stay-enquiry-card>
      {pricePerNight != null ? <StayPrice pricePerNight={pricePerNight} /> : <div className="text-[19px] font-bold leading-snug tracking-[-0.01em] text-public-ink">Ask us about this stay</div>}
      {priceNote ? <p className="mt-1.5 text-[13px] leading-5 text-public-muted">{priceNote}</p> : null}

      {acceptBookingRequests && whatsappUrl ? (
        <>
          <div ref={controlRef} className="relative mt-4 rounded-xl border border-public-control">
            <div className="grid grid-cols-2">
              <div className="min-w-0 border-r border-public-control">
                <DateField
                  errorId={warningId}
                  field="check-in"
                  invalid={error?.field === "check-in"}
                  label="Check-in"
                  calendarId={calendarId}
                  open={openField === "check-in"}
                  onOpen={() => openCalendar("check-in")}
                  value={selectedCheckIn}
                />
              </div>
              <div className="min-w-0">
                <DateField
                  errorId={warningId}
                  field="check-out"
                  invalid={error?.field === "check-out"}
                  label="Check-out"
                  calendarId={calendarId}
                  open={openField === "check-out"}
                  onOpen={() => openCalendar("check-out")}
                  value={selectedCheckOut}
                />
              </div>
            </div>
            {openField && <div id={calendarId} role="dialog" aria-labelledby={headingId} style={{ left: position.left, top: position.top, width: position.width, maxHeight: position.maxHeight, visibility: position.width ? "visible" : "hidden" }} className="fixed z-50 overflow-y-auto rounded-xl border border-public-control bg-white p-4 shadow-xl">
              <PropertyStayCalendar headingId={headingId} onComplete={() => setOpenField(null)} />
            </div>}
            <StayGuestSelect className="border-t border-public-control has-[select:focus-visible]:rounded-b-[11px]" maxGuests={maxGuests} />
          </div>

          <p aria-live="polite" className={error ? "mt-2 text-[13px] leading-5 text-public-error" : "sr-only"} id={warningId}>
            {error?.message || ""}
          </p>

          {bookingEnquiryNote ? (
            <p className="mt-4 whitespace-pre-line text-[13.5px] leading-6 text-public-body">
              {bookingEnquiryNote}
            </p>
          ) : null}

          <div className="mt-3.5 flex flex-col gap-2.5">
            {/*
              `app/globals.css` sets an unlayered `a { color: inherit }`, which
              outranks Tailwind's layered `text-*` utilities, so every CTA carries
              its colour on an inner span. The icons follow via `currentColor`.
            */}
            <div className="relative mt-2.5">
              <span className="pointer-events-none absolute -top-2.5 right-3 z-10 rounded-full border border-whatsapp bg-public-cream px-2.5 py-0.5 text-[11px] font-bold uppercase leading-4 tracking-[0.06em] text-whatsapp-ink shadow-[0_1px_4px_rgba(0,0,0,0.15)]">
                Best price
              </span>
              <a
                aria-describedby={error ? warningId : undefined}
                className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-whatsapp px-6 py-3 text-center shadow-[0_1px_2px_rgba(0,0,0,0.06)] outline-none transition duration-150 hover:bg-whatsapp-hover focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 active:scale-[0.99]"
                href={whatsappUrl}
                onClick={(event) => handleWhatsAppClick(event, "property_page_enquiry_card")}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="inline-flex items-center gap-2 text-[17px] font-semibold leading-6 text-white">
                  <FaWhatsapp aria-hidden="true" className="h-[19px] w-[19px] shrink-0" />
                  {airbnbUrl ? "Book directly on WhatsApp" : "Ask about this stay"}
                </span>
              </a>
            </div>
            {airbnbUrl ? (
              <a
                aria-label="See our Airbnb reviews (opens in a new tab)"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-public-hairline bg-white px-6 py-2.5 text-center outline-none transition duration-150 hover:bg-public-hover focus-visible:ring-2 focus-visible:ring-public-coral focus-visible:ring-offset-2 active:scale-[0.99]"
                href={airbnbUrl}
                onClick={() => trackAirbnbClick("property_page_enquiry_card")}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="inline-flex items-center gap-2 text-[15px] font-medium leading-6 text-public-ink">
                  <span className="inline-flex text-airbnb-red">
                    <FaAirbnb aria-hidden="true" className="h-[18px] w-[18px] shrink-0" />
                  </span>
                  See Airbnb reviews
                </span>
              </a>
            ) : phoneHref ? (
              <a
                className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl border border-public-control bg-white px-6 py-3 text-center outline-none transition duration-150 hover:bg-public-hover focus-visible:ring-2 focus-visible:ring-public-coral focus-visible:ring-offset-2 active:scale-[0.99]"
                href={phoneHref}
                onClick={() => trackPhoneClick("property_page_enquiry_card")}
              >
                <span className="inline-flex items-center gap-2 text-[17px] font-semibold leading-6 text-public-ink">
                  <Phone aria-hidden="true" className="h-[19px] w-[19px] shrink-0" />
                  Call us
                </span>
              </a>
            ) : null}
          </div>

          <p className="mb-1 mt-3 text-center text-[13px] leading-5 text-public-muted">
            Nothing is booked or charged here. Our team will confirm availability with you.
          </p>
        </>
      ) : (
        <p className="mt-5 rounded-xl bg-public-cream px-4 py-3.5 text-[13.5px] leading-6 text-public-body">
          Enquiries for this stay are currently paused.
        </p>
      )}

      {stayTimeRows.length > 0 ? (
        <div className="mt-4 flex flex-col gap-[9px] border-t border-public-hairline pt-3.5">
          {stayTimeRows.map((row) => (
            <div className="flex items-baseline justify-between gap-3" key={row.label}>
              <span className="text-[13px] text-public-muted">{row.label}</span>
              <span className="text-right text-[13px] font-semibold text-public-ink">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
