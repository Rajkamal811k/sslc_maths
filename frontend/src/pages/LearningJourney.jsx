import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import { Chapter1SimpleFlow } from "../components/Chapter1SimpleFlow";
import { FormulaPlayground } from "../components/FormulaPlayground";
import { Navbar } from "../components/Navbar";
import { SumWarmUpQueue } from "../components/SumWarmUpQueue";
import { useLanguage } from "../context/LanguageContext";
import { apiRequest } from "../services/api";

const TOPIC_TABS = [
  { id: "concept", label_en: "Concept", label_ta: "கருத்து" },
  { id: "symbols", label_en: "Symbols", label_ta: "குறியீடுகள்" },
  { id: "formula", label_en: "Formula Mastery", label_ta: "சூத்திரத் தேர்ச்சி" },
  { id: "warmup", label_en: "Warm-up", label_ta: "அடிப்படை பயிற்சி" },
  { id: "examples", label_en: "Examples", label_ta: "எடுத்துக்காட்டு" },
  { id: "exercises", label_en: "Exercises", label_ta: "பயிற்சி" },
  { id: "drill", label_en: "Sum Drill", label_ta: "தவறு திருத்தம்" },
  { id: "reflection", label_en: "Reflection", label_ta: "சுய மதிப்பீடு" },
];

