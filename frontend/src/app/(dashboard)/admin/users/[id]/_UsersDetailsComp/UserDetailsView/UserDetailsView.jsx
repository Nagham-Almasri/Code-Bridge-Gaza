"use client";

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

  // Loading State
  if (isLoading) {
    return <UserDetailsSkeleton />;
  }

  // Error State
  if (isError || !user) {
    return (
      <StatesHandler
        type="error"
        title="Unable to load user details"
        description={
          error?.message ||
          "Something went wrong while loading this user."
        }
        action={
          <button
            type="button"
            disabled={isFetching}
            onClick={() => refetch()}
            className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:opacity-50"
          >
            {isFetching ? "Retrying..." : "Try Again"}
          </button>
        }
      />
    );
  }

  const status = user.status?.toLowerCase();

  const isVerified = Boolean(user.confirmEmailAt);

  const statusStyles = {
    active: "bg-emerald-50 text-emerald-700",
    paused: "bg-amber-50 text-amber-700",
  };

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

          <p className="mt-2 text-sm leading-6 text-slate-500">
            View user information and manage account access.
          </p>
        </div>

        {/* Profile Header */}
        <section className="overflow-hidden rounded-[24px] border border-slate-200/70 bg-white shadow-sm">

          {/* Cover */}
          <div className="relative h-28 overflow-hidden bg-gradient-to-r from-[#254495] via-[#4939A1] to-[#6230A0] sm:h-36">

            <div className="absolute -right-10 -top-20 size-64 rounded-full bg-white/10" />

            <div className="absolute -bottom-24 left-1/3 size-52 rounded-full bg-white/10" />

            <div className="absolute right-6 top-6 flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white">
              <FiShield size={14} />
              User Account
            </div>

          </div>

          {/* Profile Information */}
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
                    {user.major || "Major not specified"}
                  </p>

                  <p className="mt-1 break-all text-xs text-slate-400">
                    {user.email || "No email provided"}
                  </p>

                </div>

              </div>

              {/* Account Status */}
              <div className="flex flex-wrap items-center gap-2">

                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold capitalize ${
                    statusStyles[status] ||
                    "bg-slate-100 text-slate-600"
                  }`}
                >
                  <span
                    className={`size-2 rounded-full ${
                      status === "active"
                        ? "bg-emerald-500"
                        : status === "paused"
                          ? "bg-amber-500"
                          : "bg-slate-400"
                    }`}
                  />

                  {status || "Unknown"}
                </span>

                <span className="rounded-full bg-violet-50 px-3.5 py-2 text-xs font-semibold text-violet-700">
                  {user.role || "USER"}
                </span>

              </div>

            </div>

          </div>

        </section>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">

          {/* Left Side */}
          <div className="min-w-0 space-y-6">

            {/* Personal Information */}
            <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-6">

              <div className="mb-6 flex items-center gap-3">

                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <FiUser size={21} />
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Personal Information
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    Basic user profile information
                  </p>
                </div>

              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <InfoItem
                  icon={FiUser}
                  label="Full Name"
                  value={user.fullName}
                />

                <InfoItem
                  icon={FiMail}
                  label="Email Address"
                  value={user.email}
                />

                <InfoItem
                  icon={FiCode}
                  label="Major"
                  value={user.major}
                  capitalize
                />

                <InfoItem
                  icon={FiBriefcase}
                  label="Experience Level"
                  value={user.experienceLevel}
                  capitalize
                />

                <InfoItem
                  icon={FiCalendar}
                  label="Joined Date"
                  value={formatDate(user.createdAt)}
                />

                <InfoItem
                  icon={FiClock}
                  label="Last Updated"
                  value={formatDate(user.updatedAt)}
                />

              </div>

            </section>

            {/* Account Information */}
            <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-6">

              <div className="mb-6 flex items-center gap-3">

                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <FiShield size={21} />
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Account Information
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    Account status and security information
                  </p>
                </div>

              </div>

              <div className="divide-y divide-slate-100">

                {/* Account Status */}
                <div className="flex flex-wrap items-center justify-between gap-3 py-4">

                  <div>
                    <h4 className="text-sm font-semibold text-slate-700">
                      Account Status
                    </h4>

                    <p className="mt-1 text-xs text-slate-400">
                      Current user account state
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                      statusStyles[status] ||
                      "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {status || "Unknown"}
                  </span>

                </div>

                {/* Email Verification */}
                <div className="flex flex-wrap items-center justify-between gap-3 py-4">

                  <div>
                    <h4 className="text-sm font-semibold text-slate-700">
                      Email Verification
                    </h4>

                    <p className="mt-1 text-xs text-slate-400">
                      User email confirmation status
                    </p>
                  </div>

                  {user.confirmEmailAt === undefined ? (

                    <span className="text-xs text-slate-400">
                      Not available
                    </span>

                  ) : isVerified ? (

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                      <FiCheckCircle size={14} />
                      Verified
                    </span>

                  ) : (

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
                      <FiAlertCircle size={14} />
                      Unverified
                    </span>

                  )}

                </div>

                {/* Role */}
                <div className="flex items-center justify-between gap-3 py-4">

                  <div>
                    <h4 className="text-sm font-semibold text-slate-700">
                      Account Role
                    </h4>

                    <p className="mt-1 text-xs text-slate-400">
                      Assigned platform permissions
                    </p>
                  </div>

                  <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
                    {user.role || "USER"}
                  </span>

                </div>

              </div>

            </section>

          </div>

          {/* Right Side */}
          <aside className="min-w-0 space-y-5">

            <UserActions id={id} user={user} />

            {/* Account Notice */}
            <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-blue-50 p-5">

              <div className="flex items-center gap-2 text-violet-700">
                <FiInfo size={19} />

                <h3 className="text-sm font-bold">
                  Account Management
                </h3>
              </div>

              <p className="mt-3 text-xs leading-6 text-slate-600">
                You can manage this user's account access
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

        <p
          className={`mt-1.5 break-words text-sm font-semibold text-slate-700 ${
            capitalize ? "capitalize" : ""
          }`}
        >
          {value || "Not specified"}
        </p>

      </div>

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