import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { Services, Process } from "@/components/Sections";
import { CTA } from "@/components/ContactBlocks";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Geophysical surveys, borehole drilling, water system installations, borehole flushing, interlocking paving and granite supply across Nigeria.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Complete solutions, below and above ground"
        lead="From locating the aquifer to laying the pavement at your gate — one team, end to end."
      />
      <Services />
      <Process />
      <CTA />
    </>
  );
}
