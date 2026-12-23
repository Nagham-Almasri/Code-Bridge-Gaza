
"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import {
  FiArrowLeft,
  FiMail,
  FiMapPin,
  FiCalendar,
  FiShield,
  FiSettings,
  FiClock,
  FiInfo,
  FiBriefcase,
  FiUsers,
  FiCheckCircle,
  FiXCircle,
  FiActivity,
} from "react-icons/fi";

import { LuBuilding2 } from "react-icons/lu";

import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";

import CompanyActions from "../../../_CompaniesComp/CompanyActions/CompanyActions";
import CompanyDetailsSkeleton from "../CompanyDetailsSkeleton/CompanyDetailsSkeleton";

export default function CompanyDetailsView({ id }) {
  const {
    data: company,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["adminCompanyDetails", id],
    enabled: Boolean(id),

    queryFn: async () => {
      const res = await fetch(`/api/admin/companies/${id}`);
      const payload = await res.json();

      if (!res.ok) {
        throw new Error(
          payload.message || "Failed to fetch company details"
        );
      }

      return payload.results;
    },
  });

  if (isLoading) {
    return <CompanyDetailsSkeleton />;
  }

  if (isError || !company) {
    return (
      <StatesHandler
        type="error"
        title="Unable to load company details"
        description={error?.message || "Something went wrong."}
        action={
          <button
            type="button"
            disabled={isFetching}
            onClick={() => refetch()}
            className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            {isFetching ? "Retrying..." : "Try Again"}
          </button>
        }
      />
    );
  }

  // Account Status
  const status = company.status?.toLowerCase();

  const isActive = status === "active";
  const isApproved = company.approvedByAdmin === true;

  // Email Verification
  const isEmailVerified =
    company.emailConfirmed ?? Boolean(company.confirmEmailAt);

  // Statistics
  const jobs = company.jobs || {};
  const applications = company.applications || {};

  // Recent Jobs
  const recentJobs = company.recentJobs || [];

  const statusStyles = {
    active: "bg-emerald-50 text-emerald-700",
    paused: "bg-amber-50 text-amber-700",
  };

  const approvalStyles = {
    approved: "bg-emerald-50 text-emerald-700",
    pending: "bg-amber-50 text-amber-700",
    rejected: "bg-red-50 text-red-600",
  };

  return (
    <div className="min-h-full min-w-0 bg-[#F8FAFD] px-4 py-6 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-6xl space-y-6">

        {/* Back Link */}
        <Link
          href="/admin/companies"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-600"
        >
          <FiArrowLeft size={17} />
          Back to Companies
        </Link>

        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Company Details
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            View company information, performance and manage account access.
          </p>
        </div>

        {/* Company Profile Header */}
        <section className="overflow-hidden rounded-[24px] border border-slate-200/70 bg-white shadow-sm">

          <div className="relative h-28 overflow-hidden bg-gradient-to-r from-[#254495] via-[#4939A1] to-[#6230A0] sm:h-36">

            <div className="absolute -right-10 -top-20 size-64 rounded-full bg-white/10" />
            <div className="absolute -bottom-24 left-1/3 size-52 rounded-full bg-white/10" />

            <span className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white">
              <LuBuilding2 size={15} />
              Company Account
            </span>

          </div>

          <div className="relative px-5 pb-6 sm:px-8">

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

              <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-end">

                {/* Company Logo */}
                <div className="-mt-12 flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-[5px] border-white bg-violet-50 text-violet-600 shadow-md sm:-mt-14 sm:size-28">

                  {company.logo?.url ? (
                    <img
                      src={company.logo.url}
                      alt={company.companyName || "Company"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <LuBuilding2 size={42} />
                  )}

                </div>

                {/* Company Information */}
                <div className="min-w-0 sm:pb-1">

                  <h2 className="break-words text-xl font-bold text-slate-900 sm:text-2xl">
                    {company.companyName || "Unknown Company"}
                  </h2>

                  <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                    <FiMapPin className="shrink-0" />
                    {company.address || "Address not specified"}
                  </p>

                  <p className="mt-1 break-all text-xs text-slate-400">
                    {company.email}
                  </p>

                </div>

              </div>

              {/* Status Badges */}
              <div className="flex flex-wrap gap-2">

                <StatusBadge
                  value={status || "Unknown"}
                  color={statusStyles[status] || "bg-slate-100 text-slate-600"}
                />

                <StatusBadge
                  value={isApproved ? "Admin Approved" : "Not Approved"}
                  color={
                    isApproved
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }
                />

                <StatusBadge
                  value={isEmailVerified ? "Email Verified" : "Email Unverified"}
                  color={
                    isEmailVerified
                      ? "bg-blue-50 text-blue-700"
                      : "bg-slate-100 text-slate-600"
                  }
                />

              </div>

            </div>

          </div>

        </section>

        {/* Statistics */}
        <section>

          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              Company Statistics
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Overview of company activity and performance.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

            <StatCard
              icon={FiBriefcase}
              title="Total Jobs"
              value={jobs.total ?? 0}
              description={`${jobs.approved ?? 0} approved · ${jobs.pending ?? 0} pending`}
              color="violet"
            />

            <StatCard
              icon={FiCheckCircle}
              title="Approved Jobs"
              value={jobs.approved ?? 0}
              description={`${jobs.rejected ?? 0} rejected jobs`}
              color="emerald"
            />

            <StatCard
              icon={FiUsers}
              title="Total Applications"
              value={applications.total ?? 0}
              description={`${applications.accepted ?? 0} accepted applications`}
              color="blue"
            />

            <StatCard
              icon={FiClock}
              title="Pending Applications"
              value={applications.pending ?? 0}
              description={`${applications.rejected ?? 0} rejected applications`}
              color="amber"
            />

          </div>

        </section>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">

          <div className="min-w-0 space-y-6">

            {/* About Company */}
            <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-6">

              <SectionHeader
                icon={LuBuilding2}
                title="About Company"
                description="Company overview and business information"
              />

              <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
                {company.description || "No company description provided."}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">

                <InfoItem
                  icon={LuBuilding2}
                  label="Company Name"
                  value={company.companyName}
                />

                <InfoItem
                  icon={FiMail}
                  label="Email Address"
                  value={company.email}
                />

                <InfoItem
                  icon={FiMapPin}
                  label="Address"
                  value={company.address}
                />

                <InfoItem
                  icon={FiCalendar}
                  label="Member Since"
                  value={formatDate(company.createdAt)}
                />

                <InfoItem
                  icon={FiClock}
                  label="Last Updated"
                  value={formatDate(company.updatedAt)}
                />

                <InfoItem
                  icon={FiShield}
                  label="Account Role"
                  value={company.role || "COMPANY"}
                />

              </div>

            </section>

            {/* Account Information */}
            <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-6">

              <SectionHeader
                icon={FiShield}
                title="Account Information"
                description="Account status and verification information"
              />

              <div className="divide-y divide-slate-100">

                <AccountItem
                  icon={FiActivity}
                  label="Account Status"
                  description="Current company account state"
                  value={status || "Unknown"}
                  color={statusStyles[status] || "bg-slate-100 text-slate-600"}
                />

                <AccountItem
                  icon={FiMail}
                  label="Email Verification"
                  description="Company email confirmation"
                  value={isEmailVerified ? "Verified" : "Unverified"}
                  color={
                    isEmailVerified
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }
                />

                <AccountItem
                  icon={FiShield}
                  label="Admin Approval"
                  description="Company approval by the administrator"
                  value={isApproved ? "Approved" : "Pending Approval"}
                  color={
                    isApproved
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }
                />

              </div>

            </section>

            {/* Recent Jobs */}
            <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-6">

              <SectionHeader
                icon={FiBriefcase}
                title="Recent Jobs"
                description="Latest job listings published by this company"
              />

              {recentJobs.length > 0 ? (

                <div className="space-y-3">

                  {recentJobs.map((job) => {

                    const jobStatus = job.status?.toLowerCase();
                    const approvalStatus = job.approvalStatus?.toLowerCase();

                    return (
                      <div
                        key={job._id}
                        className="rounded-xl border border-slate-100 p-4 transition hover:border-violet-100 hover:bg-violet-50/20"
                      >

                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                          <div className="min-w-0">

                            <h3 className="break-words text-sm font-bold text-slate-800">
                              {job.title || "Untitled Job"}
                            </h3>

                            <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
                              <FiCalendar size={13} />
                              {formatDate(job.createdAt)}
                            </p>

                          </div>

                          <div className="flex flex-wrap gap-2">

                            <StatusBadge
                              value={jobStatus || "Unknown"}
                              color={
                                jobStatus === "active"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : jobStatus === "closed"
                                    ? "bg-slate-100 text-slate-600"
                                    : "bg-amber-50 text-amber-700"
                              }
                            />

                            <StatusBadge
                              value={approvalStatus || "Unknown"}
                              color={
                                approvalStyles[approvalStatus] ||
                                "bg-slate-100 text-slate-600"
                              }
                            />

                          </div>

                        </div>

                      </div>
                    );
                  })}

                </div>

              ) : (

                <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center">

                  <FiBriefcase className="mx-auto text-3xl text-slate-300" />

                  <p className="mt-3 text-sm font-semibold text-slate-600">
                    No Jobs Yet
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    This company hasn&apos;t published any jobs.
                  </p>

                </div>

              )}

            </section>

          </div>

          {/* Right Side */}
          <aside className="min-w-0 space-y-5">

            {/* Manage Company */}
            <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">

              <SectionHeader
                icon={FiSettings}
                title="Manage Company"
                description="Administrative actions"
              />

              <CompanyActions
                company={company}
                variant="details"
              />

            </section>

            {/* Approval Information */}
            <section className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-blue-50 p-5">

              <div className="flex items-center gap-2 text-violet-700">
                <FiInfo size={19} />

                <h3 className="text-sm font-bold">
                  Approval Information
                </h3>
              </div>

              <p className="mt-3 text-xs leading-6 text-slate-600">
                {isApproved
                  ? "This company has been approved by an administrator and can manage its job listings."
                  : "This company is waiting for administrator approval. Review its information before verifying the account."}
              </p>

            </section>

          </aside>

        </div>

      </div>

    </div>
  );
}


