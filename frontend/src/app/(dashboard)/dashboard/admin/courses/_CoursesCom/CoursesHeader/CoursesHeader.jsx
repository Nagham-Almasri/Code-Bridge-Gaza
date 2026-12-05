import Link from "next/link";
import { FiPlus } from "react-icons/fi";

export default function CoursesHeader() {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
          Courses Management
        </h1>

        <p className="mt-1.5 text-sm font-normal text-slate-500">
          Manage courses and monitor student progress
        </p>
      </div>

      <Link
        href="/dashboard/admin/courses/add"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-5 text-sm font-semibold text-white shadow-sm shadow-violet-200/60 transition hover:shadow-md"
      >
        <FiPlus className="text-lg" />
        Add Course
      </Link>
    </div>
  );
}