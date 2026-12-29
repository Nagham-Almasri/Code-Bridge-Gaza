
"use client";

import { useQuery } from "@tanstack/react-query";
import { FiBookOpen } from "react-icons/fi";

import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import CourseSkeleton from "../CourseSkeleton/CourseSkeleton";
import CourseCard from "../CourseCard/CourseCard";

export default function UserCourses() {
  const {
    data: userData,
    isPending,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["enrollmentsCourses"],

    queryFn: async () => {
      const response = await fetch("/api/user/userCourses");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to load your courses"
        );
      }

      return data;
    },
  });

  // Get valid enrollments
  const enrollments = Array.isArray(userData?.results)
    ? userData.results.filter((item) => item?.course?._id)
    : [];

  return (
    <section>

      {/* Section Header */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">

        <div>
          <h2 className="text-[23px] font-extrabold text-slate-950">
            Your Courses
          </h2>

          <p className="mt-1 text-[13px] font-medium text-slate-500">
            Continue learning and track your course progress.
          </p>
        </div>

        {!isPending && !isError && (
          <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
            {(userData?.pagination?.total ?? enrollments.length) === 1 ? "1 Course" : `${userData?.pagination?.total ?? enrollments.length} Courses`}
          </span>
        )}

      </div>

      {/* Loading State */}
      {isPending ? (

        <CourseSkeleton count={3} />

      ) : isError ? (

        /* Error State */
        <StatesHandler
          type="error"
          title="Couldn't load your courses"
          description={
            error?.message || "Failed to load enrolled courses."
          }
          action={
            <button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:opacity-50"
            >
              Try Again
            </button>
          }
        />

      ) : enrollments.length > 0 ? (

        /* Enrolled Courses */
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

          {enrollments.map((item) => (
            <CourseCard
              key={item._id}
              course={item}
              href={`/myEnrollment/${item.course._id}`}
            />
          ))}

        </div>

      ) : (

        /* Empty State */
        <div className="rounded-[22px] border border-slate-200 bg-white shadow-sm">

          <StatesHandler
            type="empty"
            icon={FiBookOpen}
            title="No enrolled courses yet"
            description="Explore our available courses and start your learning journey."
            action={
              <a
                href="#course-list"
                className="inline-flex rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
              >
                Explore Courses
              </a>
            }
          />

        </div>

      )}

    </section>
  );
}
