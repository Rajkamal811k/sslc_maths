import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, CheckCircle2, Layers, RotateCw, Search, Sparkles, Trophy } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { MATH_SYMBOLS, SYMBOL_CATEGORIES } from "../data/mathSymbols";

const QUIZ_QUESTIONS = [
  {
    prompt: "Which symbol means 'belongs to'?",
    options: ["∪", "∈", "∉", "⊂"],
    correct: 1,
  },
  {
    prompt: "What does the symbol ⊥ mean in Geometry?",
    options: ["parallel to", "triangle", "perpendicular to", "congruent"],
    correct: 2,
  },
  {
    prompt: "Which symbol represents the set of all Integers?",
    options: ["ℕ", "𝕎", "ℤ", "ℝ"],
    correct: 2,
  },
  {
    prompt: "What does ∴ stand for in a mathematical proof?",
    options: ["since (or) because", "implies", "therefore", "similarly"],
    correct: 2,
  },
  {
    prompt: "Which symbol represents the empty set (null set)?",
    options: ["𝕌", "∅ (or) { }", "P(A)", "Δ"],
    correct: 1,
  },
];

const MATCH_ROUND = [
  { symbol: "∪", meaning: "union" },
  { symbol: "∩", meaning: "intersection" },
  { symbol: "∥", meaning: "parallel to" },
  { symbol: "∵", meaning: "since (or) because" },
];

