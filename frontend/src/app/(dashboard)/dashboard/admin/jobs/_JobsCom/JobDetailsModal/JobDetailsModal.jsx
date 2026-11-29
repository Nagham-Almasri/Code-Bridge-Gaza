
"use client";

import {
  FiX,
  FiBriefcase,
  FiMail,
  FiPhone,
  FiMapPin,
  FiFileText,
  FiCheckCircle,
  FiXCircle,
} from "react-icons/fi";

import JobStatusBadge from "../JobStatusBadge/JobStatusBadge";

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="flex items-center gap-2 text-[15px] font-medium text-slate-800">
        <Icon className="shrink-0 text-slate-500" />
        <span className="break-all">{value || "Not provided"}</span>
      </p>
    </div>
  );
}

export default function JobDetailsModal({
  job,
  onClose,
  onApprove,
  onReject,
}) {
  if (!job) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm md:p-6"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="job-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] bg-white shadow-2xl"
      >

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-violet-100 bg-gradient-to-r from-blue-50 to-violet-50 p-6 md:p-8">

          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-2xl font-bold text-white shadow-lg">
              {job.companyName?.charAt(0)?.toUpperCase() || "J"}
            </div>

            <div className="min-w-0">
              <h2
                id="job-modal-title"
                className="text-xl font-extrabold text-slate-900 md:text-2xl"
              >
                {job.title}
              </h2>

              <p className="mt-1 font-semibold text-violet-600">
                {job.companyName}
              </p>

              <p className="mt-2 text-sm text-slate-500">
                {job.location}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm transition hover:bg-slate-100"
          >
            <FiX className="text-xl" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 space-y-6 overflow-y-auto p-6 md:p-8">

          {/* Status */}
          <div className="flex items-center gap-3">
            <span className="font-bold text-slate-700">
              Job Status:
            </span>

            <JobStatusBadge status={job.status} />
          </div>

          {/* Information */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* Company Information */}
            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="mb-6 flex items-center gap-2 font-bold text-blue-600">
                <FiBriefcase />
                COMPANY INFORMATION
              </h3>

              <div className="space-y-5">
                <InfoItem
                  icon={FiBriefcase}
                  label="Company Name"
                  value={job.companyName}
                />

                <InfoItem
                  icon={FiMail}
                  label="Company Email"
                  value={job.companyEmail}
                />

                <InfoItem
                  icon={FiPhone}
                  label="Contact"
                  value={job.contact}
                />
              </div>
            </div>

            {/* Job Information */}
            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="mb-6 flex items-center gap-2 font-bold text-violet-600">
                <FiBriefcase />
                JOB INFORMATION
              </h3>

              <div className="space-y-5">
                <InfoItem
                  icon={FiFileText}
                  label="Job Title"
                  value={job.title}
                />

                <InfoItem
                  icon={FiBriefcase}
                  label="Job Type"
                  value={job.type}
                />

                <InfoItem
                  icon={FiMapPin}
                  label="Location"
                  value={job.location}
                />

                <InfoItem
                  icon={FiFileText}
                  label="Salary"
                  value={job.salary}
                />

                <InfoItem
                  icon={FiFileText}
                  label="Submitted"
                  value={job.submitted}
                />
              </div>
            </div>

            {/* Description */}
            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="mb-4 flex items-center gap-2 font-bold text-slate-500">
                <FiFileText />
                DESCRIPTION
              </h3>

              <p className="text-[15px] leading-7 text-slate-600">
                {job.description}
              </p>
            </div>

            {/* Requirements */}
            <div className="rounded-2xl border border-slate-200 p-5">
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

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 bg-white p-5 md:px-8">

          <JobStatusBadge status={job.status} />

          <div className="flex flex-wrap items-center gap-3">

            {job.status === "Pending" && (
              <>
                <button
                  type="button"
                  onClick={() => onApprove(job.id)}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-600 px-5 font-semibold text-white shadow-md transition hover:shadow-lg"
                >
                  <FiCheckCircle />
                  Approve Job
                </button>

                <button
                  type="button"
                  onClick={() => onReject(job.id)}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 font-semibold text-red-600 transition hover:bg-red-100"
                >
                  <FiXCircle />
                  Reject
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              className="h-11 rounded-full bg-slate-100 px-6 font-semibold text-slate-600 transition hover:bg-slate-200"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
