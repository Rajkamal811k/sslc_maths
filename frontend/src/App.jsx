import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { BugDrop } from "@bugdrop-js/react";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";

const AdminDashboard = lazy(() => import("./pages/AdminDashboard").then((m) => ({ default: m.AdminDashboard })));
const AdminLogin = lazy(() => import("./pages/AdminLogin").then((m) => ({ default: m.AdminLogin })));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword").then((m) => ({ default: m.ForgotPassword })));
const GraphGeometryLab = lazy(() => import("./pages/GraphGeometryLab").then((m) => ({ default: m.GraphGeometryLab })));
const LearningJourney = lazy(() => import("./pages/LearningJourney").then((m) => ({ default: m.LearningJourney })));
const MasteryQuiz = lazy(() => import("./pages/MasteryQuiz").then((m) => ({ default: m.MasteryQuiz })));
const MathSymbols = lazy(() => import("./pages/MathSymbols").then((m) => ({ default: m.MathSymbols })));
const MemoryTricks = lazy(() => import("./pages/MemoryTricks").then((m) => ({ default: m.MemoryTricks })));
const Practice = lazy(() => import("./pages/Practice").then((m) => ({ default: m.Practice })));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy").then((m) => ({ default: m.PrivacyPolicy })));
const Profile = lazy(() => import("./pages/Profile").then((m) => ({ default: m.Profile })));
const ResetPassword = lazy(() => import("./pages/ResetPassword").then((m) => ({ default: m.ResetPassword })));
const StudentDashboard = lazy(() => import("./pages/StudentDashboard").then((m) => ({ default: m.StudentDashboard })));
const Unauthorized = lazy(() => import("./pages/Unauthorized").then((m) => ({ default: m.Unauthorized })));
const VerifyEmail = lazy(() => import("./pages/VerifyEmail").then((m) => ({ default: m.VerifyEmail })));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFFDF5]">
      <div className="h-9 w-9 rounded-full border-4 border-[#C85A27] border-t-transparent animate-spin" />
    </div>
  );
}

export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/symbols" element={<MathSymbols />} />
        <Route path="/memory-tricks" element={<MemoryTricks />} />
        <Route path="/graph-geometry-lab" element={<GraphGeometryLab />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/practice"
          element={
            <ProtectedRoute requiredRole="student">
              <Practice />
            </ProtectedRoute>
          }
        />
        <Route
          path="/learn/:chapterId"
          element={
            <ProtectedRoute requiredRole="student">
              <LearningJourney />
            </ProtectedRoute>
          }
        />
        <Route
          path="/quiz"
          element={
            <ProtectedRoute requiredRole="student">
              <MasteryQuiz />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  const bugdropEndpoint =
    import.meta.env.VITE_BUGDROP_ENDPOINT || "https://bugdrop-server.vercel.app";
  const bugdropProjectKey = import.meta.env.VITE_BUGDROP_PROJECT_KEY || "";

  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
          <BugDrop
            endpoint={bugdropEndpoint}
            projectKey={bugdropProjectKey}
            enabled={Boolean(bugdropProjectKey)}
            position="bottom-right"
            theme="light"
            accentColor="#C85A27"
            excludePaths={[
              "/login",
              "/register",
              "/forgot-password",
              "/reset-password",
              "/verify-email",
              "/admin/login",
            ]}
          />
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}
