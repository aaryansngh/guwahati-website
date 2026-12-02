import { useState } from "react";
import { ArrowUpRight, Car } from "@phosphor-icons/react";
import { BUSINESS_INFO } from "../data/happydrive";

const NAV_LINKS = [
  { label: "Fleet", href: "#fleet" },
  { label: "Calculator", href: "#calculator" },
  { label: "Routes", href: "#routes" },
  { label: "Visit Us", href: "#location" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
    "Hi Happydrive Rentals, I would like to book a self-drive vehicle in Guwahati."
  )}`;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#181A18]/95 backdrop-blur-md">
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          <a
            href="#"
            className="flex items-center gap-2.5 text-[#FAF9F6] focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#3B4D3E] text-[#FAF9F6]">
              <Car size={20} weight="regular" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap">
              Happydrive
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-stone-300 transition-colors hover:text-white whitespace-nowrap"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#3B4D3E] px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#495F4D] active:scale-[0.98] whitespace-nowrap"
            >
              <span>Book on WhatsApp</span>
              <ArrowUpRight size={16} weight="bold" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F172A] md:hidden"
            >
              <span
                className={`absolute h-0.5 w-4 bg-current transition-all duration-300 ${
                  open ? "rotate-45" : "-translate-y-1.5"
                }`}
              />
              <span
                className={`absolute h-0.5 w-4 bg-current transition-all duration-300 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute h-0.5 w-4 bg-current transition-all duration-300 ${
                  open ? "-rotate-45" : "translate-y-1.5"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 top-16 z-40 flex flex-col bg-white px-6 py-8 transition-all duration-300 md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-5">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="font-display text-2xl font-semibold text-[#0F172A] border-b border-slate-100 pb-3"
            >
              {item.label}
            </a>
          ))}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F766E] py-3.5 text-base font-semibold text-white"
          >
            <span>Book on WhatsApp</span>
            <ArrowUpRight size={18} weight="bold" />
          </a>
        </nav>
      </div>
    </>
  );
}
