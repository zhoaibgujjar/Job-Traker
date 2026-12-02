import React from "react";

const STATUS_STYLES = {
  Applied: "border-blue-200 bg-blue-50 text-blue-700",
  Interview: "border-amber-200 bg-amber-50 text-amber-700",
  Offer: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Rejected: "border-red-200 bg-red-50 text-red-700",
};

const STATUS_OPTIONS = ["Applied", "Interview", "Offer", "Rejected"];

export default function JobCard({ job, onEdit, onDelete, onStatusChange }) {
  const initial = (job.company || "?").trim().charAt(0).toUpperCase();

  const formattedDate = job.createdAt
    ? new Date(job.createdAt).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

  return (
    <article className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-xs transition hover:border-gray-300 hover:shadow-sm">
      <div className="space-y-3">
        {/* Top Row: Company Avatar + Title + Status Badge */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-base font-bold text-blue-700">
              {job.logoUrl ? (
                <img
                  src={job.logoUrl}
                  alt={job.company}
                  className="h-full w-full rounded-xl object-cover"
                />
              ) : (
                initial
              )}
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold text-gray-900">
                {job.title}
              </h3>
              <p className="truncate text-sm font-medium text-gray-600">
                {job.company}
              </p>
            </div>
          </div>

          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
              STATUS_STYLES[job.status] ||
              "border-gray-200 bg-gray-100 text-gray-700"
            }`}
          >
            {job.status}
          </span>
        </div>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600">
          {job.location && (
            <span className="rounded-md bg-slate-100 px-2.5 py-1">
              {job.location}
            </span>
          )}
          {job.jobType && (
            <span className="rounded-md bg-slate-100 px-2.5 py-1">
              {job.jobType}
            </span>
          )}
          {job.salary && (
            <span className="rounded-md bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700">
              {job.salary}
            </span>
          )}
        </div>

        {/* Notes */}
        {job.notes && (
          <p className="line-clamp-2 text-sm text-gray-500">{job.notes}</p>
        )}
      </div>

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3">
        <div className="flex items-center gap-3 text-xs text-gray-400">
          {formattedDate && <span>Added {formattedDate}</span>}
          {job.url && (
            <a
              href={job.url}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-blue-600 hover:underline"
            >
              Posting ↗
            </a>
          )}
        </div>

        <div className="flex items-center gap-2">
          {onStatusChange && (
            <select
              value={job.status}
              onChange={(e) => onStatusChange(job.id, e.target.value)}
              aria-label={`Change status for ${job.title}`}
              className="cursor-pointer rounded-lg border border-gray-300 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          )}
          {onEdit && (
            <button
              type="button"
              onClick={() => onEdit(job)}
              className="cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(job.id)}
              className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-600 transition hover:bg-red-100"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
