import { ArrowUpRight, Clock, MapPin, Phone } from "@phosphor-icons/react";
import { BUSINESS_INFO } from "../data/happydrive";

export function LocationHub() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
    "Hi Happydrive Rentals, I'm heading to your Basistha Chariali hub for a vehicle pickup."
  )}`;

  return (
    <section id="location" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#3B4D3E]/10 px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-wider text-[#3B4D3E]">
              Visit Our Guwahati Hub
            </span>

            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Basistha Chariali, Ready 24×7
            </h2>

            <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-[#475569]">
              {BUSINESS_INFO.address}
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#3B4D3E] px-6 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#495F4D] active:scale-[0.98]"
              >
                <span>Book on WhatsApp</span>
                <ArrowUpRight size={17} weight="bold" />
              </a>

              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-50"
              >
                <MapPin size={17} weight="regular" className="text-[#0F766E]" />
                <span>Open Google Maps</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <a
              href={`tel:+${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-[#0F766E]/40"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F766E]/10 text-[#0F766E]">
                  <Phone size={20} weight="regular" />
                </span>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#475569]">
                    Call / WhatsApp
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-[#0F172A]">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>
                </div>
              </div>
              <ArrowUpRight size={18} weight="regular" className="text-[#475569]" />
            </a>

            <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0F766E] border border-slate-200">
                <Clock size={20} weight="regular" />
              </span>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#475569]">
                  Operating Hours
                </p>
                <p className="mt-0.5 font-display text-lg font-bold text-[#0F172A]">
                  {BUSINESS_INFO.hours} · All Days
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
