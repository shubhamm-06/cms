import Image from "next/image";
import Link from "next/link";
import { Coffee, MapPin, Tag } from "lucide-react";
import { SouthGoaExploreLink } from "@/src/features/south-goa/south-goa-explore-link";
import { SouthGoaWhatsAppPillButton } from "@/src/features/south-goa/south-goa-help-whatsapp-button";
import { publicType } from "@/src/lib/public-type";
import { getPublicWhatsAppUrl } from "@/src/lib/public-whatsapp";

const whatsAppMessage = "Hi! I'm looking for a stay in South Goa. Dates: , Guests: . Could you suggest one?";

const trust = [
  { icon: MapPin, label: "8 stays in 3 areas" },
  { icon: Tag, label: "Direct rates" },
  { icon: Coffee, label: "Breakfast at studios" },
];

/**
 * The three cluster photos, largest first. `frame` places each card from `lg`, where they overlap
 * inside a fixed-ratio box; below `lg` they sit in one snap-scroll row at a shared height. Files are
 * 800 px (600 px for the portrait studio) webp copies, so the intrinsic sizes below are exact.
 */
const photos = [
  {
    alt: "Two-storey cream Varca villa with wooden balconies under a blue sky",
    frame: "lg:left-0 lg:top-[9%] lg:z-10 lg:aspect-[3/4] lg:w-[56%]",
    height: 1067,
    href: "/property/3bhk-villa-varca-pool-south-goa",
    label: "Varca villa, 700 m to beach",
    src: "/homepage/south-goa-hero-varca-villa.webp",
    width: 800,
  },
  {
    alt: "Round shared pool in a palm garden beside the Majorda villas",
    frame: "lg:right-0 lg:top-0 lg:z-20 lg:aspect-[4/3] lg:w-[50%]",
    height: 600,
    href: "/property/3bhk-villa-majorda-shared-pool",
    label: "Majorda villa with shared pool",
    src: "/homepage/south-goa-hero-majorda-pool.webp",
    width: 800,
  },
  {
    alt: "Yellow four-storey studio building in Bogmalo with a white picket fence",
    frame: "lg:bottom-0 lg:right-[7%] lg:z-30 lg:aspect-[3/4] lg:w-[38%]",
    height: 800,
    href: "/property/breezy-balcony-studio-with-pool-near-goa-airport-bogmalo",
    label: "Bogmalo studio, 3.7 km to airport",
    src: "/homepage/south-goa-hero-bogmalo-studio.webp",
    width: 600,
  },
];

/**
 * `/south-goa-stays` hero. The beach photo is a 1260 px source, so it is blurred and scaled
 * slightly and sits under a forest gradient: strong behind the text (AA for white copy on the
 * sky), lighter on the right from `lg` so the photo stays bright behind the stay cards.
 */
export function SouthGoaHero() {
  const whatsAppHref = getPublicWhatsAppUrl(whatsAppMessage);

  return (
    <section className="relative isolate overflow-hidden bg-public-forest py-7 sm:py-12 lg:flex lg:min-h-[80svh] lg:items-center lg:py-16">
      <Image
        alt="Palm-fringed Goa beach with colourful beach huts under a bright blue sky"
        className="-z-20 scale-105 object-cover object-[40%_50%] blur-[2px] sm:object-[center_40%]"
        fetchPriority="high"
        fill
        loading="eager"
        sizes="100vw"
        src="/homepage/south-goa-beach-hero.webp"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-public-forest/85 via-public-forest/75 to-public-forest/90 lg:hidden" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-linear-to-r from-public-forest/95 from-10% via-public-forest/70 via-50% to-public-forest/20 lg:block" />

      <div className="mx-auto grid w-full max-w-[1180px] items-center gap-8 px-4 sm:gap-10 sm:px-6 md:px-8 lg:grid-cols-[55fr_45fr] lg:gap-12">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="text-[13px] text-white/80">
            <Link className="inline-flex min-h-6 items-center rounded underline decoration-white/40 underline-offset-4 outline-none hover:decoration-white focus-visible:ring-2 focus-visible:ring-white" href="/booking">
              <span className="text-white/80">Stays</span>
            </Link>
            <span aria-hidden="true" className="mx-2 text-white/50">/</span>
            <span aria-current="page" className="font-medium text-white">South Goa</span>
          </nav>

          <p className={`${publicType.eyebrow} mt-4 text-public-amber sm:mt-6`}>Direct Booking</p>
          <h1 className="mt-3 text-balance text-[34px] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl lg:text-[52px] xl:text-[58px]">
            South Goa Villas and Studios with Pool
          </h1>
          <p className="mt-4 max-w-[34rem] text-pretty text-base leading-7 text-white/85 sm:mt-5 sm:text-lg sm:leading-8">
            8 stays across Varca, Majorda and Bogmalo. Book direct on WhatsApp for a better rate than Airbnb.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
            <SouthGoaExploreLink />
            {whatsAppHref ? <SouthGoaWhatsAppPillButton ctaLocation="south_goa_hero" href={whatsAppHref} label="Chat on WhatsApp" variant="glass" /> : null}
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-[13px] leading-snug text-white/85 sm:mt-8 sm:text-sm">
            {trust.map(({ icon: Icon, label }) => (
              <li className="flex items-center gap-2.5 whitespace-nowrap" key={label}>
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-public-amber/50">
                  <Icon className="h-4 w-4 text-public-amber" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <ul aria-label="A few of the stays" className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 md:-mx-8 md:scroll-px-8 md:px-8 lg:relative lg:mx-0 lg:block lg:aspect-[10/9] lg:overflow-visible lg:p-0">
          {photos.map((photo, index) => (
            <li className={`relative h-48 w-[72%] shrink-0 snap-start sm:h-56 sm:w-[42%] lg:absolute lg:h-auto ${photo.frame}`} key={photo.src}>
              <div className="relative h-full w-full overflow-hidden rounded-2xl border-4 border-white bg-public-sand shadow-[0_18px_40px_-12px_rgba(10,25,20,0.55)] transition-transform duration-300 motion-safe:hover:-translate-y-1">
                <Image
                  alt={photo.alt}
                  className="h-full w-full object-cover"
                  height={photo.height}
                  loading={index < 2 ? "eager" : "lazy"}
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 42vw, 72vw"
                  src={photo.src}
                  width={photo.width}
                />
                <Link
                  className="absolute bottom-2.5 left-2.5 inline-flex min-h-8 max-w-[calc(100%-1.25rem)] items-center rounded-2xl border border-white/40 bg-public-forest/55 px-3 py-1.5 backdrop-blur-md outline-none transition-colors hover:bg-public-forest/75 focus-visible:ring-2 focus-visible:ring-white"
                  href={photo.href}
                >
                  <span className="text-balance text-xs font-semibold leading-tight text-white">{photo.label}</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
