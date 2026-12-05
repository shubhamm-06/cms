import Link from "next/link";
import { BedDouble, Coffee, House, KeyRound, MapPin, PawPrint, Plane, Star, Users, type LucideIcon } from "lucide-react";
import { amenityIcon } from "@/src/features/catalogue/amenity-categories";
import { buildGuestHeaderWhatsAppMessage } from "@/src/features/catalogue/guest-whatsapp-message";
import type { CatalogueProperty } from "@/src/features/catalogue/public-catalogue-data";
import { SouthGoaStaySlider, type StaySlide } from "@/src/features/south-goa/south-goa-stay-slider";
import { SouthGoaStayWhatsAppButton } from "@/src/features/south-goa/south-goa-stay-whatsapp-button";
import { ratingLabel, stayAmenityPills, stayKind, type SouthGoaStayExtras } from "@/src/features/south-goa/south-goa-stay-extras";
import { getPublicWhatsAppUrl } from "@/src/lib/public-whatsapp";
import { formatMoney } from "@/src/lib/utils/money";
import { getPropertyImageUrl } from "@/src/lib/utils/property-image-url";

/** Photos per card; the catalogue read already puts the cover first. */
const MAX_PHOTOS = 5;
/** Card photo column is half of a 1180px container from `lg`, minus padding. */
const imageSizes = "(min-width: 1180px) 560px, (min-width: 1024px) 45vw, 92vw";

const badgeIcons: Record<string, LucideIcon> = { "Breakfast Included": Coffee, "Pet Friendly": PawPrint };

function plural(count: number, singular: string) {
  return `${count} ${count === 1 ? singular : `${singular}s`}`;
}

/** Static extras win; otherwise the admin price shows only when that stay has display price on. */
function nightlyPrice(property: CatalogueProperty, extras: SouthGoaStayExtras) {
  if (extras.startingPrice != null) return extras.startingPrice;

  return property.show_price && property.starting_price != null ? property.starting_price : null;
}

