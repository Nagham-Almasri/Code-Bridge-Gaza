"use client";

import { useQuery } from "@tanstack/react-query";

import {
  FiUsers,
  FiBriefcase,
  FiFileText,
  FiBookOpen,
  FiHome,
  FiAward,
  FiFile,
  FiTrendingUp,
} from "react-icons/fi";



export default function ReportsStats() {
  const {
    data,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["adminDashboard"],
    queryFn: async () => {
      const response = await fetch("/api/admin/dashboard");

      if (!response.ok) {
        throw new Error("Failed to fetch dashboard");
      }

      const payload = await response.json();
      return payload.results;
    },
  });
  const statsConfig = [
  {
    title: "Total Users",
    value: (data) => data.users?.total,
    icon: FiUsers,
    gradient: "from-blue-500 to-blue-600",
  },
  {
    title: "Companies",
    value: (data) => data.companies?.total,
    icon: FiHome,
    gradient: "from-violet-500 to-purple-500",
  },
  {
    title: "Total Jobs",
    value: (data) => data.jobs?.total,
    icon: FiBriefcase,
    gradient: "from-blue-500 to-violet-600",
  },
  {
    title: "Applications",
    value: (data) => data.applications?.total,
    icon: FiFileText,
    gradient: "from-indigo-500 to-blue-500",
  },
  {
    title: "Total Courses",
    value: (data) => data.courses?.total,
    icon: FiBookOpen,
    gradient: "from-violet-500 to-indigo-500",
  },
  {
    title: "Enrollments",
    value: (data) => data.enrollments?.total,
    icon: FiAward,
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    title: "Generated CVs",
    value: (data) => data.cvs?.total,
    icon: FiFile,
    gradient: "from-indigo-500 to-violet-500",
  },
  {
    title: "Completion Rate",
    value: (data) => `${data.enrollments?.completionRate ?? 0}%`,
    icon: FiTrendingUp,
    gradient: "from-emerald-500 to-teal-500",
  },
];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statsConfig.map((item) => (
          <div
            key={item.title}
            className="h-36 animate-pulse rounded-2xl bg-slate-200"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p className="rounded-xl bg-red-50 p-5 text-center text-sm text-red-600">
        Failed to load platform statistics.
      </p>
    );
  }

  return (
    <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {statsConfig.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-xl text-white shadow-md">
              <Icon />
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              {item.value(data) ?? 0}
            </h2>

            <p className="mt-2 text-sm font-medium text-slate-500">
              {item.title}
            </p>
          </div>
        );
      })}
    </div>
  );
}