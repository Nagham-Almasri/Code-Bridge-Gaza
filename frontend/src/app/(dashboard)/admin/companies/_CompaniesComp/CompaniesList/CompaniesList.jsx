"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  useQuery,
  keepPreviousData,
} from "@tanstack/react-query";

import {
  FiSearch,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiEye,
  FiMapPin,
  FiCheckCircle,
  FiClock,
  FiLoader,
} from "react-icons/fi";

import { LuBuilding2 } from "react-icons/lu";

import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";

import CompaniesListSkeleton from "../CompaniesListSkeleton/CompaniesListSkeleton";
import CompanyActions from "../CompanyActions/CompanyActions";

export default function CompaniesList() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [status, setStatus] = useState("");
  const [verified, setVerified] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const limit = 10;

  // Search Debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // Get Companies
  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
    isPlaceholderData,
    refetch,
  } = useQuery({
    queryKey: [
      "adminCompanies",
      {
        search: debouncedSearch,
        status,
        verified,
        sort,
        page,
        limit,
      },
    ],

    queryFn: async ({ signal }) => {
      const params = new URLSearchParams({
        search: debouncedSearch,
        status,
        verified,
        sort,
        page: String(page),
        limit: String(limit),
      });

      const res = await fetch(
        `/api/admin/companies?${params.toString()}`,
        { signal }
      );

      const payload = await res.json();

      if (!res.ok) {
        throw new Error(
          payload.message || "Failed to fetch companies"
        );
      }

      return payload;
    },

    placeholderData: keepPreviousData,
  });

  // Response Data
  const companies = data?.results || [];

  const totalCompanies = data?.pagination?.total;
  const totalPages = data?.pagination?.totalPages;

  const hasNextPage =
    typeof totalPages === "number"
      ? page < totalPages
      : companies.length === limit;

  // Return to previous page if last item is deleted
  useEffect(() => {
    if (
      !isFetching &&
      !isError &&
      data &&
      companies.length === 0 &&
      page > 1
    ) {
      setPage((previous) => previous - 1);
    }
  }, [companies.length, data, isFetching, isError, page]);

  // Reset Filters
  function resetFilters() {
    setSearch("");
    setDebouncedSearch("");
    setStatus("");
    setVerified("");
    setSort("newest");
    setPage(1);
  }

  function handleStatusChange(e) {
    setStatus(e.target.value);
    setPage(1);
  }

  function handleVerifiedChange(e) {
    setVerified(e.target.value);
    setPage(1);
  }

  function handleSortChange(e) {
    setSort(e.target.value);
    setPage(1);
  }

  const selectClasses =
    "h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-10 text-sm font-medium text-slate-600 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100";

  const selectIconClasses =
    "pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400";

  return (
    <div className="min-w-0 space-y-6">

      {/* Search & Filters */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr]">

        {/* Search */}
        <div className="relative sm:col-span-2 xl:col-span-1">

          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400" />

          <input
            type="text"
            aria-label="Search companies"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search companies..."
            className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
          />

        </div>

        {/* Status Filter */}
        <div className="relative">

          <select
            aria-label="Filter by status"
            value={status}
            onChange={handleStatusChange}
            className={selectClasses}
          >
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
          </select>

          <FiChevronDown className={selectIconClasses} />

        </div>

        {/* Verification Filter */}
        <div className="relative">

          <select
            aria-label="Filter by verification"
            value={verified}
            onChange={handleVerifiedChange}
            className={selectClasses}
          >
            <option value="">All Verification</option>
            <option value="true">Verified</option>
            <option value="false">Pending Approval</option>
          </select>

          <FiChevronDown className={selectIconClasses} />

        </div>

        {/* Sorting */}
        <div className="relative">

          <select
            aria-label="Sort companies"
            value={sort}
            onChange={handleSortChange}
            className={selectClasses}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>

          <FiChevronDown className={selectIconClasses} />

        </div>

      </div>

      {/* Companies Section */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">

        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-5 sm:px-6">

          <div className="flex items-center gap-3">

            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <LuBuilding2 size={23} />
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900">
                All Companies
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Manage and verify company accounts
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3">

            {isFetching && !isLoading && (
              <FiLoader className="animate-spin text-violet-600" />
            )}

            <span className="rounded-lg bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700">
              {totalCompanies ?? companies.length} Companies
            </span>

          </div>

        </div>

        {/* Desktop Header */}
        <div className="hidden grid-cols-[minmax(0,2fr)_minmax(0,1fr)_90px_120px_100px_190px] items-center gap-3 border-b border-slate-100 bg-slate-50 px-6 py-4 text-xs font-semibold text-slate-500 2xl:grid">

          <span>Company</span>
          <span>Address</span>
          <span>Status</span>
          <span>Verification</span>
          <span>Joined Date</span>
          <span className="text-right">Actions</span>

        </div>

        {/* Loading */}
        {isLoading ? (

          <CompaniesListSkeleton />

        ) : isError ? (

          <StatesHandler
            type="error"
            title="Unable to load companies"
            description={error?.message}
            action={
              <button
                type="button"
                onClick={() => refetch()}
                disabled={isFetching}
                className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
              >
                {isFetching ? "Retrying..." : "Try Again"}
              </button>
            }
          />

        ) : companies.length === 0 ? (

          <StatesHandler
            type="empty"
            icon={LuBuilding2}
            title="No companies found"
            description="Try changing your search or filters."
            action={
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-xl bg-violet-50 px-4 py-2.5 text-xs font-semibold text-violet-700 hover:bg-violet-100"
              >
                Clear Filters
              </button>
            }
          />

        ) : (

          <div
            className={`grid grid-cols-1 gap-4 p-4 transition-opacity sm:grid-cols-2 2xl:block 2xl:divide-y 2xl:divide-slate-100 2xl:p-0 ${
              isPlaceholderData
                ? "pointer-events-none opacity-50"
                : ""
            }`}
            aria-busy={isFetching}
            inert={isPlaceholderData || undefined}
          >

            {companies.map((company) => (
              <CompanyRow
                key={company._id}
                company={company}
              />
            ))}

          </div>

        )}

        {/* Pagination */}
        {!isLoading && !isError && (
          <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 bg-slate-50/50 px-4 py-4 sm:flex-row sm:px-6">

            <p className="text-xs font-medium text-slate-500">
              Showing {companies.length} companies
              {typeof totalCompanies === "number" &&
                ` of ${totalCompanies}`}
            </p>

            <div className="flex items-center gap-2">

              <button
                type="button"
                aria-label="Previous page"
                disabled={page === 1 || isFetching}
                onClick={() => setPage((prev) => prev - 1)}
                className="flex size-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-violet-300 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronLeft size={18} />
              </button>

              <span className="rounded-lg bg-violet-50 px-4 py-2.5 text-xs font-semibold text-violet-700">
                Page {page}
                {totalPages > 0 && ` of ${totalPages}`}
              </span>

              <button
                type="button"
                aria-label="Next page"
                disabled={!hasNextPage || isFetching}
                onClick={() => setPage((prev) => prev + 1)}
                className="flex size-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-violet-300 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiChevronRight size={18} />
              </button>

            </div>

          </div>
        )}

      </section>

    </div>
  );
}


