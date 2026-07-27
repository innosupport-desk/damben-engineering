import Hero from "@/components/Hero";
import { About, Services, WhyUs, Process } from "@/components/Sections";
import { ProjectsGrid, Testimonials } from "@/components/Projects";
import { CTA, ContactSection } from "@/components/ContactBlocks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <Process />
      <ProjectsGrid />
      <Testimonials />
      <CTA />
      <ContactSection />
    </>
  );
}
