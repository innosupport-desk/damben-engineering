"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";
import { NAV_LINKS } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open || pathname !== "/";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-[100] transition-all duration-300 ${
        solid
          ? "bg-navy-deep/90 backdrop-blur-xl shadow-[0_1px_0_rgba(255,255,255,0.08)] py-2.5"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container-site flex items-center justify-between gap-4">
        <Logo compact={scrolled} />

        {/* Desktop links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-[0.92rem] font-medium transition-colors ${
                pathname === l.href
                  ? "text-gold-soft"
                  : "text-white/80 hover:text-gold-soft"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/quote"
            className="bg-gold text-navy-deep font-semibold text-[0.9rem] px-5 py-2.5 rounded-lg hover:bg-gold-soft hover:-translate-y-px transition-all"
          >
            Request a Quote
          </Link>
        </nav>

        {/* Burger */}
        <button
          className="lg:hidden relative z-[110] w-10 h-10 grid place-items-center"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block w-[22px] h-[14px]">
            <span
              className={`absolute left-0 w-full h-0.5 bg-white transition-all duration-300 ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 w-full h-0.5 bg-white transition-opacity duration-300 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 w-full h-0.5 bg-white transition-all duration-300 ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-full inset-x-0 z-[105] bg-navy-deep border-t border-white/10 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <div className="flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`px-6 py-3 text-[0.95rem] font-medium transition-colors ${
                    pathname === l.href
                      ? "text-gold-soft"
                      : "text-white/85 hover:text-gold-soft"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="px-6 py-4">
              <Link
                href="/quote"
                className="block text-center bg-gold text-navy-deep font-semibold text-sm px-5 py-2.5 rounded-lg"
              >
                Request a Quote
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
