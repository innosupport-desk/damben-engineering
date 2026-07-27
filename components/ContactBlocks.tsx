"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import Logo from "./Logo";
import { CONTACT, NAV_LINKS } from "@/lib/data";

/* ---------------- CTA ---------------- */
export function CTA() {
  return (
    <section className="section relative overflow-hidden bg-gradient-to-br from-navy-deep to-navy-mid text-white text-center">
      <div className="absolute inset-0 grid-overlay" aria-hidden="true" />
      <div className="container-site relative">
        <Reveal>
          <h2 className="font-display font-extrabold leading-[1.1] tracking-tight text-3xl sm:text-4xl lg:text-[2.8rem] max-w-[22ch] mx-auto">
            Need professional borehole drilling or construction services?
          </h2>
          <p className="mt-4 max-w-[52ch] mx-auto text-white/70">
            Tell us about your site and we&rsquo;ll respond with clear advice
            and a transparent quote.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3.5">
            <Link href="/quote" className="btn-gold">
              Get Free Quote
            </Link>
            <Link href="/contact" className="btn-ghost">
              Contact Us
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
export function ContactSection() {
  return (
    <section className="section bg-paper" id="contact">
      <div className="container-site">
        <SectionHead
          eyebrow="Contact"
          title="Let's talk about your project"
          lead="Call, message us on WhatsApp, or send an email — we respond quickly."
        />
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <Reveal className="card p-6 sm:p-9">
            {[
              {
                icon: <Phone size={19} />,
                k: "Phone",
                v: (
                  <>
                    <a href={`tel:${CONTACT.phones[0].tel}`} className="hover:text-gold">
                      {CONTACT.phones[0].label}
                    </a>{" "}
                    ·{" "}
                    <a href={`tel:${CONTACT.phones[1].tel}`} className="hover:text-gold">
                      {CONTACT.phones[1].label}
                    </a>
                  </>
                ),
              },
              {
                icon: <Mail size={19} />,
                k: "Email",
                v: (
                  <a href={`mailto:${CONTACT.email}`} className="hover:text-gold break-all">
                    {CONTACT.email}
                  </a>
                ),
              },
              {
                icon: <MapPin size={19} />,
                k: "Coverage",
                v: "Projects delivered nationwide across Nigeria",
              },
            ].map((row, i, arr) => (
              <div
                key={row.k}
                className={`flex gap-4 items-start py-4 ${
                  i < arr.length - 1 ? "border-b border-navy/10" : ""
                }`}
              >
                <div className="w-[42px] h-[42px] rounded-[10px] bg-navy text-gold-soft grid place-items-center shrink-0">
                  {row.icon}
                </div>
                <div>
                  <div className="font-mono text-[0.66rem] tracking-[0.16em] uppercase text-ink-soft">
                    {row.k}
                  </div>
                  <div className="font-semibold text-[1.02rem]">{row.v}</div>
                </div>
              </div>
            ))}
            <div className="flex flex-wrap gap-3 mt-6">
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] font-semibold text-[0.9rem] bg-[#1FA855] text-white transition-all hover:-translate-y-0.5 hover:brightness-105"
              >
                <MessageCircle size={17} /> WhatsApp Us
              </a>
              <a
                href={`tel:${CONTACT.phones[0].tel}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] font-semibold text-[0.9rem] bg-navy text-white transition-all hover:-translate-y-0.5 hover:brightness-110"
              >
                <Phone size={17} /> Call Now
              </a>
              <a
                href={`mailto:${CONTACT.email}?subject=Quote%20Request`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] font-semibold text-[0.9rem] bg-gold text-navy-deep transition-all hover:-translate-y-0.5 hover:brightness-105"
              >
                <Mail size={17} /> Email Us
              </a>
            </div>
          </Reveal>

          <Reveal className="card overflow-hidden min-h-[380px] lg:min-h-[460px] flex flex-col">
            <div className="relative flex-1 bg-[#E8EDF3] overflow-hidden min-h-[300px]">
              <svg
                viewBox="0 0 500 400"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 w-full h-full"
                aria-hidden="true"
              >
                <rect width="500" height="400" fill="#E8EDF3" />
                <g stroke="#fff" strokeWidth="10" strokeLinecap="round" fill="none">
                  <path d="M-20 120 C120 100 220 180 520 140" />
                  <path d="M60 -20 C100 120 80 260 140 420" />
                  <path d="M-20 290 C160 260 320 320 520 280" />
                  <path d="M330 -20 C300 120 360 260 320 420" />
                </g>
                <g stroke="#D3DCE6" strokeWidth="3" fill="none">
                  <path d="M-20 200 h540M180 -20 v440M420 -20 v440" />
                </g>
                <g fill="#CBD6E2">
                  <rect x="90" y="150" width="46" height="30" rx="3" />
                  <rect x="220" y="90" width="36" height="46" rx="3" />
                  <rect x="370" y="200" width="52" height="34" rx="3" />
                  <rect x="140" y="300" width="40" height="30" rx="3" />
                </g>
              </svg>
              <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-full animate-bounce [animation-duration:2.4s]">
                <svg viewBox="0 0 24 24" className="w-9 h-9 drop-shadow-lg">
                  <path
                    d="M12 22c5-5.5 8-9.6 8-13.2A8 8 0 0 0 4 8.8C4 12.4 7 16.5 12 22z"
                    fill="#C79A3B"
                  />
                  <circle cx="12" cy="8.8" r="3" fill="#0B1F35" />
                </svg>
              </div>
            </div>
            <div className="px-5 py-4 font-mono text-[0.7rem] tracking-[0.12em] uppercase text-ink-soft border-t border-navy/10">
              Google Map — add your office address to embed a live map here
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function Footer() {
  return (
    <footer className="bg-navy-deep text-white/70 pt-16 sm:pt-20 pb-8">
      <div className="container-site">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 pb-12 border-b border-white/15">
          <div>
            <Logo />
            <p className="text-[0.92rem] max-w-[34ch] mt-4">
              Durable, efficient and affordable engineering solutions —
              delivered with professionalism across Nigeria.
            </p>
          </div>
          <FooterCol
            title="Company"
            links={[
              { href: "/about", label: "About Us" },
              { href: "/#process", label: "Our Process" },
              { href: "/#testimonials", label: "Clients" },
              { href: "/contact", label: "Contact" },
            ]}
          />
          <FooterCol
            title="Services"
            links={[
              { href: "/services", label: "Geophysical Survey" },
              { href: "/services", label: "Borehole Drilling" },
              { href: "/services", label: "Water Installations" },
              { href: "/services", label: "Interlock & Granite" },
            ]}
          />
          <div>
            <h4 className="font-mono text-[0.7rem] tracking-[0.18em] uppercase text-gold-soft mb-4">
              Contact
            </h4>
            {CONTACT.phones.map((p) => (
              <a
                key={p.tel}
                href={`tel:${p.tel}`}
                className="block py-1 text-[0.92rem] hover:text-gold-soft transition-colors"
              >
                {p.label}
              </a>
            ))}
            <a
              href={`mailto:${CONTACT.email}`}
              className="block py-1 text-[0.92rem] hover:text-gold-soft transition-colors break-all"
            >
              {CONTACT.email}
            </a>
          </div>
        </div>
        <div className="flex flex-wrap justify-between items-center gap-3 pt-7 font-mono text-[0.7rem] tracking-wider text-white/45">
          <div>
            © {new Date().getFullYear()} Damben Nig. Limited. All rights
            reserved.
          </div>
          <div>Engr. Ayoola Kolawole S. — Managing Director</div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="font-mono text-[0.7rem] tracking-[0.18em] uppercase text-gold-soft mb-4">
        {title}
      </h4>
      {links.map((l) => (
        <Link
          key={l.label}
          href={l.href}
          className="block py-1 text-[0.92rem] hover:text-gold-soft transition-colors"
        >
          {l.label}
        </Link>
      ))}
    </div>
  );
}

/* ---------------- Floating buttons ---------------- */
export function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a
        href={CONTACT.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-[90] w-[52px] h-[52px] sm:w-14 sm:h-14 rounded-full bg-[#1FA855] grid place-items-center shadow-[0_12px_30px_rgba(31,168,85,0.4)] transition-transform hover:scale-110"
      >
        <MessageCircle size={26} className="text-white" />
      </a>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed right-[18px] sm:right-[26px] bottom-[76px] sm:bottom-[100px] z-[90] w-11 h-11 rounded-full bg-navy border border-white/20 text-gold-soft grid place-items-center transition-all hover:-translate-y-0.5 ${
          showTop ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <ArrowUp size={18} />
      </button>
    </>
  );
}
