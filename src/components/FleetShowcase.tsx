import { useState } from "react";
import { ArrowUpRight, GasPump, Gear, Users } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { FLEET, type FleetCategory, type Vehicle } from "../data/happydrive";

interface FleetShowcaseProps {
  onReserveVehicle: (vehicle: Vehicle) => void;
}

const CATEGORIES: { id: FleetCategory; label: string }[] = [
  { id: "all", label: "All Vehicles" },
  { id: "suv", label: "SUVs & 4×4" },
  { id: "hatchback-sedan", label: "Hatchbacks & Sedans" },
  { id: "bike", label: "Bikes & Scooters" },
];

export function FleetShowcase({ onReserveVehicle }: FleetShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<FleetCategory>("all");
  const reduce = useReducedMotion();

  const filtered =
    activeCategory === "all"
      ? FLEET
      : FLEET.filter((v) => v.category === activeCategory);

  return (
    <section id="fleet" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#181A18]">
              Self-Drive Fleet for Every Terrain
            </h2>
            <p className="mt-2 max-w-[55ch] text-base text-[#6B6860]">
              From nimble city hatchbacks and scooters to 4×4 SUVs built for
              Meghalaya and Arunachal highways.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter fleet by vehicle category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    active
                      ? "text-[#FAF9F6]"
                      : "border border-stone-300 bg-white text-[#6B6860] hover:text-[#181A18]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="fleet-active-tab"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#3B4D3E]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((vehicle, index) => (
            <motion.article
              key={vehicle.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex h-full flex-col justify-between rounded-2xl border border-stone-200 bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#181A18]/85 px-3 py-1 font-mono text-[11px] font-medium text-[#FAF9F6] backdrop-blur-sm">
                    {vehicle.categoryLabel}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-[#181A18]">
                      {vehicle.name}
                    </h3>
                    <div className="text-right shrink-0">
                      <p className="font-mono text-base font-bold text-[#3B4D3E]">
                        ₹{vehicle.demoDailyRate.toLocaleString("en-IN")}
                        <span className="text-xs font-normal text-[#6B6860]">
                          /day
                        </span>
                      </p>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-[#6B6860]">
                        Demo Rate
                      </span>
                    </div>
                  </div>

                  <p className="mt-2 text-sm text-[#6B6860]">
                    {vehicle.idealFor}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2F0EC] px-2.5 py-1 text-xs font-medium text-[#4A4945]">
                      <Gear size={14} weight="regular" />
                      {vehicle.transmission}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2F0EC] px-2.5 py-1 text-xs font-medium text-[#4A4945]">
                      <GasPump size={14} weight="regular" />
                      {vehicle.fuel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2F0EC] px-2.5 py-1 text-xs font-medium text-[#4A4945]">
                      <Users size={14} weight="regular" />
                      {vehicle.seats}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-1">
                <button
                  type="button"
                  onClick={() => onReserveVehicle(vehicle)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-stone-300 bg-white py-2.5 px-5 text-sm font-semibold text-[#181A18] transition-colors hover:border-[#3B4D3E] hover:bg-[#3B4D3E] hover:text-white active:scale-[0.98]"
                >
                  <span>Reserve Ride</span>
                  <ArrowUpRight size={15} weight="bold" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
