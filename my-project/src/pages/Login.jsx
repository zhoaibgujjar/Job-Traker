import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider } from "../../firebase";

const AUTH_ERROR_MESSAGES = {
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/user-not-found": "No account found with this email.",
  "auth/wrong-password": "Incorrect password. Please try again.",
  "auth/invalid-credential": "Invalid email or password.",
  "auth/email-already-in-use": "An account with this email already exists.",
  "auth/weak-password": "Password must be at least 6 characters long.",
  "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
  "auth/popup-closed-by-user": "Google sign-in popup was closed.",
  "auth/operation-not-allowed":
    "This sign-in method is not enabled in Firebase Console yet. You can use Guest Mode below.",
};

function getFriendlyError(error) {
  if (error?.code && AUTH_ERROR_MESSAGES[error.code]) {
    return AUTH_ERROR_MESSAGES[error.code];
  }
  return error?.message || "Something went wrong. Please try again.";
}

export default function Login({ onGuestLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/";

  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const isSignUp = mode === "signup";

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
    setInfo("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    const trimmedEmail = email.trim();
    if (isSignUp && !name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        const credential = await createUserWithEmailAndPassword(
          auth,
          trimmedEmail,
          password
        );
        if (name.trim()) {
          await updateProfile(credential.user, { displayName: name.trim() });
        }
      } else {
        await signInWithEmailAndPassword(auth, trimmedEmail, password);
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(getFriendlyError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setInfo("");
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(getFriendlyError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setError("");
    setInfo("");
    if (!email.trim()) {
      setError("Enter your email above first to receive a password reset link.");
      return;
    }
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setInfo("Password reset link sent! Please check your inbox.");
    } catch (err) {
      setError(getFriendlyError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    onGuestLogin?.();
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Left Brand Panel (Desktop) */}
      <div className="hidden w-[44%] flex-col justify-between bg-gradient-to-b from-[#1d35b8] via-[#2440d4] to-[#2b49e0] p-10 text-white lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5572f7] shadow-sm">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M9 6V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v3H4V8a2 2 0 0 1 2-2h3zm2 0h2V5h-2v1zM4 13h16v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5zm7 1v2h2v-2h-2z" />
            </svg>
          </div>
          <span className="text-2xl font-bold tracking-tight">JobTracker</span>
        </div>

        <div className="max-w-md space-y-6">
          <h1 className="text-4xl leading-tight font-bold">
            Organize your job search, land your dream role.
          </h1>
          <p className="text-base leading-relaxed text-white/80">
            Keep every application, interview stage, salary note, and recruiter
            follow-up organized in one focused workspace.
          </p>

          <ul className="space-y-3 text-sm text-white/90">
            <li className="flex items-center gap-2.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-xs">
                ✓
              </span>
              Track Applied, Interview, Offer & Rejected statuses
            </li>
            <li className="flex items-center gap-2.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-xs">
                ✓
              </span>
              Instant search, filter, and pipeline analytics
            </li>
            <li className="flex items-center gap-2.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-xs">
                ✓
              </span>
              Weekly application goal tracking
            </li>
          </ul>
        </div>

        <p className="font-['Caveat',cursive] text-2xl font-bold text-[#8ea2ff]">
          Dream Big. Apply Smart!
        </p>
      </div>

      {/* Right Auth Card */}
      <div className="flex flex-1 items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md space-y-6 rounded-2xl border border-gray-200 bg-white p-7 shadow-sm sm:p-8">
          {/* Mobile Brand Header */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <div className="flex h-8 w-9 items-center justify-center rounded-lg bg-[#2440d4] text-white">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M9 6V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v3H4V8a2 2 0 0 1 2-2h3zm2 0h2V5h-2v1zM4 13h16v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5zm7 1v2h2v-2h-2z" />
              </svg>
            </div>
            <span className="text-lg font-bold text-gray-900">JobTracker</span>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {isSignUp ? "Create your account" : "Sign in to your account"}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {isSignUp
                ? "Start tracking your job applications today."
                : "Welcome back! Enter your credentials to continue."}
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => switchMode("login")}
              className={`cursor-pointer rounded-lg py-2 text-sm font-medium transition ${
                !isSignUp
                  ? "bg-white text-gray-900 shadow-xs"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => switchMode("signup")}
              className={`cursor-pointer rounded-lg py-2 text-sm font-medium transition ${
                isSignUp
                  ? "bg-white text-gray-900 shadow-xs"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Sign Up
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}

          {info && (
            <div
              role="status"
              className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-700"
            >
              {info}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {isSignUp && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ali Raza"
                  className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#2440d4] focus:ring-2 focus:ring-[#2440d4]/20 focus:outline-none"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#2440d4] focus:ring-2 focus:ring-[#2440d4]/20 focus:outline-none"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label
                  htmlFor="auth-password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Password
                </label>
                {!isSignUp && (
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    disabled={loading}
                    className="cursor-pointer text-xs font-medium text-[#2440d4] hover:underline disabled:opacity-50"
                  >
                    Forgot password?
                  </button>
                )}
              </div>

              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pr-14 pl-3.5 text-sm text-gray-900 placeholder-gray-400 focus:border-[#2440d4] focus:ring-2 focus:ring-[#2440d4]/20 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-xs font-medium text-gray-500 hover:text-gray-800"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer rounded-lg bg-[#2440d4] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1d35b8] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Please wait..."
                : isSignUp
                ? "Create Account"
                : "Sign In"}
            </button>
          </form>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-gray-200" />
            <span className="mx-3 shrink-0 text-xs font-medium text-gray-400 uppercase">
              or
            </span>
            <div className="flex-grow border-t border-gray-200" />
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.37 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.37 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            <button
              type="button"
              onClick={handleDemoLogin}
              disabled={loading}
              className="w-full cursor-pointer rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-medium text-[#2440d4] transition hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Continue as Guest (Demo)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
