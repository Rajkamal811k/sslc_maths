import { Link, useLocation, useNavigate } from "react-router-dom";
import { BookOpen, Home as HomeIcon, LayoutDashboard, LogOut, Pi, ShieldCheck, User } from "lucide-react";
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
    `inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold transition ${
      location.pathname === path
        ? "bg-purple-600 text-white shadow-sm"
        : "text-slate-600 hover:bg-purple-50 hover:text-purple-700"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-purple-100 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="h-9 w-9 rounded-full bg-purple-600 flex items-center justify-center text-white font-black text-base shadow-sm group-hover:scale-105 transition">
            π
          </div>
          <div className="hidden sm:block">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-purple-600">
              {t.brandName}
            </p>
            <p className="text-sm font-black text-slate-900 leading-none">{t.platformName}</p>
          </div>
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
              <Link to="/symbols" className={navLinkClass("/symbols")}>
                <Pi className="h-4 w-4" />
                <span className="hidden md:inline">Symbols</span>
              </Link>
            </>
          )}
          <Link to="/profile" className={navLinkClass("/profile")}>
            <User className="h-4 w-4" />
            <span className="hidden md:inline">{t.profile}</span>
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "ta" : "en")}
            className="rounded-full border border-purple-200 bg-purple-50 px-3 py-1.5 text-xs font-extrabold text-purple-700 hover:bg-purple-100 transition"
          >
            {lang === "en" ? "தமிழ்" : "EN"}
          </button>
          <Link to="/profile" className="hidden sm:block">
            <Avatar src={user?.profile_picture_url} name={user?.full_name} size="sm" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 border border-rose-200 px-3.5 py-1.5 text-xs font-extrabold text-rose-700 hover:bg-rose-100 transition"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">{t.logout}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