export function LearningJourney() {
  const { chapterId } = useParams();
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  const isTg = lang === "tg";

  const [journey, setJourney] = useState(null);
  const [completedSums, setCompletedSums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  // Sidebar accordion & selected problem
  const [examplesOpen, setExamplesOpen] = useState(true);
  const [exercisesOpen, setExercisesOpen] = useState(true);
  const [selectedKey, setSelectedKey] = useState("example-0"); // "example-0" | "exercise-0"
  const [activeTopic, setActiveTopic] = useState("concept");

  // Per-problem interactive state (reset whenever selectedKey changes)
  const [formulaAnswer, setFormulaAnswer] = useState(null);
  const [revealedSteps, setRevealedSteps] = useState(1);

  // Exercise MCQ state (retry-until-correct with red shake)
  const [exWrongIndices, setExWrongIndices] = useState([]);
  const [exShakeIdx, setExShakeIdx] = useState(null);
  const [exDone, setExDone] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Sum Drill state
  const [drillChoice, setDrillChoice] = useState(null);
  const [drillDone, setDrillDone] = useState(false);

  // Reflection state
  const [confidence, setConfidence] = useState("Pretty Good");
  const [struggleReason, setStruggleReason] = useState("Nothing — I nailed it!");
  const [takeaway, setTakeaway] = useState("");
  const [reflectionSaved, setReflectionSaved] = useState(null);

  useEffect(() => {
    setLoading(true);
    setLoadError("");
    apiRequest(`/students/chapters/${chapterId}/journey`)
      .then((data) => {
        setJourney(data);
        setCompletedSums(data.completed_sums || []);
        if (data.latest_reflection) {
          setReflectionSaved(data.latest_reflection);
        }
        const exList = data.stages?.stage5_examples || [];
        const exerList = data.stages?.stage6_exercises || [];
        if (exList.length > 0) {
          setSelectedKey("example-0");
        } else if (exerList.length > 0) {
          setSelectedKey("exercise-0");
        }
      })
      .catch((err) => setLoadError(err.message || "Could not load this chapter."))
      .finally(() => setLoading(false));
  }, [chapterId]);

  const selectProblem = (key) => {
    setSelectedKey(key);
    setActiveTopic("concept");
    setFormulaAnswer(null);
    setRevealedSteps(1);
    setExWrongIndices([]);
    setExShakeIdx(null);
    setExDone(false);
    setShowHint(false);
    setDrillChoice(null);
    setDrillDone(false);
    setReflectionSaved(null);
  };

  const markSumComplete = async (sumKey) => {
    await apiRequest(`/students/chapters/${chapterId}/sums/${sumKey}/complete`, {
      method: "POST",
      body: JSON.stringify({ score: 100 }),
    });
    setCompletedSums((prev) => (prev.includes(sumKey) ? prev : [...prev, sumKey]));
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
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFDF5]">
        <Navbar />
        <div className="mx-auto max-w-5xl px-6 py-16 text-center font-bold text-slate-500">
          Loading chapter problems...
        </div>
      </div>
    );
  }

  if (loadError || !journey) {
    return (
      <div className="min-h-screen bg-[#FFFDF5]">
        <Navbar />
        <div className="mx-auto max-w-xl px-6 py-16 text-center space-y-4">
          <p className="font-bold text-rose-700">
            {loadError || "Could not load this chapter's learning journey."}
          </p>
          <Link
            to="/dashboard"
            className="inline-block rounded-lg bg-[#C85A27] px-5 py-2.5 text-sm font-extrabold text-white"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const s = journey.stages || {};
  const examples = s.stage5_examples || [];
  const exercises = s.stage6_exercises || [];

  const [kind, rawIdx] = selectedKey.split("-");
  const idx = Number(rawIdx) || 0;
  const isExample = kind === "example";
  const currentItem = isExample ? examples[idx] : exercises[idx];

  const problemTitle = currentItem
    ? currentItem.sum_title ||
      (isExample
        ? `Example ${journey.chapter_number}.${idx + 1}: ${currentItem.title || ""}`
        : `Exercise ${journey.chapter_number}.${idx + 1}`)
    : "";

  const baseConcept = currentItem?.concept || s.stage1_concept || {};
  const conceptTa = currentItem?.concept_ta || {};
  const conceptTg = currentItem?.concept_tg || {};
  const concept = isTa
    ? {
        ...baseConcept,
        title: conceptTa.title || baseConcept.title,
        simple_english: conceptTa.simple_english || baseConcept.simple_english,
        real_life_example: conceptTa.real_life_example || baseConcept.real_life_example,
        key_takeaways: conceptTa.key_takeaways || baseConcept.key_takeaways,
      }
    : isTg
    ? {
        ...baseConcept,
        title: conceptTg.title || baseConcept.title,
        simple_english: conceptTg.simple_english || baseConcept.simple_english,
        real_life_example: conceptTg.real_life_example || baseConcept.real_life_example,
        key_takeaways: conceptTg.key_takeaways || baseConcept.key_takeaways,
      }
    : baseConcept;

  const symbols =
    isTa && currentItem?.symbols_ta?.length
      ? currentItem.symbols_ta
      : currentItem?.symbols || s.stage2_symbols || [];

  const baseFormula = currentItem?.formula_mastery || s.stage3_formula_mastery || {};
  const formulaTa = currentItem?.formula_ta || {};
  const formula = isTa
    ? {
        ...baseFormula,
        formula_title: formulaTa.formula_title || baseFormula.formula_title,
        check_question: formulaTa.check_question || baseFormula.check_question,
      }
    : baseFormula;

  const warmup = currentItem?.warmup || s.stage4_warmup || {};
  const drill = currentItem?.sum_drill || s.stage7_sum_drill || {};
  const reflection = currentItem?.reflection || null;

  // For Example items: item.exercise is the related practice MCQ.
  // For Exercise items: currentItem itself has problem, options, correct, hint, solution.
  const exerciseData = isExample ? currentItem?.exercise : currentItem;

  const totalProblems = examples.length + exercises.length;

  if (journey.chapter_number === 1) {
    return (
      <div className="min-h-screen bg-[#FFFDF5]">
        <Navbar />
        <Chapter1SimpleFlow
          journey={journey}
          examples={examples}
          exercises={exercises}
          completedSums={completedSums}
          onMarkComplete={markSumComplete}
          isTa={isTa}
          lang={lang}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFDF5]">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6 space-y-5">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C85A27] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              {isTa ? "முகப்புக்குத் திரும்பு" : "Back to Dashboard"}
            </Link>
            <h1 className="font-display mt-1 text-2xl font-bold text-[#141D3D]">
              {isTa ? "அத்தியாயம்" : "Chapter"} {journey.chapter_number}:{" "}
              {isTa ? journey.title_ta || journey.title_en : journey.title_en}
            </h1>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD66B] border border-[#F5C64F] px-4 py-1.5 text-xs font-extrabold text-[#141D3D] self-start">
            <Sparkles className="h-4 w-4 text-[#C85A27]" />
            {completedSums.length} / {totalProblems} {isTa ? "தேர்ச்சி" : "Mastered"}
          </span>
        </div>

        {/* Split Layout: Left Sidebar (Chapter -> Examples / Exercises) + Right Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT SIDEBAR */}
          <aside className="lg:col-span-4 xl:col-span-3 rounded-2xl border-2 border-[#E5DEC9] bg-white shadow-sm overflow-hidden">
            <div className="bg-[#141D3D] text-white px-4 py-3.5 border-b-4 border-[#C85A27]">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FFD66B]">
                {isTa ? "அத்தியாயம்" : "Chapter"} {journey.chapter_number}
              </p>
              <p className="text-sm font-black truncate">
                {isTa ? journey.title_ta || journey.title_en : journey.title_en}
              </p>
            </div>

            <div className="divide-y divide-[#E5DEC9]">
              {/* Examples Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setExamplesOpen((o) => !o)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-[#FFFDF5] hover:bg-[#FFE596]/40 text-left transition"
                >
                  <span className="flex items-center gap-2 text-sm font-black text-[#141D3D]">
                    {examplesOpen ? (
                      <ChevronDown className="h-4 w-4 text-[#C85A27]" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-[#C85A27]" />
                    )}
                    <span>{isTa ? "எடுத்துக்காட்டுகள் (Examples)" : "Examples"}</span>
                  </span>
                  <span className="rounded-full bg-[#FFD66B] px-2.5 py-0.5 text-[11px] font-extrabold text-[#141D3D]">
                    {examples.length}
                  </span>
                </button>

                {examplesOpen && (
                  <ul className="max-h-80 overflow-y-auto divide-y divide-slate-100 bg-white">
                    {examples.map((ex, i) => {
                      const key = `example-${i}`;
                      const isActive = selectedKey === key;
                      const isDone = completedSums.includes(key);
                      const shortLabel = isTa
                        ? `எடுத்துக்காட்டு ${journey.chapter_number}.${i + 1}`
                        : `Example ${journey.chapter_number}.${i + 1}`;
                      return (
                        <li key={key}>
                          <button
                            type="button"
                            onClick={() => selectProblem(key)}
                            className={`w-full flex items-center justify-between gap-2 px-4 py-2.5 text-left text-xs font-bold transition ${
                              isActive
                                ? "bg-[#C85A27] text-white"
                                : "text-[#141D3D] hover:bg-[#FFFDF5]"
                            }`}
                          >
                            <span className="truncate">
                              <span className="font-black">{shortLabel}</span>
                              {!isTa && ex.title ? ` — ${ex.title}` : ""}
                            </span>
                            {isDone && (
                              <CheckCircle2
                                className={`h-4 w-4 shrink-0 ${
                                  isActive ? "text-[#FFD66B]" : "text-emerald-600"
                                }`}
                              />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Exercises Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setExercisesOpen((o) => !o)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-[#FFFDF5] hover:bg-[#FFE596]/40 text-left transition"
                >
                  <span className="flex items-center gap-2 text-sm font-black text-[#141D3D]">
                    {exercisesOpen ? (
                      <ChevronDown className="h-4 w-4 text-[#C85A27]" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-[#C85A27]" />
                    )}
                    <span>{isTa ? "பயிற்சிக் கணக்குகள் (Exercises)" : "Exercises"}</span>
                  </span>
                  <span className="rounded-full bg-[#141D3D] px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                    {exercises.length}
                  </span>
                </button>

                {exercisesOpen && (
                  <ul className="max-h-72 overflow-y-auto divide-y divide-slate-100 bg-white">
                    {exercises.map((ex, i) => {
                      const key = `exercise-${i}`;
                      const isActive = selectedKey === key;
                      const isDone = completedSums.includes(key);
                      const shortLabel = ex.sum_title
                        ? ex.sum_title.split(":")[0]
                        : isTa
                        ? `பயிற்சி ${journey.chapter_number}.${i + 1}`
                        : `Exercise ${journey.chapter_number}.${i + 1}`;
                      const restTitle = ex.sum_title?.includes(":")
                        ? ex.sum_title.split(":").slice(1).join(":").trim()
                        : "";
                      return (
                        <li key={key}>
                          <button
                            type="button"
                            onClick={() => selectProblem(key)}
                            className={`w-full flex items-center justify-between gap-2 px-4 py-2.5 text-left text-xs font-bold transition ${
                              isActive
                                ? "bg-[#C85A27] text-white"
                                : "text-[#141D3D] hover:bg-[#FFFDF5]"
                            }`}
                          >
                            <span className="truncate">
                              <span className="font-black">{shortLabel}</span>
                              {!isTa && restTitle ? ` — ${restTitle}` : ""}
                            </span>
                            {isDone && (
                              <CheckCircle2
                                className={`h-4 w-4 shrink-0 ${
                                  isActive ? "text-[#FFD66B]" : "text-emerald-600"
                                }`}
                              />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          </aside>

          {/* RIGHT WORKSPACE: All 8 Topics for the Selected Problem */}
          <section className="lg:col-span-8 xl:col-span-9 space-y-5">
            {currentItem ? (
              <>
                {/* Problem Header + 8-Topic Pill Bar */}
                <div className="rounded-2xl bg-[#141D3D] border-b-4 border-[#C85A27] p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-full bg-[#FFD66B] px-3 py-0.5 text-[11px] font-black uppercase text-[#141D3D]">
                        {isExample
                          ? isTa
                            ? "எடுத்துக்காட்டுக் கணக்கு"
                            : "Example Sum"
                          : isTa
                          ? "பயிற்சிக் கணக்கு"
                          : "Exercise Sum"}
                      </span>
                      <h2 className="mt-1.5 font-display text-xl font-bold text-white">
                        {isTa
                          ? `${isExample ? "எடுத்துக்காட்டு" : "பயிற்சி"} ${journey.chapter_number}.${idx + 1}`
                          : problemTitle}
                      </h2>
                    </div>
                    {completedSums.includes(selectedKey) && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-xs font-extrabold text-white">
                        <CheckCircle2 className="h-4 w-4" />
                        {isTa ? "தேர்ச்சி" : "Mastered"}
                      </span>
                    )}
                  </div>

                  {/* 8 Topics for THIS Problem */}
                  <div className="flex flex-wrap gap-2">
                    {TOPIC_TABS.map((tab) => {
                      const isActive = activeTopic === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTopic(tab.id)}
                          className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                            isActive
                              ? "bg-[#C85A27] text-white shadow"
                              : "bg-white/10 text-emerald-200 hover:bg-white/20"
                          }`}
                        >
                          {isTa ? tab.label_ta : tab.label_en}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* TOPIC 1: CONCEPT */}
                {activeTopic === "concept" && (
                  <div className="rounded-3xl border-2 border-[#E5DEC9] bg-white p-6 sm:p-8 shadow-sm space-y-5">
                    <div className="flex items-center gap-2 text-[#C85A27]">
                      <BookOpen className="h-5 w-5" />
                      <span className="text-xs font-extrabold uppercase tracking-wider">
                        {isTa ? "1. கருத்தைப் புரிந்துகொள்" : "1. Learn the Concept"}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#141D3D]">
                      {concept.title || problemTitle}
                    </h3>
                    <p className="text-base leading-relaxed font-semibold text-slate-700">
                      {concept.simple_english}
                    </p>
                    {concept.real_life_example && (
                      <div className="rounded-2xl bg-[#FFE596]/50 border border-[#F5C64F] p-4 flex items-start gap-3">
                        <Lightbulb className="h-5 w-5 text-[#C85A27] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-extrabold uppercase text-[#C85A27]">
                            {isTa ? "நடைமுறை உதாரணம்" : "Real-Life Tip"}
                          </p>
                          <p className="text-sm font-bold text-[#141D3D] mt-0.5">
                            {concept.real_life_example}
                          </p>
                        </div>
                      </div>
                    )}
                    {concept.key_takeaways?.length > 0 && (
                      <ul className="space-y-2">
                        {concept.key_takeaways.map((k, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm font-bold text-[#141D3D]"
                          >
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-1" />
                            <span>{k}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {/* TOPIC 2: SYMBOLS */}
                {activeTopic === "symbols" && (
                  <div className="rounded-3xl border-2 border-[#E5DEC9] bg-white p-6 sm:p-8 shadow-sm space-y-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#C85A27]">
                        {isTa ? "2. கணிதக் குறியீடுகள்" : "2. Mathematical Symbols Used Here"}
                      </span>
                      <Link
                        to="/symbols"
                        className="text-xs font-extrabold text-[#141D3D] underline hover:text-[#C85A27]"
                      >
                        {isTa ? "அனைத்துக் குறியீடுகள் →" : "Full Textbook Symbols Hub →"}
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {symbols.map((sym, i) => (
                        <div
                          key={i}
                          className="rounded-2xl border-2 border-[#E5DEC9] bg-[#FFFDF5] p-4 space-y-1.5"
                        >
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-11 min-w-11 px-2 items-center justify-center rounded-xl bg-[#141D3D] font-mono text-base font-black text-[#FFD66B]">
                              {sym.symbol}
                            </span>
                            <div>
                              <h4 className="font-black text-[#141D3D]">{sym.name}</h4>
                              <p className="text-xs font-bold text-[#C85A27]">
                                {isTa ? "வாசிக்கும் முறை" : "Read as"}: “{sym.read_as}”
                              </p>
                            </div>
                          </div>
                          <p className="text-sm font-semibold text-slate-600 pt-1">
                            {sym.meaning}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TOPIC 3: FORMULA MASTERY */}
                {activeTopic === "formula" && (
                  <div className="rounded-3xl border-2 border-[#E5DEC9] bg-white p-6 sm:p-8 shadow-sm space-y-5">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#C85A27]">
                      {isTa ? "3. சூத்திரத் தேர்ச்சி" : "3. Formula Mastery"}
                    </span>
                    <div className="rounded-2xl bg-[#141D3D] text-white p-6 text-center space-y-2 border-b-4 border-[#C85A27]">
                      <p className="text-xs font-extrabold uppercase text-[#FFD66B]">
                        {formula.formula_title}
                      </p>
                      <p className="font-mono text-xl sm:text-2xl font-black">
                        {formula.formula}
                      </p>
                    </div>
                    <FormulaPlayground
                      key={`${selectedKey}-playground`}
                      chapterNumber={journey.chapter_number}
                      formulaText={formula.formula || ""}
                      isTa={isTa}
                    />
                    {formula.variables?.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {formula.variables.map((v, i) => (
                          <div
                            key={i}
                            className="rounded-xl bg-[#FFFDF5] border border-[#E5DEC9] p-3 text-sm"
                          >
                            <span className="font-mono font-black text-[#C85A27]">{v.var}</span>{" "}
                            <span className="font-bold text-slate-700">— {v.meaning}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {formula.check_question && (
                      <div className="rounded-2xl bg-[#FFE596]/40 border-2 border-[#F5C64F] p-5 space-y-3">
                        <p className="font-extrabold text-[#141D3D] text-sm">
                          {isTa ? "விரைவுச் சோதனை:" : "Quick Check:"} {formula.check_question}
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                          {formula.check_options?.map((opt, oIdx) => {
                            const isPicked = formulaAnswer === oIdx;
                            const isRight = oIdx === formula.check_correct;
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => setFormulaAnswer(oIdx)}
                                className={`rounded-xl border-2 p-3 text-sm font-bold transition ${
                                  isPicked
                                    ? isRight
                                      ? "bg-emerald-50 border-emerald-500 text-emerald-900"
                                      : "bg-rose-50 border-rose-500 text-rose-900 animate-shake"
                                    : "bg-white border-[#E5DEC9] hover:bg-[#FFFDF5]"
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {formulaAnswer !== null && formulaAnswer !== formula.check_correct && (
                          <p className="text-xs font-bold text-rose-700">
                            {isTa
                              ? "அடடா! சரியான பதில் இல்லை — மீண்டும் முயற்சி செய்யுங்கள்!"
                              : "Oops! Not quite right—try again!"}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* TOPIC 4: WARM-UP */}
                {activeTopic === "warmup" && (
                  <SumWarmUpQueue
                    key={`${selectedKey}-warmup`}
                    warmup={warmup}
                    sumTitle={
                      isTa
                        ? `${isExample ? "எடுத்துக்காட்டு" : "பயிற்சி"} ${journey.chapter_number}.${idx + 1}`
                        : problemTitle
                    }
                    onUnlock={() => setActiveTopic(isExample ? "examples" : "exercises")}
                  />
                )}

                {/* TOPIC 5: EXAMPLES (Step-by-step Textbook Solution) */}
                {activeTopic === "examples" && (
                  <div className="rounded-3xl border-2 border-[#F5C64F] bg-[#FFE596]/35 p-6 sm:p-8 shadow-sm space-y-5">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#C85A27]">
                      {isTa ? "5. வழிகாட்டப்பட்ட தீர்வு" : "5. Guided Solution"}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#141D3D]">
                      {problemTitle}
                    </h3>
                    <p className="text-sm sm:text-base font-bold text-slate-800 bg-white rounded-2xl border border-[#E5DEC9] p-4">
                      {currentItem.problem}
                    </p>

                    {currentItem.steps?.length > 0 ? (
                      <>
                        <div className="space-y-2.5">
                          {currentItem.steps.slice(0, revealedSteps).map((step, sIdx) => (
                            <div
                              key={sIdx}
                              className="rounded-xl bg-white border border-[#E5DEC9] p-3.5 text-sm font-semibold text-[#141D3D]"
                            >
                              {step}
                            </div>
                          ))}
                        </div>
                        {revealedSteps < currentItem.steps.length ? (
                          <button
                            type="button"
                            onClick={() => setRevealedSteps((n) => n + 1)}
                            className="rounded-lg bg-[#141D3D] hover:bg-[#1e2a54] px-5 py-2.5 text-xs font-extrabold text-white"
                          >
                            {isTa ? "அடுத்த படி காட்டு" : "Reveal Next Step"} ({revealedSteps}/
                            {currentItem.steps.length})
                          </button>
                        ) : (
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                            <p className="text-sm font-black text-emerald-700">
                              {isTa ? "இறுதி விடை" : "Final Answer"}: {currentItem.final_answer}
                            </p>
                            <button
                              type="button"
                              onClick={() => markSumComplete(selectedKey)}
                              className="rounded-lg bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-xs font-extrabold text-white"
                            >
                              {isTa ? "எடுத்துக்காட்டு முடிந்தது ✓" : "Mark Example Complete ✓"}
                            </button>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="rounded-2xl bg-white border border-[#E5DEC9] p-4 text-sm font-bold text-slate-700 space-y-2">
                        <p>Hint: {currentItem.hint}</p>
                        {currentItem.solution && (
                          <p className="text-emerald-700">Solution: {currentItem.solution}</p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* TOPIC 6: EXERCISES (Retry-Until-Correct MCQ) */}
                {activeTopic === "exercises" && exerciseData && (
                  <div className="rounded-3xl border-2 border-[#E5DEC9] bg-white p-6 sm:p-8 shadow-sm space-y-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#C85A27]">
                        {isTa ? "6. பயிற்சிக் கணக்கு" : "6. Practice Exercise"}
                      </span>
                      {exerciseData.hint && (
                        <button
                          type="button"
                          onClick={() => setShowHint((h) => !h)}
                          className="text-xs font-extrabold text-[#141D3D] underline"
                        >
                          {showHint
                            ? isTa
                              ? "குறிப்பை மறை"
                              : "Hide Hint"
                            : isTa
                            ? "குறிப்பு வேண்டுமா?"
                            : "Need a Hint?"}
                        </button>
                      )}
                    </div>

                    <p className="text-base font-black text-[#141D3D]">{exerciseData.problem}</p>

                    {showHint && exerciseData.hint && (
                      <div className="rounded-xl bg-[#FFE596]/50 border border-[#F5C64F] p-3 text-xs font-bold text-[#141D3D]">
                        Hint: {exerciseData.hint}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {exerciseData.options?.map((opt, oIdx) => {
                        const isWrong = exWrongIndices.includes(oIdx);
                        const isRight = exDone && oIdx === exerciseData.correct;
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={exDone || isWrong}
                            onClick={() => {
                              if (exDone || isWrong) return;
                              if (oIdx === exerciseData.correct) {
                                setExDone(true);
                                if (!isExample) {
                                  markSumComplete(selectedKey);
                                }
                              } else {
                                setExWrongIndices((prev) => [...prev, oIdx]);
                                setExShakeIdx(oIdx);
                                setTimeout(() => setExShakeIdx(null), 450);
                              }
                            }}
                            className={`rounded-xl border-2 p-4 text-left text-sm font-bold transition ${
                              isRight
                                ? "bg-emerald-50 border-emerald-500 text-emerald-900"
                                : isWrong
                                ? "bg-rose-50 border-rose-500 text-rose-900 opacity-80"
                                : "bg-white border-[#E5DEC9] hover:bg-[#FFFDF5]"
                            } ${exShakeIdx === oIdx ? "animate-shake" : ""}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {exWrongIndices.length > 0 && !exDone && (
                      <p className="text-xs font-bold text-rose-700">
                        {isTa
                          ? "அடடா! சரியான பதில் இல்லை — மீண்டும் முயற்சி செய்யுங்கள்!"
                          : "Oops! Not quite right—try again!"}
                      </p>
                    )}

                    {exDone && (
                      <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 text-sm font-bold text-emerald-900">
                        {isTa ? "அருமை!" : "Awesome!"} {exerciseData.solution}
                      </div>
                    )}
                  </div>
                )}

                {/* TOPIC 7: SUM DRILL */}
                {activeTopic === "drill" && (
                  <div className="rounded-3xl border-2 border-[#E5DEC9] bg-white p-6 sm:p-8 shadow-sm space-y-5">
                    <div className="flex items-center gap-2 text-[#C85A27]">
                      <AlertTriangle className="h-5 w-5" />
                      <span className="text-xs font-extrabold uppercase tracking-wider">
                        {isTa ? "7. தவறு திருத்தம் — பிழையைக் கண்டறிக!" : "7. Sum Drill — Spot the Mistake!"}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#141D3D]">{drill.title}</h3>
                    <p className="text-sm font-bold text-slate-700">{drill.problem}</p>
                    <div className="space-y-2.5">
                      {drill.steps?.map((st, sIdx) => {
                        const isPicked = drillChoice === sIdx;
                        return (
                          <button
                            key={sIdx}
                            type="button"
                            onClick={() => {
                              setDrillChoice(sIdx);
                              setDrillDone(st.is_mistake);
                            }}
                            className={`w-full rounded-xl border-2 p-3.5 text-left text-sm font-bold transition ${
                              isPicked
                                ? st.is_mistake
                                  ? "bg-emerald-50 border-emerald-500 text-emerald-900"
                                  : "bg-rose-50 border-rose-500 text-rose-900 animate-shake"
                                : "bg-[#FFFDF5] border-[#E5DEC9] hover:bg-[#FFE596]/40"
                            }`}
                          >
                            {st.step}
                          </button>
                        );
                      })}
                    </div>
                    {drillDone && (
                      <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 text-sm font-bold text-emerald-900 space-y-1">
                        <p>{drill.explanation}</p>
                        <p className="text-emerald-700">{drill.correct_step}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* TOPIC 8: REFLECTION */}
                {activeTopic === "reflection" && (
                  <form
                    onSubmit={handleSaveReflection}
                    className="rounded-3xl border-2 border-[#E5DEC9] bg-white p-6 sm:p-8 shadow-sm space-y-5"
                  >
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#C85A27]">
                      {isTa ? "8. சுய மதிப்பீடு" : "8. Sum Reflection"}
                    </span>
                    {reflection && (
                      <div className="rounded-2xl bg-[#FFE596]/45 border border-[#F5C64F] p-4 space-y-1.5">
                        <p className="text-xs font-extrabold text-[#141D3D]">
                          {reflection.prompt}
                        </p>
                        <p className="text-sm font-black text-[#C85A27]">
                          {isTa ? "முக்கியப் பாடம்" : "Key Takeaway"}: {reflection.key_lesson}
                        </p>
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-extrabold text-[#141D3D] mb-2">
                        {isTa
                          ? "இந்தக் கணக்கில் உங்கள் நம்பிக்கை நிலை?"
                          : `How confident do you feel about ${problemTitle}?`}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {["Confused", "Getting There", "Pretty Good", "Mastered It!"].map(
                          (lvl) => (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => setConfidence(lvl)}
                              className={`rounded-xl border-2 px-4 py-2 text-xs font-extrabold transition ${
                                confidence === lvl
                                  ? "bg-[#141D3D] text-white border-[#141D3D]"
                                  : "bg-[#FFFDF5] text-[#141D3D] border-[#E5DEC9]"
                              }`}
                            >
                              {lvl}
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-extrabold text-[#141D3D] mb-2">
                        Where did you struggle (if anywhere)?
                      </label>
                      <select
                        value={struggleReason}
                        onChange={(e) => setStruggleReason(e.target.value)}
                        className="w-full rounded-xl border-2 border-[#E5DEC9] bg-[#FFFDF5] px-4 py-2.5 text-sm font-bold text-[#141D3D]"
                      >
                        <option>Nothing — I nailed it!</option>
                        <option>Remembering the formula</option>
                        <option>Understanding the symbols</option>
                        <option>Calculation / sign mistake</option>
                        <option>Understanding what the question asked</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-extrabold text-[#141D3D] mb-2">
                        One takeaway note for your future self:
                      </label>
                      <textarea
                        rows={2}
                        value={takeaway}
                        onChange={(e) => setTakeaway(e.target.value)}
                        placeholder="e.g., Always check brackets before simplifying!"
                        className="w-full rounded-xl border-2 border-[#E5DEC9] bg-[#FFFDF5] px-4 py-2.5 text-sm font-semibold text-[#141D3D]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="rounded-lg bg-[#C85A27] hover:bg-[#b24d1f] px-6 py-3 text-sm font-extrabold text-white shadow"
                    >
                      {isTa ? "சுய மதிப்பீட்டைச் சேமி" : "Save Reflection"}
                    </button>

                    {reflectionSaved && (
                      <div className="rounded-xl bg-emerald-50 border border-emerald-300 p-3 text-sm font-bold text-emerald-900">
                        {isTa
                          ? "சுய மதிப்பீடு சேமிக்கப்பட்டது! நன்றாகப் படிக்கிறீர்கள்."
                          : "Reflection saved! Great job thinking about how you learn."}
                      </div>
                    )}
                  </form>
                )}
              </>
            ) : (
              <div className="rounded-2xl border-2 border-[#E5DEC9] bg-white p-8 text-center font-bold text-slate-500">
                Select an Example or Exercise from the left menu to begin!
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
