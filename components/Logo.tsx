import Link from "next/link";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Damben Nig. Limited — home"
      className="flex items-center gap-2 text-white shrink-0"
    >
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        className={compact ? "w-6 h-6" : "w-7 h-7"}
      >
        <rect x="2" y="2" width="36" height="36" rx="8" fill="#C79A3B" />
        <path
          d="M13 10h7c5.5 0 9 4 9 10s-3.5 10-9 10h-7V10zm5 4.5v11h2c3 0 4.8-2.1 4.8-5.5S23 14.5 20 14.5h-2z"
          fill="#071524"
        />
        <path
          d="M8 30c2-1.6 4-1.6 6 0"
          stroke="#071524"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <span className="leading-none">
        <span className="block font-display font-extrabold text-[0.82rem] sm:text-sm tracking-tight">
          Damben Nig. Limited
        </span>
        <span className="hidden sm:block font-mono text-[0.5rem] tracking-[0.2em] uppercase text-gold-soft mt-[3px]">
          Engineering · Water · Civil
        </span>
      </span>
    </Link>
  );
}
