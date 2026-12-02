import React, { useMemo } from "react";
import { StatCard } from "../components/StatCard";

const STATUS_BARS = [
  { key: "Applied", color: "bg-blue-600", badge: "bg-blue-50 text-blue-700" },
  { key: "Interview", color: "bg-amber-500", badge: "bg-amber-50 text-amber-700" },
  { key: "Offer", color: "bg-emerald-600", badge: "bg-emerald-50 text-emerald-700" },
  { key: "Rejected", color: "bg-red-500", badge: "bg-red-50 text-red-700" },
];

export default function Statistics({ jobs = [], weeklyGoal = 5 }) {
  const summary = useMemo(() => {
    const total = jobs.length;
    const statusCounts = {
      Applied: 0,
      Interview: 0,
      Offer: 0,
      Rejected: 0,
    };
    const typeCounts = {};

    for (const job of jobs) {
      if (job.status in statusCounts) {
        statusCounts[job.status] += 1;
      }
      const type = job.jobType || "Unspecified";
      typeCounts[type] = (typeCounts[type] || 0) + 1;
    }

    const interviewRate = total
      ? Math.round(((statusCounts.Interview + statusCounts.Offer) / total) * 100)
      : 0;
    const offerRate = total
      ? Math.round((statusCounts.Offer / total) * 100)
      : 0;
    const goalProgress = weeklyGoal > 0 ? Math.min(100, Math.round((total / weeklyGoal) * 100)) : 0;

    return {
      total,
      statusCounts,
      typeCounts: Object.entries(typeCounts),
      interviewRate,
      offerRate,
      goalProgress,
    };
  }, [jobs, weeklyGoal]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Applications" value={summary.total} />
        <StatCard
          title="Active Interviews"
          value={summary.statusCounts.Interview}
          change={`${summary.interviewRate}% response`}
          isPositive={summary.interviewRate > 0}
        />
        <StatCard
          title="Offers Received"
          value={summary.statusCounts.Offer}
          change={`${summary.offerRate}% rate`}
          isPositive={summary.offerRate > 0}
        />
        <StatCard
          title="Weekly Goal"
          value={`${summary.total} / ${weeklyGoal}`}
          change={`${summary.goalProgress}%`}
          isPositive={summary.goalProgress >= 50}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Status Breakdown */}
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-xs">
          <h2 className="text-base font-semibold text-gray-900">
            Status Breakdown
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Distribution of applications across hiring stages.
          </p>

          <div className="mt-5 space-y-4">
            {STATUS_BARS.map(({ key, color, badge }) => {
              const count = summary.statusCounts[key];
              const percent = summary.total
                ? Math.round((count / summary.total) * 100)
                : 0;
              return (
                <div key={key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${badge}`}>
                      {key}
                    </span>
                    <span className="text-xs font-medium text-gray-600">
                      {count} ({percent}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${color}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Job Type Breakdown */}
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-xs">
          <h2 className="text-base font-semibold text-gray-900">
            Applications by Job Type
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Breakdown across Full-time, Remote, Contract, and other roles.
          </p>

          {summary.typeCounts.length === 0 ? (
            <p className="mt-6 text-sm text-gray-500">
              No job data available yet.
            </p>
          ) : (
            <div className="mt-5 grid grid-cols-2 gap-3">
              {summary.typeCounts.map(([type, count]) => (
                <div
                  key={type}
                  className="rounded-xl border border-gray-100 bg-slate-50 p-4"
                >
                  <p className="text-xs font-medium text-gray-500">{type}</p>
                  <p className="mt-1 text-2xl font-bold text-gray-900">
                    {count}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
