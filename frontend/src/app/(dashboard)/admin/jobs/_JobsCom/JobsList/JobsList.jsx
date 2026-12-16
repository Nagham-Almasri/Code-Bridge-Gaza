
"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FiSearch, FiChevronDown } from "react-icons/fi";
import JobCard from "../JobCard/JobCard";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import JobsListSkeleton from "../JobsListSkeleton/JobsListSkeleton";

export default function JobsList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [expandedJobId, setExpandedJobId] = useState(null);

  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["adminJobs"],
    queryFn: async () => {
      const response = await fetch("/api/admin/jobs");

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || "Failed to fetch jobs");
      }

      return payload.results;
    },
  });

  const allJobs = [
    ...(data?.pending || []),
    ...(data?.approved || []),
    ...(data?.rejected || []),
  ];

  const query = searchTerm.trim().toLowerCase();

  const jobs = allJobs.filter((job) => {
    const matchesSearch =
      job.title?.toLowerCase().includes(query) ||
      job.companyName?.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "All Statuses" ||
      job.approvalStatus === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const handleToggleExpand = (id) => {
    setExpandedJobId((previousId) =>
      previousId === id ? null : id
    );
  };
if (isLoading || isError) {
  return (
    <StatesHandler
      type={isLoading ? "loading" : "error"}
      title="No jobs available"
      description="Unable to load jobs. Please try again."
      skeleton={<JobsListSkeleton />}
    />
  );
}

  return (
    <div className="space-y-6">
      {/* filter and search */}
      <div className="flex flex-col gap-4 md:flex-row">
  {/* Search */}
  <div className="relative min-w-0 flex-1">
    <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-slate-400" />

    <input
      type="text"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder="Search jobs or companies..."
      className="h-[54px] w-full rounded-2xl border border-slate-200 bg-white pl-13 pr-5 text-[15px] text-slate-700 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:ring-4 focus:ring-violet-100"
    />
  </div>

  {/* Status Filter */}
  <div className="relative w-full md:w-[190px]">
    <select
      value={statusFilter}
      onChange={(e) => setStatusFilter(e.target.value)}
      className="h-[54px] w-full appearance-none rounded-2xl border border-slate-200 bg-white px-5 pr-11 text-[15px] font-medium text-slate-700 shadow-sm outline-none transition focus:border-violet-300 focus:ring-4 focus:ring-violet-100"
    >
      <option value="All Statuses">All Statuses</option>
      <option value="Pending">Pending</option>
      <option value="Approved">Approved</option>
      <option value="Rejected">Rejected</option>
    </select>

    <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lg text-slate-400" />
  </div>
</div>

      {jobs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
          <h3 className="text-lg font-bold text-slate-800">
            No Jobs Found
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Try changing your search or status filter.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => (
            <JobCard
              key={job._id}
              job={job}
               isExpanded={expandedJobId === job._id}
  onToggleExpand={handleToggleExpand}
            />
          ))}
        </div>
      )}
    </div>
  );
}
