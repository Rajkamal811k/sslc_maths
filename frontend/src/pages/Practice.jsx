import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, RotateCcw, Sparkles, Star, XCircle } from "lucide-react";
import { MathText } from "../components/MathText";
import { Navbar } from "../components/Navbar";
import { useLanguage } from "../context/LanguageContext";
import { apiRequest } from "../services/api";

export function Practice() {
  const { lang } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialChapter = searchParams.get("chapter") || "";
  const isRetryMode = searchParams.get("mode") === "retry";

  const [chapters, setChapters] = useState([]);
  const [selectedChapterId, setSelectedChapterId] = useState(initialChapter);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [feedback, setFeedback] = useState({});
  const [attempts, setAttempts] = useState({});
  const [revealed, setRevealed] = useState({});
  const [quizResult, setQuizResult] = useState(null);

  useEffect(() => {
    apiRequest("/students/chapters").then((data) => {
      setChapters(data);
      if (!selectedChapterId && data.length > 0) {
        setSelectedChapterId(data[0].id);
      }
    });
  }, []);

  useEffect(() => {
    setAnswers({});
    setFeedback({});
    setAttempts({});
    setRevealed({});
    setQuizResult(null);

    if (isRetryMode) {
      apiRequest("/students/retry-questions").then(setQuestions);
    } else if (selectedChapterId) {
      apiRequest(`/students/chapters/${selectedChapterId}/questions`).then(setQuestions);
    }
  }, [selectedChapterId, isRetryMode]);

  const activeChapter = chapters.find((c) => c.id === selectedChapterId);

  const handleCheckAnswer = async (questionId) => {
    const selected = answers[questionId];
    if (selected === undefined) return;
    const res = await apiRequest("/students/practice", {
      method: "POST",
      body: JSON.stringify({ question_id: questionId, selected_answer: selected }),
    });
    setFeedback((prev) => ({ ...prev, [questionId]: res }));
    if (!res.is_correct) {
      setAttempts((prev) => ({ ...prev, [questionId]: (prev[questionId] || 0) + 1 }));
    }
  };

  const handleSubmitQuiz = async () => {
    const payloadAnswers = questions
      .filter((q) => answers[q.id] !== undefined)
      .map((q) => ({ question_id: q.id, selected_answer: answers[q.id] }));
    if (payloadAnswers.length === 0) return;
    const res = await apiRequest("/students/quizzes/submit", {
      method: "POST",
      body: JSON.stringify({
        quiz_id: isRetryMode ? "Retry Missed Quiz" : `Chapter ${activeChapter?.number || ""} Quiz`,
        chapter_id: isRetryMode ? null : selectedChapterId,
        time_taken: 60,
        answers: payloadAnswers,
      }),
    });
    setQuizResult(res);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF5]">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="font-display text-2xl font-bold text-[#141D3D]">
            {isRetryMode ? "Retry Wrong Questions" : "Practice & Formulas"}
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (isRetryMode) {
                  setSearchParams(selectedChapterId ? { chapter: selectedChapterId } : {});
                } else {
                  setSearchParams({ mode: "retry" });
                }
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-4 py-2 text-xs font-extrabold transition ${
                isRetryMode
                  ? "bg-[#C85A27] text-white border-[#C85A27]"
                  : "bg-[#FFD66B] text-[#141D3D] border-[#F5C64F] hover:bg-[#FFE596]"
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{isRetryMode ? "Back to Chapters" : "Retry Missed Questions"}</span>
            </button>

            {!isRetryMode && (
              <select
                value={selectedChapterId}
                onChange={(e) => setSelectedChapterId(e.target.value)}
                className="rounded-xl border-2 border-[#E5DEC9] bg-white px-4 py-2 text-sm font-bold text-[#141D3D] focus:border-[#C85A27] focus:outline-none shadow-sm"
              >
                {chapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.number}. {lang === "ta" ? ch.title_ta || ch.title_en : ch.title_en}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {isRetryMode && (
          <div className="rounded-2xl bg-[#141D3D] text-white p-5 border-b-4 border-[#C85A27]">
            <p className="font-bold text-sm">
              {questions.length > 0
                ? `You have ${questions.length} missed question(s) to retry. Answer each one correctly to clear it!`
                : "Awesome! You have zero missed questions left to retry!"}
            </p>
          </div>
        )}

        {!isRetryMode && activeChapter && (
          <section className="rounded-2xl bg-white p-6 border-2 border-[#E5DEC9] shadow-sm">
            <div className="flex items-center gap-2 text-[#C85A27]">
              <Sparkles className="h-5 w-5" />
              <h2 className="font-display text-lg font-bold text-[#141D3D]">
                Chapter {activeChapter.number}:{" "}
                {lang === "ta" ? activeChapter.title_ta || activeChapter.title_en : activeChapter.title_en}
              </h2>
            </div>
            <p className="mt-1 text-sm font-semibold text-slate-600">
              {lang === "ta"
                ? activeChapter.description_ta || activeChapter.description_en
                : activeChapter.description_en}
            </p>
            {activeChapter.formulas_json?.length > 0 && (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeChapter.formulas_json.map((f, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#FFE596]/50 border border-[#F5C64F] p-3.5"
                  >
                    <p className="text-xs font-extrabold text-[#C85A27]">
                      {lang === "ta" ? f.name_ta || f.name_en : f.name_en}
                    </p>
                    <p className="mt-1 font-mono text-sm font-black text-[#141D3D]">{f.formula}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        <section className="space-y-5">
          {questions.map((q, index) => {
            const fb = feedback[q.id];
            const wrongCount = attempts[q.id] || 0;
            const showSolution = fb?.is_correct || revealed[q.id];
            return (
              <div
                key={q.id}
                className="rounded-2xl bg-white p-6 border-2 border-[#E5DEC9] shadow-sm"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-[#FFE596] text-[#141D3D] px-3 py-1 font-extrabold">
                    {q.topic}
                  </span>
                  <span className="uppercase font-extrabold text-slate-400">{q.difficulty}</span>
                </div>
                <p className="mt-3 text-base font-extrabold text-[#141D3D]">
                  Q{index + 1}.{" "}
                  <MathText
                    text={
                      lang === "ta"
                        ? q.question_text_ta || q.question_text_en
                        : q.question_text_en
                    }
                  />
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.options_json.map((opt, optIdx) => (
                    <label
                      key={optIdx}
                      className={`flex items-center gap-3 rounded-xl border-2 p-3.5 text-sm font-bold cursor-pointer transition ${
                        answers[q.id] === optIdx
                          ? "border-[#C85A27] bg-[#FFE596]/40 text-[#141D3D]"
                          : "border-[#E5DEC9] bg-white hover:bg-[#FFFDF5]"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q-${q.id}`}
                        checked={answers[q.id] === optIdx}
                        onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className="h-4 w-4 text-[#C85A27] shrink-0"
                      />
                      <MathText text={opt} />
                    </label>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleCheckAnswer(q.id)}
                    className="rounded-lg bg-[#C85A27] hover:bg-[#b24d1f] px-5 py-2.5 text-xs font-black text-white transition"
                  >
                    {fb && !fb.is_correct ? "Try Again" : "Check Answer"}
                  </button>
                  {fb && !fb.is_correct && wrongCount >= 2 && !revealed[q.id] && (
                    <button
                      type="button"
                      onClick={() => setRevealed((prev) => ({ ...prev, [q.id]: true }))}
                      className="rounded-lg border-2 border-[#E5DEC9] px-4 py-2 text-xs font-extrabold text-[#141D3D] hover:bg-[#FFE596]/50"
                    >
                      Stuck? Show Solution
                    </button>
                  )}
                </div>

                {fb && (
                  <div
                    className={`mt-4 rounded-xl border-2 p-4 text-sm flex items-start gap-3 ${
                      fb.is_correct
                        ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                        : "bg-rose-50 border-rose-200 text-rose-900"
                    }`}
                  >
                    {fb.is_correct ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                    )}
                    <div>
                      <p className="font-black">
                        {fb.is_correct
                          ? "Awesome! +10 XP — Correct Answer!"
                          : `Not quite! Pick another option and click "Try Again" (Attempt #${wrongCount}).`}
                      </p>
                      {showSolution && (
                        <div className="mt-1.5 text-xs font-semibold space-y-1">
                          {!fb.is_correct && (
                            <p className="font-extrabold">
                              Correct option: <MathText text={q.options_json[fb.correct_option]} />
                            </p>
                          )}
                          <p>
                            <MathText
                              text={lang === "ta" ? fb.solution_ta || fb.solution_en : fb.solution_en}
                            />
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {questions.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-white p-6 border-2 border-[#F5C64F] shadow-sm">
            <div>
              <p className="font-black text-[#141D3D]">Ready to save your quiz score?</p>
              <p className="text-xs font-semibold text-slate-500">
                Your score & XP will be saved to your Student Dashboard.
              </p>
            </div>
            <button
              type="button"
              onClick={handleSubmitQuiz}
              className="rounded-lg bg-[#FFD66B] hover:bg-[#FFE596] border-2 border-[#F5C64F] px-6 py-3 text-sm font-black text-[#141D3D] shadow transition"
            >
              Submit Quiz
            </button>
          </div>
        )}

        {quizResult && (
          <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-6 text-emerald-900 flex items-center gap-3 shadow-sm">
            <Star className="h-8 w-8 text-amber-500 fill-amber-400 shrink-0" />
            <div>
              <p className="font-black text-lg">Quiz Saved! Score: {quizResult.score}%</p>
              <p className="text-sm font-semibold mt-0.5">
                Correct: {quizResult.correct_answers} / {quizResult.total_questions}
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
