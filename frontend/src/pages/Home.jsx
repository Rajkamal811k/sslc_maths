import { Link } from "react-router-dom";
import { BookOpen, Play } from "lucide-react";
import { VerticalZipperDivider, ZipperSpaceArt } from "../components/ZipperSpaceArt";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

const CHAPTER_PREVIEW = [
  "1. Relations & Functions",
  "2. Numbers & Sequences",
  "3. Algebra",
  "4. Geometry",
  "5. Coordinate Geometry",
  "6. Trigonometry",
  "7. Mensuration",
  "8. Statistics & Probability",
];

export function Home() {
  const { user } = useAuth();
  const { lang, setLang } = useLanguage();

  const ctaTarget = user ? (user.role === "admin" ? "/admin" : "/dashboard") : "/login";

  return (
    <div className="min-h-screen bg-[#FFD66B] text-[#141D3D] flex flex-col">
      {/* Top Navigation Bar */}
      <header className="relative z-30 bg-[#FFD66B] border-b border-[#F5C64F]">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="font-display text-2xl font-bold tracking-tight flex items-center gap-1.5">
            <span className="text-[#C85A27]">Magizh</span>
            <span className="text-[#141D3D]">Maths</span>
          </Link>

          <nav className="flex items-center gap-4 sm:gap-7 text-xs sm:text-sm font-bold text-[#141D3D]">
            <Link
              to="/"
              className="border-b-2 border-[#C85A27] pb-0.5 text-[#141D3D]"
            >
              Home
            </Link>
            <Link to="/symbols" className="hover:text-[#C85A27] transition">
              Symbols
            </Link>
            <Link to="/memory-tricks" className="hover:text-[#C85A27] transition">
              Tricks
            </Link>
            <Link to="/graph-geometry-lab" className="hidden md:inline hover:text-[#C85A27] transition">
              Lab
            </Link>
            <Link
              to={ctaTarget}
              className="hover:text-[#C85A27] transition"
            >
              {user ? "Dashboard" : "Login"}
            </Link>
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "ta" : "en")}
              className="rounded-lg border-2 border-[#141D3D]/20 bg-[#FFE596] px-2.5 py-1 text-xs font-extrabold text-[#141D3D] hover:bg-white/70 transition"
            >
              {lang === "en" ? "தமிழ்" : "EN"}
            </button>
          </nav>
        </div>
      </header>

      {/* Split-Screen Zipper Hero */}
      <section className="relative grid grid-cols-1 lg:grid-cols-12 min-h-[540px] overflow-hidden">
        {/* LEFT HALF: Warm Golden-Yellow Content Side */}
        <div className="relative lg:col-span-6 bg-[#FFD66B] px-6 sm:px-12 lg:px-16 pt-12 pb-28 flex flex-col justify-center overflow-hidden">
          {/* Subtle curved lighter-yellow organic shapes */}
          <svg
            viewBox="0 0 400 400"
            className="pointer-events-none absolute -top-16 -left-20 w-80 text-[#FFE596]"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M40,20 C160,-10 310,40 340,160 C370,280 250,360 120,340 C-10,320 -30,50 40,20 Z"
            />
          </svg>
          <svg
            viewBox="0 0 300 220"
            className="pointer-events-none absolute bottom-10 right-6 w-56 text-[#FFE596]"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M20,90 C70,10 220,10 270,90 C310,160 220,220 110,205 C10,190 -10,140 20,90 Z"
            />
          </svg>

          <div className="relative z-10 max-w-md space-y-5">
            <h1 className="font-display text-5xl sm:text-6xl font-bold leading-[0.98] tracking-tight">
              <span className="block text-[#141D3D]">BACK TO</span>
              <span className="block text-[#C85A27]">SCHOOL</span>
            </h1>

            <p className="text-sm sm:text-base font-bold text-[#141D3D]/80 leading-relaxed">
              {lang === "ta"
                ? "10-ஆம் வகுப்பு கணிதப் பாடங்களை எளிய பயிற்சிகள், கணிதக் குறியீடுகள் மற்றும் தினசரி சவால்களுடன் மகிழ்ச்சியாகக் கற்றுக்கொள்ளுங்கள்."
                : "Master 10th Standard SSLC Maths with our 8-stage learning journey, textbook symbols, solved examples, and fun daily challenges!"}
            </p>

            <div className="pt-1 flex items-center gap-4">
              <Link
                to={ctaTarget}
                className="inline-flex items-center gap-2.5 rounded-md bg-[#C85A27] hover:bg-[#b24d1f] px-8 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-md transition"
              >
                <span>START</span>
                <Play className="h-4 w-4 fill-[#141D3D] text-[#141D3D]" />
              </Link>
              {!user && (
                <Link
                  to="/register"
                  className="text-sm font-extrabold text-[#141D3D] underline underline-offset-4 hover:text-[#C85A27]"
                >
                  Create Account
                </Link>
              )}
            </div>
          </div>

          {/* Bottom-Left Accent: Tilted cream lined-notebook paper + hand-drawn arrow + "Let's GO! :)" */}
          <div
            className="absolute -bottom-5 left-10 sm:left-16 z-10 w-52 sm:w-60 rotate-[-6deg] rounded-t-lg bg-[#FFFDF5] border-2 border-[#E5DEC9] shadow-lg px-5 pt-3 pb-7"
            aria-hidden="true"
          >
            {/* Lined notebook lines */}
            <div className="space-y-3 border-t border-sky-200 pt-2">
              <div className="flex items-center justify-between">
                <span className="font-handwriting text-2xl sm:text-3xl font-bold text-[#141D3D]">
                  Let&apos;s GO! :)
                </span>
                {/* Hand-drawn arrow pointing up toward START */}
                <svg viewBox="0 0 40 44" className="w-8 h-9 text-[#C85A27] -mt-4">
                  <path
                    d="M16,38 Q12,20 24,8 M24,8 L14,10 M24,8 L27,18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="h-px bg-sky-200" />
              <div className="h-px bg-sky-200" />
            </div>
          </div>
        </div>

        {/* CENTER DIVIDER: Illustrated Vertical Zipper */}
        <div className="hidden lg:flex absolute inset-y-0 left-1/2 -translate-x-1/2 items-start justify-center z-20">
          <VerticalZipperDivider />
        </div>

        {/* RIGHT HALF (Inside the Zipper): Deep Midnight Navy Starry Space */}
        <div className="relative lg:col-span-6 bg-[#141D3D] p-6 sm:p-10 flex items-center justify-center">
          <ZipperSpaceArt />
        </div>
      </section>

      {/* Clean 8-Chapter Syllabus Strip below Hero */}
      <section className="bg-[#FFFDF5] border-t border-[#E5DEC9] py-10 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div className="flex items-center gap-2 text-[#141D3D]">
              <BookOpen className="h-5 w-5 text-[#C85A27]" />
              <h2 className="font-display text-xl font-bold">
                10th Standard SSLC Maths — 8 Chapters
              </h2>
            </div>
            <Link
              to="/symbols"
              className="text-sm font-extrabold text-[#C85A27] hover:underline"
            >
              Explore 41 Textbook Mathematical Symbols →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {CHAPTER_PREVIEW.map((title) => (
              <Link
                key={title}
                to={ctaTarget}
                className="rounded-xl bg-white border-2 border-[#E5DEC9] px-4 py-3 text-xs sm:text-sm font-extrabold text-[#141D3D] hover:border-[#C85A27] hover:text-[#C85A27] transition shadow-sm"
              >
                {title}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
