import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Award, CheckCircle2, Flame, Star, Target, XCircle } from "lucide-react";
import { Avatar } from "../components/Avatar";
import { MathBuddy } from "../components/MathBuddy";
import { Navbar } from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { apiRequest } from "../services/api";

const CHAPTER_THEMES = [
  { symbol: "ƒ(x)", bg: "bg-[#F5F3FF]", border: "border-purple-200", badge: "bg-purple-600", bar: "bg-purple-600", text: "text-purple-700" },
  { symbol: "1,2,3", bg: "bg-emerald-50/70", border: "border-emerald-200", badge: "bg-emerald-600", bar: "bg-emerald-500", text: "text-emerald-700" },
  { symbol: "x²", bg: "bg-blue-50/70", border: "border-blue-200", badge: "bg-blue-600", bar: "bg-blue-500", text: "text-blue-700" },
  { symbol: "△", bg: "bg-amber-50/70", border: "border-amber-200", badge: "bg-amber-500", bar: "bg-amber-500", text: "text-amber-700" },
  { symbol: "(x,y)", bg: "bg-cyan-50/70", border: "border-cyan-200", badge: "bg-cyan-600", bar: "bg-cyan-500", text: "text-cyan-700" },
  { symbol: "sin θ", bg: "bg-rose-50/70", border: "border-rose-200", badge: "bg-rose-500", bar: "bg-rose-500", text: "text-rose-700" },
  { symbol: "⬡", bg: "bg-indigo-50/70", border: "border-indigo-200", badge: "bg-indigo-600", bar: "bg-indigo-500", text: "text-indigo-700" },
  { symbol: "P(A)", bg: "bg-teal-50/70", border: "border-teal-200", badge: "bg-teal-600", bar: "bg-teal-500", text: "text-teal-700" },
];

