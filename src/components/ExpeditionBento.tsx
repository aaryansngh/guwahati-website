import { Clock, MapPin, ShieldCheck, Star } from "@phosphor-icons/react";
import { BUSINESS_INFO, EXPEDITION_ROUTES } from "../data/happydrive";

export function ExpeditionBento() {
  const featuredRoute = EXPEDITION_ROUTES[0];
  const secondaryRoutes = EXPEDITION_ROUTES.slice(1);

  return (
    <section
      id="routes"
      className="bg-white border-y border-stone-200 py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111816]">
            Built for Northeast Road Trips
          </h2>
          <p className="mt-2 text-base text-[#4B5753]">
            Start from Basistha Chariali and hit the highway toward Meghalaya,
            Kaziranga, or Arunachal with 24×7 backup.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Cell 1: Wide Featured Route with Fixed Compact Height */}
          <div className="md:col-span-7 relative h-[280px] sm:h-[320px] overflow-hidden rounded-2xl border border-stone-200 bg-[#181A18]">
            <img
              src={featuredRoute.image}
              alt={featuredRoute.destination}
              loading="lazy"
              className="h-full w-full object-cover object-center opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#181A18]/95 via-[#181A18]/35 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="inline-block rounded-full bg-[#3B4D3E] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                Popular Route · {featuredRoute.distance}
              </span>
              <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold text-white">
                {featuredRoute.destination}
              </h3>
              <p className="mt-1 text-sm text-stone-200">
                {featuredRoute.driveTime} scenic drive · Recommended:{" "}
                {featuredRoute.recommended}
              </p>
            </div>
          </div>

          {/* Cell 2: High-Contrast Muted Moss Card */}
          <div className="md:col-span-5 flex flex-col justify-between rounded-2xl bg-[#3B4D3E] p-6 sm:p-8 text-[#FAF9F6]">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-stone-200">
                <Star size={20} weight="fill" />
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-stone-300">
                Verified Local Trust
              </span>
            </div>
            <div className="mt-6">
              <p className="font-display text-4xl font-bold text-white">
                {BUSINESS_INFO.rating}
              </p>
              <p className="mt-1 text-sm font-semibold text-stone-200">
                {BUSINESS_INFO.reviewCount}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-stone-300">
                24×7 pickup and drop support from Basistha Chariali, with
                optional LGBI Airport and railway station delivery.
              </p>
            </div>
          </div>

          {/* Cell 3: Secondary Routes */}
          <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-stone-200 bg-[#F5F4F0] p-4">
            {secondaryRoutes.map((route) => (
              <div
                key={route.id}
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4"
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-[#D95D39]">
                    {route.distance} · {route.driveTime}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#111816]">
                    {route.destination}
                  </h3>
                </div>
                <p className="mt-4 text-xs text-[#4B5753]">
                  Best fit: {route.recommended}
                </p>
              </div>
            ))}
          </div>

          {/* Cell 4: Doorstep & Handover Highlights */}
          <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl border border-stone-200 bg-[#F5F4F0] p-4">
            <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4">
              <Clock size={22} weight="regular" className="text-[#0C2923]" />
              <div className="mt-4">
                <p className="font-display text-sm font-bold text-[#111816]">
                  Open 24×7
                </p>
                <p className="mt-1 text-xs text-[#4B5753]">
                  Early morning & late-night handovers
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4">
              <MapPin size={22} weight="regular" className="text-[#0C2923]" />
              <div className="mt-4">
                <p className="font-display text-sm font-bold text-[#111816]">
                  Airport Delivery
                </p>
                <p className="mt-1 text-xs text-[#4B5753]">
                  LGBI Airport & station drop-offs
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4">
              <ShieldCheck size={22} weight="regular" className="text-[#0C2923]" />
              <div className="mt-4">
                <p className="font-display text-sm font-bold text-[#111816]">
                  Quick KYC
                </p>
                <p className="mt-1 text-xs text-[#4B5753]">
                  Valid Driving License & ID verification
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
