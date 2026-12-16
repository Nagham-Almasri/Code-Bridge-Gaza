
import Link from "next/link";
import {
  FiBriefcase,
  FiMapPin,
  FiCalendar,
  FiUsers,
  FiClock,
  FiArrowUpRight,
} from "react-icons/fi";

const approvalStyles = {
  pending: "bg-amber-50 text-amber-700 border-amber-100",
  approved: "bg-emerald-50 text-emerald-700 border-emerald-100",
  rejected: "bg-red-50 text-red-600 border-red-100",
};

const approvalLabels = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
};

function formatDate(date) {
  if (!date) return "Not specified";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function JobCard({ job }) {
  const approvalStatus = job.approvalStatus?.toLowerCase() || "pending";

  return (
    <article className="rounded-2xl border border-[#E7EAF0] bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6">
      {/* Job Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-xl text-violet-600">
            <FiBriefcase />
          </div>

          <div>
            <h3 className="text-lg font-bold capitalize text-slate-900">
              {job.title}
            </h3>

            <p className="mt-1 flex capitalize items-center gap-1.5 text-sm text-slate-500">
              <FiMapPin className="text-slate-400" />
              {job.location || "Location not specified"}
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
            approvalStyles[approvalStatus] ||
            "border-slate-200 bg-slate-50 text-slate-600"
          }`}
        >
          <FiClock />
          {approvalLabels[approvalStatus] || approvalStatus}
        </span>
      </div>

      {/* Job Information */}
      <div className="mt-6 grid grid-cols-1 gap-5 border-y border-slate-100 py-5 sm:grid-cols-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Employment Type
          </p>
          <p className="mt-2 text-sm capitalize font-medium text-slate-800">
            {job.employmentType || "Not specified"}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Submission Date
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-800">
            <FiCalendar className="text-slate-400" />
            {formatDate(job.createdAt)}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Approval Status
          </p>
          <p className="mt-2 text-sm font-medium capitalize text-slate-800">
            {approvalStatus === "pending"
              ? "Waiting for Admin review"
              : approvalStatus}
          </p>
        </div>
      </div>

      {/* Actions */}
    
   

        <Link
          href={`/company/jobs/${job._id}`}
          className="inline-flex items-center gap-2 rounded-xl bg-violet-50 px-4 py-2.5 text-xs font-semibold text-violet-700 transition hover:bg-violet-100"
        >
          <FiUsers />
          View Details
          
        </Link>
    
    </article>
  );
}
