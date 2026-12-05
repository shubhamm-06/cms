import Link from "next/link";
import { Check, MapPin, Plane, TrainFront, Utensils, type LucideIcon } from "lucide-react";
import { southGoaGuideCopy as copy } from "@/src/features/south-goa/south-goa-guide-copy";

/** One white rounded block per H3. */
const block = "rounded-3xl border border-public-sand-line bg-white p-5 shadow-[0_2px_16px_rgba(0,0,0,0.04)] sm:p-8";
const blockHeading = "text-[19px] font-bold leading-tight tracking-[-0.01em] text-public-ink sm:text-xl";
/** Inner cards sit on a cream tint so they read against the white block. */
const innerCard = "rounded-2xl border border-public-hairline bg-public-cream/60 p-5";
const innerTitle = "flex items-center gap-2 text-[17px] font-bold leading-snug tracking-[-0.01em] text-public-ink";

const gettingThereIcons: LucideIcon[] = [Plane, TrainFront];

/** Table cells: a labelled row on phones, a normal cell from `md`. */
const cell = "max-md:flex max-md:items-baseline max-md:justify-between max-md:gap-4 max-md:py-1 md:px-4 md:py-4 before:max-w-[40%] before:shrink-0 before:text-[11.5px] before:font-bold before:uppercase before:tracking-[0.08em] before:text-public-muted before:content-[attr(data-label)] md:before:hidden max-md:text-right";

/**
 * Static guide, all text in the HTML (no tabs or accordions). The table keeps real table elements
 * and ARIA roles, because `display: block` on phones would otherwise drop the table semantics.
 * Links put their colour on a child span (UI rule 30).
 */
