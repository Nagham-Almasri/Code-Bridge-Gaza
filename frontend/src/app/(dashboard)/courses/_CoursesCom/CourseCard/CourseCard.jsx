
import { FiArrowRight } from "react-icons/fi";
import Link from "next/link";

import Image from "next/image";
import EnrollmentButton from "@/app/_Components/EnrollmentButton/EnrollmentButton";

const levelStyles = {
  beginner: "border-emerald-200 bg-emerald-50 text-emerald-600",
  intermediate: "border-blue-200 bg-blue-50 text-blue-600",
  advanced: "border-violet-200 bg-violet-50 text-violet-600",
};

// enrolled: the user already joined this course (used in the "All Courses" list).
export default function CourseCard({ course, href, enrolled = false }) {
  const isEnrollment = Boolean(course?.course);

  const courseData = isEnrollment ? course.course : course;
  const showContinue = isEnrollment || enrolled;

  const progress = Math.min(
    100,
    Math.max(0, Number(course?.progress) || 0)
  );

  const courseHref =
    enrolled && !isEnrollment
      ? `/myEnrollment/${courseData?._id}`
      : href || `/course/${courseData?._id}`;

  if (!courseData) return null;

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">

      {/* Full Card Link */}
      <Link
        href={courseHref}
        aria-label={`View ${courseData.title}`}
        className="absolute inset-0 z-0"
      />

  {/* Course Image */}
<div className="relative h-40 w-full overflow-hidden bg-slate-100">
  {courseData?.imageUrl ? (
    <Image
      src={courseData.imageUrl}
      alt={courseData.title || "Course image"}
      fill
      sizes="(max-width: 768px) 100vw, 33vw"
      className="object-cover"
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center text-slate-400">
      <span className="text-sm font-medium">No Image Available</span>
    </div>
  )}
</div>

      {/* Content */}
      <div className="relative z-10 pointer-events-none flex flex-1 flex-col px-5 py-5">

        {/* Title + Level */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="mt-1 text-[13px] font-extrabold text-slate-950">
            {courseData.title}
          </h3>

          <span
            className={`shrink-0 rounded-full border px-3 py-1 text-[10px] font-semibold capitalize ${
              levelStyles[courseData.level] || ""
            }`}
          >
            {courseData.level}
          </span>
        </div>

        {/* Category */}
        <p className="mt-3 text-[14px] font-medium capitalize text-slate-500">
          {courseData.category}
        </p>

        {/* Description */}
        <p className="mt-2 flex-1 text-[12px] font-medium leading-5 text-slate-500">
          {courseData.description}
        </p>

        {/* Course Progress */}
        {isEnrollment && (
          <div className="mt-5 space-y-2">

            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600">
                Your Progress
              </span>

              <span className="text-xs font-bold text-violet-600">
                {progress}%
              </span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-600 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="text-[11px] text-slate-400">
              {progress === 100
                ? "Course completed!"
                : `${progress}% completed`}
            </p>

          </div>
        )}

        {/* Actions */}
        <div className="pointer-events-auto relative z-20 mt-3 space-y-3">

          <Link
            href={courseHref}
            className={`flex h-11 w-full items-center justify-center gap-3 rounded-xl text-[13px] font-bold transition cursor-pointer ${
              courseData.status === "active"
                ? "bg-gradient-to-r from-blue-500 to-violet-600 text-white hover:shadow-md"
                : "border border-violet-600 bg-white text-violet-600 hover:bg-violet-50"
            }`}
          >
            {showContinue ? "Continue Learning" : "View Course"}
            <FiArrowRight className="text-[18px]" />
          </Link>

          {courseData.status === "active" && !showContinue && (
            <EnrollmentButton
              id={courseData._id}
              cls="h-11 w-full rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-[13px] font-bold text-white transition hover:shadow-md"
            >
              Enroll
            </EnrollmentButton>
          )}

        </div>
      </div>
    </article>
  );
}
