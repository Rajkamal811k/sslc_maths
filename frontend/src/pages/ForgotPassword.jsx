import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { BrandHeader } from "../components/BrandHeader";
import { useLanguage } from "../context/LanguageContext";
import { apiRequest } from "../services/api";

export function ForgotPassword() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setSubmitting(true);
    try {
      const res = await apiRequest("/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email: email.trim() }),
      });
      setMessage(res.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFD66B] flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border-2 border-[#E5DEC9] bg-[#FFFDF5] p-8 shadow-xl">
        <BrandHeader />
        <h2 className="font-display mt-6 text-2xl font-bold text-[#141D3D]">{t.forgotTitle}</h2>
        <p className="mt-1 text-sm font-semibold text-slate-600">{t.forgotSubtitle}</p>

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <p>{error}</p>
          </div>
        )}
        {message && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <p>{message}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="forgot-email" className="block text-sm font-medium text-slate-700">
              {t.emailLabel}
            </label>
            <input
              id="forgot-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.emailPlaceholder}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-[#C85A27] hover:bg-[#b24d1f] px-4 py-3 text-sm font-extrabold uppercase tracking-wider text-white disabled:opacity-60 transition"
          >
            {submitting ? "Sending..." : t.sendResetLink}
          </button>
        </form>

        <div className="mt-6 text-center text-xs">
          <Link to="/login" className="text-[#C85A27] font-extrabold hover:underline">
            ← {t.loginLink}
          </Link>
        </div>
      </div>
    </div>
  );
}
