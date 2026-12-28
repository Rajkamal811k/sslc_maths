import { Link } from "react-router-dom";
import { BrandHeader } from "../components/BrandHeader";

export function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-5">
        <BrandHeader />
        <h1 className="text-2xl font-bold text-slate-900">Privacy Policy</h1>
        <p className="text-sm text-slate-600">
          Magizh Technologies (&ldquo;Magizh Maths Academy&rdquo;) collects only the minimum information required to provide 10th Standard Mathematics practice: your full name, email address, class level, optional profile picture, and quiz/practice progress.
        </p>
        <ul className="list-disc pl-5 text-sm text-slate-600 space-y-2">
          <li>Passwords are hashed using Argon2id and never stored in plain text.</li>
          <li>Sessions use secure HTTP-only cookies; credentials are never stored in browser localStorage.</li>
          <li>Students can permanently delete their account and all progress from their Profile page at any time.</li>
          <li>School students under 18 should obtain parental or guardian consent before creating an account.</li>
        </ul>
        <div className="pt-4">
          <Link to="/login" className="text-sm font-semibold text-blue-600 hover:underline">
            ← Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
