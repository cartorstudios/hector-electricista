export default function Logo({ title = "HÉCTOR", sub = "ELECTRICISTA MATRICULADO · AIRE ACONDICIONADO", mark = "bolt" }) {
  return (
    <span className="flex items-center gap-3 select-none">
      {mark === "bolt" ? (
        <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="40" height="40" rx="4" fill="#131519" stroke="#FFD000" strokeWidth="2" />
          <path d="M22 6L11 22H21L18 34L29 18H19L22 6Z" fill="#FFD000" />
          <circle cx="8" cy="8" r="2" fill="#00E5FF" />
        </svg>
      ) : (
        <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="40" height="40" rx="4" fill="#0B0C0E" stroke="#FFD000" strokeWidth="2" />
          <text x="20" y="27" textAnchor="middle" fontFamily="Barlow Condensed, sans-serif" fontWeight="900" fontSize="22" fill="#FFD000">C</text>
        </svg>
      )}
      <span className="leading-none">
        <span className="block font-display text-xl font-black tracking-wide text-t1">{title}</span>
        <span className="mt-1 block font-mono text-[9px] font-medium uppercase tracking-[0.22em] text-t3">{sub}</span>
      </span>
    </span>
  );
}
