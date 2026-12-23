
"use client";
import { formatMajor, formatExperience } from "@/utilities/labels";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import {
  FiArrowLeft,
  FiUser,
  FiMail,
  FiCalendar,
  FiCode,
  FiBriefcase,
  FiShield,
  FiCheckCircle,
  FiAlertCircle,
  FiInfo,
  FiClock,
  FiBookOpen,
  FiFileText,
  FiTarget,
  FiActivity,
  FiDownload,
} from "react-icons/fi";

import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";

import UserDetailsSkeleton from "../UserDetailsSkeleton/UserDetailsSkeleton";
import UserActions from "../UserActions/UserActions";

export default function UserDetailsView({ id }) {
  const {
    data: user,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["adminUserDetails", id],
    enabled: Boolean(id),

    queryFn: async () => {
      const res = await fetch(`/api/admin/users/${id}`);
      const payload = await res.json();

      if (!res.ok) {
        throw new Error(
          payload.message || "Failed to fetch user details"
        );
      }

      return payload.results;
    },
  });

  if (isLoading) {
    return <UserDetailsSkeleton />;
  }

  if (isError || !user) {
    return (
      <StatesHandler
        type="error"
        title="Unable to load user details"
        description={error?.message}
        action={
          <button
            type="button"
            disabled={isFetching}
            onClick={() => refetch()}
            className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
          >
            {isFetching ? "Retrying..." : "Try Again"}
          </button>
        }
      />
    );
  }

  const status = user.status?.toLowerCase();

  const isVerified = user.emailConfirmed === true;

  const statusStyles = {
    active: "bg-emerald-50 text-emerald-700",
    paused: "bg-amber-50 text-amber-700",
  };

  const applications = user.applications || {};
  const enrollments = user.enrollments || {};
  const cv = user.cv || {};

  const stats = [
    {
      label: "Applied Jobs",
      value: user.appliedJobsCount ?? 0,
      icon: FiBriefcase,
      color: "violet",
    },
    {
      label: "Accepted",
      value: applications.accepted ?? 0,
      icon: FiCheckCircle,
      color: "emerald",
    },
    {
      label: "Courses",
      value: user.coursesCount ?? 0,
      icon: FiBookOpen,
      color: "blue",
    },
    {
      label: "Completed Courses",
      value: enrollments.completed ?? 0,
      icon: FiActivity,
      color: "amber",
    },
  ];

  return (
    <div className="min-h-full min-w-0 bg-[#F8FAFD] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">

        {/* Back Link */}
        <Link
          href="/admin/users"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-600"
        >
          <FiArrowLeft size={17} />
          Back to Users
        </Link>

        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            User Details
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            View user profile, activity, learning progress and account information.
          </p>
        </div>

        {/* Profile Header */}
        <section className="overflow-hidden rounded-[24px] border border-slate-200/70 bg-white shadow-sm">

          <div className="relative h-28 overflow-hidden bg-gradient-to-r from-[#254495] via-[#4939A1] to-[#6230A0] sm:h-36">
            <div className="absolute -right-10 -top-20 size-64 rounded-full bg-white/10" />
            <div className="absolute -bottom-24 left-1/3 size-52 rounded-full bg-white/10" />

            <div className="absolute right-6 top-6 flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white">
              <FiShield size={14} />
              User Account
            </div>
          </div>

          <div className="relative px-5 pb-6 sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

              <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-end">

                {/* Avatar */}
                <div className="-mt-12 flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-[5px] border-white bg-violet-50 text-3xl font-bold text-violet-600 shadow-md sm:-mt-14 sm:size-28">
                  {user.profileImage ? (
                    <img
                      src={user.profileImage}
                      alt={user.fullName || "User"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    user.fullName?.charAt(0).toUpperCase() || (
                      <FiUser />
                    )
                  )}
                </div>

                {/* Name */}
                <div className="min-w-0 sm:pb-1">
                  <h2 className="break-words text-xl font-bold text-slate-900 sm:text-2xl">
                    {user.fullName || "Unknown User"}
                  </h2>

                  <p className="mt-1.5 text-sm font-medium capitalize text-slate-500">
                    {formatMajor(user.major) || "Major not specified"}
                  </p>

                  <p className="mt-1 break-all text-xs text-slate-400">
                    {user.email}
                  </p>
                </div>
              </div>

              {/* Status */}
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-3.5 py-2 text-xs font-semibold capitalize ${statusStyles[status] || "bg-slate-100 text-slate-600"}`}>
                  {status || "Unknown"}
                </span>

                <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold ${isVerified ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                  {isVerified ? <FiCheckCircle /> : <FiAlertCircle />}
                  {isVerified ? "Verified" : "Unverified"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            const colors = {
              violet: "bg-violet-50 text-violet-600",
              emerald: "bg-emerald-50 text-emerald-600",
              blue: "bg-blue-50 text-blue-600",
              amber: "bg-amber-50 text-amber-600",
            };

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200/70 bg-white p-4 shadow-sm sm:p-5"
              >
                <div className={`flex size-10 items-center justify-center rounded-xl ${colors[item.color]}`}>
                  <Icon size={20} />
                </div>

                <p className="mt-4 text-2xl font-bold text-slate-900">
                  {item.value}
                </p>

                <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                  {item.label}
                </p>
              </div>
            );
          })}
        </section>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">

          <div className="min-w-0 space-y-6">

            {/* Personal Information */}
            <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-6">

              <SectionHeading
                icon={FiUser}
                title="Personal Information"
                description="Basic user profile information"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InfoItem icon={FiUser} label="Full Name" value={user.fullName} />
                <InfoItem icon={FiMail} label="Email Address" value={user.email} />
                <InfoItem icon={FiCode} label="Major" value={formatMajor(user.major)} />
                <InfoItem icon={FiBriefcase} label="Experience Level" value={formatExperience(user.experienceLevel)} />
                <InfoItem icon={FiCalendar} label="Joined Date" value={formatDate(user.createdAt)} />
                <InfoItem icon={FiClock} label="Last Updated" value={formatDate(user.updatedAt)} />
              </div>
            </section>

            {/* Technical Skills */}
            <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-6">

              <SectionHeading
                icon={FiCode}
                title="Technical Skills"
                description="Skills added to the user's profile"
              />

              {user.skills?.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {user.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border border-violet-200 bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <EmptyMessage message="No technical skills added yet." />
              )}
            </section>

            {/* Career Interests */}
            <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-6">

              <SectionHeading
                icon={FiTarget}
                title="Career Interests"
                description="Fields and career paths the user is interested in"
              />

              {user.careerInterests?.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {user.careerInterests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              ) : (
                <EmptyMessage message="No career interests added yet." />
              )}
            </section>

            {/* Applications */}
            <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-6">

              <SectionHeading
                icon={FiBriefcase}
                title="Job Applications"
                description="Overview of the user's job application activity"
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <MiniStat label="Pending" value={applications.pending} color="amber" />
                <MiniStat label="Accepted" value={applications.accepted} color="emerald" />
                <MiniStat label="Rejected" value={applications.rejected} color="red" />
              </div>
            </section>

            {/* Courses */}
            <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-6">

              <SectionHeading
                icon={FiBookOpen}
                title="Learning Progress"
                description="Course enrollment and completion statistics"
              />

              <div className="space-y-4">
                {[
                  { label: "Enrolled", value: enrollments.enrolled, color: "bg-violet-500" },
                  { label: "In Progress", value: enrollments["in-progress"], color: "bg-blue-500" },
                  { label: "Completed", value: enrollments.completed, color: "bg-emerald-500" },
                  { label: "Dropped", value: enrollments.dropped, color: "bg-red-500" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className={`size-2.5 rounded-full ${item.color}`} />
                      <span className="text-sm font-medium text-slate-600">
                        {item.label}
                      </span>
                    </div>

                    <span className="text-sm font-bold text-slate-900">
                      {item.value ?? 0}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* CV Information */}
            <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-6">

              <SectionHeading
                icon={FiFileText}
                title="CV Information"
                description="User CV generation status"
              />

              <div className="flex flex-col gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <p className="text-sm font-semibold capitalize text-slate-800">
                    {cv.status?.replace("-", " ") || "Unknown"}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {cv.updatedAt
                      ? `Last updated: ${formatDate(cv.updatedAt)}`
                      : "No CV update recorded"}
                  </p>
                </div>

                {cv.pdfUrl ? (
                  <a
                    href={cv.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                  >
                    <FiDownload />
                    View CV
                  </a>
                ) : (
                  <span className="rounded-full bg-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600">
                    No CV Available
                  </span>
                )}
              </div>
            </section>

            {/* Account Information */}
            <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-6">

              <SectionHeading
                icon={FiShield}
                title="Account Information"
                description="Account status and security information"
              />

              <div className="divide-y divide-slate-100">

                <AccountRow
                  label="Account Status"
                  value={status || "Unknown"}
                  verified={status === "active"}
                />

                <AccountRow
                  label="Email Verification"
                  value={isVerified ? "Verified" : "Unverified"}
                  verified={isVerified}
                />

                <AccountRow
                  label="Account Role"
                  value="USER"
                  verified={null}
                />

              </div>
            </section>

          </div>

          {/* Right Sidebar */}
          <aside className="min-w-0 space-y-5">

            <UserActions id={id} user={user} />

            <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-blue-50 p-5">

              <div className="flex items-center gap-2 text-violet-700">
                <FiInfo size={19} />
                <h3 className="text-sm font-bold">
                  Account Management
                </h3>
              </div>

              <p className="mt-3 text-xs leading-6 text-slate-600">
                Manage this user&apos;s account access and status
                using the available administrative actions.
                Personal information cannot be edited from
                this page.
              </p>
            </div>

          </aside>

        </div>
      </div>
    </div>
  );
}


// Section Heading
function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
        <Icon size={21} />
      </div>

      <div>
        <h3 className="text-base font-bold text-slate-900">
          {title}
        </h3>
        <p className="mt-1 text-xs text-slate-400">
          {description}
        </p>
      </div>
    </div>
  );
}


// Information Item
function InfoItem({ icon: Icon, label, value, capitalize }) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-white text-violet-600">
        <Icon size={18} />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-400">
          {label}
        </p>

        <p className={`mt-1.5 break-words text-sm font-semibold text-slate-700 ${capitalize ? "capitalize" : ""}`}>
          {value || "Not specified"}
        </p>
      </div>
    </div>
  );
}


// Mini Statistics
function MiniStat({ label, value, color }) {
  const styles = {
    amber: "bg-amber-50 text-amber-700",
    emerald: "bg-emerald-50 text-emerald-700",
    red: "bg-red-50 text-red-700",
  };

  return (
    <div className={`rounded-xl p-4 text-center ${styles[color]}`}>
      <p className="text-2xl font-bold">
        {value ?? 0}
      </p>
      <p className="mt-1 text-xs font-semibold">
        {label}
      </p>
    </div>
  );
}


// Account Row
function AccountRow({ label, value, verified }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-4">
      <span className="text-sm font-semibold text-slate-600">
        {label}
      </span>

      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
        verified === true
          ? "bg-emerald-50 text-emerald-700"
          : verified === false
            ? "bg-amber-50 text-amber-700"
            : "bg-violet-50 text-violet-700"
      }`}>
        {verified === true ? <FiCheckCircle /> : verified === false ? <FiAlertCircle /> : <FiShield />}
        {value}
      </span>
    </div>
  );
}


// Empty State
function EmptyMessage({ message }) {
  return (
    <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-400">
      {message}
    </p>
  );
}


// Format Date
function formatDate(date) {
  if (!date || isNaN(new Date(date).getTime())) {
    return "Not specified";
  }

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
