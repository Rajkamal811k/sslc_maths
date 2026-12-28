import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export function BrandHeader() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="flex items-center justify-between gap-4">
      <Link to="/" className="flex items-center gap-3 group">
        <div className="h-11 w-11 rounded-full bg-purple-600 flex items-center justify-center text-white font-black text-xl shadow-sm group-hover:scale-105 transition">
          π
        </div>
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-purple-600">
            {t.brandName}
          </p>
          <h1 className="text-lg font-black text-slate-900 leading-tight">
            {t.platformName}
          </h1>
        </div>
      </Link>

      <div
        className="inline-flex rounded-full border border-purple-200 bg-purple-50 p-0.5 text-xs font-extrabold"
        role="group"
        aria-label="Language switcher"
      >
        <button
          type="button"
          onClick={() => setLang("en")}
          className={`px-3 py-1.5 rounded-full transition ${
            lang === "en"
              ? "bg-purple-600 text-white shadow-sm"
              : "text-purple-800 hover:bg-purple-100"
          }`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={() => setLang("ta")}
          className={`px-3 py-1.5 rounded-full transition ${
            lang === "ta"
              ? "bg-purple-600 text-white shadow-sm"
              : "text-purple-800 hover:bg-purple-100"
          }`}
        >
          தமிழ்
        </button>
      </div>
    </div>
  );
}
