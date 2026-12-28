import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export function BrandHeader() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="flex items-center justify-between gap-4">
      <Link to="/" className="flex items-center gap-2.5 group">
        <div className="h-11 w-11 rounded-xl bg-[#141D3D] flex items-center justify-center text-[#FFD66B] font-black text-xl shadow-sm group-hover:scale-105 transition">
          π
        </div>
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#C85A27]">
            {t.brandName}
          </p>
          <h1 className="font-display text-lg font-bold text-[#141D3D] leading-tight">
            {t.platformName}
          </h1>
        </div>
      </Link>

      <div
        className="inline-flex rounded-lg border-2 border-[#E5DEC9] bg-[#FFFDF5] p-0.5 text-xs font-extrabold"
        role="group"
        aria-label="Language switcher"
      >
        <button
          type="button"
          onClick={() => setLang("en")}
          className={`px-3 py-1.5 rounded-md transition ${
            lang === "en"
              ? "bg-[#C85A27] text-white shadow-sm"
              : "text-[#141D3D] hover:bg-[#FFE596]"
          }`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={() => setLang("ta")}
          className={`px-3 py-1.5 rounded-md transition ${
            lang === "ta"
              ? "bg-[#141D3D] text-white shadow-sm"
              : "text-[#141D3D] hover:bg-[#FFE596]"
          }`}
        >
          தமிழ்
        </button>
      </div>
    </div>
  );
}
