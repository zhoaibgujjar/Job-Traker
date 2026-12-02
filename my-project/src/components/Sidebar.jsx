import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  {
    id: "dashboard",
    to: "/",
    end: true,
    label: "Dashboard",
    icon: (
      <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    id: "add-job",
    to: "/add-job",
    label: "Add Job",
    icon: (
      <svg
        className="h-[18px] w-[18px] shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    ),
  },
  {
    id: "my-applications",
    to: "/applications",
    label: "My Applications",
    icon: (
      <svg
        className="h-[18px] w-[18px] shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <line x1="4" y1="6" x2="20" y2="6" />
        <line x1="4" y1="12" x2="20" y2="12" />
        <line x1="4" y1="18" x2="15" y2="18" />
      </svg>
    ),
  },
  {
    id: "statistics",
    to: "/statistics",
    label: "Statistics",
    icon: (
      <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <rect x="4" y="13" width="3.5" height="7" rx="1" />
        <rect x="10.25" y="9" width="3.5" height="11" rx="1" />
        <rect x="16.5" y="5" width="3.5" height="15" rx="1" />
      </svg>
    ),
  },
  {
    id: "settings",
    to: "/settings",
    label: "Settings",
    icon: (
      <svg
        className="h-[18px] w-[18px] shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
];

export default function Sidebar({ isOpen = false, onClose, onLogout }) {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-[230px] shrink-0 flex-col overflow-y-auto bg-gradient-to-b from-[#1d35b8] via-[#2440d4] to-[#2b49e0] px-4 pt-6 pb-7 text-white select-none transition-transform duration-200 md:sticky md:top-0 md:z-auto md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between px-2 pb-7">
          <NavLink
            to="/"
            onClick={onClose}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-[30px] w-[34px] shrink-0 items-center justify-center rounded-[7px] bg-[#5572f7] text-white">
              <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M9 6V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v3H4V8a2 2 0 0 1 2-2h3zm2 0h2V5h-2v1zM4 13h16v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5zm7 1v2h2v-2h-2z" />
              </svg>
            </div>
            <span className="text-[19px] font-bold tracking-[-0.02em] text-white">
              JobTracker
            </span>
          </NavLink>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-md p-1 text-white/80 hover:bg-white/10 hover:text-white md:hidden"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Main Navigation" className="flex flex-col gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex w-full items-center gap-3.5 rounded-[10px] px-4 py-3 text-left text-[14px] transition-all duration-200 ${
                  isActive
                    ? "bg-[#4663f2] font-semibold text-white shadow-[0_4px_12px_rgba(15,28,110,0.22)]"
                    : "font-medium text-white/80 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}

          {onLogout && (
            <button
              type="button"
              onClick={() => {
                onClose?.();
                onLogout();
              }}
              className="mt-2 flex w-full cursor-pointer items-center gap-3.5 rounded-[10px] px-4 py-3 text-left text-[14px] font-medium text-white/80 transition-all duration-200 hover:bg-white/10 hover:text-white"
            >
              <svg
                className="h-[18px] w-[18px] shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span>Logout</span>
            </button>
          )}
        </nav>

        {/* Bottom Illustration & Caption */}
        <div className="mt-auto flex flex-col items-center pt-6 text-center">
          <svg className="mb-2.5 h-auto w-[185px] shrink-0 opacity-90" viewBox="0 0 220 150" fill="none" aria-hidden="true">
            {/* Desk */}
            <rect x="78" y="84" width="118" height="7" rx="3" fill="#4363E8" />
            <rect x="92" y="91" width="6" height="46" rx="2" fill="#3B59D8" />
            <rect x="176" y="91" width="6" height="46" rx="2" fill="#3B59D8" />
            {/* Monitor */}
            <rect x="118" y="46" width="52" height="32" rx="3" fill="#4363E8" />
            <rect x="122" y="50" width="44" height="24" rx="1.5" fill="#6380F5" />
            <rect x="140" y="78" width="8" height="6" fill="#3B59D8" />
            <rect x="133" y="83" width="22" height="2.5" rx="1" fill="#3B59D8" />
            {/* Desk Lamp */}
            <rect x="176" y="79" width="12" height="5" rx="2" fill="#3B59D8" />
            <path d="M182 79 L174 61 L162 56" stroke="#4363E8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M156 54 L166 59 L163 63 L154 58 Z" fill="#6380F5" />
            {/* Office Chair */}
            <rect x="64" y="64" width="7" height="34" rx="3" fill="#4363E8" />
            <rect x="52" y="96" width="34" height="6" rx="3" fill="#4363E8" />
            <line x1="69" y1="102" x2="69" y2="118" stroke="#3B59D8" strokeWidth="4" strokeLinecap="round" />
            <line x1="69" y1="118" x2="54" y2="134" stroke="#3B59D8" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="69" y1="118" x2="84" y2="134" stroke="#3B59D8" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="69" y1="118" x2="69" y2="136" stroke="#3B59D8" strokeWidth="3.5" strokeLinecap="round" />
          </svg>

          <p className="font-['Caveat',cursive] -rotate-[4deg] text-[24px] leading-[1.15] font-bold text-[#8ea2ff]">
            Dream Big.
            <br />
            Apply Smart!
          </p>
        </div>
      </aside>
    </>
  );
}