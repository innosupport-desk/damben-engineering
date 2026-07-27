import Reveal from "./Reveal";

export default function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-deep via-navy to-navy-mid text-white pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div
        className="absolute inset-0 grid-overlay [mask-image:radial-gradient(ellipse_at_30%_40%,black_0%,transparent_75%)]"
        aria-hidden="true"
      />
      <div className="container-site relative">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="font-display font-extrabold leading-[1.08] tracking-tight text-3xl sm:text-5xl max-w-[18ch]">
            {title}
          </h1>
          {lead && (
            <p className="mt-4 text-base sm:text-lg text-white/70 max-w-[52ch]">
              {lead}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
