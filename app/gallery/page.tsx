import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { ProjectsGrid } from "@/components/Projects";
import { FloorPlansShowcase } from "@/components/FloorPlans";
import { CTA } from "@/components/ContactBlocks";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photo gallery and house plans from Damben Nig. Limited — borehole drilling, water installation, civil works and architectural floor plans.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Our work in pictures"
        lead="Site photos are added here as projects are commissioned. Browse categories below, or ask us for a full portfolio pack."
      />
      <ProjectsGrid withHead={false} />
      <FloorPlansShowcase />
      <CTA />
    </>
  );
}
