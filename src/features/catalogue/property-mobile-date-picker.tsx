"use client";

import { StayGuestSelect } from "@/src/features/catalogue/property-enquiry-card";
import { usePropertyEnquiry } from "@/src/features/catalogue/property-enquiry-context";
import { PropertyStayCalendar } from "@/src/features/catalogue/property-stay-calendar";
import { StayPrice } from "@/src/features/catalogue/property-stay-price";

/** Inline mobile dates share enquiry state with the card and sticky bar. */
export const STAY_DATES_SECTION_ID = "select-dates";

export function PropertyMobileDatePicker({ acceptBookingRequests, maxGuests, pricePerNight }: { acceptBookingRequests: boolean; maxGuests: number | null; pricePerNight: number | null }) {
  const { error } = usePropertyEnquiry();
  return (
    <section aria-label="Select stay dates" className="scroll-mt-20" data-stay-enquiry-card id={STAY_DATES_SECTION_ID}>
      <p aria-live="polite" className={error ? "mb-2 text-[13.5px] font-semibold leading-5 text-public-error" : "sr-only"} role="status">{error?.message || ""}</p>
      {acceptBookingRequests ? <>
        <PropertyStayCalendar />
        <StayPrice className="mt-3" pricePerNight={pricePerNight} />
        <StayGuestSelect className="mt-3 rounded-xl border border-public-control has-[select:focus-visible]:rounded-xl" maxGuests={maxGuests} />
        <p className="mt-3 text-[13px] leading-5 text-public-muted">Nothing is booked or charged here. Our team will confirm availability with you.</p>
      </> : <>
        <h2 className="text-[21px] font-bold text-public-ink">Select your dates</h2>
        <p className="mt-4 rounded-xl bg-public-cream px-4 py-3.5 text-[13.5px] leading-6 text-public-body">Enquiries for this stay are currently paused.</p>
      </>}
    </section>
  );
}