export function SouthGoaGuideSection() {
  return (
    <section aria-labelledby="south-goa-guide-heading" className="bg-public-cream py-12 sm:py-14 lg:py-16" id="guide">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 md:px-8">
        <div className="max-w-[760px]">
          <p className={`text-[11.5px] font-bold uppercase tracking-[0.08em] flex items-center gap-3 text-public-tag-ink`}>
            <span aria-hidden="true" className="h-px w-8 bg-public-amber/70" />
            {copy.eyebrow}
          </p>
          <h2 className="mt-4 text-balance text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-public-ink sm:text-[30px]" id="south-goa-guide-heading">
            {copy.heading}
          </h2>
          <p className="mt-4 text-pretty text-base leading-7 text-public-muted sm:text-[18px] sm:leading-[1.6]">{copy.intro}</p>
        </div>

        <div className="mt-8 flex flex-col gap-5 sm:mt-10 sm:gap-6">
          <section aria-labelledby="guide-area" className={block}>
            <h3 className={blockHeading} id="guide-area">{copy.areas.heading}</h3>
            <table className="mt-5 w-full text-left text-[15px] leading-6 text-public-body md:border-separate md:border-spacing-0 max-md:block" role="table">
              <caption className="sr-only">Compare the South Goa areas by stay, beach distance, airport distance and who each suits</caption>
              <thead className="max-md:sr-only" role="rowgroup">
                <tr role="row">
                  {copy.areas.columns.map((column) => (
                    <th className="border-b border-public-hairline px-4 pb-3 text-[11.5px] font-bold uppercase tracking-[0.08em] text-public-muted first:pl-0" key={column} role="columnheader" scope="col">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="max-md:flex max-md:flex-col max-md:gap-3" role="rowgroup">
                {copy.areas.rows.map((row) => (
                  <tr className="max-md:block max-md:rounded-2xl max-md:border max-md:border-public-hairline max-md:bg-public-cream/60 max-md:p-4" key={row.area} role="row">
                    <th className="text-base font-semibold text-public-ink max-md:block max-md:pb-1 md:border-b md:border-public-hairline md:py-4 md:pl-0 md:pr-4 md:[tr:last-child_&]:border-b-0" role="rowheader" scope="row">
                      <Link className="inline-flex min-h-6 items-center rounded underline decoration-public-ink/30 underline-offset-4 outline-none hover:decoration-public-ink focus-visible:ring-2 focus-visible:ring-public-coral-ink" href={row.href}>
                        <span className="text-public-ink">{row.area}</span>
                      </Link>
                    </th>
                    <td className={`${cell} md:border-b md:border-public-hairline md:[tr:last-child_&]:border-b-0`} data-label="Stay" role="cell">{row.stay}</td>
                    <td className={`${cell} md:border-b md:border-public-hairline md:[tr:last-child_&]:border-b-0`} data-label="Beach" role="cell">{row.beach}</td>
                    <td className={`${cell} md:border-b md:border-public-hairline md:[tr:last-child_&]:border-b-0`} data-label="Dabolim Airport" role="cell">{row.airport}</td>
                    <td className={`${cell} md:border-b md:border-public-hairline md:[tr:last-child_&]:border-b-0`} data-label="Best for" role="cell">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section aria-labelledby="guide-getting-there" className={block}>
            <h3 className={blockHeading} id="guide-getting-there">{copy.gettingThere.heading}</h3>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {copy.gettingThere.items.map((item, index) => {
                const Icon = gettingThereIcons[index];

                return (
                  <li className={innerCard} key={item.title}>
                    <h4 className={innerTitle}>
                      <Icon aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-public-taupe" />
                      {item.title}
                    </h4>
                    <p className="mt-2 text-[15px] leading-7 text-public-body">{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="guide-nearby" className={block}>
            <h3 className={blockHeading} id="guide-nearby">{copy.nearby.heading}</h3>
            <ul className="mt-5 grid gap-4 lg:grid-cols-3">
              {copy.nearby.items.map((item) => (
                <li className={innerCard} key={item.title}>
                  <h4 className={innerTitle}>
                    <MapPin aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-public-taupe" />
                    {item.title}
                  </h4>
                  <ul className="mt-3 space-y-2 text-[15px] leading-6 text-public-body">
                    {item.places.map((place) => (
                      <li className="flex gap-2.5" key={place}>
                        <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-public-amber" />
                        {place}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="guide-season" className={block}>
            <h3 className={blockHeading} id="guide-season">{copy.season.heading}</h3>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {copy.season.items.map((item) => (
                <li className={innerCard} key={item.months}>
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-public-tag-ink">{item.months}</p>
                  <p className="mt-2 text-base font-semibold leading-snug text-public-ink">{item.weather}</p>
                  <p className="mt-2 text-[15px] leading-6 text-public-body">{item.tip}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="guide-eat" className={block}>
            <h3 className={blockHeading} id="guide-eat">{copy.eat.heading}</h3>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {copy.eat.items.map((item) => (
                <li className={innerCard} key={item.title}>
                  <h4 className={innerTitle}>
                    <Utensils aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-public-taupe" />
                    {item.title}
                  </h4>
                  <p className="mt-2 text-[15px] leading-7 text-public-body">{item.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="guide-know" className={block}>
            <h3 className={blockHeading} id="guide-know">{copy.beforeYouBook.heading}</h3>
            <ul className="mt-5 grid gap-x-8 gap-y-3 md:grid-cols-2">
              {copy.beforeYouBook.items.map((item) => (
                <li className="flex items-start gap-3 text-[15px] leading-7 text-public-body" key={item}>
                  <span aria-hidden="true" className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-public-amber/60 bg-public-amber/10">
                    <Check className="h-3 w-3 text-public-ink" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="guide-amenities" className={block}>
            <h3 className={blockHeading} id="guide-amenities">{copy.amenities.heading}</h3>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              {copy.amenities.groups.map((group) => (
                <div key={group.title}>
                  <h4 className="text-[15px] font-semibold text-public-ink">{group.title}</h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li className="rounded-full bg-neutral-100 px-3 py-1.5 text-[13px] font-medium text-public-body" key={item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
