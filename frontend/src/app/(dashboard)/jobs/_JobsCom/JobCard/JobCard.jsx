
import Link from "next/link";

import {
  FiMapPin,
  FiBriefcase,
  FiUsers,
  FiDollarSign,
  FiCalendar,
  FiClock,
} from "react-icons/fi";

export default function JobCard({ job }) {
  const {
    _id,
    title,
    companyName,
    company,
    location,
    employmentType,
    requiredSkills = [],
    experienceLevel,
    openings,
    salaryRange,
    applicationDeadline,
    createdAt,
  } = job;

  const safeCompanyName =
    companyName ||
    (typeof company === "object" ? company?.name : null) ||
    "Company";

  const logoLetter = safeCompanyName.charAt(0).toUpperCase();

  const skills = Array.isArray(requiredSkills)
    ? requiredSkills
    : [];

  const formatLabel = (value) => {
    if (!value) return "Not specified";

    return value
      .split(/[-_ ]/)
      .map(
        (word) =>
          word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join(" ");
  };

  const formatDate = (date) => {
    if (!date || isNaN(new Date(date).getTime())) {
      return "Not specified";
    }

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const isDeadlinePassed =
    applicationDeadline &&
    new Date(applicationDeadline).getTime() < Date.now();

  return (
    <article className="group overflow-hidden rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-100/40 md:p-6">

      {/* Header */}
      <div className="flex items-start gap-3 md:gap-5">

        {/* Company Logo */}
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-lg font-bold text-white shadow-sm">
          {logoLetter}
        </div>

        {/* Job Information */}
        <div className="min-w-0 flex-1">

          <div className="flex flex-wrap items-start justify-between gap-2">

            <div className="min-w-0">
              <h3 className="break-words text-base font-extrabold text-slate-950 transition group-hover:text-violet-700 md:text-lg">
                {title || "Untitled Job"}
              </h3>

              <p className="mt-1 text-sm font-medium text-slate-500">
                {safeCompanyName}
              </p>
            </div>

            <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700">
              Active Opportunity
            </span>

          </div>

          {/* Job Details */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">

            <InfoItem
              icon={FiMapPin}
              value={location || "Not specified"}
            />

            <InfoItem
              icon={FiBriefcase}
              value={formatLabel(employmentType)}
            />

            <InfoItem
              icon={FiUsers}
              value={`${openings ?? 0} ${
                openings === 1 ? "Opening" : "Openings"
              }`}
            />

            <InfoItem
              icon={FiDollarSign}
              value={salaryRange || "Not specified"}
            />

          </div>

        </div>
      </div>

      {/* Skills */}
      <div className="mt-6 border-t border-slate-100 pt-5">

        <p className="mb-3 text-xs font-bold text-slate-700">
          Required Skills
        </p>

        <div className="flex flex-wrap gap-2">

          {skills.length > 0 ? (
            <>
              {skills.slice(0, 6).map((skill, index) => (
                <span
                  key={`${skill}-${index}`}
                  className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-[10px] font-semibold text-violet-700"
                >
                  {skill}
                </span>
              ))}

              {skills.length > 6 && (
                <span className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-semibold text-slate-500">
                  +{skills.length - 6} more
                </span>
              )}
            </>
          ) : (
            <span className="text-xs text-slate-400">
              No specific skills listed
            </span>
          )}

        </div>

      </div>

      {/* Footer Information */}
      <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">

          {/* Experience */}
          <span className="rounded-full bg-blue-50 px-3 py-1.5 text-[10px] font-semibold text-blue-700">
            {formatLabel(experienceLevel)}
          </span>

          {/* Posted Date */}
          <InfoItem
            icon={FiClock}
            value={`Posted ${formatDate(createdAt)}`}
          />

          {/* Deadline */}
          <div className={`flex items-center gap-1.5 text-xs font-medium ${
            isDeadlinePassed
              ? "text-red-500"
              : "text-slate-500"
          }`}>
            <FiCalendar size={14} />

            <span>
              {applicationDeadline
                ? `Deadline: ${formatDate(applicationDeadline)}`
                : "No deadline specified"}
            </span>
          </div>

        </div>

        {/* Details Button */}
        <Link
          href={`/job/${_id}`}
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 px-5 text-xs font-bold text-white transition hover:bg-violet-700 hover:shadow-md hover:shadow-violet-200"
        >
          View Details
        </Link>

      </div>

    </article>
  );
}


// Reusable Information Item
function InfoItem({ icon: Icon, value }) {
  return (
    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
      <Icon className="shrink-0 text-violet-500" size={14} />
      <span>{value}</span>
    </div>
  );
}
