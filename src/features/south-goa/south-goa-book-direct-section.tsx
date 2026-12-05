import { southGoaBookDirectCopy as copy } from "@/src/features/south-goa/south-goa-book-direct-copy";
import { SouthGoaWhatsAppPillButton } from "@/src/features/south-goa/south-goa-help-whatsapp-button";
import { getPublicWhatsAppUrl } from "@/src/lib/public-whatsapp";

/**
 * Three numbered steps joined by a hairline (a horizontal line from `md`, a vertical one when
 * stacked), then the WhatsApp CTA, omitted when no number is configured.
 */
export function SouthGoaBookDirectSection() {
  const href = getPublicWhatsAppUrl(copy.message);

  return (
    <section aria-labelledby="south-goa-book-direct-heading" className="bg-white py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1180px] px-4 text-center sm:px-6 md:px-8">
        <p className={`text-[11.5px] font-bold uppercase tracking-[0.08em] flex items-center justify-center gap-3 text-public-tag-ink`}>
          <span aria-hidden="true" className="h-px w-8 bg-public-amber/70" />
          {copy.eyebrow}
          <span aria-hidden="true" className="h-px w-8 bg-public-amber/70" />
        </p>
        <h2 className="mx-auto mt-4 max-w-[760px] text-balance text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-public-ink sm:text-[30px]" id="south-goa-book-direct-heading">
          {copy.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-[620px] text-pretty text-base leading-7 text-public-muted sm:text-[18px] sm:leading-[1.6]">{copy.line}</p>

        <ol className="relative mx-auto mt-10 grid max-w-[960px] gap-4 md:mt-12 md:grid-cols-3 md:gap-6">
          <span aria-hidden="true" className="absolute inset-y-6 left-1/2 w-px -translate-x-1/2 bg-public-sand-line md:inset-x-[16%] md:inset-y-auto md:top-[38px] md:h-px md:w-auto md:translate-x-0" />
          {copy.steps.map((step, index) => (
            <li className="relative flex flex-col items-center rounded-2xl border border-public-hairline bg-white px-5 py-6 shadow-[0_2px_16px_rgba(0,0,0,0.04)]" key={step}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-public-amber/60 bg-public-cream text-sm font-semibold text-public-ink">
                {index + 1}
              </span>
              <p className="mt-3 text-pretty text-base font-semibold leading-snug text-public-ink">{step}</p>
            </li>
          ))}
        </ol>

        {href ? (
          <div className="mt-10 flex justify-center">
            <SouthGoaWhatsAppPillButton ctaLocation="south_goa_book_direct" href={href} label={copy.button} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
