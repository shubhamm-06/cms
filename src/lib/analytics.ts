type DataLayerValue = boolean | number | string | null;
type DataLayerParams = Record<string, DataLayerValue | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, DataLayerValue>>;
  }
}

export function trackDataLayerEvent(event: string, params: DataLayerParams = {}) {
  if (typeof window === "undefined") return;

  const safeParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined),
  ) as Record<string, DataLayerValue>;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    ...safeParams,
  });
}

export function trackWhatsAppClick(ctaLocation: string) {
  trackDataLayerEvent("whatsapp_click", {
    cta_location: ctaLocation,
    destination_type: "whatsapp",
  });
}

export function trackPhoneClick(ctaLocation: string) {
  trackDataLayerEvent("phone_click", {
    cta_location: ctaLocation,
    destination_type: "phone",
  });
}

export function trackBookingEnquiry(
  ctaLocation: string,
  pageType: "booking" | "goa_villa_stays" | "corporate_offsite" | "property",
  propertySlug?: string,
  optionId?: string,
) {
  trackDataLayerEvent("booking_enquiry", {
    cta_location: ctaLocation,
    property_slug: pageType === "property" ? propertySlug : "none",
    page_type: pageType,
    option_id: optionId,
  });
}

export function trackAirbnbClick(ctaLocation: string) {
  trackDataLayerEvent("airbnb_click", {
    cta_location: ctaLocation,
    destination_type: "airbnb",
  });
}
