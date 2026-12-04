import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react";
import { BUSINESS_INFO, FLEET } from "../data/happydrive";

const ROUTE_TICKER = [
  "Guwahati hub",
  "Shillong",
  "Dawki",
  "Kaziranga",
  "Cherrapunji",
  "Tawang",
  "LGBI Airport delivery",
  "Open 24×7",
];

export function Hero() {
  const fromRate = Math.min(...FLEET.map((v) => v.demoDailyRate));

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(
    "Hi Happydrive Rentals, I'd like to check self-drive vehicle availability in Guwahati."
  )}`;

  const stats = [
    { value: BUSINESS_INFO.rating, label: "Google rating", note: BUSINESS_INFO.reviewCount },
    { value: BUSINESS_INFO.hours.replace("Open ", ""), label: "Handovers", note: "Basistha Chariali hub" },
    { value: String(FLEET.length), label: "Vehicles", note: "Cars, SUVs & bikes" },
    { value: `₹${fromRate}`, label: "From, per day", note: "Sample demo rate" },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-paper">
        <img
          src={BUSINESS_INFO.heroImage}
          alt="A misty mountain highway through the hills of Northeast India"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/35" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_10%_100%,rgba(21,21,15,0.92),transparent_70%)]" />

        <div className="shell relative flex min-h-[88svh] flex-col justify-end pt-16 sm:pt-20">
          <div className="flex items-center justify-between gap-6 border-b border-paper/20 pb-5">
            <span className="label flex items-center gap-2.5 text-[10px] text-paper/85">
              <span className="h-1.5 w-1.5 rounded-full bg-rust" />
              Basistha Chariali · Guwahati
            </span>
            <span className="label hidden text-[10px] text-paper/50 sm:block">
              Self-drive · Northeast India
            </span>
          </div>

          <div className="grid gap-9 py-10 lg:grid-cols-12 lg:gap-14 lg:py-12">
            <div className="lg:col-span-8">
              <h1 className="display text-[clamp(2.7rem,6.3vw,5.4rem)] text-paper">
                Explore the Northeast
                <br className="hidden sm:block" /> on your{" "}
                <em className="italic text-rust">own terms</em>.
              </h1>
            </div>

            <div className="flex flex-col justify-end gap-7 lg:col-span-4">
              <p className="max-w-[36ch] text-[15px] leading-relaxed text-paper/70">
                Self-drive cars, SUVs and bikes ready 24×7 from Basistha
                Chariali, with LGBI Airport delivery across Guwahati.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-stretch xl:flex-row">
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
                  href="#fleet"
                  className="label inline-flex items-center justify-center gap-3 rounded-full border border-paper/30 px-6 py-4 text-[10px] text-paper transition-colors duration-300 hover:border-paper/70"
                >
                  View the fleet
                  <ArrowDown size={13} weight="bold" />
                </a>
              </div>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-px border-t border-paper/15 bg-paper/15 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-ink px-1 py-5 sm:px-6 sm:first:pl-0">
                <dt className="label text-[9px] text-paper/45">{stat.label}</dt>
                <dd className="display mt-2 text-3xl text-paper sm:text-4xl">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-[11px] text-paper/40">{stat.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Route ticker */}
      <div className="overflow-hidden border-b border-line bg-paper-deep py-3.5">
        <div className="animate-marquee items-center">
          {[...ROUTE_TICKER, ...ROUTE_TICKER].map((item, idx) => (
            <span
              key={idx}
              className="label flex items-center gap-7 whitespace-nowrap pr-7 text-[10px] text-muted"
            >
              {item}
              <span className="h-1 w-1 rounded-full bg-rust/70" />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
