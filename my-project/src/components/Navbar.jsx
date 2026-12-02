import React from "react";
import { Link, useLocation } from "react-router-dom";

const PAGE_META = {
  "/": {
    title: "Welcome Back! 👋",
    subtitle: "Track and manage all your job applications in one place.",
  },
  "/add-job": {
    title: "Add New Job",
    subtitle: "Save a new job opportunity and start tracking its progress.",
  },
  "/applications": {
    title: "My Applications",
    subtitle: "Search, filter, update status, or manage your saved jobs.",
  },
  "/statistics": {
    title: "Statistics",
    subtitle: "Monitor your application pipeline and conversion rates.",
  },
  "/settings": {
    title: "Settings",
    subtitle: "Customize your JobTracker workspace and data preferences.",
  },
};

export default function Navbar({ onMenuClick, userName, userEmail, onLogout }) {
  const { pathname } = useLocation();
  const meta = PAGE_META[pathname] ?? PAGE_META["/"];
  const displayTitle =
    pathname === "/" && userName
      ? `Welcome Back, ${userName}! 👋`
      : meta.title;

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation menu"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 md:hidden"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold text-gray-900 sm:text-xl">
              {displayTitle}
            </h1>
            <p className="hidden truncate text-xs text-gray-500 sm:block">
              {meta.subtitle}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          {userEmail && (
            <span className="hidden rounded-full border border-gray-200 bg-slate-50 px-3 py-1 text-xs font-medium text-gray-600 lg:inline-block">
              {userEmail}
            </span>
          )}

          {pathname !== "/add-job" && (
            <Link
              to="/add-job"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#2440d4] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#1d35b8] sm:text-sm"
            >
              <span>+</span>
              <span>Add Job</span>
            </Link>
          )}

          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className="hidden cursor-pointer rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50 sm:inline-flex"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