export function MathSymbols() {
  const { user } = useAuth();
  const { t } = useLanguage();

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
        item.explanation.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  const currentCard = filtered[cardIdx % Math.max(1, filtered.length)] || MATH_SYMBOLS[0];

  const mcqScore = QUIZ_QUESTIONS.reduce(
    (acc, q, idx) => (quizAnswers[idx] === q.correct ? acc + 1 : acc),
    0
  );
  const allMatchDone = Object.keys(matched).length === MATCH_ROUND.length;

  return (
    <div className="min-h-screen bg-white">
      {user ? (
        <Navbar />
      ) : (
        <header className="border-b border-purple-100 bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-full bg-purple-600 text-white font-black flex items-center justify-center">
                π
              </div>
              <span className="text-base font-black text-purple-700 uppercase">
                {t.platformName}
              </span>
            </Link>
            <nav className="flex items-center gap-5 text-xs sm:text-sm font-extrabold uppercase text-slate-600">
              <Link to="/" className="hover:text-purple-700">Home</Link>
              <Link to="/symbols" className="text-purple-700 border-b-2 border-purple-600 pb-0.5">
                Symbols
              </Link>
              <Link to="/login" className="rounded-full bg-purple-600 text-white px-4 py-1.5 hover:bg-purple-700">
                Login
              </Link>
            </nav>
          </div>
        </header>
      )}

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-6">
        {/* Hero Header */}
        <section className="rounded-3xl bg-[#F5F3FF] border border-purple-200 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-purple-200 px-3 py-1 text-xs font-extrabold text-purple-700">
              <BookOpen className="h-3.5 w-3.5" />
              10th Standard Textbook Reference ({MATH_SYMBOLS.length} Symbols)
            </span>
            <h1 className="mt-2 text-3xl font-black text-slate-900">Mathematical Symbols</h1>
            <p className="mt-1 text-sm font-semibold text-slate-600 max-w-xl">
              Every symbol from your 10th Standard Maths textbook in one place—with meanings, simple explanations, examples, flashcards, and a quick quiz!
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="inline-flex rounded-full bg-white border border-purple-200 p-1 shadow-sm self-start">
            {[
              { id: "browse", label: "Browse All", icon: BookOpen },
              { id: "flashcards", label: "Flashcards", icon: Layers },
              { id: "quiz", label: "Practice Quiz", icon: Trophy },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMode(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition ${
                    mode === tab.id
                      ? "bg-purple-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-purple-700"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Search & Category Filter (for Browse & Flashcards) */}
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
                placeholder="Search symbol or meaning..."
                className="w-full rounded-full border border-purple-200 bg-white pl-10 pr-4 py-2 text-sm font-semibold focus:border-purple-600 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {SYMBOL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setCardIdx(0);
                    setFlipped(false);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-extrabold border transition ${
                    category === cat
                      ? "bg-purple-600 text-white border-purple-600"
                      : "bg-white text-slate-600 border-purple-200 hover:bg-purple-50"
                  }`}
                >
                  {cat}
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
                className="rounded-3xl bg-white border border-purple-100 p-5 shadow-sm hover:border-purple-300 transition flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex min-w-[3rem] h-11 px-3 rounded-2xl bg-[#F5F3FF] border border-purple-200 text-purple-700 font-mono text-xl font-black items-center justify-center">
                      {item.symbol}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-extrabold text-slate-600">
                      {item.category}
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-black text-slate-900 capitalize">
                    {item.meaning}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-slate-600 leading-relaxed">
                    {item.explanation}
                  </p>
                </div>

                <div className="rounded-2xl bg-amber-50/80 border border-amber-200 px-3.5 py-2 text-xs">
                  <span className="font-extrabold text-amber-800">Example: </span>
                  <span className="font-mono font-bold text-slate-900">{item.example}</span>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* MODE 2: FLASHCARDS */}
        {mode === "flashcards" && filtered.length > 0 && (
          <section className="max-w-xl mx-auto py-4 space-y-5 text-center">
            <p className="text-xs font-extrabold uppercase tracking-wider text-purple-600">
              Card {(cardIdx % filtered.length) + 1} of {filtered.length} — Tap card to flip!
            </p>
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="w-full min-h-[240px] rounded-3xl border-2 border-purple-200 bg-[#F5F3FF] p-8 shadow-md flex flex-col items-center justify-center gap-3 hover:border-purple-400 transition"
            >
              {!flipped ? (
                <>
                  <span className="font-mono text-6xl font-black text-purple-700">
                    {currentCard.symbol}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-500 mt-3">
                    <RotateCw className="h-3.5 w-3.5" />
                    Tap to see meaning & example
                  </span>
                </>
              ) : (
                <>
                  <span className="text-xs font-extrabold uppercase text-purple-600">
                    {currentCard.symbol}
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 capitalize">
                    {currentCard.meaning}
                  </h3>
                  <p className="text-sm font-semibold text-slate-600 max-w-md">
                    {currentCard.explanation}
                  </p>
                  <p className="rounded-xl bg-white border border-purple-200 px-4 py-2 font-mono text-xs font-bold text-slate-900 mt-2">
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
                className="rounded-full border border-purple-200 px-5 py-2 text-xs font-extrabold text-purple-700 hover:bg-purple-50"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setCardIdx((i) => (i + 1) % filtered.length);
                }}
                className="rounded-full bg-purple-600 px-6 py-2 text-xs font-extrabold text-white hover:bg-purple-700"
              >
                Next Card →
              </button>
            </div>
          </section>
        )}

        {/* MODE 3: PRACTICE QUIZ */}
        {mode === "quiz" && (
          <section className="space-y-6 max-w-3xl mx-auto">
            <div className="rounded-3xl bg-[#F5F3FF] border border-purple-200 p-6 flex items-center justify-between">
              <div className="flex items-center gap-2 text-purple-700">
                <Sparkles className="h-5 w-5" />
                <h2 className="text-lg font-black">Symbol Challenge</h2>
              </div>
              <span className="rounded-full bg-white border border-purple-200 px-4 py-1 text-xs font-extrabold text-purple-700">
                MCQ Score: {mcqScore} / {QUIZ_QUESTIONS.length}
              </span>
            </div>

            {QUIZ_QUESTIONS.map((q, qIdx) => (
              <div key={qIdx} className="rounded-3xl bg-white border border-purple-100 p-5 shadow-sm space-y-3">
                <p className="font-extrabold text-slate-900">
                  {qIdx + 1}. {q.prompt}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {q.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                      className={`rounded-xl border p-3 text-sm font-bold transition ${
                        quizAnswers[qIdx] === oIdx
                          ? oIdx === q.correct
                            ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                            : "bg-rose-50 border-rose-400 text-rose-700"
                          : "bg-white border-slate-200 hover:bg-purple-50"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Match the Symbol */}
            <div className="rounded-3xl bg-white border border-purple-100 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-slate-900">
                  Match the Symbol (Tap a symbol, then tap its meaning)
                </h3>
                {allMatchDone && (
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" /> All Matched!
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
                      className={`w-full rounded-xl border p-3 font-mono text-base font-black ${
                        matched[m.symbol]
                          ? "bg-emerald-50 border-emerald-400 text-emerald-800"
                          : matchLeft === m.symbol
                          ? "bg-purple-600 text-white border-purple-600"
                          : "bg-white border-slate-200"
                      }`}
                    >
                      {m.symbol}
                    </button>
                  ))}
                </div>
                <div className="space-y-2">
                  {[...MATCH_ROUND].reverse().map((m) => {
                    const isDone = Object.values(matched).includes(m.meaning);
                    return (
                      <button
                        key={m.meaning}
                        type="button"
                        onClick={() => {
                          if (!matchLeft) return;
                          const target = MATCH_ROUND.find((x) => x.symbol === matchLeft);
                          if (target?.meaning === m.meaning) {
                            setMatched((prev) => ({ ...prev, [matchLeft]: m.meaning }));
                            setMatchLeft(null);
                          }
                        }}
                        className={`w-full rounded-xl border p-3 text-sm font-bold text-left capitalize ${
                          isDone
                            ? "bg-emerald-50 border-emerald-400 text-emerald-800"
                            : "bg-white border-slate-200 hover:bg-purple-50"
                        }`}
                      >
                        {m.meaning}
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
