import Reveal from "./Reveal";

export default function SectionHead({
  eyebrow,
  title,
  lead,
  light = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="max-w-[640px] mb-10 md:mb-14">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`h-section ${light ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      {lead && (
        <p
          className={`mt-4 text-[1.05rem] ${
            light ? "text-white/70" : "text-ink-soft"
          }`}
        >
          {lead}
        </p>
      )}
    </Reveal>
  );
}
