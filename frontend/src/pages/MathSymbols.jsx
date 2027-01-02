import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, CheckCircle2, Layers, RotateCw, Search, Sparkles, Trophy } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { MATH_SYMBOLS, SYMBOL_CATEGORIES } from "../data/mathSymbols";

const QUIZ_QUESTIONS = [
  {
    prompt_en: "Which symbol means 'belongs to'?",
    prompt_ta: "'உறுப்பாகும் (Belongs to)' என்பதைக் குறிக்கும் குறியீடு எது?",
    prompt_tg: "'Belongs to (Ulla irukku)' nu kaattura symbol edhu?",
    options: ["∪", "∈", "∉", "⊂"],
    correct: 1,
  },
  {
    prompt_en: "What does the symbol ⊥ mean in Geometry?",
    prompt_ta: "வடிவியலில் ⊥ என்ற குறியீடு எதைக் குறிக்கிறது?",
    prompt_tg: "Geometry-la ⊥ symbol-ku enna artham?",
    options_en: ["parallel to", "triangle", "perpendicular to", "congruent"],
    options_ta: ["இணை (parallel)", "முக்கோணம் (triangle)", "செங்குத்து (perpendicular)", "சர்வசமம் (congruent)"],
    options_tg: ["Parallel (Railway track)", "Triangle (Mukkona)", "Perpendicular (90° straight)", "Congruent (Same size)"],
    correct: 2,
  },
  {
    prompt_en: "Which symbol represents the set of all Integers?",
    prompt_ta: "முழுக்கள் (Integers) கணத்தைக் குறிக்கும் குறியீடு எது?",
    prompt_tg: "Integers (+, -, 0) set-a kaattura symbol edhu?",
    options: ["ℕ", "𝕎", "ℤ", "ℝ"],
    correct: 2,
  },
  {
    prompt_en: "What does ∴ stand for in a mathematical proof?",
    prompt_ta: "கணித நிரூபணத்தில் ∴ என்ற குறியீடு எதைக் குறிக்கிறது?",
    prompt_tg: "Maths proof-la ∴ symbol-ku enna artham?",
    options_en: ["since (or) because", "implies", "therefore", "similarly"],
    options_ta: ["ஏனெனில் (since)", "உணர்த்துகிறது (implies)", "ஆகவே / எனவே (therefore)", "இதேபோல் (similarly)"],
    options_tg: ["Since / Because (Yenna)", "Implies", "Therefore (Adhanaala)", "Similarly"],
    correct: 2,
  },
  {
    prompt_en: "Which symbol represents the empty set (null set)?",
    prompt_ta: "வெற்றுக் கணம் (Empty set) என்பதைக் குறிக்கும் குறியீடு எது?",
    prompt_tg: "Empty set (onnume illa) kaattura symbol edhu?",
    options: ["𝕌", "∅ (or) { }", "P(A)", "Δ"],
    correct: 1,
  },
];

const MATCH_ROUND = [
  { symbol: "∪", meaning_en: "union", meaning_ta: "சேர்ப்பு (Union)", meaning_tg: "Union (Ellaam Serthu)" },
  { symbol: "∩", meaning_en: "intersection", meaning_ta: "வெட்டு (Intersection)", meaning_tg: "Intersection (Common Mattum)" },
  { symbol: "∥", meaning_en: "parallel to", meaning_ta: "இணை (Parallel)", meaning_tg: "Parallel (Railway Track)" },
  { symbol: "∵", meaning_en: "since (or) because", meaning_ta: "ஏனெனில் (Because)", meaning_tg: "Because (Yenna)" },
];

