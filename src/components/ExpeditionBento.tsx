import { Clock, MapPin, ShieldCheck } from "@phosphor-icons/react";
import { BUSINESS_INFO, EXPEDITION_ROUTES } from "../data/happydrive";

const SERVICES = [
  {
    icon: Clock,
    title: "Open 24×7",
    detail: "Early morning and late-night handovers, every day of the week.",
  },
  {
    icon: MapPin,
    title: "Doorstep delivery",
    detail: "LGBI Airport and Guwahati Railway Station drop-offs on request.",
  },
  {
    icon: ShieldCheck,
    title: "Quick KYC",
    detail: "Valid Driving Licence and ID verification, done at the hub.",
  },
];

export function ExpeditionBento() {
  const featured = EXPEDITION_ROUTES[0];

  return (
    <section id="routes" className="bg-ink py-20 text-paper sm:py-28">
      <div className="shell">
        <div className="grid gap-8 border-b border-paper/15 pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="label mb-5 text-[10px] text-rust">03 / Out of the city</p>
            <h2 className="display text-[clamp(2.2rem,4.4vw,3.9rem)]">
              Built for Northeast
              <br className="hidden sm:block" /> road trips.
            </h2>
          </div>
          <p className="max-w-[40ch] text-sm leading-relaxed text-paper/55 md:col-span-5 md:justify-self-end">
            Leave from Basistha Chariali and point the car at Meghalaya,
            Kaziranga or Arunachal — with the hub reachable on the way back.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden">
              <img
                src={featured.image}
                alt={`${featured.destination} route`}
                className="aspect-[4/3] w-full bg-ink-2 object-cover saturate-[0.9]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-7">
                <div>
                  <span className="label text-[9px] text-rust">Signature route</span>
                  <h3 className="display mt-2 text-3xl sm:text-4xl">
                    {featured.destination}
                  </h3>
                </div>
                <p className="label text-[9px] text-paper/70">
                  {featured.distance} · {featured.driveTime}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-[46ch] text-[12px] leading-relaxed text-paper/45">
              Recommended ride: {featured.recommended}. Route timings are
              illustrative for this demo and vary with weather and road
              conditions.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ul className="border-t border-paper/15">
              {EXPEDITION_ROUTES.map((route, idx) => (
                <li key={route.id} className="border-b border-paper/15">
                  <div className="group flex items-start justify-between gap-5 py-6">
                    <div className="flex gap-5">
                      <span className="label pt-1.5 text-[9px] text-rust">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="display text-2xl transition-colors group-hover:text-rust">
                          {route.destination}
                        </h3>
                        <p className="mt-1.5 text-[12px] text-paper/45">
                          Best fit · {route.recommended}
                        </p>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="label text-[9px] text-paper/70">{route.distance}</p>
                      <p className="label mt-1.5 text-[9px] text-paper/35">
                        {route.driveTime}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-start gap-4 bg-paper/5 p-5">
              <span className="display text-4xl leading-none text-paper">
                {BUSINESS_INFO.rating}
              </span>
              <p className="text-[12px] leading-relaxed text-paper/55">
                <span className="text-paper">Rated by local travellers</span> —{" "}
                {BUSINESS_INFO.reviewCount} across Guwahati directories, with
                24×7 pickup support from the Basistha hub.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-px border-t border-paper/15 bg-paper/15 sm:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.title} className="bg-ink py-8 pr-6 sm:pl-6 sm:first:pl-0">
                <Icon size={20} weight="regular" className="text-rust" />
                <h3 className="display mt-5 text-xl">{service.title}</h3>
                <p className="mt-2 max-w-[30ch] text-[12px] leading-relaxed text-paper/45">
                  {service.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
