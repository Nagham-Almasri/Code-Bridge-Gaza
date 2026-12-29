
"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { FiArrowRight, FiBookOpen } from "react-icons/fi";
import { LatestCoursesSkeleton } from "../DashboardSkeleton/DashboardSkeleton";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";

export default function LatestCourses() {
  const {
    data: userData,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["completedCourses"],
    queryFn: async () => {
      const response = await fetch("/api/user/completedCourses");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch completed courses");
      }

      return data;
    },
  });

  const completedCourses = userData?.results || [];

  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-200 bg-white">

      {/* Header */}
      <div className="mb-2 flex items-center justify-between border-b border-slate-100 px-6 py-6">
        <h2 className=" font-extrabold text-slate-950">
          Completed Courses
        </h2>

        <Link
          href="/courses"
          className="mt-3 sm:mt-0 flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-violet-600"
        >
          View All
          <FiArrowRight className="text-lg" />
          
        </Link>
      </div>

      {/* Courses */}
      <div className="px-6 py-3">

        {isPending ? (
  <LatestCoursesSkeleton />
        ) : isError ? (
          <StatesHandler
            type="error"
            icon={FiBookOpen}
            title="Couldn't load completed courses"
            description="Something went wrong while fetching your courses. Please try again later."
          />

        ) : completedCourses.length > 0 ? (
          completedCourses.map((enrollment, index) => (
            <div
              key={enrollment?._id || enrollment?.course?._id}
              className={`flex items-center gap-3 py-4 ${
                index !== completedCourses.length - 1
                  ? "border-b border-slate-100"
                  : ""
              }`}
            >
              {/* Icon */}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <FiBookOpen className="text-base" />
              </div>

              {/* Course Info */}
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-xs font-bold text-slate-950">
                  {enrollment?.course?.title}
                </h3>

                <p className="mt-1 truncate text-xs font-medium capitalize text-slate-500">
                  {enrollment?.course?.category}
                </p>
              </div>

              {/* View */}
              <Link
                href={`/myEnrollment/${enrollment?.course?._id}`}
                className="shrink-0 rounded-xl bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-600 transition hover:bg-violet-100"
              >
                View
              </Link>
            </div>
          ))

        ) : (
          <StatesHandler
            icon={FiBookOpen}
            title="Your learning journey is in progress!"
            description="You haven't completed any courses yet. Keep learning, and your achievements will appear here."
            action={
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-5 py-2.5 text-xs font-bold text-white transition hover:shadow-md"
              >
                Explore Courses
                <FiArrowRight />
              </Link>
            }
          />
        )}

      </div>
    </section>
  );
}
