import type { ReactNode } from "react";
import { ArrowUpRight, Clock, MapPin, Phone } from "@phosphor-icons/react";
import { BUSINESS_INFO } from "../data/happydrive";

export function LocationHub() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
    "Hi Happydrive Rentals, I'm heading to your Basistha Chariali hub for a vehicle pickup."
  )}`;

  return (
    <section id="location" className="pb-20 sm:pb-28">
      <div className="shell">
        <div className="grid border border-line bg-paper-deep/40 lg:grid-cols-2">
          <div className="p-7 sm:p-11">
            <p className="label text-[10px] text-rust">05 / The hub</p>
            <h2 className="display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] text-ink">
              Basistha Chariali,
              <br />
              <em className="italic text-rust">ready 24×7.</em>
            </h2>

            <p className="mt-6 max-w-[42ch] text-sm leading-relaxed text-muted">
              {BUSINESS_INFO.address}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="label inline-flex items-center justify-center gap-3 rounded-full bg-ink px-6 py-4 text-[10px] text-paper transition-colors duration-300 hover:bg-rust"
              >
                Book on WhatsApp
                <ArrowUpRight size={15} weight="bold" />
              </a>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="label inline-flex items-center justify-center gap-3 rounded-full border border-ink/25 px-6 py-4 text-[10px] text-ink transition-colors duration-300 hover:border-ink"
              >
                <MapPin size={14} weight="regular" />
                Open Google Maps
              </a>
            </div>

            <dl className="mt-10 divide-y divide-line border-t border-line">
              <ContactRow
                icon={<Phone size={15} weight="regular" />}
                term="Call / WhatsApp"
                detail={BUSINESS_INFO.phoneDisplay}
                href={`tel:+${BUSINESS_INFO.phoneRaw}`}
              />
              <ContactRow
                icon={<Clock size={15} weight="regular" />}
                term="Operating hours"
                detail={`${BUSINESS_INFO.hours} · All days`}
              />
              <ContactRow
                icon={<MapPin size={15} weight="regular" />}
                term="Pickup point"
                detail={BUSINESS_INFO.shortAddress}
              />
            </dl>
          </div>

          <div className="relative min-h-[320px] border-t border-line bg-ink lg:border-l lg:border-t-0">
            <MapPlate />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-6 sm:p-8">
              <div>
                <p className="label text-[9px] text-paper/40">Guwahati · Assam</p>
                <p className="display mt-1.5 text-2xl text-paper">781029</p>
              </div>
              <p className="label text-[9px] text-paper/40">
                Kundil Nagar · Basistha
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  term,
  detail,
  href,
}: {
  icon: ReactNode;
  term: string;
  detail: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="flex items-center gap-3">
        <span className="text-rust">{icon}</span>
        <dt className="label text-[9px] text-muted">{term}</dt>
      </div>
      <dd className="text-right text-[13px] font-medium text-ink">{detail}</dd>
    </div>
  );

  if (!href) return <div>{content}</div>;

  return (
    <a href={href} className="group block transition-colors hover:text-rust">
      {content}
    </a>
  );
}

function MapPlate() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 480 460" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="map-grid" width="34" height="34" patternUnits="userSpaceOnUse">
            <path
              d="M34 0H0V34"
              fill="none"
              stroke="rgba(245,242,234,0.07)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="480" height="460" fill="url(#map-grid)" />

        {/* roads */}
        <path
          d="M-30 320 C 90 280 150 340 250 300 S 400 240 520 275"
          fill="none"
          stroke="rgba(245,242,234,0.22)"
          strokeWidth="1.5"
        />
        <path
          d="M-30 150 C 110 170 170 120 250 150 S 380 210 520 175"
          fill="none"
          stroke="rgba(245,242,234,0.12)"
          strokeWidth="1.5"
        />
        <path
          d="M120 -20 C 140 90 190 140 200 230 S 230 380 250 480"
          fill="none"
          stroke="rgba(245,242,234,0.18)"
          strokeWidth="1.5"
        />
        <path
          d="M330 -20 C 315 100 360 160 350 250 S 300 400 310 480"
          fill="none"
          stroke="rgba(245,242,234,0.1)"
          strokeWidth="1.5"
        />

        {/* river */}
        <path
          d="M-20 60 C 110 90 150 40 230 70 S 360 120 500 80"
          fill="none"
          stroke="rgba(178,67,30,0.22)"
          strokeWidth="10"
        />

        {/* hub marker */}
        <circle cx="240" cy="222" r="26" fill="none" stroke="rgba(178,67,30,0.35)" />
        <circle cx="240" cy="222" r="14" fill="none" stroke="rgba(178,67,30,0.55)" />
        <circle cx="240" cy="222" r="5.5" fill="#B2431E" />
        <line
          x1="246"
          y1="216"
          x2="300"
          y2="180"
          stroke="rgba(245,242,234,0.35)"
          strokeWidth="1"
        />
        <text
          x="304"
          y="177"
          fill="rgba(245,242,234,0.65)"
          style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "9px", letterSpacing: "0.18em" }}
        >
          BASISTHA
        </text>
      </svg>
      <div className="absolute left-6 top-6">
        <p className="label text-[9px] text-paper/35">Pickup hub</p>
      </div>
    </div>
  );
}
