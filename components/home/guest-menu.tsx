"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useState, type ReactNode } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { ShowMoreDialog } from "@/components/ui/show-more-dialog";
import { buildGuestHeaderWhatsAppMessage } from "@/src/features/catalogue/guest-whatsapp-message";
import { hideOnAdTraffic } from "@/src/lib/ad-traffic";
import { trackBookingEnquiry, trackWhatsAppClick } from "@/src/lib/analytics";
import { getPublicWhatsAppUrl } from "@/src/lib/public-whatsapp";

/**
 * The guest menu sheet `GuestHeader` opens below `lg`: the stays catalogue link and WhatsApp Us. On a
 * property page that link reads `More stays` below `md` (matching the header pill) and `All Stays` from `md`.
 */

export type GuestPage = "booking" | "property" | "goa_villa_stays" | "blog";

const menuRow =
  "flex min-h-12 items-center gap-2 rounded-xl px-3 text-[16px] hover:bg-public-hover outline-none focus-visible:ring-2 focus-visible:ring-public-coral focus-visible:ring-offset-2";

export function trackGuestWhatsApp(page: GuestPage, propertySlug?: string | null) {
  trackWhatsAppClick("guest_header");
  // Blog pages reuse the header but are not part of the booking funnel, so they keep whatsapp_click only.
  if (page !== "blog") trackBookingEnquiry("header", page, propertySlug ?? undefined);
}

export function GuestMenu({ page, propertyName, propertySlug, staysLabel, trigger }: {
  page: GuestPage;
  propertyName?: string | null;
  propertySlug?: string | null;
  staysLabel: string;
  trigger: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const onProperty = page === "property";
  const whatsappUrl = getPublicWhatsAppUrl(buildGuestHeaderWhatsAppMessage(propertyName));

  return (
    <ShowMoreDialog onOpenChange={setOpen} open={open} title="Menu" trigger={trigger}>
      <nav aria-label="Guest menu" className="grid gap-1">
        <Link
          aria-current={onProperty ? undefined : "page"}
          className={`${menuRow} ${onProperty ? `font-medium ${hideOnAdTraffic}` : "font-semibold"}`}
          href="/booking"
          onClick={() => setOpen(false)}
        >
          {onProperty ? <ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0" /> : null}
          {onProperty ? (
            <>
              <span className="md:hidden">More stays</span>
              <span className="hidden md:inline">{staysLabel}</span>
            </>
          ) : (
            staysLabel
          )}
        </Link>
        {whatsappUrl ? (
          <a
            className={`${menuRow} font-medium`}
            href={whatsappUrl}
            onClick={() => {
              trackGuestWhatsApp(page, propertySlug);
              setOpen(false);
            }}
            rel="noopener noreferrer"
            target="_blank"
          >
            <FaWhatsapp aria-hidden="true" className="h-[18px] w-[18px] shrink-0" />
            WhatsApp Us
          </a>
        ) : null}
      </nav>
    </ShowMoreDialog>
  );
}
