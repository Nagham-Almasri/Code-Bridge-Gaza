'use client'
import JobCard from "../JobCard/JobCard";
import { FiSearch, FiChevronDown } from "react-icons/fi";

export default function JobsList({
  jobs,
  expandedJobId,
  onToggleExpand,
  onViewDetails,
  onApprove,
  onReject,
}) {
  if (jobs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
        <h3 className="text-lg font-bold text-slate-800">
          No Jobs Found
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Try changing your search or status filter.
        </p>
      </div>
    );
  }

  return (
    <>
    {/* filter */}
       {/* <div className="flex flex-col gap-4 md:flex-row"> */}
          {/* Search */}
          {/* <div className="relative min-w-0 flex-1">
            <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-slate-400" />
    
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search jobs or companies..."
              className="h-[54px] w-full rounded-2xl border border-slate-200 bg-white pl-13 pr-5 text-[15px] text-slate-700 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:ring-4 focus:ring-violet-100"
            />
          </div> */}
    
          {/* Status Filter */}
          {/* <div className="relative w-full md:w-[190px]">
            <select
              value={statusFilter}
              onChange={(e) => onStatusChange(e.target.value)}
              className="h-[54px] w-full appearance-none rounded-2xl border border-slate-200 bg-white px-5 pr-11 text-[15px] font-medium text-slate-700 shadow-sm outline-none transition focus:border-violet-300 focus:ring-4 focus:ring-violet-100"
            >
              <option value="All Statuses">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
    
            <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lg text-slate-400" />
          </div> */}
        {/* </div> */}
    {/* job list */}
      <div className="space-y-3">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          isExpanded={expandedJobId === job.id}
          onToggleExpand={onToggleExpand}
          onViewDetails={onViewDetails}
          onApprove={onApprove}
          onReject={onReject}
        />
      ))}
    </div>
    </>
  
  );
}
