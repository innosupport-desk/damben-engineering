import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { About, WhyUs, Process } from "@/components/Sections";
import { CTA } from "@/components/ContactBlocks";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Damben Nig. Limited is a trusted Nigerian engineering company delivering borehole drilling, geophysical surveys, water installations and civil works.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Engineering you can rely on"
        lead="Who we are, how we work, and why clients across Nigeria trust us with their water and construction projects."
      />
      <About />
      <WhyUs />
      <Process />
      <CTA />
    </>
  );
}
