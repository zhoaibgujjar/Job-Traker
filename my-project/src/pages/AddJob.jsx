import React, { useState } from "react";
import { Link } from "react-router-dom";
import JobForm from "../components/JobsFrom";
import JobList from "../components/JobList";
import DeleteModal from "../components/DeleteModal";

export default function AddJob({
  jobs = [],
  onSaveJob,
  onDeleteJob,
  onStatusChange,
}) {
  const [editingJob, setEditingJob] = useState(null);
  const [savedBanner, setSavedBanner] = useState("");
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  const handleSubmit = (jobData) => {
    const isEdit = Boolean(editingJob);
    onSaveJob?.(jobData);
    setEditingJob(null);
    setSavedBanner(
      isEdit
        ? `Updated "${jobData.title}" at ${jobData.company}.`
        : `Added "${jobData.title}" at ${jobData.company}.`
    );
  };

  const jobPendingDelete = jobs.find((j) => j.id === pendingDeleteId);

  const confirmDelete = () => {
    if (!pendingDeleteId) return;
    onDeleteJob?.(pendingDeleteId);
    if (editingJob?.id === pendingDeleteId) {
      setEditingJob(null);
    }
    setPendingDeleteId(null);
  };

  return (
    <div className="space-y-6">
      {savedBanner && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <span>{savedBanner}</span>
          <Link
            to="/applications"
            className="font-semibold text-emerald-900 underline hover:no-underline"
          >
            View all applications →
          </Link>
        </div>
      )}

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-gray-900">
          {editingJob ? "Edit Application" : "Application Details"}
        </h2>
        <JobForm
          initialData={editingJob}
          onSubmit={handleSubmit}
          onCancel={editingJob ? () => setEditingJob(null) : undefined}
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-gray-900">
          Saved Applications
        </h2>
        <JobList
          jobs={jobs}
          onEdit={(job) => {
            setEditingJob(job);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onDelete={setPendingDeleteId}
          onStatusChange={onStatusChange}
        />
      </section>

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
