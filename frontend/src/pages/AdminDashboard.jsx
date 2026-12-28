import { useEffect, useState } from "react";
import { BookOpen, FileUp, PlusCircle, Users } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { apiRequest } from "../services/api";

export function AdminDashboard() {
  const [students, setStudents] = useState([]);
  const [chapters, setChapters] = useState([]);
  const [pdfs, setPdfs] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // New question form
  const [chapterId, setChapterId] = useState("");
  const [questionText, setQuestionText] = useState("");
  const [optA, setOptA] = useState("");
  const [optB, setOptB] = useState("");
  const [optC, setOptC] = useState("");
  const [optD, setOptD] = useState("");
  const [correctOpt, setCorrectOpt] = useState(0);
  const [topic, setTopic] = useState("General");

  // PDF upload
  const [pdfTitle, setPdfTitle] = useState("");
  const [pdfFile, setPdfFile] = useState(null);

  const loadData = () => {
    Promise.all([
      apiRequest("/admin/students"),
      apiRequest("/admin/chapters"),
      apiRequest("/admin/pdfs"),
    ])
      .then(([sData, cData, pData]) => {
        setStudents(sData);
        setChapters(cData);
        setPdfs(pData);
        if (!chapterId && cData.length > 0) setChapterId(cData[0].id);
      })
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateQuestion = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await apiRequest("/admin/questions", {
        method: "POST",
        body: JSON.stringify({
          chapter_id: chapterId,
          question_text_en: questionText,
          options_json: [optA, optB, optC, optD],
          correct_option: Number(correctOpt),
          topic,
          is_verified: true,
          is_published: true,
        }),
      });
      setMessage("Question added and published!");
      setQuestionText("");
      setOptA("");
      setOptB("");
      setOptC("");
      setOptD("");
      loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUploadPdf = async (e) => {
    e.preventDefault();
    if (!pdfFile) return;
    setError("");
    setMessage("");
    try {
      const formData = new FormData();
      formData.append("title", pdfTitle);
      if (chapterId) formData.append("chapter_id", chapterId);
      formData.append("file", pdfFile);
      await apiRequest("/admin/pdfs", { method: "POST", body: formData });
      setMessage("Textbook PDF uploaded!");
      setPdfTitle("");
      setPdfFile(null);
      loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Admin Management Portal</h1>
            <p className="text-sm text-slate-600">
              Manage chapters, MCQs, textbook PDFs, and student performance.
            </p>
          </div>
        </div>

        {message && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
            {message}
          </div>
        )}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Students Table */}
        <section className="rounded-2xl bg-white p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-blue-700">
            <Users className="h-5 w-5" />
            <h2 className="text-lg font-bold text-slate-900">Registered Students ({students.length})</h2>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Email</th>
                  <th className="py-2 pr-4">Verified</th>
                  <th className="py-2 pr-4">Attempted</th>
                  <th className="py-2 pr-4">Accuracy</th>
                  <th className="py-2">Quizzes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((s) => (
                  <tr key={s.id}>
                    <td className="py-2.5 pr-4 font-semibold text-slate-900">{s.full_name}</td>
                    <td className="py-2.5 pr-4 text-slate-600">{s.email}</td>
                    <td className="py-2.5 pr-4">{s.email_verified ? "Yes" : "No"}</td>
                    <td className="py-2.5 pr-4">{s.total_attempted}</td>
                    <td className="py-2.5 pr-4 font-semibold text-blue-600">{s.accuracy_percentage}%</td>
                    <td className="py-2.5">{s.quizzes_completed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Add Question */}
          <section className="rounded-2xl bg-white p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 text-purple-700">
              <PlusCircle className="h-5 w-5" />
              <h2 className="text-lg font-bold text-slate-900">Add Verified MCQ</h2>
            </div>
            <form onSubmit={handleCreateQuestion} className="mt-4 space-y-3">
              <select
                value={chapterId}
                onChange={(e) => setChapterId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                {chapters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.number}. {c.title_en}
                  </option>
                ))}
              </select>
              <input
                type="text"
                required
                placeholder="Topic (e.g. Quadratic Equations)"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <textarea
                required
                placeholder="Question text"
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <input required placeholder="Option A" value={optA} onChange={(e) => setOptA(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-sm" />
                <input required placeholder="Option B" value={optB} onChange={(e) => setOptB(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-sm" />
                <input required placeholder="Option C" value={optC} onChange={(e) => setOptC(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-sm" />
                <input required placeholder="Option D" value={optD} onChange={(e) => setOptD(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <select
                value={correctOpt}
                onChange={(e) => setCorrectOpt(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                <option value={0}>Correct: Option A</option>
                <option value={1}>Correct: Option B</option>
                <option value={2}>Correct: Option C</option>
                <option value={3}>Correct: Option D</option>
              </select>
              <button
                type="submit"
                className="rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
              >
                Publish Question
              </button>
            </form>
          </section>

          {/* Upload Textbook PDF */}
          <section className="rounded-2xl bg-white p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-blue-700">
              <FileUp className="h-5 w-5" />
              <h2 className="text-lg font-bold text-slate-900">Upload Textbook PDF</h2>
            </div>
            <form onSubmit={handleUploadPdf} className="space-y-3">
              <input
                type="text"
                required
                placeholder="PDF Title (e.g. 10th Maths Chapter 1)"
                value={pdfTitle}
                onChange={(e) => setPdfTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="file"
                accept="application/pdf"
                required
                onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                className="w-full text-sm"
              />
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Upload PDF
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 text-slate-700 text-sm font-semibold">
                <BookOpen className="h-4 w-4" />
                <span>Uploaded PDFs ({pdfs.length})</span>
              </div>
              <ul className="mt-2 space-y-1 text-xs text-slate-600">
                {pdfs.map((p) => (
                  <li key={p.id}>
                    {p.title} — <span className="text-slate-400">{p.filename}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
