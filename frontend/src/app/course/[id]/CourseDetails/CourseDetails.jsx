
"use client";

import EnrollmentButton from "@/app/_Components/EnrollmentButton/EnrollmentButton";
import StatesHandler from "@/app/_Components/StatesHandler/StatesHandler";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowLeft,
  FiUser,
  FiClock,
  FiBookOpen,
  FiChevronRight,
  FiPlay,
} from "react-icons/fi";
import { PulseLoader } from "react-spinners";
import CourseDetailsSkeleton from "./DetailsSkeleton";

export default function CourseDetails({ id }) {
const {
  data: courseData,
  isLoading,
  isError,
  error,
  refetch,
} = useQuery({
    queryKey: ["courseDetails", id],
    queryFn: async () => {
      const response = await fetch(`/api/user/course/${id}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch course");
      }

      return data.results;
    },
    enabled: !!id,
  });

if (isLoading) {
  return <CourseDetailsSkeleton />;
}

if (isError) {
  return (
    <StatesHandler
      type="error"
      title="Couldn't load course details"
      description={error?.message || "Something went wrong while loading this course."}
      action={
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => refetch()}
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            Try Again
          </button>

          <Link
            href="/courses"
            className="rounded-xl border border-violet-200 px-5 py-3 text-sm font-semibold text-violet-600 hover:bg-violet-50"
          >
            Back to Courses
          </Link>
        </div>
      }
    />
  );
}

if (!courseData) {
  return (
    <StatesHandler
      type="empty"
      icon={FiBookOpen}
      title="Course not found"
      description="This course may have been removed or is no longer available."
      action={
        <Link
          href="/courses"
          className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
        >
          Browse Courses
        </Link>
      }
    />
  );
}

  return (
    <div>
      {/* Hero */}
      <section>
        <Link
          href="/courses"
          className="mb-8 inline-flex items-center gap-3 text-[14px] font-medium text-slate-500 transition hover:text-violet-600"
        >
          <FiArrowLeft className="text-[17px]" />
          Back to Courses
        </Link>

        <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm">
          {/* Course Image */}
          <div className="relative h-[410px] w-full overflow-hidden">
            <Image
              src={courseData?.imageUrl || "/images/courses1.png"}
              alt={courseData?.title || "Course image"}
              fill
              priority
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

            <div className="absolute bottom-8 left-8">
              <span className="inline-flex rounded-full bg-white px-4 py-1.5 text-[12px] font-bold text-violet-600">
                {courseData?.level}
              </span>

              <h1 className="mt-4 text-[36px] font-extrabold text-white">
                {courseData?.title}
              </h1>
            </div>
          </div>

          {/* Details */}
          <div className="px-8 py-8">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-[14px] font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <FiUser className="text-[18px] text-blue-600" />
                <span>{courseData?.provider || "CodeBridge Gaza Team"}</span>
              </div>

              <div className="flex items-center gap-2">
                <FiClock className="text-[18px] text-violet-600" />
                <span>
                  {courseData?.durationHours
                    ? `${courseData.durationHours} hours`
                    : "Duration not specified"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <FiBookOpen className="text-[18px] text-blue-600" />
                <span>{courseData?.courseLinks?.length || 0} lessons</span>
              </div>

              <div className="flex items-center gap-2 text-violet-600">
                <FiChevronRight className="text-[18px]" />
                <span>{courseData?.category}</span>
              </div>
            </div>

            <p className="mt-7 text-[15px] font-medium leading-7 text-slate-500">
              {courseData?.description}
            </p>

            <EnrollmentButton
              id={courseData?._id}
              cls="mt-7  h-12 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-7 text-[14px] font-bold text-white shadow-md transition hover:shadow-lg"
            >
              <Link href={`/myEnrollment/${courseData?._id}`} className="inline-flex items-center gap-3 ">
              
              <FiPlay className="text-[17px]" />
              Start Learning
              
              </Link>
            </EnrollmentButton>
          </div>
        </div>
      </section>

      {/* Course Curriculum */}
      <section className="mt-10">
        <h2 className="mb-6 text-[22px] font-extrabold text-slate-950">
          Course Curriculum
        </h2>

        {courseData?.courseLinks?.length > 0 ? (
          <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white">
            {courseData.courseLinks.map((link, index) => (
              <a
                key={link._id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-[78px] items-center justify-between border-b border-slate-100 px-8 transition last:border-none hover:bg-gray-50"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-[14px] font-bold text-white">
                    {index + 1}
                  </div>

                  <h3 className="text-[15px] font-semibold text-slate-900">
                    Lesson {index + 1}
                  </h3>
                </div>

                <FiPlay className="text-[18px] text-violet-600" />
              </a>
            ))}
          </div>
        ) : (
          <div className="rounded-[22px] border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <FiBookOpen className="mx-auto mb-4 text-3xl text-slate-400" />

            <h3 className="font-bold text-slate-700">
              No lessons available yet
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Course content will be added soon.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
