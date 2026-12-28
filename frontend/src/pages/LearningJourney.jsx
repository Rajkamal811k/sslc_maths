import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Lock,
  Sparkles,
  Star,
} from "lucide-react";
import { MathBuddy } from "../components/MathBuddy";
import { Navbar } from "../components/Navbar";
import { useLanguage } from "../context/LanguageContext";
import { apiRequest } from "../services/api";

const STAGE_LABELS = [
  { num: 1, title: "Concept" },
  { num: 2, title: "Symbols" },
  { num: 3, title: "Formula Mastery" },
  { num: 4, title: "Warm-up" },
  { num: 5, title: "Examples" },
  { num: 6, title: "Exercises" },
  { num: 7, title: "Sum Drill" },
  { num: 8, title: "Reflection" },
];

export function LearningJourney() {
  const { chapterId } = useParams();
  const { lang } = useLanguage();

  const [journey, setJourney] = useState(null);
  const [completedStages, setCompletedStages] = useState([]);
  const [activeStage, setActiveStage] = useState(1);
  const [loading, setLoading] = useState(true);

  // Stage 3: Formula Mastery state
  const [formulaAnswer, setFormulaAnswer] = useState(null);
  const [formulaPassed, setFormulaPassed] = useState(false);

  // Stage 4: Warm-up state
  const [mcqChoice, setMcqChoice] = useState(null);
  const [mcqDone, setMcqDone] = useState(false);
  const [matchSelectedLeft, setMatchSelectedLeft] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState({});
  const [natInput, setNatInput] = useState("");
  const [natDone, setNatDone] = useState(false);

  // Stage 5: Example steps revealed
  const [revealedSteps, setRevealedSteps] = useState(1);

  // Stage 6: Exercise state
  const [exChoice, setExChoice] = useState(null);
  const [exChecked, setExChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Stage 7: Sum Drill state
  const [drillChoice, setDrillChoice] = useState(null);
  const [drillDone, setDrillDone] = useState(false);

  // Stage 8: Sum Reflection state
  const [confidence, setConfidence] = useState("Pretty Good");
  const [struggleReason, setStruggleReason] = useState("Nothing — I nailed it!");
  const [takeaway, setTakeaway] = useState("");
  const [reflectionSaved, setReflectionSaved] = useState(null);

  useEffect(() => {
    setLoading(true);
    apiRequest(`/students/chapters/${chapterId}/journey`)
      .then((data) => {
        setJourney(data);
        setCompletedStages(data.completed_stages || []);
        const maxDone = data.completed_stages?.length ? Math.max(...data.completed_stages) : 0;
        setActiveStage(Math.min(8, maxDone + 1));
        if (data.latest_reflection) {
          setReflectionSaved(data.latest_reflection);
        }
      })
      .finally(() => setLoading(false));
  }, [chapterId]);

  const maxUnlocked = Math.min(
    8,
    (completedStages.length ? Math.max(...completedStages) : 0) + 1
  );

  const completeStage = async (stageNum, autoAdvance = true) => {
    const res = await apiRequest(`/students/chapters/${chapterId}/stages/${stageNum}/complete`, {
      method: "POST",
      body: JSON.stringify({ score: 100 }),
    });
    setCompletedStages(res.completed_stages || []);
    if (autoAdvance && stageNum < 8) {
      setActiveStage(stageNum + 1);
    }
  };

  const handleSaveReflection = async (e) => {
    e.preventDefault();
    const res = await apiRequest(`/students/chapters/${chapterId}/reflection`, {
      method: "POST",
      body: JSON.stringify({
        confidence,
        struggle_reason: struggleReason,
        takeaway_note: takeaway,
      }),
    });
    setReflectionSaved(res);
    if (!completedStages.includes(8)) {
      setCompletedStages((prev) => [...prev, 8]);
    }
  };

  if (loading || !journey) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="mx-auto max-w-4xl px-6 py-16 text-center font-bold text-slate-500">
          Loading your 8-stage learning journey...
        </div>
      </div>
    );
  }

  const s = journey.stages || {};
  const s1 = s.stage1_concept || {};
  const s2 = s.stage2_symbols || [];
  const s3 = s.stage3_formula_mastery || {};
  const s4 = s.stage4_warmup || {};
  const s5 = s.stage5_examples || [];
  const s6 = s.stage6_exercises || [];
  const s7 = s.stage7_sum_drill || {};

  const allMatchDone =
    s4.match?.pairs?.length > 0 &&
    Object.keys(matchedPairs).length === s4.match.pairs.length;

  return (
    <div className="min-h-screen bg-[#FFFDF5]">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-6">
        {/* Top Breadcrumb + Chapter Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C85A27] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Link>
            <h1 className="font-display mt-1 text-2xl font-bold text-[#141D3D]">
              Chapter {journey.chapter_number}:{" "}
              {lang === "ta" ? journey.title_ta || journey.title_en : journey.title_en}
            </h1>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD66B] border border-[#F5C64F] px-4 py-1.5 text-xs font-extrabold text-[#141D3D] self-start">
            <Sparkles className="h-4 w-4 text-[#C85A27]" />
            {completedStages.length} / 8 Stages Done
          </span>
        </div>

        {/* 8-Stage Guided Stepper */}
        <div className="rounded-2xl bg-[#141D3D] border-b-4 border-[#C85A27] p-4 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            {STAGE_LABELS.map((st) => {
              const isDone = completedStages.includes(st.num);
              const isUnlocked = st.num <= maxUnlocked || isDone;
              const isActive = activeStage === st.num;
              return (
                <button
                  key={st.num}
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => isUnlocked && setActiveStage(st.num)}
                  className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-extrabold transition ${
                    isActive
                      ? "bg-[#C85A27] text-white shadow-sm"
                      : isDone
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 hover:bg-emerald-500/30"
                      : isUnlocked
                      ? "bg-white/10 text-white hover:bg-white/20"
                      : "bg-white/5 text-slate-400 cursor-not-allowed"
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : !isUnlocked ? (
                    <Lock className="h-3.5 w-3.5" />
                  ) : (
                    <span>{st.num}.</span>
                  )}
                  <span>{st.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* STAGE 1: Learn the Concept */}
        {activeStage === 1 && (
          <section className="rounded-3xl border border-purple-100 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2 text-purple-700">
              <BookOpen className="h-5 w-5" />
              <h2 className="text-xl font-black">1. Learn the Concept</h2>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">{s1.title}</h3>
            <p className="text-base leading-relaxed font-medium text-slate-700">
              {s1.simple_english}
            </p>
            {s1.real_life_example && (
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
                <Lightbulb className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-sm font-bold text-amber-900">
                  <span className="uppercase text-xs block text-amber-700">Real-Life Example</span>
                  {s1.real_life_example}
                </div>
              </div>
            )}
            <ul className="space-y-2">
              {s1.key_takeaways?.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-purple-600 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => completeStage(1)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C85A27] hover:bg-[#b24d1f] px-7 py-3 text-sm font-extrabold text-white shadow-md transition"
            >
              <span>Got it! Next: Symbols</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </section>
        )}

        {/* STAGE 2: Mathematical Symbols */}
        {activeStage === 2 && (
          <section className="rounded-3xl border border-purple-100 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="text-xl font-black text-purple-700">2. Learn Mathematical Symbols</h2>
            <p className="text-sm font-semibold text-slate-500">
              Before solving sums, let&apos;s make sure every symbol looks friendly!
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {s2.map((sym, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#F5F3FF] border border-purple-200 p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex rounded-xl bg-purple-600 text-white px-3 py-1 font-mono text-base font-black">
                      {sym.symbol}
                    </span>
                    <span className="text-xs font-extrabold text-purple-700">
                      Read as: &ldquo;{sym.read_as}&rdquo;
                    </span>
                  </div>
                  <p className="font-extrabold text-slate-900 pt-1">{sym.name}</p>
                  <p className="text-xs font-semibold text-slate-600">{sym.meaning}</p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => completeStage(2)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C85A27] hover:bg-[#b24d1f] px-7 py-3 text-sm font-extrabold text-white shadow-md transition"
            >
              <span>I Know These Symbols! Next: Formula Mastery</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </section>
        )}

        {/* STAGE 3: Formula Mastery */}
        {activeStage === 3 && (
          <section className="rounded-3xl border border-purple-100 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-purple-700">3. Formula Mastery</h2>
              <span className="rounded-full bg-amber-100 text-amber-800 px-3 py-1 text-xs font-extrabold">
                Required to Unlock Warm-up
              </span>
            </div>

            <div className="rounded-2xl bg-[#141D3D] text-white p-6 text-center shadow-sm">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#FFD66B]">
                {s3.formula_title}
              </p>
              <p className="mt-2 font-mono text-2xl sm:text-3xl font-black">{s3.formula}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {s3.variables?.map((v, idx) => (
                <div key={idx} className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5">
                  <span className="font-mono text-sm font-black text-amber-900">{v.var}</span>
                  <p className="mt-1 text-xs font-bold text-slate-700">{v.meaning}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-purple-200 bg-[#F5F3FF] p-5 space-y-3">
              <p className="font-extrabold text-slate-900 text-sm">
                Quick Formula Check: {s3.check_question}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {s3.check_options?.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setFormulaAnswer(idx);
                      setFormulaPassed(idx === s3.check_correct);
                    }}
                    className={`rounded-xl border px-3 py-2.5 text-sm font-bold transition ${
                      formulaAnswer === idx
                        ? idx === s3.check_correct
                          ? "bg-emerald-600 text-white border-emerald-600"
                          : "bg-rose-500 text-white border-rose-500"
                        : "bg-white text-slate-800 border-purple-200 hover:bg-purple-50"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {formulaAnswer !== null && (
                <p className={`text-xs font-extrabold ${formulaPassed ? "text-emerald-700" : "text-rose-600"}`}>
                  {formulaPassed
                    ? "Awesome! You understand the formula and its variables!"
                    : "Not quite — look at the variable meanings above and try again!"}
                </p>
              )}
            </div>

            <button
              type="button"
              disabled={!formulaPassed && !completedStages.includes(3)}
              onClick={() => completeStage(3)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C85A27] hover:bg-[#b24d1f] disabled:opacity-40 px-7 py-3 text-sm font-extrabold text-white shadow-md transition"
            >
              <span>Formula Mastered! Next: Warm-up</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </section>
        )}

        {/* STAGE 4: Warm-up Questions (MCQ + Match + NAT) */}
        {activeStage === 4 && (
          <section className="rounded-3xl border border-purple-100 bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <h2 className="text-xl font-black text-purple-700">
              4. Warm-up Questions (MCQ • Match • NAT)
            </h2>

            {/* 4A: MCQ */}
            {s4.mcq && (
              <div className="rounded-2xl border border-slate-200 p-5 space-y-3">
                <span className="text-xs font-extrabold uppercase text-purple-600">Part A: MCQ</span>
                <p className="font-extrabold text-slate-900">{s4.mcq.question}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {s4.mcq.options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setMcqChoice(idx);
                        setMcqDone(idx === s4.mcq.correct);
                      }}
                      className={`rounded-xl border p-3 text-left text-sm font-bold transition ${
                        mcqChoice === idx
                          ? idx === s4.mcq.correct
                            ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                            : "bg-rose-50 border-rose-400 text-rose-700"
                          : "bg-white border-slate-200 hover:bg-purple-50"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {mcqChoice !== null && !mcqDone && (
                  <p className="text-xs font-bold text-amber-700">Hint: {s4.mcq.hint}</p>
                )}
              </div>
            )}

            {/* 4B: Match the Following */}
            {s4.match?.pairs && (
              <div className="rounded-2xl border border-slate-200 p-5 space-y-3">
                <span className="text-xs font-extrabold uppercase text-purple-600">
                  Part B: Match the Following (Tap left, then tap matching right)
                </span>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    {s4.match.pairs.map((p) => (
                      <button
                        key={p.left}
                        type="button"
                        onClick={() => setMatchSelectedLeft(p.left)}
                        className={`w-full rounded-xl border p-2.5 text-xs sm:text-sm font-bold text-left ${
                          matchedPairs[p.left]
                            ? "bg-emerald-50 border-emerald-400 text-emerald-800"
                            : matchSelectedLeft === p.left
                            ? "bg-purple-600 text-white border-purple-600"
                            : "bg-white border-slate-200"
                        }`}
                      >
                        {p.left}
                      </button>
                    ))}
                  </div>
                  <div className="space-y-2">
                    {[...s4.match.pairs].reverse().map((p) => {
                      const isMatched = Object.values(matchedPairs).includes(p.right);
                      return (
                        <button
                          key={p.right}
                          type="button"
                          onClick={() => {
                            if (!matchSelectedLeft) return;
                            const expected = s4.match.pairs.find(
                              (item) => item.left === matchSelectedLeft
                            )?.right;
                            if (expected === p.right) {
                              setMatchedPairs((prev) => ({
                                ...prev,
                                [matchSelectedLeft]: p.right,
                              }));
                              setMatchSelectedLeft(null);
                            }
                          }}
                          className={`w-full rounded-xl border p-2.5 text-xs sm:text-sm font-bold text-left ${
                            isMatched
                              ? "bg-emerald-50 border-emerald-400 text-emerald-800"
                              : "bg-white border-slate-200 hover:bg-purple-50"
                          }`}
                        >
                          {p.right}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 4C: NAT */}
            {s4.nat && (
              <div className="rounded-2xl border border-slate-200 p-5 space-y-3">
                <span className="text-xs font-extrabold uppercase text-purple-600">
                  Part C: Numerical Answer (NAT)
                </span>
                <p className="font-extrabold text-slate-900">{s4.nat.question}</p>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={natInput}
                    onChange={(e) => {
                      const val = e.target.value;
                      setNatInput(val);
                      setNatDone(val.trim() === String(s4.nat.answer));
                    }}
                    placeholder="Type number..."
                    className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-bold w-40"
                  />
                  {s4.nat.unit && <span className="text-sm font-bold text-slate-500">{s4.nat.unit}</span>}
                  {natDone && <CheckCircle2 className="h-5 w-5 text-emerald-600" />}
                </div>
                {!natDone && natInput && (
                  <p className="text-xs font-bold text-amber-700">Hint: {s4.nat.hint}</p>
                )}
              </div>
            )}

            <button
              type="button"
              disabled={!(mcqDone && allMatchDone && natDone) && !completedStages.includes(4)}
              onClick={() => completeStage(4)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C85A27] hover:bg-[#b24d1f] disabled:opacity-40 px-7 py-3 text-sm font-extrabold text-white shadow-md transition"
            >
              <span>Warm-up Complete! Next: Example Sums</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </section>
        )}

        {/* STAGE 5: Example Sums */}
        {activeStage === 5 && (
          <section className="rounded-3xl border border-purple-100 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="text-xl font-black text-purple-700">5. Step-by-Step Example Sums</h2>
            {s5.map((ex, idx) => (
              <div key={idx} className="rounded-2xl bg-[#F5F3FF] border border-purple-200 p-5 space-y-4">
                <h3 className="font-black text-slate-900">{ex.title}</h3>
                <p className="text-sm font-bold text-slate-800">{ex.problem}</p>
                <div className="space-y-2">
                  {ex.steps.slice(0, revealedSteps).map((step, sIdx) => (
                    <div key={sIdx} className="rounded-xl bg-white border border-purple-100 p-3 text-sm font-semibold text-slate-800">
                      {step}
                    </div>
                  ))}
                </div>
                {revealedSteps < ex.steps.length ? (
                  <button
                    type="button"
                    onClick={() => setRevealedSteps((n) => n + 1)}
                    className="rounded-full bg-white border border-purple-300 px-4 py-2 text-xs font-extrabold text-purple-700 hover:bg-purple-50"
                  >
                    Reveal Next Step ({revealedSteps}/{ex.steps.length})
                  </button>
                ) : (
                  <p className="text-sm font-black text-emerald-700">
                    Final Answer: {ex.final_answer}
                  </p>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => completeStage(5)}
              className="inline-flex items-center gap-2 rounded-full bg-purple-600 hover:bg-purple-700 px-7 py-3 text-sm font-extrabold text-white shadow-md transition"
            >
              <span>Ready for Exercise Sums!</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </section>
        )}

        {/* STAGE 6: Exercise Sums */}
        {activeStage === 6 && (
          <section className="rounded-3xl border border-purple-100 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="text-xl font-black text-purple-700">6. Exercise Sums</h2>
            {s6.map((ex, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 p-5 space-y-4">
                <p className="font-extrabold text-slate-900">{ex.problem}</p>
                <button
                  type="button"
                  onClick={() => setShowHint((p) => !p)}
                  className="text-xs font-extrabold text-amber-700 underline"
                >
                  {showHint ? "Hide Hint" : "Need a Hint?"}
                </button>
                {showHint && (
                  <p className="rounded-xl bg-amber-50 p-3 text-xs font-bold text-amber-900">
                    {ex.hint}
                  </p>
                )}
                <div className="grid grid-cols-2 gap-2.5">
                  {ex.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => {
                        setExChoice(oIdx);
                        setExChecked(true);
                      }}
                      className={`rounded-xl border p-3 text-sm font-bold ${
                        exChoice === oIdx
                          ? oIdx === ex.correct
                            ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                            : "bg-rose-50 border-rose-400 text-rose-700"
                          : "bg-white border-slate-200 hover:bg-purple-50"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {exChecked && (
                  <p className="text-xs font-bold text-slate-700 bg-slate-50 p-3 rounded-xl">
                    Solution: {ex.solution}
                  </p>
                )}
              </div>
            ))}
            <button
              type="button"
              disabled={!exChecked && !completedStages.includes(6)}
              onClick={() => completeStage(6)}
              className="inline-flex items-center gap-2 rounded-full bg-purple-600 hover:bg-purple-700 disabled:opacity-40 px-7 py-3 text-sm font-extrabold text-white shadow-md transition"
            >
              <span>Next: Sum Drill (Spot the Mistake!)</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </section>
        )}

        {/* STAGE 7: Sum Drill */}
        {activeStage === 7 && (
          <section className="rounded-3xl border border-purple-100 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2 text-rose-600">
              <AlertTriangle className="h-5 w-5" />
              <h2 className="text-xl font-black">7. Sum Drill: {s7.title}</h2>
            </div>
            <p className="text-sm font-bold text-slate-700">{s7.problem}</p>
            <div className="space-y-2.5">
              {s7.steps?.map((st, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setDrillChoice(idx);
                    if (st.is_mistake) setDrillDone(true);
                  }}
                  className={`w-full text-left rounded-2xl border p-4 text-sm font-bold transition ${
                    drillChoice === idx
                      ? st.is_mistake
                        ? "bg-emerald-50 border-emerald-500 text-emerald-900"
                        : "bg-rose-50 border-rose-400 text-rose-800"
                      : "bg-white border-slate-200 hover:bg-purple-50"
                  }`}
                >
                  {st.step}
                </button>
              ))}
            </div>
            {drillDone && (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-1">
                <p className="text-sm font-black text-emerald-800">Great catch!</p>
                <p className="text-xs font-bold text-emerald-900">{s7.explanation}</p>
                <p className="text-xs font-extrabold text-purple-700 pt-1">
                  Fix: {s7.correct_step}
                </p>
              </div>
            )}
            <button
              type="button"
              disabled={!drillDone && !completedStages.includes(7)}
              onClick={() => completeStage(7)}
              className="inline-flex items-center gap-2 rounded-full bg-purple-600 hover:bg-purple-700 disabled:opacity-40 px-7 py-3 text-sm font-extrabold text-white shadow-md transition"
            >
              <span>Final Stage: Sum Reflection</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </section>
        )}

        {/* STAGE 8: Sum Reflection */}
        {activeStage === 8 && (
          <section className="rounded-3xl border border-purple-200 bg-[#F5F3FF] p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2 text-purple-700">
              <Star className="h-6 w-6 fill-amber-400 text-amber-500" />
              <h2 className="text-xl font-black">8. Sum Reflection</h2>
            </div>
            <MathBuddy message="Thinking about HOW you solved problems helps your brain remember maths forever!" />

            <form onSubmit={handleSaveReflection} className="space-y-4 bg-white rounded-2xl p-6 border border-purple-100">
              <div>
                <label className="block text-sm font-extrabold text-slate-800 mb-2">
                  How confident do you feel with this chapter now?
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Super Confident", "Pretty Good", "Need More Practice"].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setConfidence(opt)}
                      className={`rounded-full px-4 py-2 text-xs font-extrabold border transition ${
                        confidence === opt
                          ? "bg-purple-600 text-white border-purple-600"
                          : "bg-white text-slate-700 border-purple-200"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-extrabold text-slate-800 mb-2">
                  Where did you struggle most (if anywhere)?
                </label>
                <select
                  value={struggleReason}
                  onChange={(e) => setStruggleReason(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-bold"
                >
                  <option value="Nothing — I nailed it!">Nothing — I nailed it!</option>
                  <option value="Forgot the formula or variables">Forgot the formula or variables</option>
                  <option value="Small calculation or sign slip">Small calculation or sign slip</option>
                  <option value="Concept was a bit tricky">Concept was a bit tricky</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-extrabold text-slate-800 mb-2">
                  One thing I learned today (optional):
                </label>
                <textarea
                  rows={2}
                  value={takeaway}
                  onChange={(e) => setTakeaway(e.target.value)}
                  placeholder="e.g. In slope, (y2 - y1) always goes on top!"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold"
                />
              </div>

              <button
                type="submit"
                className="rounded-full bg-purple-600 hover:bg-purple-700 px-7 py-3 text-sm font-extrabold text-white shadow-md transition"
              >
                Save My Reflection & Complete Chapter
              </button>
            </form>

            {reflectionSaved && (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-900">
                <p className="font-black text-sm">
                  Reflection saved! Confidence: {reflectionSaved.confidence}
                </p>
                <Link
                  to="/dashboard"
                  className="mt-2 inline-block text-xs font-extrabold text-purple-700 underline"
                >
                  ← Return to Student Dashboard
                </Link>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
