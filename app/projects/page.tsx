import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { ProjectsGrid, Testimonials } from "@/components/Projects";
import { CTA } from "@/components/ContactBlocks";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Completed borehole, water installation, interlocking, granite and construction projects by Damben Nig. Limited across Nigeria.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Recent work across Nigeria"
        lead="A selection of completed projects. Filter by category to explore."
      />
      <ProjectsGrid withHead={false} />
      <Testimonials />
      <CTA />
    </>
  );
}
