import { business } from "@/src/lib/business";

const DEFAULT_PUBLIC_WHATSAPP_MESSAGE =
  "Hi CMS - I am interested in property management for my property in Goa.";

/**
 * Digits-only public contact number, or null when it is not configured. This is
 * the number behind WhatsApp links. Calls use the separate business call number.
 */
export function getPublicContactNumber(): string | null {
  return business.contactNumber || null;
}

/** `tel:` link for the public contact number, or null when it is not configured. */
export function getPublicPhoneUrl(): string | null {
  return `tel:+${business.callNumber}`;
}

/**
 * Human-readable form of the public contact number, e.g. "+91 62826 27601".
 * CurateMyStay publishes an Indian number, so that is the only grouping worth
 * special-casing; any other length falls back to plain `+<digits>`.
 */
function formatPublicNumber(number: string | null): string | null {
  if (!number) return null;

  const indian = /^91(\d{5})(\d{5})$/.exec(number);

  return indian ? `+91 ${indian[1]} ${indian[2]}` : `+${number}`;
}

export function getPublicPhoneDisplay(): string | null {
  return formatPublicNumber(business.callNumber);
}

export function getPublicWhatsAppDisplay(): string | null {
  return formatPublicNumber(getPublicContactNumber());
}

export function getPublicWhatsAppUrl(
  message = DEFAULT_PUBLIC_WHATSAPP_MESSAGE,
): string | null {
  const number = getPublicContactNumber();

  return number
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : null;
}
