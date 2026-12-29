import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, RotateCcw, Sparkles, Trophy, XCircle } from "lucide-react";
import { MathText } from "../components/MathText";
import { Navbar } from "../components/Navbar";
import { useLanguage } from "../context/LanguageContext";
import { apiRequest } from "../services/api";

export function shuffleOptions(options) {
  const indexed = options.map((text, originalIndex) => ({ text, originalIndex }));
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }
  return indexed;
}

export function reinsertQuestion(restOfQueue, item, delay = 2) {
  const insertAt = Math.min(restOfQueue.length, delay);
  return [
    ...restOfQueue.slice(0, insertAt),
    { ...item, isRepeat: true, shuffled: shuffleOptions(item.options_json) },
    ...restOfQueue.slice(insertAt),
  ];
}

export function MasteryQuiz() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";

  const [chapters, setChapters] = useState([]);
  const [selectedChapter, setSelectedChapter] = useState("all");
  const [rawQuestions, setRawQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Dynamic Quiz Engine State
  const [queue, setQueue] = useState([]);
  const [totalUnique, setTotalUnique] = useState(0);
  const [masteredIds, setMasteredIds] = useState([]);
  const [missCounts, setMissCounts] = useState({});
  const [firstTryCorrectIds, setFirstTryCorrectIds] = useState([]);
  const [attemptedIds, setAttemptedIds] = useState([]);
  const [totalAttempts, setTotalAttempts] = useState(0);

  const [selectedShuffledIdx, setSelectedShuffledIdx] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [startedAt, setStartedAt] = useState(Date.now());

  const initSession = useCallback((questionsList) => {
    const initialQueue = questionsList.map((q) => ({
      ...q,
      isRepeat: false,
      shuffled: shuffleOptions(q.options_json),
    }));
    setQueue(initialQueue);
    setTotalUnique(questionsList.length);
    setMasteredIds([]);
    setMissCounts({});
    setFirstTryCorrectIds([]);
    setAttemptedIds([]);
    setTotalAttempts(0);
    setSelectedShuffledIdx(null);
    setFeedback(null);
    setQuizFinished(false);
    setStartedAt(Date.now());
  }, []);

  useEffect(() => {
    apiRequest("/students/chapters").then(setChapters);
  }, []);

  useEffect(() => {
    setLoading(true);
    const qs = selectedChapter === "all" ? "" : `?chapter_id=${selectedChapter}`;
    apiRequest(`/students/quiz-questions${qs}`)
      .then((data) => {
        setRawQuestions(data);
        initSession(data);
      })
      .finally(() => setLoading(false));
  }, [selectedChapter, initSession]);

  const current = queue[0];
  const progressPct = totalUnique > 0 ? Math.round((masteredIds.length / totalUnique) * 100) : 0;

  const handleSubmitChoice = async () => {
    if (!current || selectedShuffledIdx === null || submitting || feedback) return;
    const chosen = current.shuffled[selectedShuffledIdx];
    setSubmitting(true);
    try {
      const res = await apiRequest("/students/practice", {
        method: "POST",
        body: JSON.stringify({
          question_id: current.id,
          selected_answer: chosen.originalIndex,
        }),
      });

      const isFirstTry = !attemptedIds.includes(current.id);
      if (isFirstTry) {
        setAttemptedIds((prev) => [...prev, current.id]);
        if (res.is_correct) {
          setFirstTryCorrectIds((prev) => [...prev, current.id]);
        }
      }
      setTotalAttempts((n) => n + 1);

      if (res.is_correct) {
        setMasteredIds((prev) => (prev.includes(current.id) ? prev : [...prev, current.id]));
      } else {
        setMissCounts((prev) => ({ ...prev, [current.id]: (prev[current.id] || 0) + 1 }));
      }

      setFeedback({
        isCorrect: res.is_correct,
        correctOriginalIndex: res.correct_option,
        correctText: current.options_json[res.correct_option],
        solution: isTa ? res.solution_ta || res.solution_en : res.solution_en,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleAdvance = async () => {
    if (!current || !feedback) return;
    const rest = queue.slice(1);

    if (feedback.isCorrect) {
      if (rest.length === 0) {
        // Every unique question has been mastered!
        setQueue([]);
        setQuizFinished(true);
        const timeTaken = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
        const finalAnswers = rawQuestions.map((q) => ({
          question_id: q.id,
          selected_answer: 0, // recorded via mastery; save quiz summary
        }));
        if (finalAnswers.length > 0) {
          const firstTryAcc =
            totalUnique > 0
              ? Math.round((firstTryCorrectIds.length / totalUnique) * 100)
              : 100;
          await apiRequest("/students/quizzes/submit", {
            method: "POST",
            body: JSON.stringify({
              quiz_id:
                selectedChapter === "all"
                  ? `Mastery Quiz (${firstTryAcc}% 1st-try)`
                  : `Chapter Mastery Quiz (${firstTryAcc}% 1st-try)`,
              chapter_id: selectedChapter === "all" ? null : selectedChapter,
              time_taken: timeTaken,
              answers: rawQuestions.map((q) => ({
                question_id: q.id,
                selected_answer:
                  q.id === current.id
                    ? feedback.correctOriginalIndex
                    : current.shuffled[0]?.originalIndex ?? 0,
              })),
            }),
          }).catch(() => {});
        }
      } else {
        setQueue(rest);
      }
    } else {
      // Re-insert 2-3 questions later (or at the end if fewer remain) with shuffled options
      const delay = Math.random() < 0.5 ? 2 : 3;
      setQueue(reinsertQuestion(rest, current, delay));
    }

    setSelectedShuffledIdx(null);
    setFeedback(null);
  };

  const firstTryAccuracy =
    totalUnique > 0 ? Math.round((firstTryCorrectIds.length / totalUnique) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#FFFDF5]">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 sm:px-6 py-8 space-y-6">
        {/* Header + Chapter Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#141D3D]">
              {isTa ? "தேர்ச்சி வினாடி வினா (Mastery Quiz)" : "Adaptive Mastery Quiz"}
            </h1>
            <p className="text-xs font-semibold text-slate-500">
              {isTa
                ? "தவறான கேள்விகள் மீண்டும் வரும் — அனைத்துக் கேள்விகளையும் சரியாகப் பதிலளித்து வெற்றி பெறுங்கள்!"
                : "Missed questions return with shuffled options until you master every single one!"}
            </p>
          </div>

          <select
            value={selectedChapter}
            onChange={(e) => setSelectedChapter(e.target.value)}
            className="rounded-xl border-2 border-[#E5DEC9] bg-white px-4 py-2 text-sm font-bold text-[#141D3D] focus:border-[#C85A27] focus:outline-none"
          >
            <option value="all">{isTa ? "அனைத்து அத்தியாயங்களும்" : "All Chapters Mix"}</option>
            {chapters.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {ch.number}. {isTa ? ch.title_ta || ch.title_en : ch.title_en}
              </option>
            ))}
          </select>
        </div>

        {/* Mastered Progress Bar (never shrinks on repeat!) */}
        {!loading && totalUnique > 0 && (
          <div className="rounded-2xl bg-[#141D3D] text-white p-4 border-b-4 border-[#C85A27] space-y-2">
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="text-[#FFD66B]">
                {isTa ? "தேர்ச்சி பெற்றவை" : "Mastered"}: {masteredIds.length} / {totalUnique}
              </span>
              <span>
                {isTa ? "மீதமுள்ள வரிசை" : "In Queue"}: {queue.length} • {progressPct}%
              </span>
            </div>
            <div className="h-3 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#FFD66B] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12 font-bold text-slate-500">Loading quiz...</div>
        ) : quizFinished ? (
          /* Final Summary Screen */
          <section className="rounded-3xl bg-white border-2 border-[#F5C64F] p-8 text-center shadow-md space-y-6">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-[#FFD66B] flex items-center justify-center">
              <Trophy className="h-9 w-9 text-[#C85A27]" />
            </div>
            <div>
              <h2 className="font-display text-3xl font-bold text-[#141D3D]">
                {isTa ? "அனைத்துக் கேள்விகளிலும் தேர்ச்சி!" : "All Questions Mastered!"}
              </h2>
              <p className="mt-1 text-sm font-semibold text-slate-600">
                {isTa
                  ? "நீங்கள் ஒவ்வொரு கேள்வியையும் சரியாகப் பதிலளித்து முடித்துவிட்டீர்கள்."
                  : "You didn't give up until every single question was answered correctly!"}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="rounded-2xl bg-[#FFFDF5] border-2 border-[#E5DEC9] p-4">
                <p className="text-xs font-extrabold uppercase text-slate-500">
                  {isTa ? "மொத்த கேள்விகள்" : "Total Unique Questions"}
                </p>
                <p className="mt-1 text-3xl font-black text-[#141D3D]">{totalUnique}</p>
              </div>
              <div className="rounded-2xl bg-[#FFFDF5] border-2 border-[#E5DEC9] p-4">
                <p className="text-xs font-extrabold uppercase text-slate-500">
                  {isTa ? "மொத்த முயற்சிகள்" : "Total Attempts Taken"}
                </p>
                <p className="mt-1 text-3xl font-black text-[#C85A27]">{totalAttempts}</p>
              </div>
              <div className="rounded-2xl bg-[#FFE596]/60 border-2 border-[#F5C64F] p-4">
                <p className="text-xs font-extrabold uppercase text-[#141D3D]">
                  {isTa ? "முதல் முயற்சி துல்லியம்" : "First-Try Accuracy"}
                </p>
                <p className="mt-1 text-3xl font-black text-[#141D3D]">{firstTryAccuracy}%</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => initSession(rawQuestions)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C85A27] hover:bg-[#b24d1f] px-6 py-3 text-sm font-extrabold text-white shadow transition"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{isTa ? "மீண்டும் தொடங்குக" : "Restart Quiz"}</span>
              </button>
              <Link
                to="/dashboard"
                className="rounded-lg border-2 border-[#E5DEC9] bg-white px-6 py-3 text-sm font-extrabold text-[#141D3D] hover:bg-[#FFE596]/50"
              >
                {isTa ? "முகப்புக்குச் செல்" : "Back to Dashboard"}
              </Link>
            </div>
          </section>
        ) : current ? (
          /* Active Question Card */
          <section className="rounded-3xl bg-white border-2 border-[#E5DEC9] p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#FFE596] px-3 py-1 text-xs font-extrabold text-[#141D3D]">
                  {current.topic}
                </span>
                {current.isRepeat && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 border border-amber-300 px-3 py-1 text-xs font-extrabold text-amber-900">
                    <Sparkles className="h-3 w-3 text-[#C85A27]" />
                    {isTa
                      ? `மீண்டும் பயிற்சி (${missCounts[current.id] || 1}× தவறியது)`
                      : `Review Again (Missed ${missCounts[current.id] || 1}×)`}
                  </span>
                )}
              </div>
              <span className="text-xs font-extrabold uppercase text-slate-400">
                {current.difficulty}
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-black text-[#141D3D] leading-snug">
              <MathText
                text={
                  isTa
                    ? current.question_text_ta || current.question_text_en
                    : current.question_text_en
                }
              />
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {current.shuffled.map((opt, sIdx) => {
                let style = "border-[#E5DEC9] bg-white hover:bg-[#FFFDF5]";
                if (feedback) {
                  if (opt.originalIndex === feedback.correctOriginalIndex) {
                    style = "border-emerald-500 bg-emerald-50 text-emerald-900";
                  } else if (sIdx === selectedShuffledIdx && !feedback.isCorrect) {
                    style = "border-rose-500 bg-rose-50 text-rose-900";
                  }
                } else if (selectedShuffledIdx === sIdx) {
                  style = "border-[#C85A27] bg-[#FFE596]/40 text-[#141D3D]";
                }

                return (
                  <button
                    key={`${current.id}-${opt.originalIndex}`}
                    type="button"
                    disabled={Boolean(feedback)}
                    onClick={() => setSelectedShuffledIdx(sIdx)}
                    className={`rounded-xl border-2 p-4 text-left text-sm font-bold transition ${style}`}
                  >
                    <MathText text={opt.text} />
                  </button>
                );
              })}
            </div>

            {!feedback ? (
              <button
                type="button"
                disabled={selectedShuffledIdx === null || submitting}
                onClick={handleSubmitChoice}
                className="rounded-lg bg-[#C85A27] hover:bg-[#b24d1f] disabled:opacity-40 px-7 py-3 text-sm font-extrabold text-white shadow transition"
              >
                {submitting ? "Checking..." : isTa ? "சரிபார்" : "Check Answer"}
              </button>
            ) : (
              <div className="space-y-4">
                <div
                  className={`rounded-2xl border-2 p-4 flex items-start gap-3 ${
                    feedback.isCorrect
                      ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                      : "bg-rose-50 border-rose-300 text-rose-900"
                  }`}
                >
                  {feedback.isCorrect ? (
                    <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
                  ) : (
                    <XCircle className="h-6 w-6 text-rose-600 shrink-0" />
                  )}
                  <div className="space-y-1 text-sm">
                    <p className="font-black">
                      {feedback.isCorrect ? (
                        isTa ? (
                          "சரியான பதில்! தேர்ச்சி பெற்றீர்கள்!"
                        ) : (
                          "Correct! Question mastered!"
                        )
                      ) : (
                        <>
                          {isTa ? "தவறான பதில் — சரியான விடை: " : "Not quite — Correct answer: "}
                          <MathText text={feedback.correctText} />
                          {isTa
                            ? ". இந்தக் கேள்வி சற்றுப் பிறகு மீண்டும் வரும்!"
                            : ". We'll bring this back in a few questions!"}
                        </>
                      )}
                    </p>
                    {feedback.solution && (
                      <p className="text-xs font-semibold">
                        <MathText text={feedback.solution} />
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAdvance}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#141D3D] hover:bg-[#1e2a54] px-7 py-3 text-sm font-extrabold text-white shadow transition"
                >
                  <span>
                    {feedback.isCorrect && queue.length === 1
                      ? isTa
                        ? "முடிவைப் பார்"
                        : "Finish & See Summary"
                      : isTa
                      ? "அடுத்த கேள்வி"
                      : "Next Question"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </section>
        ) : (
          <div className="text-center py-12 font-bold text-slate-500">
            No questions available in this selection.
          </div>
        )}
      </main>
    </div>
  );
}
