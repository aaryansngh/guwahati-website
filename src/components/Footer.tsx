import { BUSINESS_INFO } from "../data/happydrive";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#475569]">
        <div>
          <p className="font-display text-sm font-bold text-[#0F172A]">
            {BUSINESS_INFO.name}
          </p>
          <p className="mt-1">{BUSINESS_INFO.shortAddress}</p>
        </div>
        <p className="max-w-md sm:text-right">
          Interactive concept demo for Happydrive Rentals. Sample daily tariffs
          and availability are placeholders for presentation.
        </p>
      </div>
    </footer>
  );
}
