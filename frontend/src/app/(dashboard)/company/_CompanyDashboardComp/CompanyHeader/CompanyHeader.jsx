
import Link from "next/link";
import { FiPlus } from "react-icons/fi";


export default function CompanyHeader() {
  return (
    <header className="hidden sticky top-0 z-20 md:flex min-h-[88px] items-center justify-between border-b border-gray-100 bg-white px-5 py-4 md:px-10">
      <div>
        <h1 className="text-xl font-bold text-[#111827]">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-[#94A3B8]">
          Company workspace
        </p>
      </div>

      <Link
        href="/company/jobs/new"
        className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#3478F6] to-[#8038ED] px-5 py-3 font-semibold text-white shadow-md shadow-purple-200 transition hover:-translate-y-0.5 hover:shadow-lg"
      >
        <FiPlus size={20} strokeWidth={2.5} />
        <span className="hidden sm:inline">Post New Job</span>
        <span className="sm:hidden">New Job</span>
      </Link>
    </header>
  );
}
