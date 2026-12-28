import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Sparkles, Star, XCircle } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { useLanguage } from "../context/LanguageContext";
import { apiRequest } from "../services/api";

export function Practice() {
  const { lang } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialChapter = searchParams.get("chapter") || "";

  const [chapters, setChapters] = useState([]);
  const [selectedChapterId, setSelectedChapterId] = useState(initialChapter);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [feedback, setFeedback] = useState({});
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
    if (!selectedChapterId) return;
    setAnswers({});
    setFeedback({});
    setQuizResult(null);
    apiRequest(`/students/chapters/${selectedChapterId}/questions`).then(setQuestions);
  }, [selectedChapterId]);

  const activeChapter = chapters.find((c) => c.id === selectedChapterId);

  const handleCheckAnswer = async (questionId) => {
    const selected = answers[questionId];
    if (selected === undefined) return;
    const res = await apiRequest("/students/practice", {
      method: "POST",
      body: JSON.stringify({ question_id: questionId, selected_answer: selected }),
    });
    setFeedback((prev) => ({ ...prev, [questionId]: res }));
  };

  const handleSubmitQuiz = async () => {
    const payloadAnswers = questions
      .filter((q) => answers[q.id] !== undefined)
      .map((q) => ({ question_id: q.id, selected_answer: answers[q.id] }));
    if (payloadAnswers.length === 0) return;
    const res = await apiRequest("/students/quizzes/submit", {
      method: "POST",
      body: JSON.stringify({
        quiz_id: `Chapter ${activeChapter?.number || ""} Quiz`,
        chapter_id: selectedChapterId,
        time_taken: 60,
        answers: payloadAnswers,
      }),
    });
    setQuizResult(res);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF7]">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="text-2xl font-black text-slate-900">Practice & Formulas</h1>
          <select
            value={selectedChapterId}
            onChange={(e) => setSelectedChapterId(e.target.value)}
            className="rounded-2xl border-2 border-blue-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 focus:border-blue-600 focus:outline-none shadow-sm"
          >
            {chapters.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {ch.number}. {lang === "ta" ? ch.title_ta || ch.title_en : ch.title_en}
              </option>
            ))}
          </select>
        </div>

        {activeChapter && (
          <section className="rounded-3xl bg-white p-6 border-2 border-purple-100 border-b-4 border-b-purple-200 shadow-sm">
            <div className="flex items-center gap-2 text-purple-700">
              <Sparkles className="h-5 w-5" />
              <h2 className="text-lg font-black">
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
                    className="rounded-2xl bg-amber-50/80 border-2 border-amber-200 p-3.5"
                  >
                    <p className="text-xs font-extrabold text-amber-800">
                      {lang === "ta" ? f.name_ta || f.name_en : f.name_en}
                    </p>
                    <p className="mt-1 font-mono text-sm font-black text-slate-900">{f.formula}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        <section className="space-y-5">
          {questions.map((q, index) => {
            const fb = feedback[q.id];
            return (
              <div
                key={q.id}
                className="rounded-3xl bg-white p-6 border-2 border-slate-200 border-b-4 shadow-sm"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-purple-100 text-purple-700 px-3 py-1 font-extrabold">
                    {q.topic}
                  </span>
                  <span className="uppercase font-extrabold text-slate-400">{q.difficulty}</span>
                </div>
                <p className="mt-3 text-base font-extrabold text-slate-900">
                  Q{index + 1}.{" "}
                  {lang === "ta" ? q.question_text_ta || q.question_text_en : q.question_text_en}
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.options_json.map((opt, optIdx) => (
                    <label
                      key={optIdx}
                      className={`flex items-center gap-3 rounded-2xl border-2 border-b-4 p-3.5 text-sm font-bold cursor-pointer transition ${
                        answers[q.id] === optIdx
                          ? "border-blue-600 bg-blue-50 text-blue-900"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q-${q.id}`}
                        checked={answers[q.id] === optIdx}
                        onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className="h-4 w-4 text-blue-600"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleCheckAnswer(q.id)}
                    className="rounded-2xl bg-blue-600 hover:bg-blue-500 border-b-4 border-blue-800 px-5 py-2.5 text-xs font-black text-white active:translate-y-0.5 transition"
                  >
                    Check Answer
                  </button>
                </div>

                {fb && (
                  <div
                    className={`mt-4 rounded-2xl border-2 p-4 text-sm flex items-start gap-3 ${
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
                          : `Almost! Correct option: ${q.options_json[fb.correct_option]}`}
                      </p>
                      <p className="mt-1 text-xs font-semibold">
                        {lang === "ta" ? fb.solution_ta || fb.solution_en : fb.solution_en}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {questions.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl bg-white p-6 border-2 border-amber-200 shadow-sm">
            <div>
              <p className="font-black text-slate-900">Ready to save your chapter quiz score?</p>
              <p className="text-xs font-semibold text-slate-500">
                Your score & XP will be saved to your Student Dashboard.
              </p>
            </div>
            <button
              type="button"
              onClick={handleSubmitQuiz}
              className="rounded-2xl bg-amber-400 hover:bg-amber-300 border-b-4 border-amber-600 px-6 py-3 text-sm font-black text-amber-950 shadow active:translate-y-0.5 transition"
            >
              Submit Chapter Quiz
            </button>
          </div>
        )}

        {quizResult && (
          <div className="rounded-3xl border-2 border-emerald-300 bg-emerald-50 p-6 text-emerald-900 flex items-center gap-3 shadow-sm">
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