// Section Header
function SectionHeader({ icon: Icon, title, description }) {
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


// Status Badge
function StatusBadge({ value, color }) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${color}`}>
      {value}
    </span>
  );
}


// Statistics Card
function StatCard({ icon: Icon, title, value, description, color }) {

  const colors = {
    violet: "bg-violet-50 text-violet-600",
    emerald: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between gap-3">

        <div className={`flex size-11 items-center justify-center rounded-xl ${colors[color]}`}>
          <Icon size={21} />
        </div>

        <FiActivity className="text-slate-200" size={20} />

      </div>

      <p className="mt-5 text-sm font-medium text-slate-500">
        {title}
      </p>

      <h3 className="mt-1 text-3xl font-extrabold tabular-nums text-slate-900">
        {value}
      </h3>

      <p className="mt-2 text-xs text-slate-400">
        {description}
      </p>

    </div>
  );
}


// Information Item
function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4">

      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-violet-600">
        <Icon size={18} />
      </div>

      <div className="min-w-0">

        <p className="text-xs font-medium text-slate-400">
          {label}
        </p>

        <p className="mt-1.5 break-words text-sm font-semibold text-slate-700">
          {value || "Not specified"}
        </p>

      </div>

    </div>
  );
}


// Account Item
function AccountItem({ icon: Icon, label, description, value, color }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-4">

      <div className="flex items-center gap-3">

        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
          <Icon size={17} />
        </div>

        <div>
          <h4 className="text-sm font-semibold text-slate-700">
            {label}
          </h4>

          <p className="mt-1 text-xs text-slate-400">
            {description}
          </p>
        </div>

      </div>

      <StatusBadge value={value} color={color} />

    </div>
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
