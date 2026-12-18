"use client";

import { getStayQuote, hasRates } from "@/src/data/property-rates";
import { Phone } from "lucide-react";
import { FaAirbnb, FaWhatsapp } from "react-icons/fa6";
import { getPropertyEnquiryCtas } from "@/src/features/catalogue/property-enquiry-cta";
import { usePropertyEnquiry } from "@/src/features/catalogue/property-enquiry-context";
import { formatStayRange, meetsMinimumStay } from "@/src/features/catalogue/property-enquiry-message";
import { PropertyFromPriceLabel } from "@/src/features/catalogue/property-from-price-label";
import { STAY_DATES_SECTION_ID } from "@/src/features/catalogue/property-mobile-date-picker";
import { formatMoney } from "@/src/lib/utils/money";
import { trackAirbnbClick, trackPhoneClick } from "@/src/lib/analytics";
import { getPublicPhoneUrl } from "@/src/lib/public-whatsapp";

/**
 * Sticky enquiry bar for `/property/[slug]` below `lg`, where the stay card sits
 * low on the page. It replaces the site-wide floating WhatsApp button on these
 * pages. Dates and guests share the stay card's state and validation. An in-flow spacer of the bar's height follows the footer,
 * so the bar never covers the footer or the end of the content.
 */
export function PropertyMobileEnquiryBar({
  acceptBookingRequests,
  airbnbListingUrl,
  pricePerNight,
}: {
  acceptBookingRequests: boolean;
  airbnbListingUrl: string | null;
  pricePerNight: number | null;
}) {
  const enquiry = usePropertyEnquiry();
  const whatsappUrl = acceptBookingRequests ? enquiry.whatsappUrl : null;
  const phoneHref = getPublicPhoneUrl();
  const { airbnbUrl } = getPropertyEnquiryCtas(acceptBookingRequests, airbnbListingUrl);
  const showAirbnb = Boolean(whatsappUrl && airbnbUrl);
  const range = formatStayRange(enquiry.checkIn, enquiry.checkOut);
  const total = pricePerNight == null || !meetsMinimumStay(enquiry.checkIn, enquiry.checkOut, enquiry.minimumNights) ? null : getStayQuote(enquiry.propertySlug, pricePerNight, enquiry.checkIn, enquiry.checkOut)?.total ?? null;

  // Below md a property with a price gets two rows: the price (or the chosen dates) on top, then WhatsApp
  // and Call/Airbnb. One row cannot hold the price lines, "Check availability" and the call button at 360px.
  const stacked = Boolean(whatsappUrl) && pricePerNight != null;
  // Below md with no dates chosen the top row leads with the nightly price (the card's "From" price).
  const priceLed = pricePerNight != null && !range;
  // Unpriced property with an Airbnb link: no date button below 480px, WhatsApp takes the row.
  const whatsappFillsRow = showAirbnb && total == null && !stacked;

  if (!whatsappUrl && !phoneHref) return null;

  function scrollToDates() {
    const target = Array.from(document.querySelectorAll<HTMLElement>("[data-stay-enquiry-card]")).find((element) => element.getClientRects().length > 0) ?? document.getElementById(STAY_DATES_SECTION_ID);
    target?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start",
    });
  }

  return (
    <>
      <div aria-hidden="true" className={`${stacked ? "h-[calc(128px+env(safe-area-inset-bottom))] md:h-[calc(76px+env(safe-area-inset-bottom))]" : "h-[calc(76px+env(safe-area-inset-bottom))]"} lg:hidden`} />
      <div
        aria-label="Enquire about this stay"
        className="fixed inset-x-0 bottom-0 z-[60] border-t border-public-hairline bg-white/95 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] backdrop-blur lg:hidden"
        role="region"
      >
        <div className={`mx-auto flex max-w-[640px] items-center gap-3 ${stacked ? "max-md:flex-wrap max-md:gap-y-2.5" : ""}`}>
          {/* Below md: the chosen dates (or a prompt), which jump to the inline calendar. */}
          {whatsappUrl ? (
            <button className={`min-w-0 flex-1 ${stacked ? "max-md:basis-full" : ""} rounded-lg text-left outline-none focus-visible:ring-2 focus-visible:ring-public-coral ${total == null ? "md:hidden" : ""} ${whatsappFillsRow ? "max-[479px]:hidden" : ""}`} onClick={scrollToDates} type="button">
              {range ? (
                <>
                  {total != null ? (
                    <span className="block whitespace-nowrap text-[15px] font-semibold leading-5 text-public-ink underline underline-offset-4">{hasRates(enquiry.propertySlug) && <span className="text-[11px] font-medium">Approx. </span>}{formatMoney(total)}</span>
                  ) : (
                    <span className="block truncate text-[15px] font-semibold text-public-ink underline underline-offset-4">{range}</span>
                  )}
                  <span className="block truncate text-[13px] text-public-muted">
                    {total != null ? range : `${enquiry.guestCount} ${enquiry.guestCount === 1 ? "guest" : "guests"}`}
                  </span>
                </>
              ) : priceLed ? (
                <>
                  <span className="block whitespace-nowrap text-[16px] leading-5 text-public-ink">
                    <PropertyFromPriceLabel
                      amountClassName="font-bold"
                      labelClassName="text-[11px] font-medium text-public-muted"
                      pricePerNight={pricePerNight}
                      slug={enquiry.propertySlug}
                      unit="/night"
                      unitClassName="text-[11px] font-medium text-public-muted"
                    />
                  </span>
                  <span className="block whitespace-nowrap text-[12px] leading-4 text-public-body underline underline-offset-2">Add dates for exact rate</span>
                </>
              ) : (
                <>
                  <span className="block text-[15px] font-bold text-public-ink">Add dates</span>
                  <span className="block text-[13px] text-public-muted">for availability</span>
                </>
              )}
            </button>
          ) : null}
          {whatsappUrl ? (
            // The colour sits on the inner span: globals.css sets `a { color: inherit }` unlayered.
            <div className={`relative ${stacked ? "max-md:min-w-0 max-md:flex-1 md:flex-1" : whatsappFillsRow ? "max-[479px]:flex-1 md:flex-1" : "md:flex-1"} shrink-0 md:shrink`}>
              <span className="pointer-events-none absolute -top-2.5 right-1.5 z-10 rounded-full border border-whatsapp bg-public-cream px-1.5 py-px text-[9.5px] font-bold uppercase leading-[14px] tracking-[0.05em] text-whatsapp-ink shadow-[0_1px_3px_rgba(0,0,0,0.15)]">
                Best price
              </span>
              <a
                aria-label="Check availability on WhatsApp"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-whatsapp px-3.5 py-2.5 md:px-4 outline-none transition-colors hover:bg-whatsapp-hover focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
                href={whatsappUrl}
                onClick={(event) => enquiry.handleWhatsAppClick(event, "property_page_mobile_bar")}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="inline-flex items-center gap-2 whitespace-nowrap text-[15px] font-semibold text-white md:text-[16px]">
                  <FaWhatsapp aria-hidden="true" className="h-[18px] w-[18px] shrink-0" />
                  <span className="md:hidden">Check availability</span>
                  <span className="hidden md:inline">{showAirbnb ? "Book directly on WhatsApp" : "Ask about this stay"}</span>
                </span>
              </a>
            </div>
          ) : (
            <p className="flex-1 text-[14px] leading-5 text-public-body">Enquiries for this stay are currently paused.</p>
          )}
          {showAirbnb && airbnbUrl ? (
            <a
              aria-label="See our Airbnb reviews (opens in a new tab)"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl border border-public-hairline bg-white px-3 outline-none transition-colors hover:bg-public-hover focus-visible:ring-2 focus-visible:ring-public-coral focus-visible:ring-offset-2 md:px-4"
              href={airbnbUrl}
              onClick={() => trackAirbnbClick("property_page_mobile_bar")}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[14px] font-medium text-public-ink md:text-[15px]">
                <span className="inline-flex text-airbnb-red">
                  <FaAirbnb aria-hidden="true" className="h-[18px] w-[18px] shrink-0" />
                </span>
                <span className="hidden min-[400px]:inline md:hidden">Airbnb reviews</span>
                <span className="hidden md:inline">See Airbnb reviews</span>
              </span>
            </a>
          ) : phoneHref ? (
            <a
              aria-label="Call us"
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-public-control bg-white outline-none transition-colors hover:bg-public-hover focus-visible:ring-2 focus-visible:ring-public-coral focus-visible:ring-offset-2"
              href={phoneHref}
              onClick={() => trackPhoneClick("property_page_mobile_bar")}
            >
              <span className="text-public-ink">
                <Phone aria-hidden="true" className="h-5 w-5" />
              </span>
            </a>
          ) : null}
        </div>
      </div>
    </>
  );
}
