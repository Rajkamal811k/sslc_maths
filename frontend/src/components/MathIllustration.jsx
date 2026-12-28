import { useLanguage } from "../context/LanguageContext";

export function MathIllustration() {
  const { t } = useLanguage();

  return (
    <div className="relative flex flex-col justify-between h-full w-full rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-8 text-white overflow-hidden shadow-xl">
      {/* Decorative background circles */}
      <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white/10 blur-xl" />
      <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-purple-400/20 blur-xl" />

      <div className="relative z-10">
        <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold tracking-wide backdrop-blur-sm">
          {t.tagline}
        </span>
        <h2 className="mt-4 text-3xl font-extrabold leading-snug">
          Master 10th Maths with Confidence
        </h2>
        <p className="mt-2 text-sm text-blue-100 max-w-md">
          Chapter-wise MCQs, step-by-step solutions, formula sheets, and daily streak tracking tailored for SSLC students.
        </p>
      </div>

      {/* Colourful Maths SVG: geometric shapes, books, symbols & calculator */}
      <div className="relative z-10 my-6 flex items-center justify-center">
        <svg
          viewBox="0 0 360 240"
          className="w-full max-w-sm drop-shadow-lg"
          aria-label="Mathematics illustration with geometric shapes, symbols, and calculator"
        >
          {/* Floating formula badges */}
          <rect x="16" y="18" width="94" height="32" rx="10" fill="#EFF6FF" fillOpacity="0.95" />
          <text x="63" y="39" textAnchor="middle" fill="#1D4ED8" fontSize="13" fontWeight="bold">
            sin²θ+cos²θ=1
          </text>

          <rect x="235" y="14" width="108" height="32" rx="10" fill="#F5F3FF" fillOpacity="0.95" />
          <text x="289" y="35" textAnchor="middle" fill="#6D28D9" fontSize="13" fontWeight="bold">
            a² + b² = c²
          </text>

          {/* Geometric Triangle */}
          <polygon
            points="45,175 115,80 140,175"
            fill="#FBBF24"
            fillOpacity="0.9"
            stroke="#FEF3C7"
            strokeWidth="3"
          />
          <text x="98" y="155" fill="#78350F" fontSize="14" fontWeight="bold">
            90°
          </text>

          {/* Geometric Circle & Pi */}
          <circle cx="90" cy="105" r="24" fill="#34D399" fillOpacity="0.9" stroke="#ECFDF5" strokeWidth="2.5" />
          <text x="90" y="112" textAnchor="middle" fill="#064E3B" fontSize="20" fontWeight="bold">
            π
          </text>

          {/* Calculator Illustration */}
          <rect x="165" y="65" width="105" height="145" rx="16" fill="#FFFFFF" stroke="#E0E7FF" strokeWidth="3" />
          <rect x="178" y="80" width="79" height="34" rx="8" fill="#1E293B" />
          <text x="248" y="102" textAnchor="end" fill="#38BDF8" fontSize="16" fontFamily="monospace" fontWeight="bold">
            3.1416
          </text>
          {/* Calculator buttons */}
          <rect x="178" y="124" width="17" height="16" rx="4" fill="#DBEAFE" />
          <rect x="200" y="124" width="17" height="16" rx="4" fill="#DBEAFE" />
          <rect x="222" y="124" width="17" height="16" rx="4" fill="#DBEAFE" />
          <rect x="244" y="124" width="13" height="16" rx="4" fill="#7C3AED" />

          <rect x="178" y="146" width="17" height="16" rx="4" fill="#EDE9FE" />
          <rect x="200" y="146" width="17" height="16" rx="4" fill="#EDE9FE" />
          <rect x="222" y="146" width="17" height="16" rx="4" fill="#EDE9FE" />
          <rect x="244" y="146" width="13" height="16" rx="4" fill="#2563EB" />

          <rect x="178" y="168" width="17" height="16" rx="4" fill="#DBEAFE" />
          <rect x="200" y="168" width="17" height="16" rx="4" fill="#DBEAFE" />
          <rect x="222" y="168" width="17" height="16" rx="4" fill="#DBEAFE" />
          <rect x="244" y="168" width="13" height="30" rx="4" fill="#10B981" />

          {/* Stacked Books */}
          <rect x="284" y="150" width="60" height="18" rx="4" fill="#F472B6" />
          <rect x="280" y="170" width="66" height="18" rx="4" fill="#60A5FA" />
          <rect x="276" y="190" width="72" height="20" rx="4" fill="#A78BFA" />

          {/* Floating Math Symbols */}
          <text x="28" y="125" fill="#FDE68A" fontSize="22" fontWeight="bold">∑ √</text>
          <text x="305" y="110" fill="#C4B5FD" fontSize="22" fontWeight="bold">∞ θ</text>
        </svg>
      </div>

      <div className="relative z-10 flex items-center justify-between text-xs text-blue-100 border-t border-white/15 pt-4">
        <span>8 SSLC Chapters</span>
        <span>•</span>
        <span>Bilingual (EN / தமிழ்)</span>
        <span>•</span>
        <span>Instant Solutions</span>
      </div>
    </div>
  );
}
