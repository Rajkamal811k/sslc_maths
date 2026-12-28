import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { BrandHeader } from "../components/BrandHeader";
import { GoogleButton } from "../components/GoogleButton";
import { HandDrawnHero } from "../components/HandDrawnHero";
import { useLanguage } from "../context/LanguageContext";
import { apiRequest } from "../services/api";

export function Register() {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [classLevel, setClassLevel] = useState("10th Standard");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: email.trim(),
          password,
          confirm_password: confirmPassword,
          class_level: classLevel,
        }),
      });
      setSuccess(res.message);
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-white flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden">
      <svg
        viewBox="0 0 400 220"
        className="pointer-events-none fixed top-0 left-0 w-72 text-[#F3E8FF]"
        aria-hidden="true"
      >
        <path fill="currentColor" d="M0,0 L340,0 C295,65 245,95 170,110 C95,125 45,165 0,210 Z" />
      </svg>

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="hidden lg:flex flex-col items-center text-center p-4">
          <HandDrawnHero />
          <p className="mt-2 text-sm font-bold text-purple-700">{t.tagline}</p>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-purple-100 bg-white p-6 sm:p-10 shadow-xl shadow-purple-100/50">
          <div>
            <BrandHeader />

            <div className="mt-6">
              <h2 className="text-2xl font-black text-slate-900">{t.createAccountTitle}</h2>
              <p className="mt-1 text-sm font-semibold text-slate-500">{t.createAccountSubtitle}</p>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-sm font-bold text-red-700"
              >
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <p>{error}</p>
              </div>
            )}

            {success && (
              <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-bold text-emerald-700">
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                <p>{success}</p>
              </div>
            )}

            <div className="mt-5">
              <GoogleButton />
            </div>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                {t.orDivider}
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              <div>
                <label htmlFor="reg-name" className="block text-sm font-bold text-slate-700">
                  {t.fullNameLabel}
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Kavin Kumar"
                  className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-semibold focus:border-purple-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="reg-email" className="block text-sm font-bold text-slate-700">
                  {t.emailLabel}
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-semibold focus:border-purple-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="reg-class" className="block text-sm font-bold text-slate-700">
                  {t.classLabel}
                </label>
                <select
                  id="reg-class"
                  value={classLevel}
                  onChange={(e) => setClassLevel(e.target.value)}
                  className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-semibold focus:border-purple-600 focus:bg-white focus:outline-none"
                >
                  <option value="10th Standard">10th Standard</option>
                </select>
              </div>

              <div>
                <label htmlFor="reg-password" className="block text-sm font-bold text-slate-700">
                  {t.passwordLabel}
                </label>
                <div className="relative mt-1">
                  <input
                    id="reg-password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 8 chars, upper, lower & number"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 pr-11 text-sm font-semibold focus:border-purple-600 focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="reg-confirm" className="block text-sm font-bold text-slate-700">
                  {t.confirmPasswordLabel}
                </label>
                <input
                  id="reg-confirm"
                  type={showPassword ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="mt-1 w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-semibold focus:border-purple-600 focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-purple-600 hover:bg-purple-700 px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-white shadow-md shadow-purple-200 disabled:opacity-60 transition"
              >
                {submitting ? "Creating account..." : t.registerButton}
              </button>
            </form>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
            <p>
              {t.haveAccount}{" "}
              <Link to="/login" className="font-extrabold text-purple-600 hover:underline">
                {t.loginLink}
              </Link>
            </p>
            <Link to="/privacy-policy" className="hover:underline">
              {t.privacyPolicy}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
