
"use client";

import {
  FiX,
  FiMail,
  FiPhone,
  FiBriefcase,
  FiBookOpen,
  FiFileText,
  FiCheckCircle,
  FiSlash,
  FiTrash2,
} from "react-icons/fi";

export default function UserDetailsModal({
  user,
  onClose,
  onToggleStatus,
  onDelete,
}) {
  if (!user) return null;

  const isActive = user.status === "Active";

  const stats = [
    {
      value: user.jobsApplied ?? 0,
      label: "Jobs Applied",
      icon: FiBriefcase,
      style: "bg-blue-50 border-blue-200 text-blue-600",
    },
    {
      value: user.coursesTaken ?? 0,
      label: "Courses Taken",
      icon: FiBookOpen,
      style: "bg-purple-50 border-purple-200 text-purple-600",
    },
    {
      value: user.cvStatus || "Not Added",
      label: "CV Status",
      icon: FiFileText,
      style: "bg-emerald-50 border-emerald-200 text-emerald-600",
    },
  ];

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-md"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="user-details-title"
        className="flex max-h-[82vh] w-full max-w-[850px] flex-col overflow-hidden rounded-[30px] bg-white shadow-2xl"
      >

        {/* Header */}
        <div className="shrink-0 bg-gradient-to-r from-blue-50 to-violet-50 px-7 py-8 sm:px-10">

          <div className="flex items-start justify-between gap-4">

            <div className="flex min-w-0 items-start gap-6">

              {/* Avatar */}
              <div className="flex h-[82px] w-[82px] shrink-0 items-center justify-center rounded-[22px] bg-gradient-to-br from-blue-500 to-violet-600 text-3xl font-extrabold text-white shadow-lg shadow-violet-200">
                {user.initial || user.name?.charAt(0) || "U"}
              </div>

              {/* User Info */}
              <div className="min-w-0 pt-0.5">

                <h2
                  id="user-details-title"
                  className="text-xl font-extrabold text-slate-900 sm:text-2xl"
                >
                  {user.name}
                </h2>

                <p className="mt-1 text-base font-bold text-violet-600 sm:text-lg">
                  {user.major}
                </p>

                <div className="mt-3 flex flex-col gap-2 text-sm text-slate-600 sm:flex-row sm:flex-wrap sm:gap-5">

                  <span className="flex items-center gap-2">
                    <FiMail className="shrink-0 text-lg" />
                    {user.email}
                  </span>

                  <span className="flex items-center gap-2">
                    <FiPhone className="shrink-0 text-lg" />
                    {user.phone || "Not provided"}
                  </span>

                </div>
              </div>
            </div>

            {/* Close */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-slate-500 shadow-md transition hover:bg-slate-100 hover:text-violet-600"
            >
              <FiX className="text-2xl" />
            </button>

          </div>
        </div>

        {/* Scrollable Content */}
        <div className="min-h-0 flex-1 overflow-y-auto px-7 py-8 sm:px-10">

          {/* Account Status */}
          <div className="mb-8 flex flex-wrap items-center gap-4">

            <h3 className="text-base font-extrabold text-slate-700">
              Account Status:
            </h3>

            <span
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${
                isActive
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-orange-100 text-orange-700"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isActive ? "bg-emerald-500" : "bg-orange-500"
                }`}
              />

              {user.status}
            </span>

          </div>

          {/* Statistics */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className={`flex min-h-[110px] flex-col items-center justify-center rounded-[22px] border p-5 ${stat.style}`}
                >
                  <div className="flex items-center gap-2">

                    {stat.label === "CV Status" && (
                      <Icon className="text-xl" />
                    )}

                    <span className="text-3xl font-extrabold">
                      {stat.value}
                    </span>

                  </div>

                  {stat.label !== "CV Status" && (
                    <div className="mt-2 flex items-center gap-2 text-sm font-bold text-slate-600">
                      <Icon className="text-lg" />
                      {stat.label}
                    </div>
                  )}

                  {stat.label === "CV Status" && (
                    <p className="mt-2 text-sm font-bold text-slate-600">
                      {stat.label}
                    </p>
                  )}

                </div>
              );
            })}

          </div>

          {/* Skills */}
          <section className="mb-8">

            <h3 className="mb-4 flex items-center gap-3 text-lg font-extrabold text-slate-700">
              <FiCheckCircle className="text-xl" />
              Skills
            </h3>

            <div className="flex flex-wrap gap-3">

              {user.skills?.length > 0 ? (
                user.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-base font-bold text-blue-600"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm text-slate-400">
                  No skills added yet.
                </p>
              )}

            </div>
          </section>

          {/* Jobs Applied To */}
          <section className="mb-8">

            <h3 className="mb-4 flex items-center gap-3 text-lg font-extrabold text-slate-700">
              <FiBriefcase className="text-xl" />
              Jobs Applied To
            </h3>

            <div className="space-y-3">

              {user.jobsAppliedTo?.length > 0 ? (
                user.jobsAppliedTo.map((job, index) => (
                  <div
                    key={`${job}-${index}`}
                    className="flex items-center gap-4 rounded-[20px] border border-slate-200 bg-gradient-to-r from-slate-50 to-blue-50/70 px-5 py-4"
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-violet-500" />

                    <p className="font-medium text-slate-800">
                      {job}
                    </p>
                  </div>
                ))
              ) : (
                <p className="rounded-xl bg-slate-50 p-5 text-sm text-slate-400">
                  No job applications yet.
                </p>
              )}

            </div>
          </section>

          {/* Additional Information */}
          <div className="mb-8 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2">

            <div>
              <p className="text-sm font-semibold text-slate-400">
                Location
              </p>
              <p className="mt-1 font-bold text-slate-700">
                {user.location || "Not provided"}
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-400">
                Registration Date
              </p>
              <p className="mt-1 font-bold text-slate-700">
                {user.joinedAt || "Not available"}
              </p>
            </div>

          </div>

          {/* Account Actions */}
          <div className="border-t border-slate-200 pt-6">

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">

              {/* Activate */}
              <button
                type="button"
                disabled={isActive}
                onClick={() => onToggleStatus(user.id)}
                className="flex h-[54px] items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-6 font-bold text-emerald-700 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiCheckCircle className="text-xl" />
                Activate Account
              </button>

              {/* Suspend */}
              <button
                type="button"
                disabled={!isActive}
                onClick={() => onToggleStatus(user.id)}
                className="flex h-[54px] items-center justify-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-6 font-bold text-orange-700 transition hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiSlash className="text-xl" />
                Suspend Account
              </button>

              {/* Delete */}
              <button
                type="button"
                onClick={() => onDelete(user.id)}
                className="flex h-[54px] items-center justify-center gap-2 rounded-full border border-red-200 bg-red-50 px-6 font-bold text-red-600 transition hover:bg-red-100"
              >
                <FiTrash2 className="text-xl" />
                Delete Account
              </button>

            </div>

            {/* Close Button */}
            <div className="mt-4 flex justify-end">

              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-slate-100 px-7 py-3 font-bold text-slate-700 transition hover:bg-slate-200"
              >
                Close
              </button>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
