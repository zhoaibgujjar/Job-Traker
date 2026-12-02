import React, { useState } from "react";
import JobForm from "../components/JobsFrom";
import JobList from "../components/JobList";
import DeleteModal from "../components/DeleteModal";

export default function Applications({
  jobs = [],
  onSaveJob,
  onDeleteJob,
  onStatusChange,
}) {
  const [editingJob, setEditingJob] = useState(null);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  const handleSave = (jobData) => {
    onSaveJob?.(jobData);
    setEditingJob(null);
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
      {editingJob && (
        <div className="space-y-3 rounded-xl border border-blue-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-gray-900">
            Edit Application: {editingJob.title}
          </h2>
          <JobForm
            initialData={editingJob}
            onSubmit={handleSave}
            onCancel={() => setEditingJob(null)}
          />
        </div>
      )}

      <JobList
        jobs={jobs}
        onEdit={(job) => {
          setEditingJob(job);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onDelete={setPendingDeleteId}
        onStatusChange={onStatusChange}
      />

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
