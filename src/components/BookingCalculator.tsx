import { useMemo, useState, useEffect } from "react";
import { ArrowUpRight, Calculator } from "@phosphor-icons/react";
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

  return (
    <section id="calculator" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Instant Trip & WhatsApp Quote
            </h2>
            <p className="mt-1 text-sm sm:text-base text-[#475569]">
              Pick your ride, dates, and Guwahati pickup point to send a ready-to-confirm WhatsApp request.
            </p>
          </div>
          <span className="inline-flex w-max items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1.5 font-mono text-xs font-medium text-[#475569]">
            <Calculator size={15} weight="regular" />
            Demo Estimate
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Controls */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="calc-vehicle"
                className="text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Select Vehicle
              </label>
              <select
                id="calc-vehicle"
                value={selectedVehicle.id}
                onChange={(e) => {
                  const found = FLEET.find((v) => v.id === e.target.value);
                  if (found) onSelectVehicle(found);
                }}
                className="h-12 rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
              >
                {FLEET.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} (₹{v.demoDailyRate}/day demo)
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="calc-pickup"
                className="text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Pickup Point
              </label>
              <select
                id="calc-pickup"
                value={pickupZoneId}
                onChange={(e) => setPickupZoneId(e.target.value)}
                className="h-12 rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
              >
                {PICKUP_ZONES.map((zone) => (
                  <option key={zone.id} value={zone.id}>
                    {zone.label} — {zone.fee === 0 ? "Free" : `+₹${zone.fee}`}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="calc-start-date"
                className="text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Pickup Date
              </label>
              <input
                id="calc-start-date"
                type="date"
                min={formatDateInput(today)}
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="h-12 rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="calc-end-date"
                className="text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Return Date
              </label>
              <input
                id="calc-end-date"
                type="date"
                min={pickupDate}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="h-12 rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                Trip Scope
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setTripScope("local")}
                  className={`h-11 rounded-xl border text-sm font-semibold transition-colors ${
                    tripScope === "local"
                      ? "border-[#0F766E] bg-[#0F766E]/10 text-[#0F766E]"
                      : "border-slate-300 bg-white text-[#475569] hover:bg-slate-50"
                  }`}
                >
                  Local Guwahati
                </button>
                <button
                  type="button"
                  onClick={() => setTripScope("outstation")}
                  className={`h-11 rounded-xl border text-sm font-semibold transition-colors ${
                    tripScope === "outstation"
                      ? "border-[#0F766E] bg-[#0F766E]/10 text-[#0F766E]"
                      : "border-slate-300 bg-white text-[#475569] hover:bg-slate-50"
                  }`}
                >
                  Outstation Northeast
                </button>
              </div>
            </div>
          </div>

          {/* Live Estimate Summary */}
          <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-slate-50 p-6 flex flex-col justify-between gap-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#475569]">
                Estimated Demo Total
              </p>
              <p className="mt-2 font-display text-4xl font-bold tracking-tight text-[#0F172A]">
                ₹{totalEstimate.toLocaleString("en-IN")}
              </p>
              <p className="mt-1 text-xs text-[#475569]">
                {days} day{days > 1 ? "s" : ""} × ₹
                {selectedVehicle.demoDailyRate.toLocaleString("en-IN")}
                {pickupZone.fee > 0
                  ? ` + ₹${pickupZone.fee} delivery`
                  : " · Free hub pickup"}
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3B4D3E] py-3.5 px-6 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#495F4D] active:scale-[0.98]"
            >
              <span>Book on WhatsApp</span>
              <ArrowUpRight size={17} weight="bold" />
            </a>

            <p className="text-[11px] leading-relaxed text-[#475569]">
              Sample demo rates shown. Final tariff, security deposit, and
              ID/DL verification are confirmed directly with Happydrive Rentals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
