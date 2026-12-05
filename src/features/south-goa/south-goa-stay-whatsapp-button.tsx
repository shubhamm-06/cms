"use client";

import { FaWhatsapp } from "react-icons/fa6";
import { trackBookingEnquiry, trackWhatsAppClick } from "@/src/lib/analytics";

const ctaLocation = "south_goa_stay_card";

/**
 * Prefilled WhatsApp enquiry for one stay card. Tracking carries only the CTA location and the
 * public property slug, never the stay name in a message, dates or any visitor detail. The colour
 * sits on the child span because `app/globals.css` makes `a { color: inherit }` win over utilities.
 */
export function SouthGoaStayWhatsAppButton({ href, slug }: { href: string; slug: string }) {
  return (
    <a
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-public-coral-ink px-6 text-center outline-none transition-colors hover:bg-public-tag-ink focus-visible:ring-2 focus-visible:ring-public-coral-ink focus-visible:ring-offset-2 active:scale-[0.98] sm:px-7"
      href={href}
      onClick={() => {
        trackWhatsAppClick(ctaLocation);
        trackBookingEnquiry(ctaLocation, "property", slug);
      }}
      rel="noopener noreferrer"
      target="_blank"
    >
      <FaWhatsapp aria-hidden="true" className="h-5 w-5 shrink-0 text-white" />
      <span className="text-[15px] font-bold text-white">Enquire on WhatsApp</span>
    </a>
  );
}
