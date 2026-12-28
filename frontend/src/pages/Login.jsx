import { useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff, AlertCircle, CheckCircle2 } from "lucide-react";
import { BrandHeader } from "../components/BrandHeader";
import { GoogleButton } from "../components/GoogleButton";
import { HandDrawnHero } from "../components/HandDrawnHero";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { apiRequest } from "../services/api";

export function Login() {
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const oauthMessage = searchParams.get("message");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(oauthMessage || "");
  const [info, setInfo] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [needsVerification, setNeedsVerification] = useState(false);

  const intendedPath = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setNeedsVerification(false);

    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const profile = await login(email.trim(), password, rememberMe);
      if (profile.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate(intendedPath, { replace: true });
      }
    } catch (err) {
      setError(err.message || "Unable to log in. Please check your credentials.");
      if (err.message?.toLowerCase().includes("verify your email")) {
        setNeedsVerification(true);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendVerification = async () => {
    if (!email.trim()) return;
    try {
      const res = await apiRequest("/auth/resend-verification", {
        method: "POST",
        body: JSON.stringify({ email: email.trim() }),
      });
      setInfo(res.message);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="relative min-h-screen bg-white flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden">
      {/* Pastel lavender corner wave */}
      <svg
        viewBox="0 0 400 220"
        className="pointer-events-none fixed top-0 left-0 w-72 text-[#F3E8FF]"
        aria-hidden="true"
      >
        <path fill="currentColor" d="M0,0 L340,0 C295,65 245,95 170,110 C95,125 45,165 0,210 Z" />
      </svg>

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left side: Hand-drawn illustration */}
        <div className="hidden lg:flex flex-col items-center text-center p-4">
          <HandDrawnHero />
          <p className="mt-2 text-sm font-bold text-purple-700">
            {t.tagline}
          </p>
        </div>

        {/* Right side: Clean Login Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-purple-100 bg-white p-6 sm:p-10 shadow-xl shadow-purple-100/50">
          <div>
            <BrandHeader />

            <div className="mt-7">
              <h2 className="text-2xl font-black text-slate-900">{t.welcomeBack}</h2>
              <p className="mt-1 text-sm font-semibold text-slate-500">{t.loginSubtitle}</p>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-sm font-bold text-red-700"
              >
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p>{error}</p>
                  {needsVerification && (
                    <button
                      type="button"
                      onClick={handleResendVerification}
                      className="mt-1.5 text-xs font-extrabold underline text-red-800 hover:text-red-900"
                    >
                      Resend verification email
                    </button>
                  )}
                </div>
              </div>
            )}

            {info && (
              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-bold text-emerald-700">
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                <p>{info}</p>
              </div>
            )}

            <div className="mt-6">
              <GoogleButton />
            </div>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                {t.orDivider}
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="login-email" className="block text-sm font-bold text-slate-700">
                  {t.emailLabel}
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:border-purple-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="login-password" className="block text-sm font-bold text-slate-700">
                  {t.passwordLabel}
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t.passwordPlaceholder}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 pr-11 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:border-purple-600 focus:bg-white focus:outline-none"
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

              <div className="flex items-center justify-between text-sm">
                <label className="inline-flex items-center gap-2 font-semibold text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                  />
                  <span>{t.rememberMe}</span>
                </label>
                <Link
                  to="/forgot-password"
                  className="font-bold text-purple-600 hover:text-purple-700"
                >
                  {t.forgotPassword}
                </Link>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-purple-600 hover:bg-purple-700 px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-white shadow-md shadow-purple-200 disabled:opacity-60 transition"
              >
                {submitting ? "Signing in..." : t.loginButton}
              </button>
            </form>
          </div>

          <div className="mt-8 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-semibold text-slate-500">
            <p>
              {t.noAccount}{" "}
              <Link to="/register" className="font-extrabold text-purple-600 hover:underline">
                {t.registerLink}
              </Link>
            </p>
            <div className="flex items-center gap-3">
              <Link to="/privacy-policy" className="hover:underline">
                {t.privacyPolicy}
              </Link>
              <span>•</span>
              <Link to="/admin/login" className="font-bold text-purple-600 hover:underline">
                {t.adminLink}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
