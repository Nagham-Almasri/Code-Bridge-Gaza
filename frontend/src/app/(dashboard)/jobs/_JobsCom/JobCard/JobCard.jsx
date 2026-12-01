
import Link from "next/link";
import {
  FiMapPin,
  FiBriefcase,
  FiUsers,
} from "react-icons/fi";

export default function JobCard({ job }) {
  const {
    title,
    companyName,
    location,
    employmentType,
    requiredSkills = [],
    experienceLevel,
    openings,
  } = job;

  const logoLetter = companyName?.charAt(0)?.toUpperCase() || "J";

  const formatLabel = (value) =>
    value
      ?.split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  return (
    <article className="rounded-[22px] border border-slate-200 bg-white p-3 shadow-sm transition-all duration-200 hover:border-violet-200 hover:shadow-md md:p-6">

      {/* Top Content */}
      <div className="flex items-start justify-between md:gap-5">

        <div className="flex min-w-0 gap-2 md:gap-5">

          {/* Company Logo */}
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-[17px] font-bold text-white">
            {logoLetter}
          </div>

          <div className="min-w-0">

            {/* Job Title */}
            <h3 className="text-lg font-bold text-slate-950 md:font-extrabold">
              {title}
            </h3>

            {/* Company */}
            <p className="mt-1 text-[14px] text-slate-500">
              {companyName}
            </p>

            {/* Job Info */}
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] font-medium text-slate-500">

              <div className="flex items-center gap-2">
                <FiMapPin className="text-[12px]" />
                <span className="text-[12px]">{location}</span>
              </div>

              <div className="flex items-center gap-2">
                <FiBriefcase className="text-[12px]" />
                <span className="text-[12px]">
                  {formatLabel(employmentType)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <FiUsers className="text-[12px]" />
                <span className="text-[12px]">
                  {openings} {openings === 1 ? "Opening" : "Openings"}
                </span>
              </div>

            </div>

            {/* Skills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {requiredSkills.map((skill, index) => (
                <span
                  key={`${skill}-${index}`}
                  className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-[10px] font-semibold text-violet-600"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Experience Level */}
            <span className="mt-3 inline-block rounded-full bg-blue-50 px-3 py-1 text-[10px] font-semibold text-blue-600">
              {formatLabel(experienceLevel)}
            </span>

          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="my-5 h-px bg-slate-100" />

      {/* Actions */}
      <div className="flex justify-end">
        <Link
          href={`/job/${job?._id}`}
          className="h-9 flex items-center justify-center rounded-xl border border-violet-600 bg-white px-4 text-[12px] font-bold text-violet-600 transition hover:bg-violet-50"
        >
          View Details
        </Link>
      </div>

    </article>
  );
}
