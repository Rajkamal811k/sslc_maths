import { Link } from "react-router-dom";
import { BookOpen, CheckCircle2, Sparkles } from "lucide-react";
import { HandDrawnHero } from "../components/HandDrawnHero";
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
  const { lang, setLang, t } = useLanguage();

  const ctaTarget = user ? (user.role === "admin" ? "/admin" : "/dashboard") : "/login";

  return (
    <div className="relative min-h-screen bg-white overflow-hidden">
      {/* Top-left & right pastel lavender organic wave blobs */}
      <svg
        viewBox="0 0 400 220"
        className="pointer-events-none absolute top-0 left-0 w-72 sm:w-96 text-[#F3E8FF]"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,0 L340,0 C295,65 245,95 170,110 C95,125 45,165 0,210 Z"
        />
      </svg>
      <svg
        viewBox="0 0 400 300"
        className="pointer-events-none absolute top-16 right-0 w-80 sm:w-[28rem] text-[#F5F3FF]"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M400,0 L400,280 C300,260 220,210 190,140 C160,70 250,15 400,0 Z"
        />
      </svg>

      {/* Clean Minimal Navbar */}
      <header className="relative z-10 mx-auto max-w-6xl px-6 py-6 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="h-10 w-10 rounded-full bg-purple-600 text-white font-black text-lg flex items-center justify-center shadow-sm">
            π
          </div>
          <span className="text-lg font-black tracking-wide text-purple-700 uppercase">
            {t.platformName}
          </span>
        </Link>

        <nav className="flex items-center gap-5 sm:gap-8 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-600">
          <Link to="/" className="text-purple-700 border-b-2 border-purple-600 pb-0.5">
            Home
          </Link>
          <Link to="/symbols" className="hover:text-purple-700 transition">
            Symbols
          </Link>
          <Link to={user ? "/practice" : "/login"} className="hover:text-purple-700 transition">
            Chapters
          </Link>
          {user ? (
            <Link to={ctaTarget} className="hover:text-purple-700 transition">
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="hover:text-purple-700 transition">
                Login
              </Link>
              <Link
                to="/register"
                className="hidden sm:inline-block rounded-full bg-purple-100 text-purple-700 px-4 py-1.5 hover:bg-purple-200 transition"
              >
                Register
              </Link>
            </>
          )}
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "ta" : "en")}
            className="rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-extrabold text-purple-700 hover:bg-purple-100"
          >
            {lang === "en" ? "தமிழ்" : "EN"}
          </button>
        </nav>
      </header>

      {/* Main Hero */}
      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3.5 py-1 text-xs font-extrabold text-purple-700">
                <Sparkles className="h-3.5 w-3.5" />
                {t.brandName} • 10th Standard SSLC
              </span>
              <h1 className="mt-4 text-4xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.08]">
                LEARNING
                <span className="block font-semibold text-slate-700 mt-1">
                  MATHS ONLINE
                </span>
              </h1>
            </div>

            <p className="text-sm sm:text-base font-medium text-slate-500 leading-relaxed max-w-md">
              {lang === "ta"
                ? "10-ஆம் வகுப்பு கணிதப் பாடங்களை எளிய பயிற்சி கேள்விகள், சூத்திரங்கள் மற்றும் தினசரி முன்னேற்றத்துடன் மகிழ்ச்சியாகக் கற்றுக்கொள்ளுங்கள்."
                : "Master all 8 chapters of 10th Standard SSLC Mathematics with interactive MCQs, bilingual formulas, and instant step-by-step solutions."}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to={ctaTarget}
                className="inline-flex items-center justify-center rounded-full bg-purple-600 hover:bg-purple-700 px-8 py-3 text-sm font-extrabold uppercase tracking-wider text-white shadow-md shadow-purple-200 transition"
              >
                {user ? "GO TO DASHBOARD" : "LET'S GO"}
              </Link>
              {!user && (
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center rounded-full border-2 border-purple-200 bg-white hover:bg-purple-50 px-6 py-2.5 text-sm font-extrabold text-purple-700 transition"
                >
                  Create Free Account
                </Link>
              )}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-bold text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-purple-600" />
                Google Sign-In
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-purple-600" />
                English & தமிழ்
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-purple-600" />
                Daily Streaks & XP
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <HandDrawnHero />
          </div>
        </div>

        {/* Clean 8-Chapter Strip */}
        <section className="mt-14 rounded-3xl border border-purple-100 bg-purple-50/50 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-purple-700 mb-4">
            <BookOpen className="h-5 w-5" />
            <h2 className="text-base font-black uppercase tracking-wider">
              10th Standard SSLC Syllabus Covered
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {CHAPTER_PREVIEW.map((title) => (
              <Link
                key={title}
                to={ctaTarget}
                className="rounded-2xl bg-white border border-purple-100 px-4 py-3 text-xs sm:text-sm font-bold text-slate-700 hover:border-purple-400 hover:text-purple-700 transition shadow-sm"
              >
                {title}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
