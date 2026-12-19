
'use client'
import { LuBuilding2 } from "react-icons/lu";

import {
  FiMail,
  FiMapPin,
  FiCalendar,
  FiEdit3,
  FiShield,
  FiCheckCircle,
  FiClock,
  FiActivity,
} from "react-icons/fi";
import { useQuery } from "@tanstack/react-query";
import CompanyProfileSkeleton from "../CompanyProfileSkeleton/CompanyProfileSkeleton";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import Link from "next/link";


export default function CompanyProfileView() {

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["companyProfile"],
    queryFn: async () => {
      const res = await fetch("/api/company/dashboard");
      const payload = await res.json();

      if (!res.ok) {
        throw new Error(
          payload.message || "Failed to fetch company profile"
        );
      }

      return payload;
    },
  });

  // Loading State
  if (isPending) {
    return (
      <StatesHandler
        type="loading"
        skeleton={<CompanyProfileSkeleton />}
      />
    );
  }

  // Error State
  if (isError && !data) {
    return (
      <StatesHandler
        type="error"
        title="Couldn't load your company profile"
        description={
          error?.message || "Please try again later."
        }
        action={
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isFetching ? "Retrying..." : "Try Again"}
          </button>
        }
      />
    );
  }


  const isActive = data?.status === "active";
  const isVerified = Boolean(data?.confirmEmailAt);
  const isApproved = data?.approvedByAdmin === true;

  const joinedDate = data?.createdAt
    ? new Date(data?.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Not available";

  return (
    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">

      {/* Left Profile Card */}
      <div className="min-w-0 lg:col-span-1">

        <section className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">

          {/* Company Logo */}
          <div className="flex flex-col items-center">
 {data?.logo?.url ? (
  <img
    src={data.logo.url}
    alt={`${data?.companyName || "Company"} logo`}
    className="size-40 rounded-full border-[6px] border-violet-200 object-cover shadow-xl"
  />
) : (
  <div className="flex size-40 items-center justify-center rounded-full border-[6px] border-violet-200 bg-violet-50 text-violet-600 shadow-xl">
    <LuBuilding2 size={65} />
  </div>
)}

            {/* Company Name */}
            <h2 className="mt-9 capitalize break-words text-center text-2xl font-bold text-slate-950">
              {data.companyName || "Company"}
            </h2>

            <p className="mt-2 text-center font-semibold text-slate-500">
              Company Account
            </p>

            {/* Status */}
            <span
              className={`mt-4 rounded-full capitalize px-4 py-1.5 text-xs font-semibold capitalize ${
                isActive
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {data.status || "Unknown"}
            </span>
          </div>

          <div className="my-8 h-px bg-slate-200" />

          {/* Contact Information */}
          <div className="space-y-6">

            {/* Email */}
            <div className="flex items-center gap-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <FiMail className="text-lg" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-500">
                  Email
                </p>

                <p className="mt-1 break-all text-sm text-slate-900">
                  {data.email || "Not provided"}
                </p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-center gap-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <FiMapPin className="text-lg" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-500">
                  Address
                </p>

                <p className="mt-1 capitalize break-words text-sm text-slate-900">
                  {data.address || "Not provided"}
                </p>
              </div>
            </div>

            {/* Member Since */}
            <div className="flex items-center gap-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <FiCalendar className="text-lg" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-500">
                  Member Since
                </p>

                <p className="mt-1 text-sm text-slate-900">
                  {joinedDate}
                </p>
              </div>
            </div>

          </div>
        </section>
      </div>

      {/* Right Profile Content */}
      <div className="min-w-0 space-y-5 lg:col-span-2">

        {/* About Company Card */}
        <section className="rounded-[30px] border border-slate-100 bg-white p-5 shadow-sm md:p-8">

          <span className="inline-flex rounded-full border border-violet-200 bg-violet-50 px-3 py-2 text-sm font-medium uppercase tracking-wide text-violet-600">
            Company Profile
          </span>

          <h1 className="mt-7 capitalize break-words text-xl font-bold tracking-tight text-slate-950 md:text-3xl">
            {data.companyName || "Company"}
          </h1>

          <p className="mt-4 bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-md font-semibold text-transparent">
            About Company
          </p>

          <p className="mt-8 max-w-3xl capitalize whitespace-pre-wrap break-words text-[17px] font-medium leading-8 text-slate-500">
            {data.description ||
              "No company description added yet."}
          </p>

          {/* Edit Button */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={`/company/settings`}
              className="inline-flex items-center justify-center gap-3 rounded-xl border-2 border-violet-600 bg-white p-4 text-[16px] font-bold text-violet-600 transition hover:bg-violet-50"
            >
              <FiEdit3 className="text-[22px]" />
              Edit Profile
            </Link>
          </div>
        </section>

        {/* Account Information Card */}
        <section className="rounded-[30px] border border-slate-100 bg-white p-5 shadow-sm md:p-8">

          {/* Card Heading */}
          <div className="mb-6 flex items-center gap-4">
            <div className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
              <FiShield className="text-2xl" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-950">
                Account Information
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Manage your account and verification status.
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100">

            {/* Account Status */}
            <div className="flex flex-wrap items-center justify-between gap-3 py-5">
              <div className="flex items-center gap-3">
                <FiActivity className="text-lg text-violet-600" />

                <span className="text-sm font-semibold text-slate-600">
                  Account Status
                </span>
              </div>

              <span
                className={`rounded-full px-4 py-2 text-xs font-semibold capitalize ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {data.status || "Unknown"}
              </span>
            </div>

            {/* Email Verification */}
            <div className="flex flex-wrap items-center justify-between gap-3 py-5">
              <div className="flex items-center gap-3">
                <FiMail className="text-lg text-violet-600" />

                <span className="text-sm font-semibold text-slate-600">
                  Email Verification
                </span>
              </div>

              <span
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${
                  isVerified
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {isVerified ? <FiCheckCircle /> : <FiClock />}

                {isVerified ? "Verified" : "Not Verified"}
              </span>
            </div>

            {/* Admin Approval */}
            <div className="flex flex-wrap items-center justify-between gap-3 py-5">
              <div className="flex items-center gap-3">
                <FiShield className="text-lg text-violet-600" />

                <span className="text-sm font-semibold text-slate-600">
                  Admin Approval
                </span>
              </div>

              <span
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${
                  isApproved
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {isApproved ? <FiCheckCircle /> : <FiClock />}

                {isApproved ? "Approved" : "Not approved yet"}
              </span>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}