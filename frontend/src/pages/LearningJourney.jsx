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
import { SumWarmUpQueue } from "../components/SumWarmUpQueue";
import { useLanguage } from "../context/LanguageContext";
import { apiRequest } from "../services/api";

const STAGE_LABELS = [
  { num: 1, title_en: "Concept", title_ta: "கருத்து" },
  { num: 2, title_en: "Symbols", title_ta: "குறியீடுகள்" },
  { num: 3, title_en: "Formula Mastery", title_ta: "சூத்திரத் தேர்ச்சி" },
  { num: 4, title_en: "Warm-up", title_ta: "அடிப்படை பயிற்சி" },
  { num: 5, title_en: "Examples", title_ta: "எடுத்துக்காட்டுகள்" },
  { num: 6, title_en: "Exercises", title_ta: "பயிற்சிக் கணக்குகள்" },
  { num: 7, title_en: "Sum Drill", title_ta: "தவறு திருத்தம்" },
  { num: 8, title_en: "Reflection", title_ta: "சுய மதிப்பீடு" },
];

const JOURNEY_TA_FALLBACKS = {
  1: {
    concept: "உறவுகள் என்பது இரு கணங்களில் உள்ள உறுப்புகளை இணைப்பதாகும். சார்பு (Function) என்பது ஒவ்வொரு உள்ளீட்டிற்கும் ஒரே ஒரு வெளியீட்டை மட்டும் தரும் சிறப்பு உறவாகும்.",
    example: "உங்கள் வரிசை எண் (Roll No) → உங்கள் பெயர். ஒவ்வொரு எண்ணிற்கும் ஒரே ஒரு மாணவர் மட்டுமே இருப்பார்!",
  },
  2: {
    concept: "தொடர்வரிசை என்பது ஒரு குறிப்பிட்ட விதியைப் பின்பற்றி வரும் எண்களின் வரிசையாகும். கூட்டுத் தொடர்வரிசையில் (A.P.) ஒரே எண்ணைக் கூட்டுவோம்; பெருக்குத் தொடர்வரிசையில் (G.P.) ஒரே எண்ணால் பெருக்குவோம்.",
    example: "தினமும் ₹10, ₹20, ₹30 எனச் சேமிப்பது கூட்டுத் தொடர்வரிசை (d = 10) ஆகும்!",
  },
  3: {
    concept: "இயற்கணிதத்தில் x, y போன்ற எழுத்துக்கள் தெரியாத எண்களைக் குறிக்கின்றன. இருபடிச் சமன்பாட்டின் (ax² + bx + c = 0) மிக உயர்ந்த அடுக்கு 2 ஆகும்; இதற்கு இரண்டு மூலங்கள் (Roots) உண்டு.",
    example: "ஒரு பந்தை மேலே எறியும்போது அது செல்லும் வளைவுப் பாதை இருபடிச் சமன்பாட்டைப் போன்றது!",
  },
  4: {
    concept: "ஒரே வடிவமும் சமமான கோணங்களும் கொண்ட முக்கோணங்கள் வடிவொத்த முக்கோணங்கள் எனப்படும். தொடுகோடு (Tangent) வட்டத்தை ஒரே ஒரு புள்ளியில் மட்டும் செங்குத்தாகத் தொடும்.",
    example: "சிறிய புகைப்படமும் அதன் பெரிய போஸ்டரும் வடிவொத்தவை; சாலையைத் தொடும் சைக்கிள் சக்கரம் ஒரு தொடுகோடு!",
  },
  5: {
    concept: "ஆயத்தொலை வடிவியல் (x, y) புள்ளிகளை வரைபடத்தில் குறிக்க உதவுகிறது. ஒரு நேர்க்கோட்டின் சாய்வு (m) அந்தக் கோடு எவ்வளவு செங்குத்தாக ஏறுகிறது அல்லது இறங்குகிறது என்பதைக் காட்டுகிறது.",
    example: "GPS வரைபடம் உங்கள் இடத்தைக் காட்ட (x, y) ஆயத்தொலைவுகளைப் பயன்படுத்துகிறது!",
  },
  6: {
    concept: "முக்கோணவியல் என்பது செங்கோண முக்கோணத்தின் பக்கங்களுக்கும் கோணங்களுக்கும் இடையேயான தொடர்பைக் கூறுகிறது. உயரமான மரம் அல்லது கட்டிடத்தின் உயரத்தை அளக்க இது உதவுகிறது.",
    example: "கடற்கரையில் இருந்து கலங்கரை விளக்கத்தின் உச்சியைப் பார்ப்பது ஏற்றக்கோணம் ஆகும்!",
  },
  7: {
    concept: "அளவியல் என்பது உருளை, கூம்பு, கோளம் போன்ற 3D வடிவங்களை அளப்பதாகும். புறப்பரப்பளவு வெளிப்புறத்தை மூடத் தேவையான அளவையும், கன அளவு உள்ளே பிடிக்கும் அளவையும் குறிக்கும்.",
    example: "தண்ணீர்த் தொட்டிக்கு வண்ணம் பூசுவது புறப்பரப்பளவு; அதில் தண்ணீர் நிரப்புவது கன அளவு!",
  },
  8: {
    concept: "புள்ளியியல் எண்களின் பரவலைப் புரிந்துகொள்ள உதவுகிறது. நிகழ்தகவு (Probability) ஒரு நிகழ்ச்சி நடப்பதற்கான வாய்ப்பை 0 (நடக்காது) முதல் 1 (நிச்சயம்) வரை அளவிடுகிறது.",
    example: "ஒரு நாணயத்தைச் சுண்டும்போது தலை விழும் வாய்ப்பு 1/2 (50%) ஆகும்!",
  },
};

