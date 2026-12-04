import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { BUSINESS_INFO, FLEET, PICKUP_ZONES, type Vehicle } from "../data/happydrive";

interface BookingCalculatorProps {
  selectedVehicle: Vehicle;
  onSelectVehicle: (vehicle: Vehicle) => void;
}

function formatDateInput(date: Date): string {
  return date.toISOString().split("T")[0];
}

export function BookingCalculator({
  selectedVehicle,
  onSelectVehicle,
}: BookingCalculatorProps) {
  const today = useMemo(() => new Date(), []);
  const twoDaysLater = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d;
  }, []);

  const [pickupZoneId, setPickupZoneId] = useState<string>(PICKUP_ZONES[0].id);
  const [pickupDate, setPickupDate] = useState<string>(formatDateInput(today));
  const [returnDate, setReturnDate] = useState<string>(formatDateInput(twoDaysLater));
  const [tripScope, setTripScope] = useState<"local" | "outstation">("outstation");

  useEffect(() => {
    if (returnDate < pickupDate) {
      setReturnDate(pickupDate);
    }
  }, [pickupDate, returnDate]);

  const days = useMemo(() => {
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const diffMs = end.getTime() - start.getTime();
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
    return Math.max(1, diffDays);
  }, [pickupDate, returnDate]);

  const pickupZone =
    PICKUP_ZONES.find((z) => z.id === pickupZoneId) ?? PICKUP_ZONES[0];

  const baseFare = selectedVehicle.demoDailyRate * days;
  const totalEstimate = baseFare + pickupZone.fee;

  const whatsappMessage = `Hi Happydrive Rentals, I'd like to book a ${selectedVehicle.name} (${tripScope === "outstation" ? "Outstation Northeast" : "Local Guwahati"}) from ${pickupDate} to ${returnDate} (${days} day${days > 1 ? "s" : ""}). Pickup: ${pickupZone.label}. Please share availability and final rate.`;

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const breakdown = [
    { label: "Vehicle", value: selectedVehicle.name },
    { label: "Duration", value: `${days} day${days > 1 ? "s" : ""} × ₹${selectedVehicle.demoDailyRate.toLocaleString("en-IN")}` },
    { label: "Pickup point", value: pickupZone.label },
    {
      label: "Delivery",
      value: pickupZone.fee > 0 ? `₹${pickupZone.fee.toLocaleString("en-IN")}` : "Included",
    },
    { label: "Trip scope", value: tripScope === "outstation" ? "Outstation Northeast" : "Local Guwahati" },
  ];

  return (
    <section id="calculator" className="relative bg-ink py-20 text-paper sm:py-24">
      <div className="shell">
        <div className="grid gap-6 border-b border-paper/15 pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="label mb-5 text-[10px] text-rust">02 / Reservation desk</p>
            <h2 className="display text-[clamp(2.2rem,4.4vw,3.9rem)]">
              Build your trip.
              <br />
              <em className="italic text-paper/55">See the number first.</em>
            </h2>
          </div>
          <p className="max-w-[40ch] text-sm leading-relaxed text-paper/55 md:col-span-5 md:justify-self-end">
            Choose the ride, dates and pickup point. The estimate updates live
            and travels to WhatsApp as a ready-to-confirm request.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              <Field label="01 — Vehicle" htmlFor="calc-vehicle">
                <select
                  id="calc-vehicle"
                  value={selectedVehicle.id}
                  onChange={(e) => {
                    const found = FLEET.find((v) => v.id === e.target.value);
                    if (found) onSelectVehicle(found);
                  }}
                  className="field"
                >
                  {FLEET.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} — ₹{v.demoDailyRate}/day
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="02 — Pickup point" htmlFor="calc-pickup">
                <select
                  id="calc-pickup"
                  value={pickupZoneId}
                  onChange={(e) => setPickupZoneId(e.target.value)}
                  className="field"
                >
                  {PICKUP_ZONES.map((zone) => (
                    <option key={zone.id} value={zone.id}>
                      {zone.label} — {zone.fee === 0 ? "Free" : `+₹${zone.fee}`}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="03 — Pickup date" htmlFor="calc-start-date">
                <input
                  id="calc-start-date"
                  type="date"
                  min={formatDateInput(today)}
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="field"
                />
              </Field>

              <Field label="04 — Return date" htmlFor="calc-end-date">
                <input
                  id="calc-end-date"
                  type="date"
                  min={pickupDate}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="field"
                />
              </Field>

              <div className="sm:col-span-2">
                <span className="label mb-3 block text-[10px] text-paper/45">
                  05 — Trip scope
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {(
                    [
                      { id: "local", label: "Local Guwahati" },
                      { id: "outstation", label: "Outstation Northeast" },
                    ] as const
                  ).map((option) => {
                    const active = tripScope === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setTripScope(option.id)}
                        aria-pressed={active}
                        className={`label rounded-full border px-4 py-3.5 text-[10px] transition-colors duration-300 ${
                          active
                            ? "border-rust bg-rust text-paper"
                            : "border-paper/25 text-paper/60 hover:border-paper/50 hover:text-paper"
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="mt-10 max-w-[52ch] border-t border-paper/15 pt-6 text-[12px] leading-relaxed text-paper/40">
              Sample demo rates. Final tariff, security deposit and ID/Driving
              Licence verification are confirmed directly with Happydrive Rentals
              on WhatsApp.
            </p>
          </div>

          {/* Live estimate */}
          <div className="lg:col-span-5">
            <div className="bg-paper p-7 text-ink sm:p-9 lg:sticky lg:top-28">
              <div className="flex items-start justify-between gap-4">
                <p className="label text-[10px] text-muted">Estimated total</p>
                <span className="label border border-line px-2 py-1 text-[9px] text-muted">
                  Demo
                </span>
              </div>

              <p className="display mt-4 text-[clamp(3rem,7vw,4.4rem)] leading-none">
                ₹{totalEstimate.toLocaleString("en-IN")}
              </p>

              <div className="mt-6 overflow-hidden">
                <img
                  src={selectedVehicle.image}
                  alt={selectedVehicle.name}
                  className="h-28 w-full object-cover saturate-[0.85]"
                />
              </div>

              <dl className="mt-5 divide-y divide-line border-t border-line">
                {breakdown.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-6 py-3">
                    <dt className="label text-[9px] text-muted">{row.label}</dt>
                    <dd className="text-right text-[13px] font-medium text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="label mt-7 flex items-center justify-between gap-3 rounded-full bg-rust px-6 py-4 text-[10px] text-paper transition-colors duration-300 hover:bg-ink"
              >
                Send quote on WhatsApp
                <ArrowUpRight size={15} weight="bold" />
              </a>

              <p className="mt-4 text-[11px] leading-relaxed text-muted">
                No card, no booking fee — the request opens a chat with the hub
                so availability is confirmed by a human, 24×7.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="label mb-3 block text-[10px] text-paper/45">
        {label}
      </label>
      {children}
    </div>
  );
}
