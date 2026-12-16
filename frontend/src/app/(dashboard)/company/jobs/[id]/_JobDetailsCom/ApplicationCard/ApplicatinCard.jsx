
import {
  FiUser,
  FiCalendar,
  FiArrowUpRight,
} from "react-icons/fi";
import Link from "next/link";

export default function ApplicationCard({ application }) {
  // عدّلي أسماء الحقول حسب شكل application الحقيقي عندك
  const applicant = application.applicant || application.user || {};

  const name =
    applicant.name ||
    applicant.fullName ||
    application.applicantName ||
    "Unknown Applicant";

  const email =
    applicant.email ||
    application.applicantEmail ||
    "No email provided";

  const status = application.status || "pending";

  const statusStyles = {
    pending: "bg-amber-50 text-amber-700",
    accepted: "bg-emerald-50 text-emerald-700",
    rejected: "bg-red-50 text-red-600",
    reviewed: "bg-blue-50 text-blue-700",
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-100 p-4 transition hover:border-violet-100 hover:bg-violet-50/30">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-lg text-violet-600">
          {applicant.profileImage || applicant.image ? (
            <img
              src={applicant.profileImage || applicant.image}
              alt={name}
              className="h-full w-full rounded-xl object-cover"
            />
          ) : (
            <FiUser />
          )}
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold text-slate-800">
            {name}
          </h3>

          <p className="mt-1 truncate text-xs text-slate-500">
            {email}
          </p>

          {application.createdAt && (
            <p className="mt-1 flex items-center gap-1 text-[11px] text-slate-400">
              <FiCalendar />
              Applied{" "}
              {new Date(application.createdAt).toLocaleDateString("en-GB")}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span
          className={`rounded-full px-3 py-1.5 text-[11px] font-semibold capitalize ${
            statusStyles[status.toLowerCase()] ||
            "bg-slate-100 text-slate-600"
          }`}
        >
          {status}
        </span>

        {application._id && (
          <Link
            href={`/company/applications/${application._id}`}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600"
            title="View Application"
          >
            <FiArrowUpRight />
          </Link>
        )}
      </div>
    </div>
  );
}