export function LearningJourney() {
  const { chapterId } = useParams();
  const { lang } = useLanguage();
  const isTa = lang === "ta";

  const [journey, setJourney] = useState(null);
  const [completedStages, setCompletedStages] = useState([]);
  const [completedSums, setCompletedSums] = useState([]);
  const [activeStage, setActiveStage] = useState(1);
  const [loading, setLoading] = useState(true);

  // Sum-by-sum Example / Exercise state
  const [sumTab, setSumTab] = useState("example"); // example | exercise
  const [activeSumKey, setActiveSumKey] = useState(null); // e.g. "example-0"
  const [unlockedSums, setUnlockedSums] = useState([]);

  // Stage 3: Formula Mastery state
  const [formulaFlipped, setFormulaFlipped] = useState(false);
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
  const [exCorrect, setExCorrect] = useState(false);
  const [exAttempts, setExAttempts] = useState(0);
  const [exShowSolution, setExShowSolution] = useState(false);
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
        setCompletedSums(data.completed_sums || []);
        setUnlockedSums(data.completed_sums || []);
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
      const next = stageNum + 1;
      setActiveStage(next);
      if (next === 5) setSumTab("example");
      if (next === 6) setSumTab("exercise");
      setActiveSumKey(null);
    }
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
                  <span>{isTa ? st.title_ta : st.title_en}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* STAGE 1: Learn the Concept */}
        {activeStage === 1 && (
          <section className="rounded-3xl border border-[#E5DEC9] bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2 text-[#C85A27]">
              <BookOpen className="h-5 w-5" />
              <h2 className="text-xl font-black">
                {isTa ? "1. கருத்தைக் கற்றுக்கொள்ளுங்கள்" : "1. Learn the Concept"}
              </h2>
            </div>
            <h3 className="text-lg font-extrabold text-[#141D3D]">
              {isTa ? journey.title_ta || s1.title : s1.title}
            </h3>
            <p className="text-base leading-relaxed font-medium text-slate-700">
              {isTa
                ? JOURNEY_TA_FALLBACKS[journey.chapter_number]?.concept || s1.simple_english
                : s1.simple_english}
            </p>
            {s1.real_life_example && (
              <div className="rounded-2xl bg-[#FFE596]/60 border border-[#F5C64F] p-4 flex items-start gap-3">
                <Lightbulb className="h-5 w-5 text-[#C85A27] shrink-0 mt-0.5" />
                <div className="text-sm font-bold text-[#141D3D]">
                  <span className="uppercase text-xs block text-[#C85A27]">
                    {isTa ? "நிஜ வாழ்க்கை எடுத்துக்காட்டு" : "Real-Life Example"}
                  </span>
                  {isTa
                    ? JOURNEY_TA_FALLBACKS[journey.chapter_number]?.example || s1.real_life_example
                    : s1.real_life_example}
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
              <span>{isTa ? "புரிந்தது! அடுத்து: குறியீடுகள்" : "Got it! Next: Symbols"}</span>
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

            <button
              type="button"
              onClick={() => setFormulaFlipped((f) => !f)}
              className="w-full rounded-2xl bg-[#141D3D] text-white p-6 text-center shadow-sm hover:bg-[#1e2a54] transition"
            >
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#FFD66B]">
                {s3.formula_title} — {formulaFlipped ? "Formula Revealed" : "Tap to Flip & Recall!"}
              </p>
              <p className="mt-2 font-mono text-2xl sm:text-3xl font-black">
                {formulaFlipped ? s3.formula : "? = ? (Tap to Flip)"}
              </p>
            </button>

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

        {/* STAGES 5 & 6: Separated Example Sums & Exercise Sums Tabs with Mandatory Warm-Ups */}
        {(activeStage === 5 || activeStage === 6) && (
          <section className="rounded-3xl border-2 border-[#E5DEC9] bg-white p-6 sm:p-8 shadow-sm space-y-6">
            {/* Two Clear, Distinct Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#E5DEC9] pb-4">
              <div className="inline-flex rounded-xl bg-[#FFFDF5] border-2 border-[#E5DEC9] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setSumTab("example");
                    setActiveSumKey(null);
                  }}
                  className={`rounded-lg px-5 py-2 text-xs sm:text-sm font-extrabold transition ${
                    sumTab === "example"
                      ? "bg-[#C85A27] text-white shadow-sm"
                      : "text-[#141D3D] hover:bg-[#FFE596]"
                  }`}
                >
                  {isTa ? "எடுத்துக்காட்டு கணக்குகள் (Example Sums)" : "Example Sums (Guided)"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSumTab("exercise");
                    setActiveSumKey(null);
                  }}
                  className={`rounded-lg px-5 py-2 text-xs sm:text-sm font-extrabold transition ${
                    sumTab === "exercise"
                      ? "bg-[#141D3D] text-white shadow-sm"
                      : "text-[#141D3D] hover:bg-[#FFE596]"
                  }`}
                >
                  {isTa ? "பயிற்சிக் கணக்குகள் (Exercise Sums)" : "Exercise Sums (Practice)"}
                </button>
              </div>
              <span className="text-xs font-extrabold text-slate-500">
                Complete each sum&apos;s Warm-Up to unlock it!
              </span>
            </div>

            {/* Sum Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(sumTab === "example" ? s5 : s6).map((item, idx) => {
                const sumKey = `${sumTab}-${idx}`;
                const isDone = completedSums.includes(sumKey);
                const isUnlocked = unlockedSums.includes(sumKey);
                const title =
                  item.sum_title ||
                  (sumTab === "example" ? `Example ${idx + 1}: ${item.title}` : `Exercise ${idx + 1}`);
                return (
                  <div
                    key={sumKey}
                    className={`rounded-2xl border-2 p-5 flex items-center justify-between gap-4 transition ${
                      isDone
                        ? "bg-emerald-50/70 border-emerald-300"
                        : "bg-[#FFFDF5] border-[#E5DEC9]"
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                          isDone
                            ? "bg-emerald-600 text-white"
                            : isUnlocked
                            ? "bg-[#FFD66B] text-[#141D3D]"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {isDone ? "Mastered ✓" : isUnlocked ? "Unlocked" : "Warm-Up Needed"}
                      </span>
                      {sumTab === "exercise" && (
                        <span className="ml-2 inline-flex rounded-full bg-[#141D3D] text-[#FFD66B] px-2 py-0.5 text-[10px] font-black">
                          {item.marks || (idx % 2 === 0 ? "2M" : "5M")}
                        </span>
                      )}
                      <h3 className="mt-2 font-black text-[#141D3D] text-sm sm:text-base">
                        {title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveSumKey(sumKey);
                        setRevealedSteps(1);
                        setExChoice(null);
                        setExCorrect(false);
                        setExAttempts(0);
                        setExShowSolution(false);
                        setShowHint(false);
                      }}
                      className="rounded-lg bg-[#C85A27] hover:bg-[#b24d1f] px-4 py-2 text-xs font-extrabold text-white shrink-0"
                    >
                      {isDone ? "Review" : "Start"}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Active Sum: Mandatory Warm-Up OR Unlocked Main Sum */}
            {activeSumKey && activeSumKey.startsWith(sumTab) && (() => {
              const idx = Number(activeSumKey.split("-")[1]);
              const item = (sumTab === "example" ? s5 : s6)[idx];
              if (!item) return null;
              const isUnlocked = unlockedSums.includes(activeSumKey);
              const title =
                item.sum_title ||
                (sumTab === "example" ? `Example ${idx + 1}: ${item.title}` : `Exercise ${idx + 1}`);

              if (!isUnlocked) {
                return (
                  <SumWarmUpQueue
                    key={activeSumKey}
                    warmup={item.warmup || s4}
                    sumTitle={title}
                    onUnlock={() => setUnlockedSums((prev) => [...prev, activeSumKey])}
                  />
                );
              }

              if (sumTab === "example") {
                return (
                  <div className="rounded-2xl bg-[#FFE596]/40 border-2 border-[#F5C64F] p-6 space-y-4">
                    <h3 className="font-black text-[#141D3D] text-lg">{title}</h3>
                    <p className="text-sm font-bold text-slate-800">{item.problem}</p>
                    <div className="space-y-2">
                      {item.steps.slice(0, revealedSteps).map((step, sIdx) => (
                        <div key={sIdx} className="rounded-xl bg-white border border-[#E5DEC9] p-3 text-sm font-semibold text-[#141D3D]">
                          {step}
                        </div>
                      ))}
                    </div>
                    {revealedSteps < item.steps.length ? (
                      <button
                        type="button"
                        onClick={() => setRevealedSteps((n) => n + 1)}
                        className="rounded-lg bg-[#141D3D] px-4 py-2 text-xs font-extrabold text-white"
                      >
                        Reveal Next Step ({revealedSteps}/{item.steps.length})
                      </button>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <p className="text-sm font-black text-emerald-700">
                          Final Answer: {item.final_answer}
                        </p>
                        <button
                          type="button"
                          onClick={() => markSumComplete(activeSumKey)}
                          className="rounded-lg bg-emerald-600 hover:bg-emerald-700 px-5 py-2 text-xs font-extrabold text-white"
                        >
                          Mark Example Complete ✓
                        </button>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <div className="rounded-2xl border-2 border-[#E5DEC9] bg-[#FFFDF5] p-6 space-y-4">
                  <h3 className="font-black text-[#141D3D] text-lg">{title}</h3>
                  <p className="font-extrabold text-[#141D3D]">{item.problem}</p>
                  <button
                    type="button"
                    onClick={() => setShowHint((p) => !p)}
                    className="text-xs font-extrabold text-[#C85A27] underline"
                  >
                    {showHint ? "Hide Hint" : "Need a Hint?"}
                  </button>
                  {showHint && (
                    <p className="rounded-xl bg-[#FFE596]/70 p-3 text-xs font-bold text-[#141D3D]">
                      {item.hint}
                    </p>
                  )}
                  <div className="grid grid-cols-2 gap-2.5">
                    {item.options.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => {
                          setExChoice(oIdx);
                          if (oIdx === item.correct) {
                            setExCorrect(true);
                            setExShowSolution(true);
                            markSumComplete(activeSumKey);
                          } else {
                            setExAttempts((n) => n + 1);
                            setShowHint(true);
                          }
                        }}
                        className={`rounded-xl border-2 p-3 text-sm font-bold ${
                          exChoice === oIdx
                            ? oIdx === item.correct
                              ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                              : "bg-rose-50 border-rose-400 text-rose-700"
                            : "bg-white border-[#E5DEC9] hover:bg-[#FFE596]/50"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {exChoice !== null && !exCorrect && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-bold text-rose-800">
                      <span>Not quite! Try another option (Attempt #{exAttempts}).</span>
                      {exAttempts >= 2 && !exShowSolution && (
                        <button
                          type="button"
                          onClick={() => setExShowSolution(true)}
                          className="underline font-extrabold text-[#141D3D]"
                        >
                          Show Solution
                        </button>
                      )}
                    </div>
                  )}
                  {(exCorrect || exShowSolution) && (
                    <p className="text-xs font-bold text-emerald-900 bg-emerald-50 border border-emerald-200 p-3 rounded-xl">
                      Solution: {item.solution}
                    </p>
                  )}
                </div>
              );
            })()}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5DEC9]">
              {activeStage === 5 ? (
                <button
                  type="button"
                  onClick={() => completeStage(5)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#141D3D] hover:bg-[#1e2a54] px-7 py-3 text-sm font-extrabold text-white shadow transition"
                >
                  <span>Continue to Exercise Sums</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => completeStage(6)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C85A27] hover:bg-[#b24d1f] px-7 py-3 text-sm font-extrabold text-white shadow transition"
                >
                  <span>Next: Sum Drill (Spot the Mistake!)</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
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