// ========================================
// Company Row
// ========================================

function CompanyRow({ company }) {
  const status = company.status?.toLowerCase();

  const isVerified = company.approvedByAdmin === true;

  const statusStyles = {
    active: "bg-emerald-50 text-emerald-700",
    paused: "bg-amber-50 text-amber-700",
  };

  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-violet-200 2xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_90px_120px_100px_190px] 2xl:items-center 2xl:gap-3 2xl:rounded-none 2xl:border-0 2xl:px-6 2xl:py-5 2xl:hover:bg-slate-50/70">

      {/* Company Information */}
      <div className="flex min-w-0 items-center gap-3">

        <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-violet-50 text-violet-600">

          {company.logo?.url ? (
            <img
              src={company.logo.url}
              alt={company.companyName || "Company"}
              className="h-full w-full object-cover"
            />
          ) : (
            <LuBuilding2 size={23} />
          )}

        </div>

        <div className="min-w-0 flex-1">

          <Link
            href={`/admin/companies/${company._id}`}
            className="block truncate text-sm font-bold text-slate-800 transition hover:text-violet-600"
          >
            {company.companyName || "Unknown Company"}
          </Link>

          <p
            title={company.email}
            className="mt-1 truncate text-xs text-slate-400"
          >
            {company.email || "No email provided"}
          </p>

        </div>

      </div>

      {/* Address */}
      <div className="flex min-w-0 items-center justify-between gap-3 2xl:block">

        <span className="text-xs text-slate-400 2xl:hidden">
          Address
        </span>

        <div className="flex min-w-0 items-center gap-1.5 text-xs text-slate-600">
          <FiMapPin className="shrink-0" />

          <span
            title={company.address}
            className="truncate"
          >
            {company.address || "Not specified"}
          </span>
        </div>

      </div>

      {/* Account Status */}
      <div className="flex items-center justify-between gap-3 2xl:block">

        <span className="text-xs text-slate-400 2xl:hidden">
          Status
        </span>

        <span
          className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
            statusStyles[status] ||
            "bg-slate-100 text-slate-600"
          }`}
        >
          {status || "Unknown"}
        </span>

      </div>

      {/* Admin Verification */}
      <div className="flex items-center justify-between gap-3 2xl:block">

        <span className="text-xs text-slate-400 2xl:hidden">
          Verification
        </span>

        {isVerified ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-700">
            <FiCheckCircle size={13} />
            Verified
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1.5 text-[11px] font-semibold text-amber-700">
            <FiClock size={13} />
            Pending
          </span>
        )}

      </div>

      {/* Joined Date */}
      <div className="flex items-center justify-between gap-3 2xl:block">

        <span className="text-xs text-slate-400 2xl:hidden">
          Joined Date
        </span>

        <span className="whitespace-nowrap text-xs font-medium text-slate-500">
          {formatDate(company.createdAt)}
        </span>

      </div>

      {/* Actions */}
      <div className="flex flex-col gap-2 border-t border-slate-100 pt-4 2xl:flex-row 2xl:items-center 2xl:justify-end 2xl:border-0 2xl:pt-0">

        <Link
          href={`/admin/companies/${company._id}`}
          title="View company details"
          aria-label="View company details"
          className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-3 py-2.5 text-xs font-semibold text-violet-700 transition hover:bg-violet-100"
        >
          <FiEye size={17} />

          <span className="2xl:hidden">
            View Details
          </span>
        </Link>

        <CompanyActions company={company} />

      </div>

    </div>
  );
}


// Format Date
function formatDate(date) {
  if (!date || isNaN(new Date(date).getTime())) {
    return "—";
  }

  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}