import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { GuestHeader } from "@/components/home/guest-header";
import { PublicFooter } from "@/components/home/public-footer";
import { SouthGoaBookDirectSection } from "@/src/features/south-goa/south-goa-book-direct-section";
import { SouthGoaFaqSection } from "@/src/features/south-goa/south-goa-faq-section";
import { SouthGoaGuideSection } from "@/src/features/south-goa/south-goa-guide-section";
import { SouthGoaHero } from "@/src/features/south-goa/south-goa-hero";
import { SouthGoaHelpStrip } from "@/src/features/south-goa/south-goa-help-strip";
import { SouthGoaReviewsSection } from "@/src/features/south-goa/south-goa-reviews-section";
import { SouthGoaSeasonalStrip } from "@/src/features/south-goa/south-goa-seasonal-strip";
import { SouthGoaStaysSection } from "@/src/features/south-goa/south-goa-stays-section";
import { buildMarketingMetadata } from "@/app/seo";
import { business } from "@/src/lib/business";
import { buildBreadcrumbJsonLd, serializeJsonLd } from "@/src/lib/public-structured-data";

const siteFont = Figtree({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-homepage",
});

const title = "South Goa Villas & Studios with Pool | Book Direct | Curate My Stay";
const description = "Browse 8 South Goa stays: 3 BHK villas in Varca and Majorda, and studios with breakfast in Bogmalo near Goa airport. Book direct on WhatsApp.";

export const metadata: Metadata = {
  ...buildMarketingMetadata({ title, description, canonicalPath: "/south-goa-stays" }),
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

const breadcrumb = buildBreadcrumbJsonLd([
  { name: "Stays", url: `${business.url}/booking` },
  { name: "South Goa", url: `${business.url}/south-goa-stays` },
]);

export default function SouthGoaStaysPage() {
  return (
    <div className={`${siteFont.variable} cms-homepage min-h-screen bg-white text-public-ink antialiased`}>
      <script dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumb) }} type="application/ld+json" />
      <GuestHeader page="booking" />
      <main>
        <SouthGoaSeasonalStrip />
        <SouthGoaHero />
        <SouthGoaStaysSection />
        <SouthGoaHelpStrip />
        <SouthGoaReviewsSection />
        <SouthGoaGuideSection />
        <SouthGoaBookDirectSection />
        <SouthGoaFaqSection />
      </main>
      <PublicFooter analyticsLocation="south_goa_stays_page" guestPage="booking" />
    </div>
  );
}
