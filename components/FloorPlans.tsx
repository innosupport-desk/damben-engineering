import Link from "next/link";
import { BedDouble, Bath, Ruler, Layers } from "lucide-react";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import FloorPlanArt from "./FloorPlanArt";
import { FLOOR_PLANS } from "@/lib/data";

export function FloorPlansShowcase({ withHead = true }: { withHead?: boolean }) {
  return (
    <section className="section bg-paper" id="plans">
      <div className="container-site">
        {withHead && (
          <SectionHead
            eyebrow="House Plans"
            title="Ready-made designs, built to your site"
            lead="Architectural layouts you can commission as-is or adapt to your plot. Every plan comes with a full room schedule so you know exactly what you're building."
          />
        )}
        <div className="flex flex-col gap-10">
          {FLOOR_PLANS.map((plan, i) => (
            <Reveal key={plan.id} delay={0.05 * i}>
              <article className="card overflow-hidden">
                <div className="grid lg:grid-cols-[1.15fr,1fr]">
                  <div className="bg-navy p-5 sm:p-7 flex items-center justify-center">
                    <FloorPlanArt id={plan.id} />
                  </div>
                  <div className="p-6 sm:p-8 flex flex-col">
                    <p className="eyebrow">{plan.subtitle}</p>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-navy">
                      {plan.title}
                    </h3>

                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.78rem] text-ink-soft">
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="w-4 h-4 text-gold" />
                        {plan.beds} Bedrooms
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Bath className="w-4 h-4 text-gold" />
                        {plan.baths} Bathrooms
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-gold" />
                        {plan.area}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Ruler className="w-4 h-4 text-gold" />
                        {plan.footprint} · Scale {plan.scale}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2">
                      {plan.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-[0.9rem] text-navy"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 overflow-x-auto">
                      <table className="w-full text-left text-[0.82rem] border-collapse">
                        <thead>
                          <tr className="font-mono text-[0.66rem] tracking-widest uppercase text-ink-soft">
                            <th className="pb-2 pr-3 font-medium">Room</th>
                            <th className="pb-2 pr-3 font-medium">Dimensions</th>
                            <th className="pb-2 font-medium">Area</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-navy/10">
                          {plan.rooms.map((r) => (
                            <tr key={r.name}>
                              <td className="py-1.5 pr-3 text-navy">{r.name}</td>
                              <td className="py-1.5 pr-3 text-ink-soft">{r.dims}</td>
                              <td className="py-1.5 text-ink-soft">{r.area}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {(plan.ceilingHeight || plan.notes?.length) && (
                      <p className="mt-4 text-[0.78rem] text-ink-soft">
                        {plan.ceilingHeight && `Ceiling height ${plan.ceilingHeight}`}
                        {plan.ceilingHeight && plan.notes?.length ? " · " : ""}
                        {plan.notes?.join(" ")}
                      </p>
                    )}

                    <Link
                      href="/quote"
                      className="btn-gold mt-6 self-start"
                    >
                      Request a Quote for This Plan
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
