import { useEffect, useState } from "react";

const INITIAL_FORM = {
  title: "",
  company: "",
  location: "",
  jobType: "Full-time",
  status: "Applied",
  salary: "",
  url: "",
  notes: "",
};

const STATUS_OPTIONS = [
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
];

const JOB_TYPE_OPTIONS = [
  "Full-time",
  "Part-time",
  "Remote",
  "Contract",
  "Internship",
];

/**
 * Reusable form to create or edit a job application.
 *
 * @param {Object|null} [initialData] - Pass an existing job object when editing.
 * @param {Function} onSubmit - Called with the formatted job payload when valid.
 * @param {Function} [onCancel] - Optional cancel handler (useful in modals or side panels).
 * @param {string} [submitLabel] - Custom submit button text.
 */
export default function JobForm({
  initialData = null,
  onSubmit,
  onCancel,
  submitLabel,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        ...INITIAL_FORM,
        ...initialData,
      });
    } else {
      setForm(INITIAL_FORM);
    }
    setErrors({});
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = "Job title is required.";
    if (!form.company.trim()) nextErrors.company = "Company name is required.";
    if (form.url.trim()) {
      try {
        new URL(form.url.trim());
      } catch {
        nextErrors.url = "Enter a valid URL (e.g. https://...).";
      }
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSubmit?.({
      ...initialData,
      id: initialData?.id ?? crypto.randomUUID?.() ?? Date.now().toString(),
      title: form.title.trim(),
      company: form.company.trim(),
      location: form.location.trim(),
      jobType: form.jobType,
      status: form.status,
      salary: form.salary.trim(),
      url: form.url.trim(),
      notes: form.notes.trim(),
      updatedAt: new Date().toISOString(),
      createdAt: initialData?.createdAt ?? new Date().toISOString(),
    });

    if (!initialData) {
      setForm(INITIAL_FORM);
    }
  };

  const buttonText = submitLabel ?? (initialData ? "Save Changes" : "Add Job");

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-xs"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Job Title */}
        <div>
          <label htmlFor="job-title" className="mb-1 block text-sm font-medium text-gray-700">
            Job Title <span className="text-red-500">*</span>
          </label>
          <input
            id="job-title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Frontend Developer"
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
          />
          {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title}</p>}
        </div>

        {/* Company */}
        <div>
          <label htmlFor="job-company" className="mb-1 block text-sm font-medium text-gray-700">
            Company <span className="text-red-500">*</span>
          </label>
          <input
            id="job-company"
            name="company"
            type="text"
            value={form.company}
            onChange={handleChange}
            placeholder="e.g. Stripe"
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
          />
          {errors.company && <p className="mt-1 text-xs text-red-600">{errors.company}</p>}
        </div>

        {/* Status */}
        <div>
          <label htmlFor="job-status" className="mb-1 block text-sm font-medium text-gray-700">
            Status
          </label>
          <select
            id="job-status"
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* Job Type */}
        <div>
          <label htmlFor="job-type" className="mb-1 block text-sm font-medium text-gray-700">
            Job Type
          </label>
          <select
            id="job-type"
            name="jobType"
            value={form.jobType}
            onChange={handleChange}
            className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
          >
            {JOB_TYPE_OPTIONS.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div>
          <label htmlFor="job-location" className="mb-1 block text-sm font-medium text-gray-700">
            Location
          </label>
          <input
            id="job-location"
            name="location"
            type="text"
            value={form.location}
            onChange={handleChange}
            placeholder="e.g. Karachi / Remote"
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
          />
        </div>

        {/* Salary */}
        <div>
          <label htmlFor="job-salary" className="mb-1 block text-sm font-medium text-gray-700">
            Salary / Compensation
          </label>
          <input
            id="job-salary"
            name="salary"
            type="text"
            value={form.salary}
            onChange={handleChange}
            placeholder="e.g. $80k - $100k"
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
          />
        </div>
      </div>

      {/* Job Posting URL */}
      <div>
        <label htmlFor="job-url" className="mb-1 block text-sm font-medium text-gray-700">
          Job Link
        </label>
        <input
          id="job-url"
          name="url"
          type="url"
          value={form.url}
          onChange={handleChange}
          placeholder="https://company.com/careers/role"
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
        />
        {errors.url && <p className="mt-1 text-xs text-red-600">{errors.url}</p>}
      </div>

      {/* Notes */}
      <div>
        <label htmlFor="job-notes" className="mb-1 block text-sm font-medium text-gray-700">
          Notes
        </label>
        <textarea
          id="job-notes"
          name="notes"
          rows={3}
          value={form.notes}
          onChange={handleChange}
          placeholder="Interview dates, recruiter contact, requirements..."
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-2 pt-1">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          {buttonText}
        </button>
      </div>
    </form>
  );
}