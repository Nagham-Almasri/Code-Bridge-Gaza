import { FiArrowRight } from "react-icons/fi";
import Link from "next/link";
import EnrollmentButton from "../EnrollmentButton/EnrollmentButton";

const levelStyles = {
  Beginner: "border-emerald-200 bg-emerald-50 text-emerald-600",
  Intermediate: "border-blue-200 bg-blue-50 text-blue-600",
  Advanced: "border-violet-200 bg-violet-50 text-violet-600",
};

export default function CourseCard({ course, reason, score }) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">

      {/* Full Card Link */}
      <Link
        href={`/course/${course?._id}`}
        aria-label={`View ${course?.title}`}
        className="absolute inset-0 z-0"
      />

      {/* Course Image */}
      <div className="pointer-events-none relative z-10 flex h-40 items-center justify-center bg-slate-100 text-slate-400">
        No image available
      </div>

      {/* Content */}
      <div className="relative z-10 pointer-events-none flex flex-1 flex-col px-5 py-5">

        {/* Title + Level */}
        <div className="flex items-start justify-between">
          <h3 className="mt-1 text-[13px] font-extrabold text-slate-950">
            {course?.title}
          </h3>

          <span
            className={`shrink-0 rounded-full border px-3 py-1 text-[10px] font-semibold ${
              levelStyles[course?.level] || ""
            }`}
          >
            {course?.level}
          </span>
        </div>

        {/* Category */}
        <p className="mt-3 text-[14px] font-medium text-slate-500">
          {course?.category}
        </p>

        {/* Description */}
        <p className="mt-2 flex-1 text-[12px] font-medium leading-5 text-slate-500">
          {course?.description}
        </p>

        {/* Actions */}
        <div className="pointer-events-auto relative z-20 mt-3 space-y-3">

          <Link
            href={`/course/${course?._id}`}
            className={`flex h-11 w-full items-center justify-center gap-3 rounded-xl text-[13px] font-bold transition cursor-pointer ${
              course?.status === "active"
                ? "bg-gradient-to-r from-blue-500 to-violet-600 text-white hover:shadow-md"
                : "border border-violet-600 bg-white text-violet-600 hover:bg-violet-50"
            }`}
          >
            View Course
            <FiArrowRight className="text-[18px]" />
          </Link>

          {course?.status === "active" && (
            <EnrollmentButton
              id={course?._id}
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