import React, { useState, useRef, useEffect } from "react";

export default function Navbar({
  userName = "Alex Johnson",
  userEmail = "alex@example.com",
  onSelectMenu,
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAction = (action) => {
    setOpen(false);
    if (onSelectMenu) onSelectMenu(action);
  };

  return (
    <header className="flex h-16 w-full items-center justify-end bg-[#fff4f4] px-6 sm:px-8">
    
      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="User menu"
          className="group flex items-center gap-2 rounded-full p-1 transition hover:bg-slate-200/70 focus:outline-none"
        >
          {/* User Avatar Circle */}
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e5e8ef] text-[#6b7280] shadow-xs transition group-hover:bg-[#dce0ea]">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 12c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5zm0 2c-3.866 0-7 2.239-7 5v1.5a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5V19c0-2.761-3.134-5-7-5z" />
            </svg>
          </span>

          {/* Chevron Down Arrow */}
          <svg
            className={`h-4 w-4 text-[#4b5563] transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        {/* Dropdown Menu */}
        {open && (
          <div className="absolute right-0 z-30 mt-2 w-52 rounded-xl border border-slate-200/80 bg-white py-1.5 shadow-lg">
            <div className="border-b border-slate-100 px-4 py-2">
              <p className="truncate text-sm font-semibold text-slate-800">
                {userName}
              </p>
              <p className="truncate text-xs text-slate-500">{userEmail}</p>
            </div>

            <button
              type="button"
              onClick={() => handleAction("profile")}
              className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50"
            >
              Profile
            </button>

            <button
              type="button"
              onClick={() => handleAction("settings")}
              className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50"
            >
              Settings
            </button>

            <div className="my-1 border-t border-slate-100" />

            <button
              type="button"
              onClick={() => handleAction("logout")}
              className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}