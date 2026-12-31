import { Link, useLocation, useNavigate } from "react-router-dom";
import { BookOpen, Home as HomeIcon, LayoutDashboard, LogOut, Pi, ShieldCheck, Trophy, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { Avatar } from "./Avatar";

export function Navbar() {
  const { user, logout } = useAuth();
  const { lang, setLang, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const navLinkClass = (path) =>
    `inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition ${
      location.pathname === path
        ? "bg-[#C85A27] text-white shadow-sm"
        : "text-[#141D3D] hover:bg-[#FFE596]"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b-2 border-[#F5C64F] bg-[#FFD66B]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="font-display text-xl font-bold tracking-tight flex items-center gap-1">
          <span className="text-[#C85A27]">Magizh</span>
          <span className="text-[#141D3D]">Maths</span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <Link to="/" className={navLinkClass("/")}>
            <HomeIcon className="h-4 w-4" />
            <span className="hidden lg:inline">Home</span>
          </Link>
          {user?.role === "admin" ? (
            <Link to="/admin" className={navLinkClass("/admin")}>
              <ShieldCheck className="h-4 w-4" />
              <span className="hidden md:inline">{t.adminDashboard}</span>
            </Link>
          ) : (
            <>
              <Link to="/dashboard" className={navLinkClass("/dashboard")}>
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden md:inline">{t.dashboard}</span>
              </Link>
              <Link to="/practice" className={navLinkClass("/practice")}>
                <BookOpen className="h-4 w-4" />
                <span className="hidden md:inline">{t.practice}</span>
              </Link>
              <Link to="/quiz" className={navLinkClass("/quiz")}>
                <Trophy className="h-4 w-4" />
                <span className="hidden md:inline">{lang === "ta" ? "வினாடி வினா" : "Quiz"}</span>
              </Link>
              <Link to="/symbols" className={navLinkClass("/symbols")}>
                <Pi className="h-4 w-4" />
                <span className="hidden md:inline">Symbols</span>
              </Link>
              <Link to="/memory-tricks" className={navLinkClass("/memory-tricks")}>
                <span className="hidden lg:inline">Tricks</span>
                <span className="lg:hidden">Hex</span>
              </Link>
              <Link to="/graph-geometry-lab" className={navLinkClass("/graph-geometry-lab")}>
                <span className="hidden lg:inline">Lab</span>
                <span className="lg:hidden">8M</span>
              </Link>
            </>
          )}
          <Link to="/profile" className={navLinkClass("/profile")}>
            <User className="h-4 w-4" />
            <span className="hidden md:inline">{t.profile}</span>
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex rounded-lg border-2 border-[#141D3D]/20 bg-[#FFE596] p-0.5 text-[11px] font-extrabold text-[#141D3D]"
          >
            {[
              { id: "en", label: "EN" },
              { id: "ta", label: "தமிழ்" },
              { id: "tg", label: "Tanglish" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLang(opt.id)}
                className={`rounded-md px-2 py-1 transition ${
                  lang === opt.id ? "bg-[#141D3D] text-[#FFD66B]" : "hover:bg-white/60"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <Link to="/profile" className="hidden sm:block">
            <Avatar src={user?.profile_picture_url} name={user?.full_name} size="sm" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#141D3D] px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-[#1e2a54] transition"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">{t.logout}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
