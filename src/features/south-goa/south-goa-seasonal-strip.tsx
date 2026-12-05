"use client";

import { FaWhatsapp } from "react-icons/fa6";
import { trackBookingEnquiry, trackWhatsAppClick } from "@/src/lib/analytics";
import { getPublicWhatsAppUrl } from "@/src/lib/public-whatsapp";

export function SouthGoaSeasonalStrip() {
  const href = getPublicWhatsAppUrl("Hi, I'm planning New Year in South Goa. Could you share open dates?");
  if (!href) return null;

  return (
    <div className="bg-public-forest px-4 py-1.5 text-center text-sm font-medium text-white sm:text-[15px]">
      <a className="inline-flex min-h-7 items-center justify-center gap-2 rounded underline decoration-white/50 underline-offset-4 outline-none hover:decoration-white focus-visible:ring-2 focus-visible:ring-white" href={href} onClick={() => { trackWhatsAppClick("south_goa_seasonal_strip"); trackBookingEnquiry("south_goa_seasonal_strip", "booking"); }} rel="noopener noreferrer" target="_blank">
        <FaWhatsapp aria-hidden="true" className="h-4 w-4" />
        Planning New Year in South Goa? Ask for open dates
      </a>
    </div>
  );
}
