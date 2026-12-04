import { useState } from "react";
import { MotionConfig } from "motion/react";
import { ArrowUpRight, Phone } from "@phosphor-icons/react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { BookingCalculator } from "./components/BookingCalculator";
import { FleetShowcase } from "./components/FleetShowcase";
import { ExpeditionBento } from "./components/ExpeditionBento";
import { RiderSentiment } from "./components/RiderSentiment";
import { LocationHub } from "./components/LocationHub";
import { Footer } from "./components/Footer";
import { BUSINESS_INFO, FLEET, type Vehicle } from "./data/happydrive";

export function App() {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle>(FLEET[0]);

  const handleReserveVehicle = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    const calcEl = document.getElementById("calculator");
    if (calcEl) {
      calcEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
    "Hi Happydrive Rentals, I'd like to check self-drive vehicle availability in Guwahati."
  )}`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-paper text-ink">
        <Navbar />
        <main className="pb-16 md:pb-0">
          <Hero />
          <FleetShowcase onReserveVehicle={handleReserveVehicle} />
          <BookingCalculator
            selectedVehicle={selectedVehicle}
            onSelectVehicle={setSelectedVehicle}
          />
          <ExpeditionBento />
          <RiderSentiment />
          <LocationHub />
        </main>
        <Footer />

        {/* Mobile booking bar */}
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-paper/15 bg-ink/95 px-3 py-2.5 backdrop-blur-md md:hidden">
          <div className="flex items-center gap-2">
            <a
              href={`tel:+${BUSINESS_INFO.phoneRaw}`}
              aria-label={`Call Happydrive Rentals on ${BUSINESS_INFO.phoneDisplay}`}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-paper/25 text-paper"
            >
              <Phone size={16} weight="regular" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="label flex flex-1 items-center justify-center gap-2.5 rounded-full bg-paper px-5 py-3.5 text-[10px] text-ink"
            >
              Book on WhatsApp
              <ArrowUpRight size={14} weight="bold" />
            </a>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
