
"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { FiBookOpen } from "react-icons/fi";

export default function LatestCourses() {
  const { data: userData, isPending, isError } = useQuery({
    queryKey: ["completedCourses"],
    queryFn: async () => {
      const response = await fetch("/api/completedCourses");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch completed courses");
      }

      return data;
    },
  });

  const completedCourses = userData?.results || [];

  return (
    <section className="rounded-[28px] border border-slate-200 bg-white px-5 py-5">
      <div className="mb-4 flex items-center justify-between border-b border-slate-100 px-7 py-7">
        <h2 className="text-sm font-extrabold text-slate-950">
          Completed Courses
        </h2>

        <Link
          href="/courses"
          className="text-[12px] font-bold text-blue-600 transition hover:text-violet-600"
        >
          View All
        </Link>
      </div>

      <div>
        {isPending ? (
          <p className="py-6 text-center text-sm text-slate-400">
            Loading courses...
          </p>
        ) : isError ? (
          <p className="py-6 text-center text-sm text-red-500">
            Failed to load courses.
          </p>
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
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <FiBookOpen className="text-[15px]" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-[13px] font-bold text-slate-950">
                  {enrollment?.course?.title}
                </h3>

                <p className="mt-1 truncate text-[10px] font-medium text-slate-500">
                  {enrollment?.course?.category}
                </p>
              </div>

              <Link
                href={`/courses/${enrollment?.course?._id}`}
                className="shrink-0 rounded-xl bg-violet-50 px-3 py-1.5 text-[12px] font-bold text-violet-600 transition hover:bg-violet-100"
              >
                View
              </Link>
            </div>
          ))
        ) : (
          <p className="font-semibold text-slate-700 text-center my-10 text-md">
            You haven't completed any courses yet.
          </p>
        )}
      </div>
    </section>
  );
}
