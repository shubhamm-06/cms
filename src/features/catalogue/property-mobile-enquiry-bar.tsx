"use client";

import { getStayQuote, hasRates, isNegotiable } from "@/src/data/property-rates";
import { Phone } from "lucide-react";
import { FaAirbnb, FaWhatsapp } from "react-icons/fa6";
import { getPropertyEnquiryCtas } from "@/src/features/catalogue/property-enquiry-cta";
import { usePropertyEnquiry } from "@/src/features/catalogue/property-enquiry-context";
import { formatStayRange, meetsMinimumStay } from "@/src/features/catalogue/property-enquiry-message";
import { PreviousPrice, useFromRate, useOfferRate } from "@/src/features/catalogue/property-from-price";
import { STAY_DATES_SECTION_ID } from "@/src/features/catalogue/property-mobile-date-picker";
import { formatMoney } from "@/src/lib/utils/money";
import { trackAirbnbClick, trackPhoneClick } from "@/src/lib/analytics";
import { getPublicPhoneUrl } from "@/src/lib/public-whatsapp";

/**
 * Sticky enquiry bar for `/property/[slug]` below `lg`, where the stay card sits
 * low on the page. Below `md` it is one row: the price or chosen dates, WhatsApp and Call; the tablet
 * layout keeps the `Best price` ribbon and the Airbnb link. It replaces the site-wide floating WhatsApp button on these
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
  const from = useFromRate(enquiry.propertySlug, pricePerNight ?? 0);
  const offer = useOfferRate(enquiry.propertySlug);
  const quote = pricePerNight == null || !meetsMinimumStay(enquiry.checkIn, enquiry.checkOut, enquiry.minimumNights) ? null : getStayQuote(enquiry.propertySlug, pricePerNight, enquiry.checkIn, enquiry.checkOut);
  const total = quote?.total ?? null;
  const negotiable = isNegotiable(enquiry.propertySlug);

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
      <div aria-hidden="true" className="h-[calc(76px+env(safe-area-inset-bottom))] lg:hidden" />
      <div
        aria-label="Enquire about this stay"
        className="fixed inset-x-0 bottom-0 z-[60] border-t border-public-hairline bg-white px-3 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 min-[390px]:px-4 md:bg-white/95 md:shadow-[0_-4px_16px_rgba(0,0,0,0.08)] md:backdrop-blur lg:hidden"
        role="region"
      >
        <div className={`mx-auto flex max-w-[640px] items-center gap-2 min-[430px]:gap-3 ${negotiable ? "max-md:gap-1.5" : ""}`}>
          {/* Below md: the chosen dates (or a prompt), which jump to the inline calendar. */}
          {whatsappUrl ? (
            <button className={`min-w-0 flex-1 rounded-lg text-left outline-none focus-visible:ring-2 focus-visible:ring-public-coral ${total == null ? "md:hidden" : ""}`} onClick={scrollToDates} type="button">
              {negotiable && quote ? (
                <>
                  <span className="block whitespace-nowrap text-base font-semibold leading-5 text-public-ink">
                    {quote.wasTotal != null && <><PreviousPrice was={quote.wasTotal} /> </>}
                    {formatMoney(quote.total)}
                  </span>
                  <span className="block truncate text-xs leading-4 text-public-muted">{range} · Negotiable</span>
                </>
              ) : range ? (
                <>
                  {total != null ? (
                    <span className="block whitespace-nowrap text-[15px] font-semibold leading-5 text-public-ink underline underline-offset-4">{hasRates(enquiry.propertySlug) && <span className="text-[11px] font-normal md:font-medium">Approx. </span>}{formatMoney(total)}</span>
                  ) : (
                    <span className="block truncate text-[15px] font-semibold text-public-ink underline underline-offset-4">{range}</span>
                  )}
                  <span className="block truncate text-[13px] text-public-muted">
                    {total != null ? range : `${enquiry.guestCount} ${enquiry.guestCount === 1 ? "guest" : "guests"}`}
                  </span>
                </>
              ) : pricePerNight != null && offer ? (
                <>
                  <span className="block whitespace-nowrap text-xs leading-5 text-public-muted">
                    <PreviousPrice className="text-[11px]" was={offer.was} />{" "}
                    <span className="text-base font-bold leading-5 text-public-ink">{formatMoney(offer.rate)}</span> / night
                  </span>
                  <span className="block whitespace-nowrap text-xs leading-4 text-public-muted">New Year{negotiable && " · Negotiable"}</span>
                </>
              ) : pricePerNight != null ? (
                <>
                  <span className="block whitespace-nowrap text-xs leading-5 text-public-muted min-[390px]:text-sm">
                    From <span className="text-base font-semibold leading-5 text-public-ink">{formatMoney(from.rate)}</span> / night
                  </span>
                  {negotiable ? (
                    <span className="block whitespace-nowrap text-xs leading-4 text-public-muted">
                      Negotiable · <span className="underline underline-offset-2">Add dates</span>
                    </span>
                  ) : (
                    <span className="block whitespace-nowrap text-xs text-public-body underline underline-offset-2">Add dates for exact rate</span>
                  )}
                </>
              ) : (
                <>
                  <span className="block text-base font-semibold leading-5 text-public-ink">Add dates</span>
                  <span className="block text-xs text-public-muted">for availability</span>
                </>
              )}
            </button>
          ) : null}
          {whatsappUrl ? (
            // The colour sits on the inner span: globals.css sets `a { color: inherit }` unlayered.
            <div className="relative shrink-0 md:flex-1 md:shrink">
              <span className="pointer-events-none absolute -top-2.5 right-1.5 z-10 hidden rounded-full md:block border border-whatsapp bg-public-cream px-1.5 py-px text-[9.5px] font-bold uppercase leading-[14px] tracking-[0.05em] text-whatsapp-ink shadow-[0_1px_3px_rgba(0,0,0,0.15)]">
                Best price
              </span>
              <a
                aria-label={negotiable ? undefined : "Check availability on WhatsApp"}
                className={`inline-flex h-12 w-full items-center justify-center rounded-full bg-whatsapp outline-none md:h-auto md:min-h-12 md:rounded-xl md:px-4 md:py-2.5 transition-colors hover:bg-whatsapp-hover focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 ${negotiable ? "px-2 min-[390px]:px-3" : "px-3 min-[390px]:px-4 min-[430px]:px-6"}`}
                href={whatsappUrl}
                onClick={(event) => enquiry.handleWhatsAppClick(event, "property_page_mobile_bar")}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className={`inline-flex items-center gap-2 whitespace-nowrap font-semibold text-white md:text-[16px] ${negotiable ? "text-[13px]" : "text-sm"}`}>
                  <FaWhatsapp aria-hidden="true" className="hidden h-[18px] w-[18px] shrink-0 md:block" />
                  {negotiable ? (
                    <span className="md:hidden">
                      Check <span className="min-[390px]:hidden">dates</span><span className="hidden min-[390px]:inline">availability</span>
                      <span className="sr-only"> on WhatsApp</span>
                    </span>
                  ) : (
                    <span className="md:hidden">Check availability</span>
                  )}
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
              className="hidden h-11 shrink-0 items-center justify-center rounded-xl border border-public-hairline bg-white px-4 outline-none transition-colors hover:bg-public-hover focus-visible:ring-2 focus-visible:ring-public-coral focus-visible:ring-offset-2 md:inline-flex"
              href={airbnbUrl}
              onClick={() => trackAirbnbClick("property_page_mobile_bar")}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[15px] font-medium text-public-ink">
                <span className="inline-flex text-airbnb-red">
                  <FaAirbnb aria-hidden="true" className="h-[18px] w-[18px] shrink-0" />
                </span>
                See Airbnb reviews
              </span>
            </a>
          ) : null}
          {/* Below md there is no header phone link, so Call is always here; from md the Airbnb link replaces it. */}
          {phoneHref ? (
            <a
              aria-label="Call us"
              className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-public-control bg-white outline-none transition-colors hover:bg-public-hover focus-visible:ring-2 focus-visible:ring-public-coral focus-visible:ring-offset-2 md:rounded-xl ${showAirbnb ? "md:hidden" : ""}`}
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
