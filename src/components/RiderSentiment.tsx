import { Quotes } from "@phosphor-icons/react";
import { RIDER_REVIEWS } from "../data/happydrive";

export function RiderSentiment() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            Trusted by Guwahati Travelers
          </h2>
          <p className="mt-2 text-base text-[#475569]">
            Representative feedback reflecting 200+ local directory ratings.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {RIDER_REVIEWS.map((review) => (
            <blockquote
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div>
                <Quotes size={24} weight="regular" className="text-[#0F766E]" />
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#0F172A]">
                  “{review.quote}”
                </p>
              </div>
              <footer className="mt-6 pt-4 border-t border-slate-100">
                <p className="font-display text-sm font-bold text-[#0F172A]">
                  {review.name}
                </p>
                <p className="text-xs text-[#475569]">{review.trip}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
