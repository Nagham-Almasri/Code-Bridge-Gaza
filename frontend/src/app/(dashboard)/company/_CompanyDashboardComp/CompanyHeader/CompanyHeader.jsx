
"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { FiPlus, FiBriefcase } from "react-icons/fi";

export default function CompanyHeader() {
  const { data: session } = useSession();

  return (
    <header className="sticky top-0 z-20 flex min-h-[76px] items-center justify-between gap-4 border-b border-slate-100 bg-white/95 px-4 py-4 backdrop-blur-md sm:px-6 md:px-10">
      <div className="min-w-0">
        <h1 className="text-lg font-extrabold text-slate-900 sm:text-xl">
          Dashboard
        </h1>

        <p className="mt-1 truncate text-xs text-slate-500 sm:text-sm">
          Welcome, {session?.user?.name || "Company"}
        </p>
      </div>

      <Link
        href="/company/jobs/new"
        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#3478F6] to-[#8038ED] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-purple-200/50 transition hover:-translate-y-0.5 hover:shadow-lg"
      >
        <FiPlus size={19} />
        <span className="hidden sm:inline">Post New Job</span>
        <span className="sm:hidden">New Job</span>
      </Link>
    </header>
  );
}