export function MathSymbols() {
  const { user } = useAuth();
  const { lang, setLang } = useLanguage();
  const isTa = lang === "ta";
  const isTg = lang === "tg";

  const [mode, setMode] = useState("browse"); // browse | flashcards | quiz
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState({});
  const [matchLeft, setMatchLeft] = useState(null);
  const [matched, setMatched] = useState({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MATH_SYMBOLS.filter((item) => {
      const catOk = category === "All" || item.category === category;
      const qOk =
        !q ||
        item.symbol.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.meaning_ta.toLowerCase().includes(q) ||
        (item.meaning_tg || "").toLowerCase().includes(q) ||
        item.explanation.toLowerCase().includes(q) ||
        item.explanation_ta.toLowerCase().includes(q) ||
        (item.explanation_tg || "").toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  const currentCard = filtered[cardIdx % Math.max(1, filtered.length)] || MATH_SYMBOLS[0];

  const mcqScore = QUIZ_QUESTIONS.reduce(
    (acc, q, idx) => (quizAnswers[idx] === q.correct ? acc + 1 : acc),
    0
  );
  const allMatchDone = Object.keys(matched).length === MATCH_ROUND.length;

  const catLabel = (catId) => {
    const found = SYMBOL_CATEGORIES.find((c) => c.id === catId);
    return found ? (isTa ? found.ta : isTg ? found.tg || found.en : found.en) : catId;
  };

  return (
    <div className="min-h-screen bg-[#FFFDF5]">
      {user ? (
        <Navbar />
      ) : (
        <header className="border-b-2 border-[#F5C64F] bg-[#FFD66B]">
          <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
            <Link to="/" className="font-display text-2xl font-bold flex items-center gap-1">
              <span className="text-[#C85A27]">Magizh</span>
              <span className="text-[#141D3D]">Maths</span>
            </Link>
            <nav className="flex items-center gap-4 sm:gap-5 text-xs sm:text-sm font-extrabold text-[#141D3D]">
              <Link to="/" className="hover:text-[#C85A27]">Home</Link>
              <Link to="/symbols" className="border-b-2 border-[#C85A27] pb-0.5">
                {isTa ? "குறியீடுகள்" : "Symbols"}
              </Link>
              <div className="inline-flex rounded-lg border-2 border-[#141D3D]/20 bg-[#FFE596] p-0.5 text-xs font-extrabold">
                {[
                  { id: "en", label: "EN" },
                  { id: "ta", label: "தமிழ்" },
                  { id: "tg", label: "Tanglish" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLang(opt.id)}
                    className={`rounded-md px-2 py-0.5 transition ${
                      lang === opt.id ? "bg-[#141D3D] text-white" : "text-[#141D3D]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <Link to="/login" className="rounded-md bg-[#C85A27] text-white px-4 py-1.5 hover:bg-[#b24d1f]">
                {isTa ? "உள்நுழைக" : "Login"}
              </Link>
            </nav>
          </div>
        </header>
      )}

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-6">
        {/* Hero Header */}
        <section className="rounded-2xl bg-[#141D3D] text-white border-b-4 border-[#C85A27] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-md">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD66B] px-3 py-1 text-xs font-extrabold text-[#141D3D]">
              <BookOpen className="h-3.5 w-3.5" />
              {isTa
                ? `10-ஆம் வகுப்பு பாடப்புத்தகக் குறியீடுகள் (${MATH_SYMBOLS.length} குறியீடுகள்)`
                : `10th Standard Textbook Reference (${MATH_SYMBOLS.length} Symbols)`}
            </span>
            <h1 className="font-display mt-2.5 text-3xl font-bold text-white">
              {isTa
                ? "கணிதக் குறியீடுகள் (Mathematical Symbols)"
                : isTg
                ? "Mathematical Symbols (Tanglish Explanation)"
                : "Mathematical Symbols"}
            </h1>
            <p className="mt-1 text-sm font-semibold text-slate-200 max-w-xl">
              {isTa
                ? "உங்கள் 10-ஆம் வகுப்பு கணிதப் பாடப்புத்தகத்தில் உள்ள அனைத்துக் குறியீடுகளும் ஒரே இடத்தில் — அர்த்தம், எளிய விளக்கம், எடுத்துக்காட்டுகள் மற்றும் பயிற்சி வினாக்களுடன்!"
                : isTg
                ? "Unga 10th Maths textbook-la irukura ellam symbols-um ore edathula — simple Tanglish explanation, examples, flashcards & quiz-oda!"
                : "Every symbol from your 10th Standard Maths textbook in one place—with meanings, simple explanations, examples, flashcards, and a quick quiz!"}
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="inline-flex rounded-xl bg-[#1E2A54] border border-white/10 p-1 shadow-sm self-start">
            {[
              { id: "browse", label: isTa ? "அனைத்தும்" : "Browse All", icon: BookOpen },
              { id: "flashcards", label: isTa ? "ஃபிளாஷ்கார்டு" : "Flashcards", icon: Layers },
              { id: "quiz", label: isTa ? "பயிற்சி வினாடி வினா" : "Practice Quiz", icon: Trophy },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMode(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-extrabold transition ${
                    mode === tab.id
                      ? "bg-[#C85A27] text-white shadow-sm"
                      : "text-slate-200 hover:text-[#FFD66B]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Search & Category Filter */}
        {mode !== "quiz" && (
          <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full md:w-72">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCardIdx(0);
                }}
                placeholder={isTa ? "குறியீடு அல்லது அர்த்தம் தேடுக..." : "Search symbol or meaning..."}
                className="w-full rounded-xl border-2 border-[#E5DEC9] bg-white pl-10 pr-4 py-2 text-sm font-semibold focus:border-[#C85A27] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {SYMBOL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategory(cat.id);
                    setCardIdx(0);
                    setFlipped(false);
                  }}
                  className={`rounded-lg px-4 py-1.5 text-xs font-extrabold border-2 transition ${
                    category === cat.id
                      ? "bg-[#C85A27] text-white border-[#C85A27]"
                      : "bg-white text-[#141D3D] border-[#E5DEC9] hover:bg-[#FFE596]"
                  }`}
                >
                  {isTa ? cat.ta : isTg ? cat.tg || cat.en : cat.en}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* MODE 1: BROWSE ALL */}
        {mode === "browse" && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item, idx) => (
              <div
                key={`${item.symbol}-${idx}`}
                className="rounded-2xl bg-white border-2 border-[#E5DEC9] p-5 shadow-sm hover:border-[#C85A27] transition flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex min-w-[3rem] h-11 px-3 rounded-xl bg-[#FFD66B] border-2 border-[#F5C64F] text-[#141D3D] font-mono text-xl font-black items-center justify-center">
                      {item.symbol}
                    </span>
                    <span className="rounded-full bg-[#141D3D]/5 px-2.5 py-1 text-[10px] font-extrabold text-[#141D3D]">
                      {catLabel(item.category)}
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-black text-[#141D3D] capitalize">
                    {isTa ? item.meaning_ta : isTg ? item.meaning_tg || item.meaning : item.meaning}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-slate-600 leading-relaxed">
                    {isTa
                      ? item.explanation_ta
                      : isTg
                      ? item.explanation_tg || item.explanation
                      : item.explanation}
                  </p>
                </div>

                <div className="rounded-xl bg-[#FFE596]/50 border border-[#F5C64F] px-3.5 py-2 text-xs">
                  <span className="font-extrabold text-[#C85A27]">
                    {isTa ? "எடுத்துக்காட்டு: " : "Example: "}
                  </span>
                  <span className="font-mono font-bold text-[#141D3D]">{item.example}</span>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* MODE 2: FLASHCARDS */}
        {mode === "flashcards" && filtered.length > 0 && (
          <section className="max-w-xl mx-auto py-4 space-y-5 text-center">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C85A27]">
              {isTa
                ? `அட்டை ${(cardIdx % filtered.length) + 1} / ${filtered.length} — திருப்பத் தட்டவும்!`
                : `Card ${(cardIdx % filtered.length) + 1} of ${filtered.length} — Tap card to flip!`}
            </p>
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="w-full min-h-[250px] rounded-2xl border-2 border-[#F5C64F] bg-[#FFE596]/60 p-8 shadow-md flex flex-col items-center justify-center gap-3 hover:border-[#C85A27] transition"
            >
              {!flipped ? (
                <>
                  <span className="font-mono text-6xl font-black text-[#141D3D]">
                    {currentCard.symbol}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C85A27] mt-3">
                    <RotateCw className="h-3.5 w-3.5" />
                    {isTa ? "அர்த்தம் & விளக்கத்தைப் பார்க்கத் தட்டவும்" : "Tap to see meaning & example"}
                  </span>
                </>
              ) : (
                <>
                  <span className="rounded-lg bg-[#141D3D] text-[#FFD66B] px-3 py-1 font-mono text-sm font-black">
                    {currentCard.symbol}
                  </span>
                  <h3 className="text-2xl font-black text-[#141D3D] capitalize">
                    {isTa
                      ? currentCard.meaning_ta
                      : isTg
                      ? currentCard.meaning_tg || currentCard.meaning
                      : currentCard.meaning}
                  </h3>
                  <p className="text-sm font-semibold text-slate-700 max-w-md">
                    {isTa
                      ? currentCard.explanation_ta
                      : isTg
                      ? currentCard.explanation_tg || currentCard.explanation
                      : currentCard.explanation}
                  </p>
                  <p className="rounded-xl bg-white border border-[#E5DEC9] px-4 py-2 font-mono text-xs font-bold text-[#141D3D] mt-2">
                    {currentCard.example}
                  </p>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setCardIdx((i) => (i - 1 + filtered.length) % filtered.length);
                }}
                className="rounded-lg border-2 border-[#E5DEC9] bg-white px-5 py-2 text-xs font-extrabold text-[#141D3D] hover:bg-[#FFE596]"
              >
                {isTa ? "← முந்தையது" : "← Previous"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setCardIdx((i) => (i + 1) % filtered.length);
                }}
                className="rounded-lg bg-[#C85A27] px-6 py-2 text-xs font-extrabold text-white hover:bg-[#b24d1f]"
              >
                {isTa ? "அடுத்த அட்டை →" : "Next Card →"}
              </button>
            </div>
          </section>
        )}

        {/* MODE 3: PRACTICE QUIZ */}
        {mode === "quiz" && (
          <section className="space-y-6 max-w-3xl mx-auto">
            <div className="rounded-2xl bg-[#FFD66B] border-2 border-[#F5C64F] p-6 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#141D3D]">
                <Sparkles className="h-5 w-5 text-[#C85A27]" />
                <h2 className="font-display text-lg font-bold">
                  {isTa ? "குறியீடுகள் சவால்" : "Symbol Challenge"}
                </h2>
              </div>
              <span className="rounded-full bg-[#141D3D] px-4 py-1 text-xs font-extrabold text-[#FFD66B]">
                {isTa ? "மதிப்பெண்" : "MCQ Score"}: {mcqScore} / {QUIZ_QUESTIONS.length}
              </span>
            </div>

            {QUIZ_QUESTIONS.map((q, qIdx) => {
              const opts =
                isTa && q.options_ta
                  ? q.options_ta
                  : isTg && q.options_tg
                  ? q.options_tg
                  : q.options_en || q.options;
              const picked = quizAnswers[qIdx];
              const isWrong = picked !== undefined && picked !== q.correct;
              return (
                <div key={qIdx} className="rounded-2xl bg-white border-2 border-[#E5DEC9] p-5 shadow-sm space-y-3">
                  <p className="font-extrabold text-[#141D3D]">
                    {qIdx + 1}.{" "}
                    {isTa ? q.prompt_ta : isTg ? q.prompt_tg || q.prompt_en : q.prompt_en}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {opts.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                        className={`rounded-xl border-2 p-3 text-sm font-bold transition ${
                          picked === oIdx
                            ? oIdx === q.correct
                              ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                              : "bg-rose-50 border-rose-400 text-rose-700"
                            : "bg-white border-[#E5DEC9] hover:bg-[#FFE596]/50"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {isWrong && (
                    <p className="text-xs font-extrabold text-rose-700">
                      {isTa
                        ? "சரியான பதில் இல்லை! மீண்டும் சரியான பதிலைத் தேர்ந்தெடுக்கவும்."
                        : isTg
                        ? "Ayyo! Wrong answer — vera option try pannunga!"
                        : "Not quite! Tap another option to retry."}
                    </p>
                  )}
                </div>
              );
            })}

            {/* Match the Symbol */}
            <div className="rounded-2xl bg-white border-2 border-[#E5DEC9] p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-[#141D3D]">
                  {isTa
                    ? "பொருத்துக (குறியீட்டைத் தொட்டு, அதன் அர்த்தத்தைத் தொடவும்)"
                    : "Match the Symbol (Tap a symbol, then tap its meaning)"}
                </h3>
                {allMatchDone && (
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" /> {isTa ? "அனைத்தும் சரி!" : "All Matched!"}
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  {MATCH_ROUND.map((m) => (
                    <button
                      key={m.symbol}
                      type="button"
                      onClick={() => setMatchLeft(m.symbol)}
                      className={`w-full rounded-xl border-2 p-3 font-mono text-base font-black ${
                        matched[m.symbol]
                          ? "bg-emerald-50 border-emerald-400 text-emerald-800"
                          : matchLeft === m.symbol
                          ? "bg-[#C85A27] text-white border-[#C85A27]"
                          : "bg-white border-[#E5DEC9]"
                      }`}
                    >
                      {m.symbol}
                    </button>
                  ))}
                </div>
                <div className="space-y-2">
                  {[...MATCH_ROUND].reverse().map((m) => {
                    const label = isTa
                      ? m.meaning_ta
                      : isTg
                      ? m.meaning_tg || m.meaning_en
                      : m.meaning_en;
                    const isDone = Object.values(matched).includes(m.meaning_en);
                    return (
                      <button
                        key={m.meaning_en}
                        type="button"
                        onClick={() => {
                          if (!matchLeft) return;
                          const target = MATCH_ROUND.find((x) => x.symbol === matchLeft);
                          if (target?.meaning_en === m.meaning_en) {
                            setMatched((prev) => ({ ...prev, [matchLeft]: m.meaning_en }));
                            setMatchLeft(null);
                          }
                        }}
                        className={`w-full rounded-xl border-2 p-3 text-sm font-bold text-left capitalize ${
                          isDone
                            ? "bg-emerald-50 border-emerald-400 text-emerald-800"
                            : "bg-white border-[#E5DEC9] hover:bg-[#FFE596]/50"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
