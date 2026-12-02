import React, { useState } from "react";
import DeleteModal from "../components/DeleteModal";

export default function Settings({
  settings = { userName: "", weeklyGoal: 5 },
  onUpdateSettings,
  jobCount = 0,
  onResetSample,
  onClearAll,
}) {
  const [userName, setUserName] = useState(settings.userName || "");
  const [weeklyGoal, setWeeklyGoal] = useState(settings.weeklyGoal || 5);
  const [savedMessage, setSavedMessage] = useState("");
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    const parsedGoal = Math.max(1, Number(weeklyGoal) || 5);
    onUpdateSettings?.({
      userName: userName.trim(),
      weeklyGoal: parsedGoal,
    });
    setSavedMessage("Preferences saved.");
    setTimeout(() => setSavedMessage(""), 2500);
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-xs"
      >
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            Profile & Goals
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Personalize your greeting and weekly application target.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="settings-name"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Display Name
            </label>
            <input
              id="settings-name"
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="e.g. Ali"
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="settings-goal"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Weekly Application Goal
            </label>
            <input
              id="settings-goal"
              type="number"
              min={1}
              max={100}
              value={weeklyGoal}
              onChange={(e) => setWeeklyGoal(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-emerald-700">
            {savedMessage}
          </span>
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-[#2440d4] px-4 py-2 text-sm font-medium text-white hover:bg-[#1d35b8]"
          >
            Save Preferences
          </button>
        </div>
      </form>

      <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-xs">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            Data Management
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            You currently have <strong>{jobCount}</strong> saved job{" "}
            {jobCount === 1 ? "application" : "applications"} stored locally.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              onResetSample?.();
              setSavedMessage("Sample jobs restored.");
              setTimeout(() => setSavedMessage(""), 2500);
            }}
            className="cursor-pointer rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Restore Sample Data
          </button>

          <button
            type="button"
            onClick={() => setConfirmClearOpen(true)}
            disabled={jobCount === 0}
            className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Clear All Applications
          </button>
        </div>
      </section>

      <DeleteModal
        isOpen={confirmClearOpen}
        itemLabel={`all ${jobCount} saved applications`}
        onConfirm={() => {
          onClearAll?.();
          setConfirmClearOpen(false);
        }}
        onCancel={() => setConfirmClearOpen(false)}
      />
    </div>
  );
}
