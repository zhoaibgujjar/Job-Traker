import { useCallback, useMemo, useState } from "react";
import JobCard from "../components/JobCard";
import JobForm from "../components/JobsFrom";
import SearchFilter from "../components/SearchFilter";
import DeleteModal from "../components/DeleteModal";

export default function Dashboard({
  jobs = [],
  onSaveJob,
  onDeleteJob,
  onStatusChange,
}) {
  const [visibleJobs, setVisibleJobs] = useState(jobs);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  const stats = useMemo(() => {
    const total = jobs.length;
    const applied = jobs.filter((j) => j.status === "Applied").length;
    const interview = jobs.filter((j) => j.status === "Interview").length;
    const offer = jobs.filter((j) => j.status === "Offer").length;
    const rejected = jobs.filter((j) => j.status === "Rejected").length;

    return [
      {
        label: "Total Applications",
        value: total,
        badge: "All time",
        badgeStyle: "bg-slate-100 text-slate-700",
      },
      {
        label: "Applied",
        value: applied,
        badge: "Active",
        badgeStyle: "bg-emerald-50 text-emerald-700",
      },
      {
        label: "Interviews",
        value: interview,
        badge: "In progress",
        badgeStyle: "bg-amber-50 text-amber-700",
      },
      {
        label: "Offers",
        value: offer,
        badge: `${rejected} rejected`,
        badgeStyle: "bg-blue-50 text-blue-700",
      },
    ];
  }, [jobs]);

  const filterConfigs = useMemo(
    () => [
      {
        key: "status",
        label: "Status",
        options: [
          { label: "Applied", value: "Applied" },
          { label: "Interview", value: "Interview" },
          { label: "Offer", value: "Offer" },
          { label: "Rejected", value: "Rejected" },
        ],
      },
    ],
    []
  );

  const sortOptions = useMemo(
    () => [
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
        label: "Company (A–Z)",
        value: "company",
        comparator: (a, b) => (a.company || "").localeCompare(b.company || ""),
      },
    ],
    []
  );

  const searchFields = useMemo(
    () => ["company", "title", "location", "notes"],
    []
  );

  const handleFilteredChange = useCallback((filtered) => {
    setVisibleJobs(filtered);
  }, []);

  const handleOpenAdd = () => {
    setEditingJob(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (job) => {
    setEditingJob(job);
    setIsFormOpen(true);
  };

  const handleSave = (jobData) => {
    onSaveJob?.(jobData);
    setIsFormOpen(false);
    setEditingJob(null);
  };

  const jobPendingDelete = jobs.find((j) => j.id === pendingDeleteId);

  const confirmDelete = () => {
    if (!pendingDeleteId) return;
    onDeleteJob?.(pendingDeleteId);
    if (editingJob?.id === pendingDeleteId) {
      setEditingJob(null);
      setIsFormOpen(false);
    }
    setPendingDeleteId(null);
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs"
          >
            <p className="text-xs font-medium text-gray-500">{stat.label}</p>
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <span className="text-2xl font-bold text-gray-900">
                {stat.value}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${stat.badgeStyle}`}
              >
                {stat.badge}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Section Header & Quick Add */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-gray-900">
          Recent Applications
        </h2>
        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
        >
          <span>+</span>
          <span>Quick Add Here</span>
        </button>
      </div>

      {/* Add / Edit Form Panel */}
      {isFormOpen && (
        <div className="space-y-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="text-base font-semibold text-gray-900">
            {editingJob ? "Edit Job Application" : "Add New Job Application"}
          </h3>
          <JobForm
            initialData={editingJob}
            onSubmit={handleSave}
            onCancel={() => {
              setIsFormOpen(false);
              setEditingJob(null);
            }}
          />
        </div>
      )}

      {/* Search & Filter Toolbar */}
      <SearchFilter
        items={jobs}
        onChange={handleFilteredChange}
        searchFields={searchFields}
        filters={filterConfigs}
        sortOptions={sortOptions}
        placeholder="Search company, role, or location..."
      />

      {/* Job Cards Grid */}
      {visibleJobs.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center">
          <p className="text-sm font-medium text-gray-900">
            No matching job applications
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Try adjusting your search or add a new application above.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onEdit={handleOpenEdit}
              onDelete={setPendingDeleteId}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>
      )}

      <DeleteModal
        isOpen={Boolean(pendingDeleteId)}
        itemLabel={
          jobPendingDelete
            ? `${jobPendingDelete.title} at ${jobPendingDelete.company}`
            : "this job application"
        }
        onConfirm={confirmDelete}
        onCancel={() => setPendingDeleteId(null)}
      />
    </div>
  );
}
