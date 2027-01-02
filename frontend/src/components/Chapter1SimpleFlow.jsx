import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Eye,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { FormulaPlayground } from "./FormulaPlayground";
import {
  CHAPTER1_PREREQUISITES,
  Chapter1Prerequisites,
} from "./Chapter1Prerequisites";
import {
  BITE_SIZED_TASKS,
  BiteSizedQuestion,
  splitProblemParts,
} from "./BiteSizedQuestion";
import {
  CHAPTER1_REFLECTIONS,
  Chapter1Reflection,
} from "./Chapter1Reflection";
import { CHAPTER1_EXERCISE_STEPS } from "../data/chapter1ExerciseSteps";

const CH1_TOPICS = [
  {
    id: "1.1",
    title_en: "1.1 Cartesian Product",
    title_ta: "1.1 கார்டீசியன் பெருக்கல்",
    exampleIndices: [0, 1, 2],
    exerciseIndices: [0, 1, 2, 3, 4, 5, 6],
  },
  {
    id: "1.2",
    title_en: "1.2 Relations",
    title_ta: "1.2 உறவுகள்",
    exampleIndices: [3, 4],
    exerciseIndices: [7, 8, 9, 10, 11],
  },
  {
    id: "1.3",
    title_en: "1.3 Functions",
    title_ta: "1.3 சார்புகள்",
    exampleIndices: [5, 6, 7, 8, 9, 10],
    exerciseIndices: [12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
  },
  {
    id: "1.4",
    title_en: "1.4 Types of Functions",
    title_ta: "1.4 சார்புகளின் வகைகள்",
    exampleIndices: [11, 12, 13, 14, 15, 16, 17],
    exerciseIndices: [22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33],
  },
  {
    id: "1.5",
    title_en: "1.5 Composition of Functions",
    title_ta: "1.5 சார்புகளின் சேர்ப்பு",
    exampleIndices: [18, 19, 20, 21, 22, 23],
    exerciseIndices: [34, 35, 36, 37, 38, 39, 40, 41, 42, 43],
  },
];

export function Chapter1SimpleFlow({
  journey,
  examples,
  exercises,
  completedSums,
  onMarkComplete,
  isTa,
  lang = "en",
}) {
  const isTg = lang === "tg";
  const [searchParams, setSearchParams] = useSearchParams();

  const findTopicForKey = (key) => {
    const [k, raw] = (key || "").split("-");
    const n = Number(raw);
    const found = CH1_TOPICS.find((t) =>
      k === "example" ? t.exampleIndices.includes(n) : t.exerciseIndices.includes(n)
    );
    return found ? found.id : "1.1";
  };

  const initialSum = searchParams.get("sum") || "example-0";
  const initialTopic = searchParams.get("topic") || findTopicForKey(initialSum);
  const rawStep = searchParams.get("step");
  const initialStep =
    rawStep !== null && !Number.isNaN(Number(rawStep))
      ? Number(rawStep)
      : CHAPTER1_PREREQUISITES[initialSum]
      ? 0
      : 1;

  const [openTopic, setOpenTopic] = useState(initialTopic);
  const [selectedKey, setSelectedKey] = useState(initialSum);
  const [stepNum, setStepNumState] = useState(initialStep); // 0: Prerequisites, 1: See Question, 2: Watch Steps, 3: You Try, 4: Reflection
  const [revealedSteps, setRevealedSteps] = useState(1);
  const [wrongIndices, setWrongIndices] = useState([]);
  const [shakeIdx, setShakeIdx] = useState(null);
  const [tryDone, setTryDone] = useState(false);
  const [showHelpers, setShowHelpers] = useState(false);
  const [showStep2Hint, setShowStep2Hint] = useState(false);

  const syncUrl = (nextTopic, nextSum, nextStep) => {
    setSearchParams(
      { topic: nextTopic, sum: nextSum, step: String(nextStep) },
      { replace: true }
    );
  };

  // Ensure initial URL has topic/sum/step so browser Back from /symbols returns here
  useEffect(() => {
    if (!searchParams.get("sum") || !searchParams.get("topic")) {
      syncUrl(openTopic, selectedKey, stepNum);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setStepNum = (nextStep) => {
    setStepNumState(nextStep);
    syncUrl(openTopic, selectedKey, nextStep);
  };

  const [kind, rawIdx] = selectedKey.split("-");
  const idx = Number(rawIdx) || 0;
  const isExample = kind === "example";
  const currentItem = isExample ? examples[idx] : exercises[idx];
  const hasPrerequisites = Boolean(CHAPTER1_PREREQUISITES[selectedKey]);
  const hasReflection = Boolean(CHAPTER1_REFLECTIONS[selectedKey]);

  const selectProblem = (key) => {
    const nextTopic = findTopicForKey(key);
    const nextStep = CHAPTER1_PREREQUISITES[key] ? 0 : 1;
    setOpenTopic(nextTopic);
    setSelectedKey(key);
    setStepNumState(nextStep);
    syncUrl(nextTopic, key, nextStep);
    setRevealedSteps(1);
    setWrongIndices([]);
    setShakeIdx(null);
    setTryDone(false);
    setShowHelpers(false);
    setShowStep2Hint(false);
  };

  const totalProblems = examples.length + exercises.length;
  const problemTitle = currentItem
    ? isTa
      ? currentItem.sum_title_ta ||
        (isExample ? `எடுத்துக்காட்டு 1.${idx + 1}` : `பயிற்சி 1.${idx + 1}`)
      : currentItem.sum_title ||
        (isExample ? `Example 1.${idx + 1}` : `Exercise 1.${idx + 1}`)
    : "";

  const baseConcept = currentItem?.concept || {};
  const conceptTa = currentItem?.concept_ta || {};
  const conceptTg = currentItem?.concept_tg || {};
  const concept = isTa
    ? {
        ...baseConcept,
        simple_english: conceptTa.simple_english || baseConcept.simple_english,
        real_life_example: conceptTa.real_life_example || baseConcept.real_life_example,
      }
    : isTg
    ? {
        ...baseConcept,
        simple_english: conceptTg.simple_english || baseConcept.simple_english,
        real_life_example: conceptTg.real_life_example || baseConcept.real_life_example,
      }
    : baseConcept;

  const baseFormula = currentItem?.formula_mastery || {};
  const formulaTa = currentItem?.formula_ta || {};
  const formula = isTa
    ? { ...baseFormula, formula_title: formulaTa.formula_title || baseFormula.formula_title }
    : baseFormula;

  const symbols =
    isTa && currentItem?.symbols_ta?.length
      ? currentItem.symbols_ta
      : currentItem?.symbols || [];

  const problemText = isTa
    ? currentItem?.problem_ta || currentItem?.problem
    : currentItem?.problem;
  const exStepPack = !isExample ? CHAPTER1_EXERCISE_STEPS[selectedKey] : null;
  const rawStepsList = isTa
    ? currentItem?.steps_ta || currentItem?.steps || []
    : isTg
    ? currentItem?.steps_tg || currentItem?.steps || []
    : currentItem?.steps || [];
  const stepsList =
    rawStepsList.length > 0
      ? rawStepsList
      : exStepPack
      ? isTa
        ? exStepPack.steps_ta
        : isTg
        ? exStepPack.steps_tg
        : exStepPack.steps_en
      : [];
  const finalAnswerText =
    (isTa
      ? currentItem?.final_answer_ta || currentItem?.final_answer
      : isTg
      ? currentItem?.final_answer_tg || currentItem?.final_answer
      : currentItem?.final_answer) ||
    (exStepPack
      ? isTa
        ? exStepPack.final_ta
        : isTg
        ? exStepPack.final_tg
        : exStepPack.final_en
      : "");
  const hintText = isTa
    ? currentItem?.hint_ta || currentItem?.hint
    : isTg
    ? currentItem?.hint_tg || currentItem?.hint
    : currentItem?.hint;
  const solutionText = isTa
    ? currentItem?.solution_ta || currentItem?.solution
    : isTg
    ? currentItem?.solution_tg || currentItem?.solution
    : currentItem?.solution;

  const rawTryData = isExample ? currentItem?.exercise : currentItem;
  const tryData = rawTryData
    ? {
        ...rawTryData,
        problem: isTa ? rawTryData.problem_ta || rawTryData.problem : rawTryData.problem,
        solution: isTa ? rawTryData.solution_ta || rawTryData.solution : rawTryData.solution,
      }
    : null;

  const stepLabels = [
    ...(hasPrerequisites
      ? [
          {
            num: 0,
            en: "0. Prerequisites",
            ta: "0. அடிப்படைகள்",
            tg: "0. Basics Paarunga",
          },
        ]
      : []),
    {
      num: 1,
      en: "1. See Question & Formula",
      ta: "1. கேள்வி & சூத்திரம்",
      tg: "1. Question & Formula Paarunga",
    },
    {
      num: 2,
      en: "2. Watch Step-by-Step",
      ta: "2. படிப்படியான தீர்வு",
      tg: "2. Step-by-Step Paarunga",
    },
    {
      num: 3,
      en: "3. You Try Similar Sum",
      ta: "3. நீங்களே முயற்சி செய்யுங்கள்",
      tg: "3. Neenga Try Pannunga",
    },
    ...(hasReflection
      ? [
          {
            num: 4,
            en: "4. Reflection",
            ta: "4. சுய மதிப்பீடு",
            tg: "4. Reflection Check",
          },
        ]
      : []),
  ];

  return (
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

      {/* Split Layout: 5 Topic Lessons Sidebar + Simple 3-Step Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT SIDEBAR: 5 Topic Lessons */}
        <aside className="lg:col-span-4 xl:col-span-3 rounded-2xl border-2 border-[#E5DEC9] bg-white shadow-sm overflow-hidden">
          <div className="bg-[#141D3D] text-white px-4 py-3.5 border-b-4 border-[#C85A27]">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FFD66B]">
              {isTa ? "பாடப் பிரிவுகள் (5 தலைப்புகள்)" : "5 Simple Topic Lessons"}
            </p>
            <p className="text-sm font-black truncate">
              {isTa ? journey.title_ta || journey.title_en : journey.title_en}
            </p>
          </div>

          <div className="divide-y divide-[#E5DEC9]">
            {CH1_TOPICS.map((topic) => {
              const isOpen = openTopic === topic.id;
              return (
                <div key={topic.id}>
                  <button
                    type="button"
                    onClick={() => {
                      const next = isOpen ? "" : topic.id;
                      setOpenTopic(next);
                      if (next) syncUrl(next, selectedKey, stepNum);
                    }}
                    className="w-full flex items-center justify-between px-4 py-3 bg-[#FFFDF5] hover:bg-[#FFE596]/40 text-left transition"
                  >
                    <span className="flex items-center gap-2 text-xs sm:text-sm font-black text-[#141D3D]">
                      {isOpen ? (
                        <ChevronDown className="h-4 w-4 text-[#C85A27] shrink-0" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-[#C85A27] shrink-0" />
                      )}
                      <span>{isTa ? topic.title_ta : topic.title_en}</span>
                    </span>
                    <span className="rounded-full bg-[#FFD66B] px-2 py-0.5 text-[10px] font-extrabold text-[#141D3D]">
                      {topic.exampleIndices.length + topic.exerciseIndices.length}
                    </span>
                  </button>

                  {isOpen && (
                    <ul className="divide-y divide-slate-100 bg-white">
                      {topic.exampleIndices.map((exIdx) => {
                        const ex = examples[exIdx];
                        if (!ex) return null;
                        const key = `example-${exIdx}`;
                        const isActive = selectedKey === key;
                        const isDone = completedSums.includes(key);
                        const label = isTa
                          ? `எடுத்துக்காட்டு 1.${exIdx + 1}`
                          : `Example 1.${exIdx + 1}`;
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
                                <span className="rounded bg-amber-100 text-[#141D3D] px-1.5 py-0.5 text-[10px] font-black mr-1.5">
                                  {isTa ? "உதா" : "Ex"}
                                </span>
                                {label}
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

                      {topic.exerciseIndices.map((qIdx) => {
                        const q = exercises[qIdx];
                        if (!q) return null;
                        const key = `exercise-${qIdx}`;
                        const isActive = selectedKey === key;
                        const isDone = completedSums.includes(key);
                        const rawShort = q.sum_title
                          ? q.sum_title.split(":")[0]
                          : `Exercise 1.${qIdx + 1}`;
                        const shortLabel = isTa
                          ? rawShort.replace("Exercise", "பயிற்சி").replace("Q", "வினா ")
                          : rawShort;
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
                                <span className="rounded bg-slate-100 text-[#141D3D] px-1.5 py-0.5 text-[10px] font-black mr-1.5">
                                  {isTa ? "பயிற்சி" : "Try"}
                                </span>
                                {shortLabel}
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
              );
            })}
          </div>
        </aside>

        {/* RIGHT WORKSPACE: Simple 3-Step Flow */}
        <section className="lg:col-span-8 xl:col-span-9 space-y-5">
          {currentItem && (
            <>
              {/* Header + 3-Step Bar */}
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
                      {problemTitle}
                    </h2>
                  </div>
                  {completedSums.includes(selectedKey) && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-xs font-extrabold text-white">
                      <CheckCircle2 className="h-4 w-4" />
                      {isTa ? "தேர்ச்சி" : "Mastered"}
                    </span>
                  )}
                </div>

                {/* Simple Steps */}
                <div
                  className={`grid grid-cols-1 ${
                    stepLabels.length >= 5
                      ? "sm:grid-cols-5"
                      : stepLabels.length === 4
                      ? "sm:grid-cols-4"
                      : "sm:grid-cols-3"
                  } gap-2`}
                >
                  {stepLabels.map((st) => {
                    const isActive = stepNum === st.num;
                    return (
                      <button
                        key={st.num}
                        type="button"
                        onClick={() => setStepNum(st.num)}
                        className={`rounded-xl px-3.5 py-2.5 text-left text-xs font-extrabold transition ${
                          isActive
                            ? "bg-[#C85A27] text-white shadow"
                            : "bg-white/10 text-emerald-200 hover:bg-white/20"
                        }`}
                      >
                        {isTa ? st.ta : isTg ? st.tg : st.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* STEP 0: PREREQUISITES (Read + Easy Questions) */}
              {stepNum === 0 && hasPrerequisites && (
                <Chapter1Prerequisites
                  key={selectedKey}
                  prereqKey={selectedKey}
                  lang={lang}
                  isTa={isTa}
                  onCompletePrerequisites={() => setStepNum(1)}
                />
              )}

              {/* STEP 1: SEE QUESTION & SOLVE IN SMALL PARTS */}
              {stepNum === 1 && (
                <div className="rounded-3xl border-2 border-[#E5DEC9] bg-white p-6 sm:p-8 shadow-sm space-y-5">
                  <div className="flex items-center gap-2 text-[#C85A27]">
                    <BookOpen className="h-5 w-5" />
                    <span className="text-xs font-extrabold uppercase tracking-wider">
                      {isTa
                        ? "படி 1: கேள்வியைப் பிரித்து எளிதாகத் தீர்க்கவும்"
                        : isTg
                        ? "Step 1: Question-a Small Parts-aa Paarpom"
                        : "Step 1: Read & Break Into Small Parts"}
                    </span>
                  </div>

                  {/* Clean split question lines instead of one dense paragraph */}
                  <div className="rounded-2xl bg-[#FFFDF5] border-2 border-[#F5C64F] p-5 space-y-2 text-sm sm:text-base font-black text-[#141D3D] leading-relaxed">
                    {splitProblemParts(problemText).map((part, pIdx) => (
                      <p key={pIdx}>{part}</p>
                    ))}
                  </div>

                  {/* Bite-sized interactive MCQ / Fill-up / Match breakdown */}
                  {BITE_SIZED_TASKS[selectedKey] && (
                    <BiteSizedQuestion
                      key={selectedKey}
                      problemKey={selectedKey}
                      lang={lang}
                      isTa={isTa}
                      onAllDone={() => setStepNum(2)}
                    />
                  )}

                  {/* Collapsible Formula, Idea & Symbols so the screen stays calm */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowHelpers((v) => !v)}
                      className="inline-flex items-center gap-2 rounded-xl border-2 border-[#E5DEC9] bg-[#FFFDF5] hover:bg-[#FFE596]/40 px-4 py-2 text-xs font-extrabold text-[#141D3D] transition"
                    >
                      <Lightbulb className="h-4 w-4 text-[#C85A27]" />
                      <span>
                        {showHelpers
                          ? isTa
                            ? "விளக்கம் & சூத்திரத்தை மறை"
                            : isTg
                            ? "Explanation & Formula Hide Pannunga"
                            : "Hide Formula & Simple Idea"
                          : isTa
                          ? "உதவி வேண்டுமா? விளக்கம் & சூத்திரம் பார்"
                          : isTg
                          ? "Help Venuma? Simple Explanation & Formula Paarunga"
                          : "Need Help? Show Simple Idea & Formula"}
                      </span>
                    </button>

                    {showHelpers && (
                      <div className="mt-4 space-y-4">
                        {(concept.simple_english || concept.real_life_example) && (
                          <div className="rounded-2xl bg-[#FFE596]/40 border border-[#F5C64F] p-4 flex items-start gap-3">
                            <Lightbulb className="h-5 w-5 text-[#C85A27] shrink-0 mt-0.5" />
                            <div className="space-y-1 text-sm">
                              <p className="font-black text-[#141D3D]">
                                {isTa
                                  ? "எளிய விளக்கம்:"
                                  : isTg
                                  ? "Simple Tanglish Explanation:"
                                  : "Simple Idea:"}
                              </p>
                              <p className="font-semibold text-slate-700">
                                {concept.simple_english}
                              </p>
                              {concept.real_life_example && (
                                <p className="text-xs font-bold text-[#C85A27]">
                                  {concept.real_life_example}
                                </p>
                              )}
                            </div>
                          </div>
                        )}

                        {formula.formula && (
                          <div className="rounded-2xl bg-[#141D3D] text-white p-4 text-center space-y-1">
                            <p className="text-[11px] font-extrabold uppercase text-[#FFD66B]">
                              {formula.formula_title || (isTa ? "முக்கிய சூத்திரம்" : "Key Formula")}
                            </p>
                            <p className="font-mono text-lg font-black">{formula.formula}</p>
                          </div>
                        )}

                        {symbols.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {symbols.map((sym, i) => (
                              <span
                                key={i}
                                className="rounded-xl bg-[#FFFDF5] border border-[#E5DEC9] px-3 py-1.5 text-xs font-bold text-[#141D3D]"
                              >
                                <span className="font-mono font-black text-[#C85A27] mr-1.5">
                                  {sym.symbol}
                                </span>
                                = {sym.meaning}
                              </span>
                            ))}
                          </div>
                        )}

                        <FormulaPlayground
                          chapterNumber={1}
                          formulaText={formula.formula || ""}
                          isTa={isTa}
                        />
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setStepNum(2)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C85A27] hover:bg-[#b24d1f] px-6 py-3 text-sm font-extrabold text-white shadow transition"
                  >
                    <span>
                      {isTa ? "அடுத்து: படிப்படியான தீர்வைப் பார்" : "Next: Watch Step-by-Step"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}

              {/* STEP 2: WATCH STEP-BY-STEP */}
              {stepNum === 2 && (
                <div className="rounded-3xl border-2 border-[#F5C64F] bg-[#FFE596]/30 p-6 sm:p-8 shadow-sm space-y-5">
                  <div className="flex items-center gap-2 text-[#C85A27]">
                    <Eye className="h-5 w-5" />
                    <span className="text-xs font-extrabold uppercase tracking-wider">
                      {isTa
                        ? "படி 2: ஒரு நேரத்தில் ஒரு படியாகப் பாருங்கள்"
                        : "Step 2: Watch One Step at a Time"}
                    </span>
                  </div>

                  <div className="rounded-2xl bg-white border border-[#E5DEC9] p-4 space-y-1.5 text-sm font-bold text-slate-800">
                    {splitProblemParts(problemText).map((part, pIdx) => (
                      <p key={pIdx}>{part}</p>
                    ))}
                  </div>

                  {hintText && (
                    <div>
                      <button
                        type="button"
                        onClick={() => setShowStep2Hint((v) => !v)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DEC9] bg-white hover:bg-[#FFFDF5] px-3.5 py-2 text-xs font-extrabold text-[#141D3D] transition"
                      >
                        <Lightbulb className="h-3.5 w-3.5 text-[#C85A27]" />
                        <span>
                          {showStep2Hint
                            ? isTa
                              ? "குறிப்பை மறை"
                              : isTg
                              ? "Hint Hide Pannu"
                              : "Hide Hint"
                            : isTa
                            ? "குறிப்பு வேண்டுமா?"
                            : isTg
                            ? "Need a Hint?"
                            : "Need a Hint?"}
                        </span>
                      </button>
                      {showStep2Hint && (
                        <div className="mt-2 rounded-2xl bg-white border-2 border-[#E5DEC9] p-4 text-sm font-bold text-[#141D3D]">
                          <span className="text-[#C85A27] font-black">
                            {isTa ? "குறிப்பு:" : "Hint:"}{" "}
                          </span>
                          {hintText}
                        </div>
                      )}
                    </div>
                  )}

                  {stepsList.length > 0 ? (
                    <>
                      <div className="space-y-2.5">
                        {stepsList.slice(0, revealedSteps).map((st, sIdx) => (
                          <div
                            key={sIdx}
                            className="rounded-xl bg-white border-2 border-[#E5DEC9] p-4 text-sm font-bold text-[#141D3D]"
                          >
                            {st}
                          </div>
                        ))}
                      </div>
                      {revealedSteps < stepsList.length ? (
                        <button
                          type="button"
                          onClick={() => setRevealedSteps((n) => n + 1)}
                          className="rounded-xl bg-[#141D3D] hover:bg-[#1e2a54] px-5 py-2.5 text-xs font-extrabold text-white"
                        >
                          {isTa
                            ? "அடுத்த படி காட்டு"
                            : isTg
                            ? "Next Step Kaattu"
                            : "Reveal Next Step"}{" "}
                          ({revealedSteps}/{stepsList.length})
                        </button>
                      ) : (
                        <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 text-sm font-black text-emerald-900">
                          {isTa ? "இறுதி விடை:" : "Final Answer:"} {finalAnswerText}
                        </div>
                      )}
                    </>
                  ) : (
                    solutionText && (
                      <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 text-sm font-bold text-emerald-900">
                        {solutionText}
                      </div>
                    )
                  )}

                  <button
                    type="button"
                    onClick={() => setStepNum(3)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C85A27] hover:bg-[#b24d1f] px-6 py-3 text-sm font-extrabold text-white shadow transition"
                  >
                    <span>
                      {isTa ? "அடுத்து: நீங்களே முயற்சி செய்யுங்கள்" : "Next: You Try Similar Sum"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}

              {/* STEP 3: YOU TRY A SIMILAR SUM */}
              {stepNum === 3 && tryData && (
                <div className="rounded-3xl border-2 border-[#E5DEC9] bg-white p-6 sm:p-8 shadow-sm space-y-5">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#C85A27]">
                    {isTa
                      ? "படி 3: நீங்களே முயற்சி செய்யுங்கள்"
                      : "Step 3: Your Turn — Try It Yourself!"}
                  </span>

                  <p className="text-base font-black text-[#141D3D]">{tryData.problem}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {tryData.options?.map((opt, oIdx) => {
                      const isWrong = wrongIndices.includes(oIdx);
                      const isRight = tryDone && oIdx === tryData.correct;
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={tryDone || isWrong}
                          onClick={() => {
                            if (tryDone || isWrong) return;
                            if (oIdx === tryData.correct) {
                              setTryDone(true);
                              onMarkComplete(selectedKey);
                            } else {
                              setWrongIndices((prev) => [...prev, oIdx]);
                              setShakeIdx(oIdx);
                              setTimeout(() => setShakeIdx(null), 450);
                            }
                          }}
                          className={`rounded-xl border-2 p-4 text-left text-sm font-bold transition ${
                            isRight
                              ? "bg-emerald-50 border-emerald-500 text-emerald-900"
                              : isWrong
                              ? "bg-rose-50 border-rose-500 text-rose-900 opacity-80"
                              : "bg-white border-[#E5DEC9] hover:bg-[#FFFDF5]"
                          } ${shakeIdx === oIdx ? "animate-shake" : ""}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {wrongIndices.length > 0 && !tryDone && (
                    <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 space-y-1">
                      <p className="text-xs font-black text-rose-800">
                        {isTa
                          ? "அடடா! அந்தத் தேர்வு சரியல்ல — ஏன் எனப் பாருங்கள்:"
                          : isTg
                          ? "Ayyo! Andha choice correct illa — Hint paarunga:"
                          : "Not quite! Here is why to re-check:"}
                      </p>
                      <p className="text-xs font-semibold text-rose-700">
                        {hintText ||
                          concept.simple_english ||
                          (isTa
                            ? "படிப்படியான தீர்வில் உள்ள விதியைப் பயன்படுத்தி மீண்டும் முயற்சி செய்யுங்கள்!"
                            : isTg
                            ? "Step 2-la irukura steps-a paathu marubadiyum try pannunga!"
                            : "Re-check the formula and steps from Step 2, then try another option!")}
                      </p>
                    </div>
                  )}

                  {tryDone && (
                    <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 space-y-2 text-sm font-bold text-emerald-900">
                      <p className="font-black">
                        {isTa
                          ? "அருமை! விரிவான விளக்கம்:"
                          : isTg
                          ? "Super! Detailed Explanation:"
                          : "Awesome! Detailed Explanation:"}
                      </p>
                      <p className="font-semibold">{tryData.solution}</p>
                      {currentItem.reflection?.key_lesson && (
                        <p className="text-xs text-emerald-800">
                          {isTa ? "நினைவில் கொள்ள:" : isTg ? "Remember:" : "Remember:"}{" "}
                          {currentItem.reflection.key_lesson}
                        </p>
                      )}
                      {hasReflection && (
                        <button
                          type="button"
                          onClick={() => setStepNum(4)}
                          className="mt-2 inline-flex items-center gap-2 rounded-xl bg-[#C85A27] hover:bg-[#b24d1f] px-5 py-2.5 text-xs font-extrabold text-white shadow transition"
                        >
                          <span>
                            {isTa
                              ? "அடுத்து: சுய மதிப்பீடு (Reflection) →"
                              : isTg
                              ? "Next: Reflection Check Pannunga →"
                              : "Next: Reflection Check →"}
                          </span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* STEP 4: REFLECTION CHECK */}
              {stepNum === 4 && hasReflection && (
                <Chapter1Reflection
                  key={selectedKey}
                  problemKey={selectedKey}
                  lang={lang}
                  isTa={isTa}
                  onDone={() => onMarkComplete(selectedKey)}
                />
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
