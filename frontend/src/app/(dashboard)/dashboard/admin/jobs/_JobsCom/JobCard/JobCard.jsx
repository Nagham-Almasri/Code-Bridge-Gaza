
import {
  FiCheckCircle,
  FiXCircle,
  FiEye,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";

import JobStatusBadge from "../JobStatusBadge/JobStatusBadge";
import JobExpandedDetails from "../JobExpandedDetails/JobExpandedDetails";

export default function JobCard({
  job,
  isExpanded,
  onToggleExpand,
  onApprove,
  onReject,
}) {
  return (
    <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm transition hover:shadow-md">

      {/* Main Card */}
      <div className="flex flex-col gap-5 p-5 lg:flex-row lg:items-center lg:justify-between">

        {/* Job Info */}
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[17px] bg-gradient-to-br from-blue-500 to-violet-600 text-xl font-bold text-white shadow-md">
            {job.companyName?.charAt(0)?.toUpperCase() || "J"}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-[17px] font-bold text-slate-900">
              {job.title}
            </h3>

            <p className="mt-1 truncate text-sm text-slate-500">
              {job.companyName}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2 lg:justify-end">

          <JobStatusBadge status={job.status} />

          {job.status === "Pending" && (
            <>
              <button
                type="button"
                onClick={() => onApprove(job.id)}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
              >
                <FiCheckCircle className="text-lg" />
                Approve
              </button>

              <button
                type="button"
                onClick={() => onReject(job.id)}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 text-sm font-semibold text-red-600 transition hover:bg-red-100"
              >
                <FiXCircle className="text-lg" />
                Reject
              </button>
            </>
          )}

          {/* View Details */}
          <button
            type="button"
            onClick={() => onToggleExpand(job.id)}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 text-sm font-semibold text-violet-600 transition hover:bg-violet-100"
          >
            <FiEye className="text-lg" />
            {isExpanded ? "Hide Details" : "View Details"}
          </button>

          {/* Expand / Collapse */}
          <button
            type="button"
            onClick={() => onToggleExpand(job.id)}
            aria-label={isExpanded ? "Collapse details" : "Expand details"}
            aria-expanded={isExpanded}
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-violet-600"
          >
            {isExpanded ? (
              <FiChevronUp className="text-xl" />
            ) : (
              <FiChevronDown className="text-xl" />
            )}
          </button>

        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <JobExpandedDetails job={job} />
      )}

    </div>
  );
}
