"use client";

import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { trackBookingEnquiry, trackWhatsAppClick } from "@/src/lib/analytics";

const variants = {
  coral:
    "bg-public-coral-ink shadow-[0_10px_26px_rgba(214,62,67,0.3)] hover:bg-public-tag-ink hover:shadow-[0_14px_30px_rgba(214,62,67,0.38)] focus-visible:ring-public-coral-ink focus-visible:ring-offset-white",
  glass:
    "border border-white/70 bg-white/10 backdrop-blur-md hover:bg-white/20 focus-visible:ring-white focus-visible:ring-offset-public-forest",
};

/**
 * WhatsApp pill CTA for `/south-goa-stays` page sections: coral in the help strip and book direct
 * section, an outlined glass pill over the hero photo. Each use passes its own `ctaLocation`;
 * tracking carries only that and `page_type: booking`. The colour sits on the child span because
 * `app/globals.css` makes `a { color: inherit }` win over utilities. The lift and arrow nudge are
 * skipped under reduced motion.
 */
export function SouthGoaWhatsAppPillButton({
  ctaLocation,
  href,
  label,
  variant = "coral",
}: {
  ctaLocation: string;
  href: string;
  label: string;
  variant?: keyof typeof variants;
}) {
  return (
    <a
      className={`group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full px-8 text-center outline-none transition duration-200 focus-visible:ring-2 focus-visible:ring-offset-2 motion-safe:hover:-translate-y-0.5 sm:w-auto ${variants[variant]}`}
      href={href}
      onClick={() => {
        trackWhatsAppClick(ctaLocation);
        trackBookingEnquiry(ctaLocation, "booking");
      }}
      rel="noopener noreferrer"
      target="_blank"
    >
      <FaWhatsapp aria-hidden="true" className="h-5 w-5 shrink-0 text-white" />
      <span className="text-[15px] font-bold text-white">{label}</span>
      <ArrowRight aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-white transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
    </a>
  );
}
