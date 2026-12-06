'use client'

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function RecentUsers() {
  const {
    data: recentUsers,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["adminDashboard"],
    queryFn: async () => {
      const response = await fetch("/api/admin/dashboard");

      if (!response.ok) {
        throw new Error("Failed to fetch dashboard");
      }

      const payload = await response.json();
      return payload.results;
    },
  });


  const users = recentUsers?.recent?.users?.slice(0, 5) ?? [];

  return (
    <section className="rounded-[26px] border border-slate-200/80 bg-white p-7 shadow-[0_10px_35px_rgba(30,50,100,0.05)]">

      <div className="mb-7 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-md font-extrabold text-slate-900">
            Recent Users
          </h2>

          <p className="mt-1 text-xs font-medium text-slate-500">
            Recently registered
          </p>
        </div>

        <Link
          href="/dashboard/admin/users"
          className="flex shrink-0 items-center gap-2 text-sm font-bold text-blue-600 hover:text-violet-600"
        >
          View All
          <FiArrowRight />
        </Link>
      </div>

      <div className="space-y-5">

        {isLoading && (
          <p className="py-8 text-sm text-center text-slate-400">Loading users...</p>
        )}

        {isError && (
          <p className="py-8 text-sm text-center text-red-500">
            Failed to load users.
          </p>
        )}

        {!isLoading && !isError && users.length === 0 && (
          <p className="py-8 text-center text-sm text-slate-400">
            No users found.
          </p>
        )}

        {!isLoading && !isError && users.map((user) => (
          <div
            key={user._id}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-sm font-bold text-white">
              {user.fullName
                ?.split(" ")
                .map((part) => part[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-bold text-slate-900">
                {user.fullName}
              </h3>

              <p className="truncate text-xs font-medium text-slate-500">
                {user.major}
              </p>
            </div>

            <span className="hidden shrink-0 text-xs font-medium text-slate-400 sm:block">
              {user.createdAt
                ? new Date(user.createdAt).toLocaleDateString()
                : ""}
            </span>
          </div>
        ))}

      </div>
    </section>
  );
}