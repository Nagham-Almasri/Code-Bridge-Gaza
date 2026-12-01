
import Link from "next/link";
import { FiPlus } from "react-icons/fi";

export default function CoursesHeader() {
  return (
    <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
          Courses Management
        </h1>
        <p className="mt-2 text-base text-slate-500">
          Manage courses and monitor student progress
        </p>
      </div>

      <Link
        href="/add-course"
        className="inline-flex h-[62px] items-center justify-center gap-3 rounded-[20px] bg-gradient-to-r from-blue-500 to-violet-600 px-7 font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-1 hover:shadow-xl"
      >
        <FiPlus className="text-xl" />
        Add Course
      </Link>
    </div>
  );
}
