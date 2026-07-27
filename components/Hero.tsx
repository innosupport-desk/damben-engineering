import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import BoreholeLog from "./BoreholeLog";
import Counter from "./Counter";
import Reveal from "./Reveal";
import { CONTACT } from "@/lib/data";

const META = [
  { value: 250, suffix: "+", label: "Boreholes delivered" },
  { value: 12, suffix: "+", label: "Years in the field" },
  { value: 98, suffix: "%", label: "Client satisfaction" },
];

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-gradient-to-br from-navy-deep via-navy to-navy-mid text-white pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div
        className="absolute inset-0 grid-overlay [mask-image:radial-gradient(ellipse_at_30%_40%,black_0%,transparent_75%)]"
        aria-hidden="true"
      />
      <div className="container-site relative grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-12 items-center">
        <Reveal>
          <p className="eyebrow">Borehole · Geophysics · Civil Works</p>
          <h1 className="font-display font-extrabold leading-[1.06] tracking-tight text-[2.1rem] sm:text-5xl lg:text-[3.6rem] max-w-[15ch]">
            Engineering reliable{" "}
            <em className="not-italic text-gold-soft">water solutions</em> &amp;
            construction across Nigeria
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/75 max-w-[46ch]">
            Professional borehole drilling, geophysical surveys, water system
            installations and premium civil works — delivered with quality and
            integrity.
          </p>
          <div className="mt-8 sm:mt-10 flex flex-wrap gap-3.5">
            <Link href="/quote" className="btn-gold">
              Request a Quote <ArrowRight size={16} />
            </Link>
            <a href={`tel:${CONTACT.phones[0].tel}`} className="btn-ghost">
              <Phone size={16} /> Call Now
            </a>
          </div>
          <div className="mt-10 sm:mt-12 flex flex-wrap gap-x-10 gap-y-5">
            {META.map((m) => (
              <div
                key={m.label}
                className="font-mono text-[0.78rem] text-white/55 tracking-wider"
              >
                <span className="block font-display font-extrabold text-2xl sm:text-[1.6rem] text-white tracking-normal mb-0.5">
                  <Counter target={m.value} />
                  <span className="text-gold">{m.suffix}</span>
                </span>
                {m.label}
              </div>
            ))}
          </div>
        </Reveal>

        <div className="hidden lg:block">
          <BoreholeLog />
        </div>
      </div>

      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 font-mono text-[0.66rem] tracking-[0.25em] uppercase text-white/45"
        aria-hidden="true"
      >
        Scroll
        <span className="w-px h-8 bg-gradient-to-b from-gold to-transparent animate-pulse" />
      </div>
    </section>
  );
}
