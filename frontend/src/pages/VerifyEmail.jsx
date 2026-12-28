import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, XCircle } from "lucide-react";
import { BrandHeader } from "../components/BrandHeader";
import { useLanguage } from "../context/LanguageContext";
import { apiRequest } from "../services/api";

export function VerifyEmail() {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";
  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("Verification token is missing.");
      return;
    }
    apiRequest("/auth/verify-email", {
      method: "POST",
      body: JSON.stringify({ token }),
    })
      .then((res) => {
        setStatus("success");
        setMessage(res.message);
      })
      .catch((err) => {
        setStatus("error");
        setMessage(err.message || "Verification failed.");
      });
  }, [token]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm text-center">
        <BrandHeader />
        <h2 className="mt-6 text-xl font-bold text-slate-900">{t.verifyEmailTitle}</h2>

        {status === "verifying" && (
          <p className="mt-4 text-sm text-slate-600">Verifying your email address...</p>
        )}
        {status === "success" && (
          <div className="mt-5 flex flex-col items-center gap-3 text-emerald-700">
            <CheckCircle2 className="h-12 w-12" />
            <p className="text-sm">{message}</p>
            <Link
              to="/login"
              className="mt-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              {t.loginButton}
            </Link>
          </div>
        )}
        {status === "error" && (
          <div className="mt-5 flex flex-col items-center gap-3 text-red-700">
            <XCircle className="h-12 w-12" />
            <p className="text-sm">{message}</p>
            <Link to="/login" className="text-sm font-semibold text-blue-600 hover:underline">
              Back to Login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
