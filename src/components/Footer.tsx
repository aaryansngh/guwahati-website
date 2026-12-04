import { ArrowUpRight, Phone } from "@phosphor-icons/react";
import { BUSINESS_INFO } from "../data/happydrive";

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Fleet", href: "#fleet" },
      { label: "Reservation", href: "#calculator" },
      { label: "Routes", href: "#routes" },
      { label: "Reviews", href: "#reviews" },
    ],
  },
];

export function Footer() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
    "Hi Happydrive Rentals, I'd like to book a self-drive vehicle in Guwahati."
  )}`;

  return (
    <footer className="bg-ink text-paper">
      {/* Closing call to action */}
      <div className="shell border-b border-paper/15 py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="label text-[10px] text-rust">The keys are already here</p>
            <h2 className="display mt-5 text-[clamp(2.4rem,5.6vw,4.6rem)]">
              Your route starts
              <br />
              in <em className="italic text-rust">Basistha.</em>
            </h2>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="label inline-flex items-center justify-center gap-3 rounded-full bg-paper px-6 py-4 text-[10px] text-ink transition-colors duration-300 hover:bg-rust hover:text-paper"
            >
              Book on WhatsApp
              <ArrowUpRight size={15} weight="bold" />
            </a>
            <a
              href={`tel:+${BUSINESS_INFO.phoneRaw}`}
              className="label inline-flex items-center justify-center gap-3 rounded-full border border-paper/25 px-6 py-4 text-[10px] text-paper transition-colors duration-300 hover:border-paper/60"
            >
              <Phone size={13} weight="regular" />
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Columns */}
      <div className="shell grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="display text-3xl">Happydrive</p>
          <p className="label mt-2 text-[9px] text-paper/40">
            {BUSINESS_INFO.tagline}
          </p>
          <p className="mt-5 max-w-[34ch] text-[12px] leading-relaxed text-paper/45">
            {BUSINESS_INFO.address}
          </p>
        </div>

        <div className="lg:col-span-3">
          <p className="label text-[9px] text-paper/35">Explore</p>
          <ul className="mt-4 space-y-2.5">
            {COLUMNS[0].links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[13px] text-paper/60 transition-colors hover:text-paper"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="label text-[9px] text-paper/35">Reach the hub</p>
          <ul className="mt-4 space-y-2.5 text-[13px] text-paper/60">
            <li>
              <a
                href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                className="transition-colors hover:text-paper"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </li>
            <li>{BUSINESS_INFO.hours}</li>
            <li className="text-paper/40">{BUSINESS_INFO.shortAddress}</li>
          </ul>
        </div>
      </div>

      <div className="shell flex flex-col gap-3 border-t border-paper/15 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="label text-[8px] text-paper/30">
          Interactive concept demo · Happydrive Rentals
        </p>
        <p className="max-w-[52ch] text-[11px] leading-relaxed text-paper/30 sm:text-right">
          Sample daily tariffs, availability and route timings are placeholders
          for presentation. Final rates and documentation are confirmed directly
          with the business.
        </p>
      </div>
    </footer>
  );
}
