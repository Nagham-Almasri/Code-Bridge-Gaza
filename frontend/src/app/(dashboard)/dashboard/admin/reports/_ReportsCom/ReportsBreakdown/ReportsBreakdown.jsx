
"use client";

import { useQuery } from "@tanstack/react-query";

function BreakdownRow({ label, value, total, color }) {
  const percentage =
    total > 0 ? Math.round((value / total) * 100) : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-gray-600">{label}</span>

        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-800">
            {value}
          </span>
          <span className="text-xs text-gray-400">
            ({percentage}%)
          </span>
        </div>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-gray-100">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function BreakdownCard({ title, total, items }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-semibold text-gray-800">{title}</h3>

        <span className="rounded-lg bg-gray-50 px-3 py-1.5 text-sm font-semibold text-gray-700">
          {total} Total
        </span>
      </div>

      <div className="space-y-5">
        {items.map((item) => (
          <BreakdownRow
            key={item.label}
            label={item.label}
            value={item.value}
            total={total}
            color={item.color}
          />
        ))}
      </div>
    </div>
  );
}

export default function ReportsBreakdown() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["adminDashboard"],
    queryFn: async () => {
      const response = await fetch("/api/admin/dashboard");

      if (!response.ok) {
        throw new Error("Failed to fetch dashboard");
      }

      const payload = await response.json();
      return payload.results;
    },
    staleTime: 5 * 60 * 1000,
  });

  if (isLoading) {
    return (
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-64 animate-pulse rounded-2xl bg-gray-100"
          />
        ))}
      </div>
    );
  }

  if (isError || !data) {
    return (
      <p className="rounded-xl bg-red-50 p-4 text-sm text-red-500">
        Failed to load platform breakdown.
      </p>
    );
  }

  const { jobs, courses, enrollments } = data;

  const breakdowns = [
    {
      title: "Jobs",
      total: jobs.total,
      items: [
        {
          label: "Pending Approval",
          value: jobs.pendingApproval,
          color: "bg-amber-400",
        },
        {
          label: "Approved",
          value: jobs.approved,
          color: "bg-emerald-500",
        },
        {
          label: "Rejected",
          value: jobs.rejected,
          color: "bg-red-400",
        },
        {
          label: "Open",
          value: jobs.open,
          color: "bg-blue-500",
        },
        {
          label: "Closed",
          value: jobs.closed,
          color: "bg-gray-400",
        },
      ],
    },
    {
      title: "Courses",
      total: courses.total,
      items: [
        {
          label: "Active",
          value: courses.active,
          color: "bg-emerald-500",
        },
        {
          label: "Archived",
          value: courses.archived,
          color: "bg-gray-400",
        },
      ],
    },
    {
      title: "Enrollments",
      total: enrollments.total,
      items: [
        {
          label: "Enrolled",
          value: enrollments.enrolled,
          color: "bg-blue-500",
        },
        {
          label: "In Progress",
          value: enrollments.inProgress,
          color: "bg-violet-500",
        },
        {
          label: "Completed",
          value: enrollments.completed,
          color: "bg-emerald-500",
        },
        {
          label: "Dropped",
          value: enrollments.dropped,
          color: "bg-red-400",
        },
      ],
    },
  ];

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-gray-800">
          Platform Breakdown
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Distribution of jobs, courses, and enrollments
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {breakdowns.map((item) => (
          <BreakdownCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}
