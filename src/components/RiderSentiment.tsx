import { BUSINESS_INFO, RIDER_REVIEWS } from "../data/happydrive";

export function RiderSentiment() {
  const [lead, ...rest] = RIDER_REVIEWS;

  return (
    <section id="reviews" className="py-20 sm:py-28">
      <div className="shell">
        <div className="grid gap-8 border-b border-line pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="label mb-5 text-[10px] text-rust">04 / Signed off by riders</p>
            <h2 className="display text-[clamp(2.2rem,4.4vw,3.9rem)] text-ink">
              Trusted by Guwahati
              <br className="hidden sm:block" /> travellers.
            </h2>
          </div>
          <p className="max-w-[38ch] text-sm leading-relaxed text-muted md:col-span-5 md:justify-self-end md:text-right">
            Representative feedback reflecting the hub&apos;s 200+ local
            directory ratings.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="border-t border-ink pt-6">
              <p className="display text-[clamp(4rem,9vw,6.5rem)] leading-none text-ink">
                {BUSINESS_INFO.rating.replace("★", "")}
              </p>
              <p className="mt-3 text-[13px] tracking-[0.35em] text-rust">★★★★★</p>
              <p className="label mt-4 text-[9px] text-muted">{BUSINESS_INFO.reviewCount}</p>
              <p className="mt-6 max-w-[30ch] text-[13px] leading-relaxed text-muted">
                Self-drive cars, SUVs and two-wheelers collected from one hub in
                Basistha Chariali, open every hour of the day.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <figure className="border-t border-ink pt-6">
              <blockquote className="display text-[clamp(1.55rem,2.6vw,2.3rem)] leading-[1.25] text-ink">
                “{lead.quote}”
              </blockquote>
              <figcaption className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="text-[13px] font-semibold text-ink">{lead.name}</span>
                <span className="label text-[9px] text-muted">{lead.trip}</span>
              </figcaption>
            </figure>

            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              {rest.map((review) => (
                <figure key={review.id} className="border-t border-line pt-5">
                  <blockquote className="text-[13px] leading-relaxed text-ink/80">
                    “{review.quote}”
                  </blockquote>
                  <figcaption className="mt-4">
                    <p className="text-[12px] font-semibold text-ink">{review.name}</p>
                    <p className="label mt-1 text-[8px] text-muted">{review.trip}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
