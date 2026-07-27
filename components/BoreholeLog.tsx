"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function BoreholeLog() {
  const reduce = useReducedMotion();
  const [depth, setDepth] = useState(0);

  useEffect(() => {
    if (reduce) {
      setDepth(110);
      return;
    }
    let d = 0;
    const iv = setInterval(() => {
      d += Math.random() * 2.2 + 0.6;
      if (d >= 110) {
        d = 110;
        clearInterval(iv);
      }
      setDepth(Math.floor(d));
    }, 60);
    return () => clearInterval(iv);
  }, [reduce]);

  return (
    <div className="relative w-full max-w-[300px] xl:max-w-[320px] mx-auto" aria-hidden="true">
      <div className="absolute top-2 right-0 text-right font-mono">
        <div className="text-[0.66rem] tracking-[0.2em] uppercase text-white/50">
          Drill depth
        </div>
        <div className="text-3xl text-gold-soft">
          {depth}
          <small className="text-sm text-white/60"> m</small>
        </div>
      </div>

      <svg viewBox="0 0 300 480" className="w-full h-auto overflow-visible">
        {/* depth ruler */}
        <g stroke="rgba(255,255,255,.25)" strokeWidth="1">
          <line x1="40" y1="90" x2="40" y2="460" />
          <g
            fontFamily="var(--font-plex-mono), monospace"
            fontSize="10"
            fill="rgba(255,255,255,.45)"
          >
            {[
              [90, "0m", 10],
              [164, "30m", 4],
              [238, "60m", 4],
              [312, "90m", 4],
              [386, "120m", 0],
              [460, "150m", 0],
            ].map(([y, label, x]) => (
              <g key={label as string}>
                <line x1="34" y1={y as number} x2="46" y2={y as number} />
                <text x={x as number} y={(y as number) + 4}>
                  {label}
                </text>
              </g>
            ))}
          </g>
        </g>

        {/* strata */}
        <g>
          <rect x="70" y="90" width="200" height="70" fill="rgba(199,154,59,.14)" />
          <rect x="70" y="160" width="200" height="110" fill="rgba(255,255,255,.05)" />
          <rect x="70" y="270" width="200" height="100" fill="rgba(199,154,59,.08)" />
          <rect x="70" y="370" width="200" height="90" fill="rgba(120,180,255,.14)" />
          {[160, 270, 370].map((y) => (
            <line
              key={y}
              x1="70"
              y1={y}
              x2="270"
              y2={y}
              stroke="rgba(255,255,255,.12)"
              strokeDasharray="4 4"
            />
          ))}
          <g
            fontFamily="var(--font-plex-mono), monospace"
            fontSize="9"
            fill="rgba(255,255,255,.4)"
            textAnchor="end"
          >
            <text x="248" y="126">TOPSOIL</text>
            <text x="248" y="216">CLAY</text>
            <text x="248" y="322">WEATHERED ROCK</text>
            <text x="248" y="418" fill="rgba(140,195,255,.75)">
              AQUIFER ▸
            </text>
          </g>
        </g>

        {/* casing */}
        <rect
          x="150"
          y="90"
          width="24"
          height="370"
          fill="rgba(7,21,36,.8)"
          stroke="rgba(255,255,255,.25)"
        />

        {/* rising water */}
        <clipPath id="bore">
          <rect x="152" y="92" width="20" height="366" />
        </clipPath>
        <g clipPath="url(#bore)">
          <motion.rect
            x="152"
            y="330"
            width="20"
            height="130"
            fill="rgba(120,180,255,.55)"
            initial={reduce ? false : { y: 60 }}
            animate={{ y: 0 }}
            transition={{ duration: 3, delay: 0.8, ease: "easeOut" }}
          />
        </g>

        {/* drill string */}
        <motion.g
          animate={reduce ? {} : { y: [0, 5, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect x="158" y="20" width="8" height="290" fill="#C79A3B" />
          <path d="M150 306 L174 306 L162 330 Z" fill="#E3C57F" />
          <rect x="140" y="30" width="44" height="16" rx="3" fill="#E3C57F" />
        </motion.g>

        {/* rig mast */}
        <g stroke="rgba(255,255,255,.55)" strokeWidth="2" fill="none">
          <path d="M120 88 L150 8 L174 8 L204 88" />
          <path d="M130 62 L194 62 M125 75 L199 75 M136 46 L188 46" />
        </g>
        <line x1="70" y1="89" x2="270" y2="89" stroke="#C79A3B" strokeWidth="2.5" />
      </svg>
    </div>
  );
}
