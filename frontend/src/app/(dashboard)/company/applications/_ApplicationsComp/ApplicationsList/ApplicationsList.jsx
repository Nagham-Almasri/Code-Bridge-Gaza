"use client";

import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { FiUser } from "react-icons/fi";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import ApplicationCard from "../../../jobs/[id]/_JobDetailsCom/ApplicationCard/ApplicatinCard";
import { ApplicationCardSkeleton } from "../../../jobs/[id]/_JobDetailsCom/JobDetailsSkeleton/JobDetailsSkeleton";

const PAGE_SIZE = 10;

const filters = [
  { label: "All", value: "" },
  { label: "Pending", value: "pending" },
  { label: "Accepted", value: "accepted" },
  { label: "Rejected", value: "rejected" },
];

export default function ApplicationsList() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ["companyApplications", status, page],
    placeholderData: keepPreviousData,
    queryFn: async () => {
      const params = new URLSearchParams({ page, limit: PAGE_SIZE });
      if (status) params.set("status", status);

      const res = await fetch(`/api/company/applications?${params}`);
      const payload = await res.json();

      if (!res.ok) {
        throw new Error(payload.message || "Failed to fetch applications");
      }

      return payload;
    },
  });

  const applications = data?.results || [];
  const totalPages = data?.pagination?.pages || 1;

  // Accepting the last card of a filtered page can leave that page empty
  if (data && page > totalPages) setPage(totalPages);

  const pageButton =
    "rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <section className="rounded-2xl border border-[#E9ECF3] bg-white p-5 shadow-sm md:p-7">
      {/* Status Filter */}
      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.label}
            type="button"
            aria-pressed={status === filter.value}
            onClick={() => {
              setStatus(filter.value);
              setPage(1);
            }}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              status === filter.value
                ? "bg-violet-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <ApplicationCardSkeleton key={item} />
          ))}
        </div>
      ) : isError ? (
        <StatesHandler
          type="error"
          title="Unable to load applications"
          description="We couldn't retrieve the applications. Please try again."
          action={
            <button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              className="rounded-lg bg-violet-600 px-5 py-2 text-xs font-semibold text-white transition hover:bg-violet-700 disabled:opacity-50"
            >
              {isFetching ? "Retrying..." : "Try Again"}
            </button>
          }
        />
      ) : applications.length === 0 ? (
        <div className="flex min-h-[260px] items-center justify-center">
          <StatesHandler
            type="empty"
            icon={FiUser}
            title={
              status
                ? `No ${status} applications.`
                : "No applications received yet."
            }
            description={
              status
                ? "Try another status."
                : "New applications for your jobs will appear here."
            }
          />
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((application) => (
            <ApplicationCard
              key={application._id}
              application={application}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            disabled={page === 1 || isFetching}
            onClick={() => setPage((previous) => previous - 1)}
            className={pageButton}
          >
            Previous
          </button>

          <span className="text-xs font-medium text-slate-500">
            Page {page} of {totalPages}
          </span>

          <button
            type="button"
            disabled={page >= totalPages || isFetching}
            onClick={() => setPage((previous) => previous + 1)}
            className={pageButton}
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
}
