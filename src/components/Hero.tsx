import { ArrowDown, ArrowUpRight, Star } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { BUSINESS_INFO } from "../data/happydrive";

const ROUTE_TICKER = [
  "GUWAHATI HUB",
  "SHILLONG",
  "DAWKI",
  "KAZIRANGA",
  "CHERRAPUNJI",
  "TAWANG",
  "LGBI AIRPORT DELIVERY",
  "OPEN 24×7",
];

export function Hero() {
  const reduce = useReducedMotion();

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
    "Hi Happydrive Rentals, I'd like to check self-drive vehicle availability in Guwahati."
  )}`;

  return (
    <>
      <section className="relative bg-[#181A18] text-[#FAF9F6] py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-wider text-stone-300">
              Guwahati · Open 24×7
            </span>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-[#FAF9F6]">
              Explore the Northeast on Your Own Terms
            </h1>

            <p className="mt-5 max-w-[46ch] text-base sm:text-lg leading-relaxed text-stone-400">
              Self-drive cars, SUVs, and bikes ready 24×7 from Basistha
              Chariali with LGBI Airport delivery across Guwahati.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#3B4D3E] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#FAF9F6] transition-all duration-300 hover:bg-[#495F4D] active:scale-[0.98] whitespace-nowrap"
              >
                <span>Book on WhatsApp</span>
                <ArrowUpRight size={18} weight="bold" />
              </a>

              <a
                href="#fleet"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-6 py-3.5 text-sm sm:text-base font-semibold text-[#FAF9F6] transition-colors hover:bg-white/10 active:scale-[0.98] whitespace-nowrap"
              >
                <span>Explore Fleet</span>
                <ArrowDown size={16} weight="bold" />
              </a>
            </div>
          </motion.div>

          {/* Right Hero Vehicle Photo */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.98, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 w-full"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#222522] aspect-[16/10]">
              <img
                src={BUSINESS_INFO.heroImage}
                alt="Mahindra Thar SUV available for self-drive in Guwahati"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/15 bg-[#181A18]/90 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-stone-400">
                    Basistha Chariali Hub
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-[#FAF9F6]">
                    <Star size={14} weight="fill" className="text-stone-300" />
                    {BUSINESS_INFO.rating} · {BUSINESS_INFO.reviewCount}
                  </p>
                </div>
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs text-stone-200">
                  24×7 Pickup
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Editorial Route Ticker */}
      <div className="overflow-hidden border-b border-stone-300/70 bg-[#EAE7E1] py-3">
        <div className="animate-marquee items-center gap-8">
          {[...ROUTE_TICKER, ...ROUTE_TICKER].map((item, idx) => (
            <span
              key={idx}
              className="flex items-center gap-8 font-mono text-xs font-medium tracking-[0.18em] text-[#4A4945] whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-[#3B4D3E]" />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
