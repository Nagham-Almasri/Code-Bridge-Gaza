
import {
  FiBriefcase,
  FiMapPin,
  FiDollarSign,
  FiCalendar,
  FiMail,
  FiFileText,
  FiCheckCircle,
} from "react-icons/fi";

function DetailItem({ icon: Icon, label, value }) {
  return (
    <div>
      <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-400">
        <Icon className="text-base" />
        {label}
      </p>

      <p className="text-[15px] font-medium leading-relaxed text-slate-800">
        {value || "Not provided"}
      </p>
    </div>
  );
}

export default function JobExpandedDetails({ job }) {
  return (
    <div className="border-t border-slate-100 bg-slate-50/70 p-5 md:p-7">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

        {/* Company Information */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="mb-5 font-bold text-blue-600">
            COMPANY INFORMATION
          </h3>

          <div className="space-y-5">
            <DetailItem
              icon={FiBriefcase}
              label="Company Name"
              value={job.companyName}
            />

            <DetailItem
              icon={FiMail}
              label="Company Email"
              value={job.companyEmail}
            />

            <DetailItem
              icon={FiMapPin}
              label="Location"
              value={job.location}
            />
          </div>
        </div>

        {/* Job Information */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="mb-5 font-bold text-violet-600">
            JOB INFORMATION
          </h3>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <DetailItem
              icon={FiBriefcase}
              label="Job Title"
              value={job.title}
            />

            <DetailItem
              icon={FiFileText}
              label="Job Type"
              value={job.type}
            />

            <DetailItem
              icon={FiDollarSign}
              label="Salary"
              value={job.salary}
            />

            <DetailItem
              icon={FiCalendar}
              label="Submitted"
              value={job.submitted}
            />
          </div>
        </div>

        {/* Description */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="mb-4 flex items-center gap-2 font-bold text-slate-500">
            <FiFileText />
            DESCRIPTION
          </h3>

          <p className="text-[15px] leading-7 text-slate-600">
            {job.description}
          </p>
        </div>

        {/* Requirements */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="mb-4 flex items-center gap-2 font-bold text-slate-500">
            <FiCheckCircle />
            REQUIREMENTS
          </h3>

          <p className="text-[15px] leading-7 text-slate-600">
            {job.requirements}
          </p>
        </div>

      </div>
    </div>
  );
}
