import type { Metadata } from "next";
import { Archivo, Figtree, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});
const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "Damben Nig. Limited — Borehole Drilling, Geophysical Surveys & Civil Works",
    template: "%s | Damben Nig. Limited",
  },
  description:
    "Damben Nig. Limited delivers professional borehole drilling, geophysical surveys, water system installations, interlocking paving, granite supply and civil engineering services across Nigeria.",
  openGraph: {
    title: "Damben Nig. Limited — Engineering Reliable Water Solutions",
    description:
      "Borehole drilling, geophysical surveys, water installations and civil works across Nigeria.",
    type: "website",
    locale: "en_NG",
    siteName: "Damben Nig. Limited",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Damben Nig. Limited",
  description:
    "Nigerian engineering company specializing in borehole drilling, geophysical surveys, water solutions and civil works.",
  telephone: ["+2347031312639", "+2349047030322"],
  email: "charlesslim2010@gmail.com",
  areaServed: "Nigeria",
  founder: { "@type": "Person", name: "Engr. Ayoola Kolawole S." },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${archivo.variable} ${figtree.variable} ${plexMono.variable} font-body`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