export function StudentDashboard() {
  const { user } = useAuth();
  const { lang, t } = useLanguage();
  const [progress, setProgress] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([apiRequest("/students/progress"), apiRequest("/students/results")])
      .then(([progData, resData]) => {
        setProgress(progData);
        setResults(resData);
      })
      .finally(() => setLoading(false));
  }, []);

  const xp = (progress?.correct_answers ?? 0) * 10;
  const level = Math.floor(xp / 100) + 1;

  const buddyMessage =
    (progress?.daily_streak ?? 0) >= 2
      ? `Awesome ${progress.daily_streak}-day streak, ${user?.full_name?.split(" ")[0] || "Champ"}! Keep shining in Maths!`
      : (progress?.total_attempted ?? 0) > 0
      ? `Great start! You've earned ${xp} XP so far. Pick a chapter below to level up!`
      : `Welcome to Magizh Maths Academy! Pick Chapter 1 below to earn your first 10 XP!`;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-7">
        {/* Pastel Lavender Hero Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-[#F5F3FF] border border-purple-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Avatar src={user?.profile_picture_url} name={user?.full_name} size="lg" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white border border-purple-200 px-3 py-0.5 text-xs font-extrabold text-purple-700">
                    {user?.class_level}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-300 text-amber-950 px-3 py-0.5 text-xs font-black">
                    <Star className="h-3.5 w-3.5 fill-amber-950" />
                    Level {level} • {xp} XP
                  </span>
                </div>
                <h1 className="mt-1.5 text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                  Hi, {user?.full_name}!
                </h1>
                <p className="text-sm text-slate-500 font-semibold">{user?.email}</p>
              </div>
            </div>

            <Link
              to={
                progress?.continue_chapter_id
                  ? `/learn/${progress.continue_chapter_id}`
                  : "/practice"
              }
              className="inline-flex items-center gap-2 rounded-full bg-purple-600 hover:bg-purple-700 px-7 py-3 text-sm font-extrabold uppercase tracking-wider text-white shadow-md shadow-purple-200 transition"
            >
              <span>{t.continuePractising}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <MathBuddy message={buddyMessage} />

        {loading ? (
          <div className="text-center py-12 text-slate-500 font-bold">
            Loading your maths adventure...
          </div>
        ) : (
          <>
            {/* Stats Grid */}
            <section className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="rounded-3xl bg-white p-5 border border-purple-100 shadow-sm">
                <div className="flex items-center gap-2 text-blue-600 text-xs font-extrabold uppercase">
                  <Target className="h-4 w-4" />
                  <span>{t.totalAttempted}</span>
                </div>
                <p className="mt-2 text-3xl font-black text-slate-900">
                  {progress?.total_attempted ?? 0}
                </p>
              </div>
              <div className="rounded-3xl bg-white p-5 border border-emerald-100 shadow-sm">
                <div className="flex items-center gap-2 text-emerald-600 text-xs font-extrabold uppercase">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{t.correctAnswers}</span>
                </div>
                <p className="mt-2 text-3xl font-black text-emerald-600">
                  {progress?.correct_answers ?? 0}
                </p>
              </div>
              <div className="rounded-3xl bg-white p-5 border border-rose-100 shadow-sm">
                <div className="flex items-center gap-2 text-rose-500 text-xs font-extrabold uppercase">
                  <XCircle className="h-4 w-4" />
                  <span>{t.incorrectAnswers}</span>
                </div>
                <p className="mt-2 text-3xl font-black text-rose-600">
                  {progress?.incorrect_answers ?? 0}
                </p>
              </div>
              <div className="rounded-3xl bg-white p-5 border border-purple-100 shadow-sm">
                <div className="flex items-center gap-2 text-purple-600 text-xs font-extrabold uppercase">
                  <Award className="h-4 w-4" />
                  <span>{t.accuracy}</span>
                </div>
                <p className="mt-2 text-3xl font-black text-purple-600">
                  {progress?.accuracy_percentage ?? 0}%
                </p>
              </div>
              <div className="col-span-2 lg:col-span-1 rounded-3xl bg-amber-50/70 p-5 border border-amber-200 shadow-sm">
                <div className="flex items-center gap-2 text-amber-700 text-xs font-extrabold uppercase">
                  <Flame className="h-4 w-4 fill-amber-500 text-amber-600" />
                  <span>{t.dailyStreak}</span>
                </div>
                <p className="mt-2 text-3xl font-black text-amber-600">
                  {progress?.daily_streak ?? 0}{" "}
                  <span className="text-sm font-bold text-amber-700">{t.days}</span>
                </p>
              </div>
            </section>

            {/* Illustrated 8-Chapter Grid */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-slate-900">{t.chapterProgress}</h2>
                <Link
                  to="/practice"
                  className="text-sm font-extrabold text-purple-600 hover:text-purple-700"
                >
                  Open All Formulas →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {progress?.chapter_progress?.map((ch, idx) => {
                  const theme = CHAPTER_THEMES[idx % CHAPTER_THEMES.length];
                  const pct = ch.total_questions
                    ? Math.min(100, Math.round((ch.correct / ch.total_questions) * 100))
                    : 0;
                  return (
                    <Link
                      key={ch.chapter_id}
                      to={`/learn/${ch.chapter_id}`}
                      className={`group rounded-3xl ${theme.bg} border ${theme.border} p-5 flex flex-col justify-between gap-4 hover:-translate-y-1 transition shadow-sm`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span
                            className={`inline-flex h-9 px-3 rounded-full ${theme.badge} text-white font-black text-xs items-center justify-center`}
                          >
                            {theme.symbol}
                          </span>
                          <span className="text-xs font-extrabold text-slate-500">
                            Ch {ch.chapter_number}
                          </span>
                        </div>
                        <h3 className="mt-3 font-black text-slate-900 text-base leading-snug group-hover:text-purple-700">
                          {lang === "ta" ? ch.title_ta || ch.title_en : ch.title_en}
                        </h3>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-extrabold">
                          <span className={theme.text}>
                            {ch.correct}/{ch.total_questions} Mastered
                          </span>
                          <span className="text-slate-500">{ch.accuracy}% acc</span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-white border border-slate-200/70 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${theme.bar} transition-all`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* Formula Mastery & Sum Reflections + Weak Topics */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="rounded-3xl bg-white p-6 border border-purple-100 shadow-sm space-y-4">
                <div>
                  <h2 className="text-lg font-black text-slate-900">Formula Mastery</h2>
                  <p className="mt-1 text-2xl font-black text-purple-600">
                    {progress?.formulas_mastered ?? 0} / 8 Chapters
                  </p>
                </div>
                <div className="border-t border-slate-100 pt-4">
                  <h3 className="text-sm font-black text-slate-900">Recent Sum Reflections</h3>
                  {progress?.recent_reflections?.length ? (
                    <ul className="mt-2 space-y-2">
                      {progress.recent_reflections.map((ref, idx) => (
                        <li key={idx} className="rounded-xl bg-[#F5F3FF] p-2.5 text-xs">
                          <p className="font-extrabold text-purple-800">{ref.chapter_title}</p>
                          <p className="font-semibold text-slate-600">
                            {ref.confidence} • {ref.struggle_reason}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-xs font-semibold text-slate-500">
                      Complete a chapter&apos;s 8-stage journey to save your first reflection!
                    </p>
                  )}
                </div>
                <div className="border-t border-slate-100 pt-4">
                  <h3 className="text-sm font-black text-slate-900">{t.weakTopics}</h3>
                  {progress?.weak_topics?.length ? (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {progress.weak_topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-full bg-amber-100 border border-amber-300 px-3 py-1 text-xs font-extrabold text-amber-900"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-2 text-xs font-semibold text-emerald-700">{t.noWeakTopics}</p>
                  )}
                </div>
              </div>

              <div className="lg:col-span-2 rounded-3xl bg-white p-6 border border-purple-100 shadow-sm">
                <h2 className="text-lg font-black text-slate-900">{t.previousResults}</h2>
                {results.length === 0 ? (
                  <p className="mt-3 text-sm font-semibold text-slate-500">{t.noQuizResults}</p>
                ) : (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-100 text-xs font-extrabold uppercase text-slate-500">
                          <th className="py-2.5 pr-4">Quiz</th>
                          <th className="py-2.5 pr-4">Score</th>
                          <th className="py-2.5 pr-4">Correct / Total</th>
                          <th className="py-2.5 pr-4">Time</th>
                          <th className="py-2.5">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {results.map((r) => (
                          <tr key={r.id}>
                            <td className="py-3 pr-4 font-bold text-slate-900">{r.quiz_id}</td>
                            <td className="py-3 pr-4 font-black text-purple-600">{r.score}%</td>
                            <td className="py-3 pr-4 font-semibold text-slate-600">
                              {r.correct_answers} / {r.total_questions}
                            </td>
                            <td className="py-3 pr-4 text-slate-600">{r.time_taken}s</td>
                            <td className="py-3 text-slate-500">
                              {new Date(r.completed_at).toLocaleDateString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
