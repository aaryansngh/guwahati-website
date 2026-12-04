import { useState } from "react";
import { ArrowUpRight, Phone, X } from "@phosphor-icons/react";
import { BUSINESS_INFO } from "../data/happydrive";

const NAV_LINKS = [
  { index: "01", label: "Fleet", href: "#fleet" },
  { index: "02", label: "Reservation", href: "#calculator" },
  { index: "03", label: "Routes", href: "#routes" },
  { index: "04", label: "Reviews", href: "#reviews" },
  { index: "05", label: "Visit us", href: "#location" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
    "Hi Happydrive Rentals, I would like to book a self-drive vehicle in Guwahati."
  )}`;

  return (
    <>
      <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur-md">
        {/* Utility rail */}
        <div className="hidden border-b border-line/70 md:block">
          <div className="shell flex h-9 items-center justify-between">
            <p className="label text-[10px] text-muted">
              Basistha Chariali · Guwahati · Open 24×7
            </p>
            <div className="flex items-center gap-7">
              <span className="label text-[10px] text-muted">
                {BUSINESS_INFO.rating} · {BUSINESS_INFO.reviewCount}
              </span>
              <a
                href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                className="label flex items-center gap-2 text-[10px] text-ink transition-colors hover:text-rust"
              >
                <Phone size={11} weight="regular" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="border-b border-line">
          <nav
            aria-label="Primary Navigation"
            className="shell flex h-[68px] items-center justify-between gap-8"
          >
            <a href="#" className="flex items-baseline gap-2">
              <span className="display text-[26px] leading-none tracking-[-0.01em] text-ink">
                Happydrive
              </span>
              <span className="label hidden text-[9px] text-muted sm:block">
                Rentals
              </span>
            </a>

            <ul className="hidden items-center gap-8 md:flex">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex items-baseline gap-1.5 text-[13px] font-medium text-ink/75 transition-colors hover:text-ink"
                  >
                    <span className="label text-[9px] text-rust/70 transition-colors group-hover:text-rust">
                      {item.index}
                    </span>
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
                className="label hidden items-center gap-2.5 rounded-full bg-ink px-5 py-3 text-[10px] text-paper transition-colors hover:bg-rust sm:inline-flex"
              >
                Book on WhatsApp
                <ArrowUpRight size={14} weight="bold" />
              </a>

              <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-expanded={open}
                aria-label={open ? "Close menu" : "Open menu"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink md:hidden"
              >
                {open ? <X size={18} /> : <MenuIcon />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-paper transition-all duration-300 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="shell flex flex-1 flex-col justify-center gap-1 pb-28">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-line py-4"
            >
              <span className="label text-[10px] text-rust">{item.index}</span>
              <span className="display text-4xl text-ink">{item.label}</span>
            </a>
          ))}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="label mt-8 flex items-center justify-center gap-3 rounded-full bg-ink px-6 py-4 text-[11px] text-paper"
          >
            Book on WhatsApp
            <ArrowUpRight size={15} weight="bold" />
          </a>
        </div>
      </div>
    </>
  );
}

function MenuIcon() {
  return (
    <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden="true">
      <line x1="0" y1="1" x2="18" y2="1" stroke="currentColor" strokeWidth="1.4" />
      <line x1="0" y1="9" x2="12" y2="9" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
