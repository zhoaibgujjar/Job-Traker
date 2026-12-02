import { useEffect, useState } from "react";
import SearchFilter from "./SearchFilter";

const STATUS_STYLES = {
  Applied: "bg-blue-50 text-blue-700 border-blue-200",
  Interview: "bg-amber-50 text-amber-700 border-amber-200",
  Offer: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Rejected: "bg-red-50 text-red-700 border-red-200",
};

const STATUS_OPTIONS = ["Applied", "Interview", "Offer", "Rejected"];

/**
 * Displays a searchable, filterable list of job applications.
 *
 * @param {Array<Object>} jobs - Array of job objects from JobForm.
 * @param {Function} [onEdit] - Called with the selected job object when Edit is clicked.
 * @param {Function} [onDelete] - Called with job.id when Delete is clicked.
 * @param {Function} [onStatusChange] - Called with (job.id, nextStatus) when status dropdown changes.
 */
export default function JobList({
  jobs = [],
  onEdit,
  onDelete,
  onStatusChange,
}) {
  const [filteredJobs, setFilteredJobs] = useState(jobs);

  useEffect(() => {
    setFilteredJobs(jobs);
  }, [jobs]);

  const formatDate = (isoString) => {
    if (!isoString) return "";
    return new Date(isoString).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-4">
      <SearchFilter
        items={jobs}
        onChange={setFilteredJobs}
        searchFields={["title", "company", "location", "notes"]}
        placeholder="Search by role, company, or location..."
        filters={[
          {
            key: "status",
            label: "Status",
            options: STATUS_OPTIONS.map((status) => ({
              label: status,
              value: status,
            })),
          },
          {
            key: "jobType",
            label: "Type",
            options: [
              { label: "Full-time", value: "Full-time" },
              { label: "Part-time", value: "Part-time" },
              { label: "Remote", value: "Remote" },
              { label: "Contract", value: "Contract" },
              { label: "Internship", value: "Internship" },
            ],
          },
        ]}
        sortOptions={[
          {
            label: "Newest First",
            value: "newest",
            comparator: (a, b) =>
              new Date(b.createdAt || 0) - new Date(a.createdAt || 0),
          },
          {
            label: "Oldest First",
            value: "oldest",
            comparator: (a, b) =>
              new Date(a.createdAt || 0) - new Date(b.createdAt || 0),
          },
          {
            label: "Company (A-Z)",
            value: "company-asc",
            comparator: (a, b) =>
              (a.company || "").localeCompare(b.company || ""),
          },
        ]}
      />

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>
          Showing <strong className="text-gray-700">{filteredJobs.length}</strong>{" "}
          of {jobs.length} {jobs.length === 1 ? "application" : "applications"}
        </span>
      </div>

      {/* Empty State */}
      {filteredJobs.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
          <p className="text-sm font-medium text-gray-900">
            {jobs.length === 0
              ? "No job applications yet"
              : "No matching applications"}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            {jobs.length === 0
              ? "Add your first job application to start tracking your progress."
              : "Try clearing your search or resetting the active filters."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-xs transition hover:border-gray-300 sm:flex-row sm:items-center"
            >
              {/* Left Info */}
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="truncate text-base font-semibold text-gray-900">
                    {job.title}
                  </h3>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                      STATUS_STYLES[job.status] ||
                      "border-gray-200 bg-gray-100 text-gray-700"
                    }`}
                  >
                    {job.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-600">
                  <span className="font-medium text-gray-800">{job.company}</span>
                  {job.location && (
                    <>
                      <span>•</span>
                      <span>{job.location}</span>
                    </>
                  )}
                  {job.jobType && (
                    <>
                      <span>•</span>
                      <span>{job.jobType}</span>
                    </>
                  )}
                  {job.salary && (
                    <>
                      <span>•</span>
                      <span className="text-gray-700">{job.salary}</span>
                    </>
                  )}
                </div>

                {job.notes && (
                  <p className="line-clamp-2 pt-1 text-xs text-gray-500">
                    {job.notes}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-gray-400">
                  {job.createdAt && <span>Added {formatDate(job.createdAt)}</span>}
                  {job.url && (
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-blue-600 hover:underline"
                    >
                      View Job Posting ↗
                    </a>
                  )}
                </div>
              </div>

              {/* Right Actions */}
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {onStatusChange && (
                  <select
                    value={job.status}
                    onChange={(e) => onStatusChange(job.id, e.target.value)}
                    aria-label={`Change status for ${job.title}`}
                    className="cursor-pointer rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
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
                    className="cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Edit
                  </button>
                )}

                {onDelete && (
                  <button
                    type="button"
                    onClick={() => onDelete(job.id)}
                    className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-100"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}