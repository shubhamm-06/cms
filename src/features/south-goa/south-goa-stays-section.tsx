import { loadPublicCatalogue } from "@/src/features/catalogue/public-catalogue-data";
import { SouthGoaStayCard } from "@/src/features/south-goa/south-goa-stay-card";
import { southGoaStayExtras, southGoaStaySlugs, southGoaStaysSectionId } from "@/src/features/south-goa/south-goa-stay-extras";

/**
 * The South Goa stays list. It reuses the public catalogue read (anon-safe views, the shared
 * 60-second cache) and keeps only the listed slugs, in the listed order. A slug that is not
 * published right now is simply skipped.
 */
export async function SouthGoaStaysSection() {
  const { failed, properties } = await loadPublicCatalogue();
  const bySlug = new Map(properties.map((property) => [property.slug, property]));
  const stays = southGoaStaySlugs.flatMap((slug) => {
    const property = bySlug.get(slug);

    return property ? [{ property, slug }] : [];
  });

  return (
    <section aria-labelledby="south-goa-stays-heading" className="scroll-mt-20 bg-white lg:scroll-mt-24" id={southGoaStaysSectionId}>
      <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-14 md:px-8 lg:py-16">
        <h2 className="text-[26px] font-extrabold tracking-[-0.02em] text-public-ink sm:text-[30px]" id="south-goa-stays-heading">
          Stays in South Goa
        </h2>

        {stays.length > 0 ? (
          <ul className="mt-8 flex flex-col gap-6 lg:gap-8">
            {stays.map(({ property, slug }) => (
              <li key={slug}>
                <SouthGoaStayCard extras={southGoaStayExtras[slug]} property={property} slug={slug} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 text-base text-public-muted" role={failed ? "alert" : undefined}>
            {failed ? "We couldn't load the stays right now. Please refresh in a moment." : "These stays aren't available to show right now."}
          </p>
        )}
      </div>
    </section>
  );
}
