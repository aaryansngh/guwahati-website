import { useState } from "react";
import { MotionConfig } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { BookingCalculator } from "./components/BookingCalculator";
import { FleetShowcase } from "./components/FleetShowcase";
import { ExpeditionBento } from "./components/ExpeditionBento";
import { RiderSentiment } from "./components/RiderSentiment";
import { LocationHub } from "./components/LocationHub";
import { Footer } from "./components/Footer";
import { FLEET, type Vehicle } from "./data/happydrive";

export function App() {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle>(FLEET[0]);

  const handleReserveVehicle = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    const calcEl = document.getElementById("calculator");
    if (calcEl) {
      calcEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        <Navbar />
        <main>
          <Hero />
          <BookingCalculator
            selectedVehicle={selectedVehicle}
            onSelectVehicle={setSelectedVehicle}
          />
          <FleetShowcase onReserveVehicle={handleReserveVehicle} />
          <ExpeditionBento />
          <RiderSentiment />
          <LocationHub />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
