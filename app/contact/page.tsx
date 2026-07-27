import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { ContactSection } from "@/components/ContactBlocks";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Damben Nig. Limited — call 0703 131 2639 or 0904 703 0322, message us on WhatsApp, or send an email.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk about your project"
        lead="Call, message us on WhatsApp, or send an email — we respond quickly."
      />
      <ContactSection />
    </>
  );
}
