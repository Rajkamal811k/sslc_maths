import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AlertCircle, CheckCircle2, Link2, Trash2 } from "lucide-react";
import { Avatar } from "../components/Avatar";
import { Navbar } from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL, apiRequest } from "../services/api";

export function Profile() {
  const { user, refreshUser, setUser } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const linkedNotice = searchParams.get("linked") === "google";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [deletePassword, setDeletePassword] = useState("");
  const [confirmText, setConfirmText] = useState("");
  const [message, setMessage] = useState(
    linkedNotice ? "Google account linked successfully!" : ""
  );
  const [error, setError] = useState("");

  const handleSetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      const res = await apiRequest("/auth/set-password", {
        method: "POST",
        body: JSON.stringify({ new_password: newPassword, confirm_password: confirmPassword }),
      });
      setMessage(res.message);
      setNewPassword("");
      setConfirmPassword("");
      await refreshUser();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await apiRequest("/auth/account", {
        method: "DELETE",
        body: JSON.stringify({
          password: deletePassword || null,
          confirm_text: confirmText,
        }),
      });
      setUser(null);
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF7]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 sm:px-6 py-8 space-y-6">
        <div className="flex items-center gap-4">
          <Avatar src={user?.profile_picture_url} name={user?.full_name} size="lg" />
          <div>
            <h1 className="text-2xl font-black text-slate-900">Student Profile & Security</h1>
            <p className="text-sm font-semibold text-slate-500">{user?.email}</p>
          </div>
        </div>

        {message && (
          <div className="flex items-center gap-2 rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-3.5 text-sm font-bold text-emerald-700">
            <CheckCircle2 className="h-5 w-5" />
            <span>{message}</span>
          </div>
        )}
        {error && (
          <div className="flex items-center gap-2 rounded-2xl border-2 border-red-200 bg-red-50 p-3.5 text-sm font-bold text-red-700">
            <AlertCircle className="h-5 w-5" />
            <span>{error}</span>
          </div>
        )}

        <section className="rounded-3xl bg-white p-6 border-2 border-slate-200 shadow-sm space-y-3">
          <h2 className="text-lg font-black text-slate-900">Account Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-slate-500 font-semibold">Full Name</p>
              <p className="font-extrabold text-slate-900">{user?.full_name}</p>
            </div>
            <div>
              <p className="text-slate-500 font-semibold">Email</p>
              <p className="font-extrabold text-slate-900">{user?.email}</p>
            </div>
            <div>
              <p className="text-slate-500 font-semibold">Class</p>
              <p className="font-extrabold text-slate-900">{user?.class_level}</p>
            </div>
            <div>
              <p className="text-slate-500 font-semibold">Role</p>
              <p className="font-extrabold capitalize text-purple-700">{user?.role}</p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6 border-2 border-slate-200 shadow-sm space-y-3">
          <h2 className="text-lg font-black text-slate-900">Google Account Connection</h2>
          {user?.google_linked ? (
            <p className="text-sm text-emerald-700 font-bold">
              Your Google account is linked to this profile.
            </p>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm font-semibold text-slate-600">
                Link your Google account for one-click sign-in.
              </p>
              <button
                type="button"
                onClick={() => {
                  window.location.href = `${API_BASE_URL}/auth/google/link`;
                }}
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                <Link2 className="h-4 w-4" />
                <span>Link Google Account</span>
              </button>
            </div>
          )}
        </section>

        {!user?.has_password && (
          <section className="rounded-3xl bg-white p-6 border-2 border-slate-200 shadow-sm">
            <h2 className="text-lg font-black text-slate-900">Set Local Password</h2>
            <p className="text-xs font-semibold text-slate-500 mt-1">
              Optional: Set a local password in addition to Google Sign-In.
            </p>
            <form onSubmit={handleSetPassword} className="mt-4 space-y-3 max-w-md">
              <input
                type="password"
                required
                placeholder="New password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-2xl border-2 border-slate-200 px-3.5 py-2 text-sm font-semibold"
              />
              <input
                type="password"
                required
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-2xl border-2 border-slate-200 px-3.5 py-2 text-sm font-semibold"
              />
              <button
                type="submit"
                className="rounded-2xl bg-blue-600 border-b-4 border-blue-800 px-5 py-2 text-sm font-black text-white hover:bg-blue-500"
              >
                Set Password
              </button>
            </form>
          </section>
        )}

        <section className="rounded-3xl bg-white p-6 border-2 border-red-200 shadow-sm">
          <div className="flex items-center gap-2 text-red-700">
            <Trash2 className="h-5 w-5" />
            <h2 className="text-lg font-black">Delete Account</h2>
          </div>
          <p className="mt-1 text-xs font-semibold text-slate-600">
            Permanently deletes your account, sessions, and quiz progress. Type{" "}
            <strong>DELETE</strong> to confirm.
          </p>
          <form onSubmit={handleDeleteAccount} className="mt-4 space-y-3 max-w-md">
            {user?.has_password && (
              <input
                type="password"
                required
                placeholder="Enter your current password"
                value={deletePassword}
                onChange={(e) => setDeletePassword(e.target.value)}
                className="w-full rounded-2xl border-2 border-slate-200 px-3.5 py-2 text-sm font-semibold"
              />
            )}
            <input
              type="text"
              required
              placeholder="Type DELETE to confirm"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              className="w-full rounded-2xl border-2 border-slate-200 px-3.5 py-2 text-sm font-semibold"
            />
            <button
              type="submit"
              className="rounded-2xl bg-red-600 border-b-4 border-red-800 px-5 py-2 text-sm font-black text-white hover:bg-red-500"
            >
              Permanently Delete Account
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
