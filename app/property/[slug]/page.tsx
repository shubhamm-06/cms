import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { buildMarketingMetadata, siteOrigin } from "@/app/seo";
import { AdTrafficMarker } from "@/components/home/ad-traffic-marker";
import { PublicFooter } from "@/components/home/public-footer";
import { GuestHeader } from "@/components/home/guest-header";
import { PropertyDetailPage } from "@/src/features/catalogue/property-detail-page";
import { PropertyNearbyStays } from "@/src/features/catalogue/property-nearby-stays";
import { PropertyMobileEnquiryBar } from "@/src/features/catalogue/property-mobile-enquiry-bar";
import { PropertyEnquiryProvider } from "@/src/features/catalogue/property-enquiry-context";
import { loadPublicPropertyDetail } from "@/src/features/catalogue/public-property-detail-data";
import { getPropertySeo } from "@/src/lib/property-seo";
import { getPropertyImageUrl } from "@/src/lib/utils/property-image-url";
import { buildBreadcrumbJsonLd, buildPropertyJsonLd, serializeJsonLd } from "@/src/lib/public-structured-data";

/**
 * Public property detail route.
 *
 * Reads only the public-safe `public_property_details` and
 * `public_property_gallery` views. Missing, unpublished and operationally
 * inactive slugs are all absent from those views, so they produce the same
 * `notFound()` result and the page never reveals that a private property exists.
 *
 * Because `loading.tsx` streams a fallback, the response has already committed
 * to 200 by the time `notFound()` fires, so this route serves the 404 page as a
 * documented soft 404. Next.js injects `<meta name="robots" content="noindex">`
 * into that stream, so the miss is still kept out of search indexes.
 */

const propertyFont = Figtree({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-homepage",
});

type PropertyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await loadPublicPropertyDetail(slug);

  if (result.status !== "found") {
    return { title: { absolute: "Stay not found | CurateMyStay" } };
  }

  const { gallery, property } = result;
  const seo = getPropertySeo(slug);
  const name = property.public_name || "Curated stay";
  const derivedTitle = `${name}${property.area ? `, ${property.area}` : ""} | Stays in Goa | CurateMyStay`;
  const description =
    seo?.metaDescription ||
    property.seo_description?.trim() ||
    property.short_description?.trim() ||
    property.tagline?.trim() ||
    `${name} is a CurateMyStay-managed stay in Goa. Ask our team about dates and rates.`;

  const metadata = buildMarketingMetadata({
    title: seo?.title || property.seo_title?.trim() || derivedTitle,
    description,
    canonicalPath: seo ? new URL(`/property/${slug}`, siteOrigin).href : `/property/${property.slug}`,
  });

  // Prefer this property's cover photo for sharing; the bucket is public and the
  // host is already allow-listed in next.config.ts.
  const coverUrl = getPropertyImageUrl(gallery[0]?.storage_path);
  if (!coverUrl) return metadata;

  const coverImage = { url: coverUrl, alt: seo?.altBase || gallery[0]?.alt_text || name };

  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, images: [coverImage] },
    twitter: { ...metadata.twitter, images: [coverImage] },
  };
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { slug } = await params;
  const result = await loadPublicPropertyDetail(slug);

  if (result.status === "notFound") notFound();

  const seo = result.status === "found" ? getPropertySeo(slug) : undefined;
  const canonicalUrl = new URL(`/property/${slug}`, siteOrigin).href;
  const jsonLd = result.status === "found" ? [
    buildPropertyJsonLd(result.property, result.gallery, seo),
    buildBreadcrumbJsonLd([
      { name: "Home", url: siteOrigin },
      { name: "Stays", url: `${siteOrigin}/booking` },
      { name: seo?.h1 || result.property.public_name || "Property", url: canonicalUrl },
    ]),
  ] : null;

  return (
    <div className={`${propertyFont.variable} cms-homepage`}>
      {/* Before the header on purpose: flags paid-click visitors before first paint. Client-side only. */}
      <AdTrafficMarker />
      {jsonLd ? (
        <script
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
          type="application/ld+json"
        />
      ) : null}
      <main className="min-h-screen bg-white font-sans text-public-ink antialiased">
        <GuestHeader page="property" propertyName={result.status === "found" ? result.property.public_name : null} propertySlug={result.status === "found" ? result.property.slug : null} />

        {result.status === "failed" ? (
          <div className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-16 md:px-8">
            <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-public-sand-line bg-public-cream px-6 py-12 text-center">
              <h1 className="text-[19px] font-bold tracking-[-0.01em] text-public-ink">
                We could not load this stay just now
              </h1>
              <p className="mx-auto mt-2.5 max-w-md text-[15px] leading-7 text-public-body">
                Please refresh the page in a moment. If it keeps happening, message us and we will
                share the homes that suit you.
              </p>
            </div>
          </div>
        ) : (
          <PropertyEnquiryProvider
            key={result.property.slug}
            pricePerNight={result.property.show_price ? result.property.starting_price : null}
            maxGuests={result.property.max_guests}
            minimumNights={result.property.minimum_nights}
            propertyName={result.property.public_name || "Curated stay"}
            propertySlug={result.property.slug}
            propertyUrl={`${siteOrigin}/property/${result.property.slug}`}
          >
            <PropertyDetailPage
              gallery={result.gallery}
              nearbyStays={
                // Streams in after the main content, so a slow catalogue read never delays the page.
                <Suspense fallback={null}>
                  <PropertyNearbyStays property={result.property} />
                </Suspense>
              }
              property={result.property}
            />
            <PublicFooter analyticsLocation="property_page" guestPage="property" homeAnchorPrefix="/" propertySlug={result.property.slug} />
            <PropertyMobileEnquiryBar acceptBookingRequests={result.property.accept_booking_requests} airbnbListingUrl={result.property.airbnb_listing_url} pricePerNight={result.property.show_price ? result.property.starting_price : null} />
          </PropertyEnquiryProvider>
        )}

        {result.status === "failed" ? <PublicFooter analyticsLocation="property_page" guestPage="property" homeAnchorPrefix="/" /> : null}
      </main>
    </div>
  );
}
