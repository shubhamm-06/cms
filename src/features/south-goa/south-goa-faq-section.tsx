import { southGoaFaqCopy as copy } from "@/src/features/south-goa/south-goa-book-direct-copy";

/**
 * Native `<details>` FAQs: keyboard and screen-reader support come from the browser, answers stay
 * in the HTML, and no JS is needed. The first item starts open. No FAQPage JSON-LD.
 */
export function SouthGoaFaqSection() {
  return (
    <section aria-labelledby="south-goa-faq-heading" className="bg-public-cream py-12 sm:py-14 lg:py-16">
      <div className="mx-auto grid max-w-[1180px] px-4 sm:px-6 md:px-8 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <h2 className="text-balance text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-public-ink sm:text-[30px] lg:sticky lg:top-28 lg:self-start" id="south-goa-faq-heading">
          {copy.heading}
        </h2>
        <div className="divide-y divide-public-sand-line border-y border-public-sand-line">
          {copy.items.map((item, index) => (
            <details className="group" key={item.question} open={index === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-md py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-public-coral focus-visible:ring-offset-2 focus-visible:ring-offset-public-cream [&::-webkit-details-marker]:hidden">
                <span className="text-[15px] font-extrabold leading-6 text-public-ink sm:text-base">{item.question}</span>
                <span aria-hidden="true" className="relative mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-public-sand-line bg-white">
                  <span className="absolute h-px w-2.5 bg-public-ink" />
                  <span className="absolute h-2.5 w-px bg-public-ink transition-transform duration-200 group-open:scale-y-0 motion-reduce:transition-none" />
                </span>
              </summary>
              <p className="-mt-1 pb-5 pr-10 text-sm leading-6 text-public-body">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
