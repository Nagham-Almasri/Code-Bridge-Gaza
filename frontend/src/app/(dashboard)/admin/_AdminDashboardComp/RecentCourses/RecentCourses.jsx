
"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { FiBookOpen, FiArrowRight } from "react-icons/fi";
import { RecentCoursesSkeleton } from "../AdminSkeleton/AdminSkeleton";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";


const categoryColors = {
  "artificial intelligence": "bg-purple-50 text-purple-600 border-purple-200",
  database: "bg-blue-50 text-blue-600 border-blue-200",
  programming: "bg-emerald-50 text-emerald-600 border-emerald-200",
  "web development": "bg-orange-50 text-orange-600 border-orange-200",
};

export default function RecentCourses() {
  const {
    data: recentCourses,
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

  const courses = recentCourses?.recent?.courses?.slice(0, 5) ?? [];

  return (
    <section>
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Recently Added Courses
          </h2>

          <p className="mt-1 text-sm font-medium text-slate-500">
            Latest courses on the platform
          </p>
        </div>

        <Link
          href="/admin/courses"
          className="flex shrink-0 items-center gap-2 text-sm font-bold text-blue-600 hover:text-violet-600"
        >
          View All Courses
          <FiArrowRight />
        </Link>
      </div>

      <StatesHandler
        type={
          isLoading
            ? "loading"
            : isError
              ? "error"
              : courses.length === 0
                ? "empty"
                : "success"
        }
        title="No courses yet"
        description="Added courses will appear here."
        skeleton={<RecentCoursesSkeleton />}
      />

      {!isLoading && !isError && courses.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => {
            const category = course.category?.toLowerCase();

            const colorClass =
              categoryColors[category] ??
              "bg-slate-50 text-slate-600 border-slate-200";

            return (
              <div
                key={course._id}
                className="overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-[0_10px_35px_rgba(30,50,100,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="h-[140px] overflow-hidden bg-slate-100">
  {course.imageUrl ? (
    <img
      src={course.imageUrl}
      alt={course.title}
      className="h-full w-full object-cover"
    />
  ) : (
    <div className="flex h-full items-center justify-center bg-gradient-to-r from-blue-500 to-violet-600 text-white">
      <FiBookOpen className="text-3xl" />
    </div>
  )}
</div>

                <div className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="min-w-0 flex-1 text-sm font-extrabold text-slate-900">
                      {course.title}
                    </h3>

                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-bold ${colorClass}`}
                    >
                      {course.category}
                    </span>
                  </div>

                  <div className="mt-2 space-y-1">
                    <p className="text-sm font-medium text-slate-500">
                      {course.technology}
                    </p>

                    <p className="text-xs font-medium capitalize text-slate-400">
                      {course.level}
                    </p>
                  </div>

                  <Link
                    href="/admin/courses"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-violet-600 hover:gap-3"
                  >
                    Manage
                    <FiArrowRight />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
