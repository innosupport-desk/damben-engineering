import {
  Check,
  Droplets,
  Gem,
  Grid3X3,
  Radar,
  ShowerHead,
  Wrench,
} from "lucide-react";
import Reveal from "./Reveal";
import Counter from "./Counter";
import SectionHead from "./SectionHead";
import { PROCESS, SERVICES, WHY_POINTS, WHY_STATS } from "@/lib/data";

const ICONS: Record<string, React.ReactNode> = {
  radar: <Radar size={24} />,
  drill: <Wrench size={24} />,
  pump: <ShowerHead size={24} />,
  droplet: <Droplets size={24} />,
  paving: <Grid3X3 size={24} />,
  granite: <Gem size={24} />,
};

/* ---------------- About ---------------- */
export function About() {
  return (
    <section className="section bg-white" id="about">
      <div className="container-site grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <Reveal>
          <p className="eyebrow">About Us</p>
          <h2 className="h-section mb-5">
            Trusted engineering, from survey line to flowing water
          </h2>
          <p className="text-ink-soft text-[1.05rem] mb-4">
            <strong className="text-navy">Damben Nig. Limited</strong> is a
            trusted engineering company providing professional borehole
            drilling, geophysical surveys, water system installations, granite
            supply, interlocking paving and civil engineering services
            throughout Nigeria.
          </p>
          <p className="text-ink-soft text-[1.05rem]">
            We are committed to delivering durable, efficient and affordable
            engineering solutions while maintaining the highest standards of
            professionalism — on every site, for every client.
          </p>
          <div className="mt-7 flex items-center gap-4 p-4 sm:p-5 card bg-paper">
            <div className="w-12 h-12 rounded-full bg-navy text-gold-soft grid place-items-center font-display font-extrabold shrink-0">
              AK
            </div>
            <div>
              <div className="font-semibold">Engr. Ayoola Kolawole S.</div>
              <div className="font-mono text-[0.7rem] tracking-[0.14em] uppercase text-ink-soft">
                Managing Director
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="relative rounded-card overflow-hidden bg-navy min-h-[320px] sm:min-h-[420px] flex items-end">
          <svg
            viewBox="0 0 500 460"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <rect width="500" height="460" fill="#0B1F35" />
            <g stroke="rgba(255,255,255,.06)" strokeWidth="1">
              <path d="M0 60h500M0 120h500M0 180h500M0 240h500M0 300h500M0 360h500M0 420h500" />
              <path d="M60 0v460M120 0v460M180 0v460M240 0v460M300 0v460M360 0v460M420 0v460" />
            </g>
            <path
              d="M20 340 C80 300 110 380 160 330 S250 240 300 290 S400 200 480 250"
              stroke="#C79A3B"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M20 380 C90 350 130 410 190 370 S280 300 340 340 S430 270 480 300"
              stroke="rgba(120,180,255,.6)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="6 5"
            />
            <g fill="#E3C57F">
              <circle cx="160" cy="330" r="4" />
              <circle cx="300" cy="290" r="4" />
              <circle cx="480" cy="250" r="4" />
            </g>
            <text
              x="30"
              y="50"
              fontFamily="var(--font-plex-mono), monospace"
              fontSize="11"
              fill="rgba(255,255,255,.5)"
              letterSpacing="2"
            >
              VERTICAL ELECTRICAL SOUNDING · VES-04
            </text>
            <text
              x="30"
              y="70"
              fontFamily="var(--font-plex-mono), monospace"
              fontSize="11"
              fill="rgba(199,154,59,.9)"
              letterSpacing="2"
            >
              AQUIFER LOCATED — 92m
            </text>
          </svg>
          <div className="relative w-full px-5 py-4 font-mono text-[0.7rem] tracking-[0.12em] uppercase text-white/65 bg-gradient-to-t from-navy-deep/85 to-transparent">
            Field data · geophysical survey before every drill
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Services ---------------- */
export function Services() {
  return (
    <section className="section bg-paper" id="services">
      <div className="container-site">
        <SectionHead
          eyebrow="Our Services"
          title="Complete solutions, below and above ground"
          lead="From locating the aquifer to laying the pavement at your gate — one team, end to end."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={0.05 * (i % 3)}>
              <article className="group relative card p-7 h-full overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-18px_rgba(11,31,53,0.22)] hover:border-gold/50">
                <span className="absolute top-6 right-6 font-mono text-[0.66rem] tracking-[0.16em] text-navy/35">
                  {s.tag}
                </span>
                <div className="w-[52px] h-[52px] rounded-xl bg-navy text-gold-soft grid place-items-center mb-5">
                  {ICONS[s.icon]}
                </div>
                <h3 className="font-display font-bold text-lg mb-2.5">
                  {s.title}
                </h3>
                <p className="text-ink-soft text-[0.95rem]">{s.desc}</p>
                {s.items && (
                  <ul className="mt-3 space-y-1.5">
                    {s.items.map((item) => (
                      <li
                        key={item}
                        className="text-[0.9rem] text-ink-soft pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-gold"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                <span className="absolute left-0 bottom-0 h-[3px] w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Why Choose Us ---------------- */
export function WhyUs() {
  return (
    <section className="section relative overflow-hidden bg-navy text-white" id="why">
      <div
        className="absolute inset-0 grid-overlay [mask-image:radial-gradient(ellipse_at_70%_30%,black_0%,transparent_70%)]"
        aria-hidden="true"
      />
      <div className="container-site relative">
        <SectionHead
          eyebrow="Why Choose Us"
          title="Built on measurable results"
          lead="Every figure below comes from completed, handed-over projects."
          light
        />
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/15 border border-white/15 rounded-card overflow-hidden">
            {WHY_STATS.map((s) => (
              <div key={s.label} className="bg-navy p-6 sm:p-8">
                <div className="font-display font-extrabold text-3xl sm:text-[2.6rem] text-gold-soft leading-none">
                  <Counter target={s.value} />
                  <sup className="text-lg sm:text-xl">{s.suffix}</sup>
                </div>
                <div className="text-[0.92rem] text-white/70 mt-2">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-9">
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-4">
            {WHY_POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-white/85">
                <span className="w-[22px] h-[22px] rounded-full bg-gold/15 grid place-items-center shrink-0">
                  <Check size={12} className="text-gold-soft" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
export function Process() {
  return (
    <section className="section bg-white" id="process">
      <div className="container-site">
        <SectionHead
          eyebrow="Our Process"
          title="From first call to flowing water"
          lead="Seven clear stages — logged like a drill run, so you always know where your project stands."
        />
        <div className="relative max-w-[760px] mx-auto">
          <div
            className="absolute left-[7px] sm:left-[110px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-gold to-navy"
            aria-hidden="true"
          />
          {PROCESS.map((step, i) => (
            <Reveal key={step.title}>
              <div className="relative grid sm:grid-cols-[80px_48px_1fr] gap-x-6 py-5 pl-9 sm:pl-0">
                <div className="font-mono text-[0.72rem] text-ink-soft tracking-wider sm:text-right sm:pt-2 order-2 sm:order-none mt-1 sm:mt-0">
                  STAGE {String(i + 1).padStart(2, "0")}
                </div>
                <div
                  className="absolute left-0 top-[26px] sm:static sm:justify-self-start sm:ml-0 sm:mt-2 w-[15px] h-[15px] rounded-full bg-white border-[3px] border-gold z-[1]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display font-bold text-lg">
                    {step.title}
                  </h3>
                  <p className="text-ink-soft text-[0.95rem] mt-1 max-w-[52ch]">
                    {step.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