/** Everything on the card is server rendered; only the slider and the WhatsApp button are client components. */
export function SouthGoaStayCard({ extras, property, slug }: { extras: SouthGoaStayExtras; property: CatalogueProperty; slug: string }) {
  const name = property.public_name || "Curated stay";
  const kind = stayKind(property.public_property_type);
  const KindIcon = kind === "studio" ? BedDouble : House;
  const slides = property.images
    .map((image): StaySlide | null => {
      const src = getPropertyImageUrl(image.storage_path);
      return src ? { alt: image.alt_text || name, src } : null;
    })
    .filter((slide) => slide !== null)
    .slice(0, MAX_PHOTOS);
  const DistanceIcon = /airport/i.test(extras.distanceLabel) ? Plane : MapPin;
  const price = nightlyPrice(property, extras);
  const whatsappUrl = getPublicWhatsAppUrl(buildGuestHeaderWhatsAppMessage(name));
  const titleId = `south-goa-stay-${slug}`;

  const facts = [
    property.max_guests != null ? { icon: Users, label: plural(property.max_guests, "guest") } : null,
    property.bedrooms != null ? { icon: BedDouble, label: plural(property.bedrooms, "bedroom") } : null,
    { icon: KeyRound, label: kind === "studio" ? "Private studio" : "Entire villa" },
  ].filter((fact) => fact !== null);

  const linkButton =
    "inline-flex min-h-12 items-center justify-center rounded-xl border border-public-control bg-white px-6 text-center transition-colors hover:bg-public-hover active:scale-[0.98] sm:px-7";

  return (
    <article aria-labelledby={titleId} className="overflow-hidden rounded-3xl border border-public-hairline bg-white p-3 shadow-[0_2px_16px_rgba(0,0,0,0.05)] sm:p-4 lg:grid lg:grid-cols-2 lg:gap-8 lg:p-5">
      <div className="relative aspect-[5/3] overflow-hidden rounded-2xl bg-public-cream lg:self-start">
        {slides.length > 0 ? (
          <SouthGoaStaySlider name={name} sizes={imageSizes} slides={slides} />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-public-cream to-public-sand">
            <House aria-hidden="true" className="h-8 w-8 text-public-taupe-soft" />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-public-taupe">Photos coming soon</span>
          </div>
        )}
        <span className="pointer-events-none absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[13px] font-medium leading-4 text-public-ink shadow-[0_1px_6px_rgba(0,0,0,0.15)]">
          <DistanceIcon aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-public-muted" />
          {extras.distanceLabel}
        </span>
      </div>

      <div className="flex min-w-0 flex-col pt-4 sm:pt-5 lg:py-1 lg:pr-3 lg:pt-1">
        <div className="flex items-start justify-between gap-3">
          <ul className="flex flex-wrap gap-1.5">
            <li className="inline-flex items-center gap-1.5 rounded-full bg-public-ink px-2.5 py-1 text-[11.5px] font-semibold text-white">
              <KindIcon aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              {kind === "studio" ? "Studio" : "Villa"}
            </li>
            {extras.badges.slice(0, 1).map((badge) => {
              const BadgeIcon = badgeIcons[badge];

              return (
                <li className="inline-flex items-center gap-1.5 rounded-full bg-public-ink px-2.5 py-1 text-[11.5px] font-semibold text-white" key={badge}>
                  <BadgeIcon aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  {badge}
                </li>
              );
            })}
          </ul>

          {extras.rating != null ? (
            <div className="flex shrink-0 items-center gap-2.5">
              <div className="text-right leading-tight">
                <p className="text-sm font-semibold text-public-ink">{ratingLabel(extras.rating)}</p>
                {extras.reviewCount != null ? <p className="text-xs text-public-muted">{plural(extras.reviewCount, "review")}</p> : null}
              </div>
              <p className="inline-flex items-center gap-1 rounded-lg bg-green-800 px-2.5 py-1.5 text-sm font-bold text-white">
                <Star aria-hidden="true" className="h-3.5 w-3.5 fill-current" />
                <span>{`${extras.rating}/5`}</span>
              </p>
            </div>
          ) : null}
        </div>

        <h3 className="mt-4 text-balance text-xl font-bold leading-[1.3] tracking-[-0.01em] text-public-ink lg:text-[22px]" id={titleId}>
          {name}
        </h3>
        {property.area ? <p className="mt-1.5 text-[15px] text-public-muted">{`${property.area}, South Goa`}</p> : null}

        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-public-body">
          {facts.map((fact) => {
            const Icon = fact.icon;

            return (
              <li className="inline-flex items-center gap-1.5" key={fact.label}>
                <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-public-taupe" />
                {fact.label}
              </li>
            );
          })}
        </ul>

        <div className="mt-5">
          {price != null ? (
            <>
              <p className="text-[13.5px] text-public-muted">Starting</p>
              <p>
                <span className="text-[22px] font-extrabold tracking-[-0.01em] text-public-ink">{formatMoney(price)}</span>
                <span className="text-[13.5px] text-public-muted">{" / night"}</span>
              </p>
            </>
          ) : (
            <p className="text-base font-semibold text-public-ink">Rate on WhatsApp</p>
          )}
        </div>

        <ul className="mt-5 flex flex-wrap gap-2 border-t border-public-hairline pt-5">
          {stayAmenityPills[kind].map((pill) => {
            const Icon = amenityIcon(pill);

            return (
              <li className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1.5 text-[13px] font-medium text-public-body" key={pill}>
                <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-public-muted" />
                {pill}
              </li>
            );
          })}
        </ul>

        <div className="mt-auto flex flex-col gap-2.5 pt-6 sm:flex-row">
          <Link className={linkButton} href={`/property/${slug}`}>
            <span className="text-[15px] font-semibold text-public-ink">View details</span>
          </Link>
          {whatsappUrl ? <SouthGoaStayWhatsAppButton href={whatsappUrl} slug={slug} /> : null}
        </div>
      </div>
    </article>
  );
}
