"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import {
  PROJECTS,
  PROJECT_FILTERS,
  TESTIMONIALS,
  type ProjectCategory,
} from "@/lib/data";

function ProjectArt({ art, meta }: { art: string; meta: string }) {
  const mono = "var(--font-plex-mono), monospace";
  return (
    <svg
      viewBox="0 0 400 270"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      <rect width="400" height="270" fill={art === "tank" || art === "aggregate" || art === "building" ? "#122B47" : "#0B1F35"} />
      {art === "rig" && (
        <g>
          <g stroke="rgba(255,255,255,.5)" strokeWidth="2.5" fill="none">
            <path d="M150 230 L190 60 L214 60 L254 230" />
            <path d="M164 180h76M158 205h88M172 150h60M180 120h44" />
          </g>
          <rect x="196" y="60" width="12" height="170" fill="#C79A3B" />
          <rect x="120" y="230" width="164" height="8" fill="rgba(255,255,255,.25)" />
        </g>
      )}
      {art === "tank" && (
        <g>
          <g stroke="rgba(255,255,255,.5)" strokeWidth="2.5" fill="none">
            <rect x="150" y="60" width="100" height="66" rx="8" />
            <path d="M160 126v104M240 126v104M200 126v40M120 230h160" />
          </g>
          <g fill="rgba(120,180,255,.6)">
            <circle cx="200" cy="186" r="4" />
            <circle cx="200" cy="202" r="3" />
            <circle cx="200" cy="215" r="2.4" />
          </g>
          <rect x="290" y="70" width="52" height="34" rx="4" fill="none" stroke="#C79A3B" strokeWidth="2.5" />
          <path d="M296 87h40M296 95h26" stroke="#C79A3B" strokeWidth="2" />
        </g>
      )}
      {art === "paving" && (
        <g fill="none" stroke="rgba(199,154,59,.8)" strokeWidth="2">
          <path d="M60 200 l40-24 40 24-40 24zM140 200 l40-24 40 24-40 24zM220 200 l40-24 40 24-40 24zM100 152 l40-24 40 24-40 24zM180 152 l40-24 40 24-40 24zM140 104 l40-24 40 24-40 24z" />
        </g>
      )}
      {art === "aggregate" && (
        <g>
          <g fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="2.5">
            <path d="M90 220 L140 130 L190 175 L240 105 L300 220 Z" />
            <path d="M60 220 h280" />
          </g>
          <g fill="rgba(199,154,59,.7)">
            <circle cx="120" cy="212" r="5" />
            <circle cx="150" cy="216" r="4" />
            <circle cx="264" cy="212" r="5" />
            <circle cx="290" cy="216" r="3.6" />
          </g>
        </g>
      )}
      {art === "survey" && (
        <g>
          <path d="M40 190 C100 150 140 210 200 170 S300 110 360 150" stroke="#C79A3B" strokeWidth="3" fill="none" />
          <path d="M40 220 C110 190 150 240 210 200 S310 150 360 180" stroke="rgba(120,180,255,.55)" strokeWidth="2.4" fill="none" strokeDasharray="7 6" />
          <g fill="#E3C57F">
            <circle cx="200" cy="170" r="5" />
            <circle cx="360" cy="150" r="5" />
          </g>
        </g>
      )}
      {art === "building" && (
        <g>
          <g fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="2.5">
            <rect x="110" y="110" width="180" height="120" />
            <path d="M110 150h180M110 190h180M170 110v120M230 110v120" />
            <path d="M90 110 L200 50 L310 110" />
          </g>
          <rect x="196" y="66" width="8" height="22" fill="#C79A3B" />
        </g>
      )}
      <text x="24" y="40" fontFamily={mono} fontSize="12" fill="#E3C57F" letterSpacing="2">
        {meta}
      </text>
    </svg>
  );
}

export function ProjectsGrid({ withHead = true }: { withHead?: boolean }) {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const visible = PROJECTS.filter((p) => filter === "all" || p.cat === filter);

  return (
    <section className="section bg-paper" id="projects">
      <div className="container-site">
        {withHead && (
          <SectionHead
            eyebrow="Projects"
            title="Recent work across Nigeria"
            lead="A selection of completed projects. Filter by category to explore."
          />
        )}
        <Reveal className="flex flex-wrap gap-2.5 mb-9">
          {PROJECT_FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`font-mono text-[0.72rem] tracking-widest uppercase px-4 py-2 rounded-full border transition-all ${
                filter === f.id
                  ? "bg-navy text-gold-soft border-navy"
                  : "bg-white text-ink-soft border-navy/10 hover:border-gold"
              }`}
            >
              {f.label}
            </button>
          ))}
        </Reveal>
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.article
                layout
                key={p.title}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="card overflow-hidden cursor-pointer transition-shadow hover:shadow-[0_22px_44px_-18px_rgba(11,31,53,0.25)]"
              >
                <div className="relative aspect-[4/2.7]">
                  <ProjectArt art={p.art} meta={p.meta} />
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <h3 className="font-display font-bold text-[1rem]">
                    {p.title}
                  </h3>
                  <span className="font-mono text-[0.62rem] tracking-widest uppercase text-gold whitespace-nowrap">
                    {p.catLabel}
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <Reveal className="mt-7">
          <p className="text-[0.88rem] text-ink-soft">
            Project photos and full galleries are added as sites are
            commissioned — ask us for a portfolio pack when you request a quote.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="section bg-white" id="testimonials">
      <div className="container-site">
        <SectionHead eyebrow="Client Feedback" title="What our clients say" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.who} delay={0.06 * i}>
              <article className="card bg-paper p-7 h-full flex flex-col gap-4 transition-all hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(11,31,53,0.25)]">
                <div
                  className="text-gold tracking-[0.18em]"
                  aria-label="5 out of 5 stars"
                >
                  ★★★★★
                </div>
                <p className="text-navy">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-auto font-mono text-[0.7rem] tracking-[0.12em] uppercase text-ink-soft">
                  {t.who}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
