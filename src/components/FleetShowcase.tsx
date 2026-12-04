import { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { FLEET, type FleetCategory, type Vehicle } from "../data/happydrive";

interface FleetShowcaseProps {
  onReserveVehicle: (vehicle: Vehicle) => void;
}

const CATEGORIES: { id: FleetCategory; label: string }[] = [
  { id: "all", label: "All vehicles" },
  { id: "suv", label: "SUVs & 4×4" },
  { id: "hatchback-sedan", label: "Hatchbacks & sedans" },
  { id: "bike", label: "Bikes & scooters" },
];

export function FleetShowcase({ onReserveVehicle }: FleetShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<FleetCategory>("all");

  const filtered =
    activeCategory === "all"
      ? FLEET
      : FLEET.filter((v) => v.category === activeCategory);

  return (
    <section id="fleet" className="py-20 sm:py-28">
      <div className="shell">
        <div className="grid gap-8 border-b border-line pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="label mb-5 text-[10px] text-rust">01 / The fleet</p>
            <h2 className="display text-[clamp(2.2rem,4.4vw,3.9rem)] text-ink">
              Six ways to leave the city.
            </h2>
          </div>
          <div className="md:col-span-5 md:justify-self-end">
            <p className="max-w-[38ch] text-sm leading-relaxed text-muted md:text-right">
              From nimble city hatchbacks and scooters to 4×4 SUVs built for
              Meghalaya and Arunachal highways.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter fleet by vehicle category"
          className="mt-7 flex flex-wrap gap-x-7 gap-y-3"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            const count =
              cat.id === "all"
                ? FLEET.length
                : FLEET.filter((v) => v.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`label relative pb-2 text-[10px] transition-colors duration-300 ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {cat.label}
                <span className={`ml-1.5 ${active ? "text-rust" : "text-muted/60"}`}>
                  ({count})
                </span>
                <span
                  className={`absolute bottom-0 left-0 h-px w-full origin-left transition-transform duration-300 ${
                    active ? "scale-x-100 bg-rust" : "scale-x-0 bg-ink"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((vehicle) => (
            <article key={vehicle.id} className="group flex flex-col">
              <div className="relative overflow-hidden bg-paper-deep">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover saturate-[0.82] contrast-[1.04] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                />
                <span className="label absolute left-0 top-0 bg-ink/85 px-2.5 py-1.5 text-[9px] text-paper backdrop-blur-sm">
                  {vehicle.categoryLabel}
                </span>
                <span className="label absolute bottom-0 right-0 bg-paper/90 px-2.5 py-1.5 text-[9px] text-muted backdrop-blur-sm">
                  Fleet photo
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-4 border-t border-ink/80 pt-4">
                <h3 className="display text-2xl text-ink">{vehicle.name}</h3>
                <p className="label shrink-0 text-[10px] text-rust">
                  ₹{vehicle.demoDailyRate.toLocaleString("en-IN")}/day
                </p>
              </div>

              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                {vehicle.idealFor}
              </p>

              <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4">
                {[
                  { term: "Gearbox", detail: vehicle.transmission },
                  { term: "Fuel", detail: vehicle.fuel },
                  { term: "Seats", detail: vehicle.seats },
                ].map((spec) => (
                  <div key={spec.term}>
                    <dt className="label text-[8px] text-muted/70">{spec.term}</dt>
                    <dd className="mt-1 text-[12px] font-medium text-ink">{spec.detail}</dd>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                onClick={() => onReserveVehicle(vehicle)}
                className="label mt-5 inline-flex items-center gap-2 self-start text-[10px] text-ink transition-colors hover:text-rust"
              >
                <span className="link-underline">Reserve this ride</span>
                <ArrowUpRight size={13} weight="bold" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
