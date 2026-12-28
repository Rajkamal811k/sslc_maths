export function MathBuddy({ message }) {
  return (
    <div className="flex items-center gap-3.5 rounded-2xl bg-amber-50/90 border-2 border-amber-200 px-4 py-3 shadow-sm">
      {/* Friendly Math Owl Mascot */}
      <svg
        viewBox="0 0 64 64"
        className="h-12 w-12 shrink-0 drop-shadow-sm"
        aria-hidden="true"
      >
        <circle cx="32" cy="34" r="24" fill="#F59E0B" />
        <ellipse cx="32" cy="40" rx="15" ry="13" fill="#FEF3C7" />
        {/* Ears */}
        <polygon points="13,18 20,10 24,20" fill="#D97706" />
        <polygon points="51,18 44,10 40,20" fill="#D97706" />
        {/* Eyes / Glasses */}
        <circle cx="24" cy="27" r="7.5" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2.5" />
        <circle cx="40" cy="27" r="7.5" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2.5" />
        <line x1="31.5" y1="27" x2="32.5" y2="27" stroke="#1E3A8A" strokeWidth="2.5" />
        <circle cx="24.5" cy="27" r="3" fill="#1E293B" />
        <circle cx="40.5" cy="27" r="3" fill="#1E293B" />
        <circle cx="25.5" cy="25.8" r="1" fill="#FFFFFF" />
        <circle cx="41.5" cy="25.8" r="1" fill="#FFFFFF" />
        {/* Beak */}
        <polygon points="29,33 35,33 32,38" fill="#EA580C" />
        {/* Graduation Cap */}
        <polygon points="32,4 48,11 32,17 16,11" fill="#2563EB" />
        <rect x="24" y="13" width="16" height="4" rx="2" fill="#1D4ED8" />
      </svg>
      <div>
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
          Math Buddy
        </p>
        <p className="text-sm font-bold text-slate-800 leading-snug">{message}</p>
      </div>
    </div>
  );
}
