import Image from "next/image";
import { MessageCircle, Star, Tag } from "lucide-react";
import { SouthGoaWhatsAppPillButton } from "@/src/features/south-goa/south-goa-help-whatsapp-button";
import { getPublicWhatsAppUrl } from "@/src/lib/public-whatsapp";

const helpMessage = "Hi! I'm looking for a stay in South Goa. Dates: , Guests: . Could you suggest one?";

const trust = [
  { icon: Tag, label: "Direct rates" },
  { icon: MessageCircle, label: "Local team on WhatsApp" },
  { icon: Star, label: "Reviews on Airbnb" },
];

/**
 * Wide card on the cream band: deep green content with a faint amber glow, and a Varca photo that
 * fills the right side from `lg` and sits on top below it. The button is omitted when no WhatsApp
 * number is configured.
 */
export function SouthGoaHelpStrip() {
  const href = getPublicWhatsAppUrl(helpMessage);

  return (
    <section aria-labelledby="south-goa-help-heading" className="bg-public-cream py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 md:px-8">
      <div className="grid overflow-hidden rounded-[28px] bg-public-forest shadow-[0_32px_80px_-24px_rgba(20,35,29,0.55)] sm:rounded-[36px] lg:grid-cols-[55fr_45fr]">
        <div className="relative isolate px-6 py-10 text-center sm:px-12 sm:py-12 lg:px-14 lg:py-16 lg:text-left">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_100%_0%,rgba(233,170,75,0.16),transparent_70%)]" />

          <p className={`text-[11.5px] font-bold uppercase tracking-[0.08em] flex items-center justify-center gap-3 text-public-amber lg:justify-start`}>
            <span aria-hidden="true" className="h-px w-8 bg-public-amber/70" />
            A little help choosing
          </p>
          <h2 className="mt-5 text-balance text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-[30px]" id="south-goa-help-heading">
            Not sure which stay fits?
          </h2>
          <p className="mx-auto mt-4 max-w-[480px] text-pretty text-base leading-7 text-white/80 sm:text-[18px] sm:leading-[1.6] lg:mx-0">
            Send us your dates and group size and we&apos;ll suggest one.
          </p>
          {href ? (
            <div className="mt-8 flex justify-center lg:justify-start">
              <SouthGoaWhatsAppPillButton ctaLocation="south_goa_help" href={href} label="Chat on WhatsApp" />
            </div>
          ) : null}

          <ul className="mt-9 grid gap-4 border-t border-white/15 pt-7 text-[13px] leading-snug text-white/85 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/15 sm:text-sm lg:flex lg:flex-wrap lg:gap-x-6 lg:gap-y-3 lg:divide-x-0">
            {trust.map(({ icon: Icon, label }) => (
              <li className="flex items-center justify-center gap-2.5 sm:px-4 sm:first:pl-0 sm:last:pr-0 lg:justify-start lg:whitespace-nowrap lg:px-0" key={label}>
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-public-amber/50">
                  <Icon className="h-4 w-4 text-public-amber" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative h-52 sm:h-64 max-lg:order-first lg:h-auto lg:min-h-[420px]">
          <Image
            alt="Sunlit swimming pool with palm trees and a Varca apartment building behind"
            className="object-cover object-[60%_55%]"
            fill
            sizes="(min-width: 1180px) 520px, (min-width: 1024px) 45vw, 100vw"
            src="/homepage/varca-pool-help.webp"
          />
          <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-2/5 bg-gradient-to-r from-public-forest via-public-forest/50 to-transparent lg:block" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[18px] border border-white/45 sm:inset-4 sm:rounded-[24px] lg:rounded-[26px]" />
        </div>
      </div>
      </div>
    </section>
  );
}
