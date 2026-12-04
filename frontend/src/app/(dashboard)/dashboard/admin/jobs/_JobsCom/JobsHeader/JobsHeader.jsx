
import Link from "next/link";
import { FiPlus } from "react-icons/fi";

export default function JobsHeader() {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Jobs Management
        </h1>

        <p className="mt-2 text-[16px] text-slate-500">
          Review, approve, manage, and publish job opportunities on CodeBridge Gaza.
        </p>
      </div>

      {/* <Link
        href="/add-job"
        className="inline-flex h-12 shrink-0 items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-blue-500 to-violet-600 px-7 text-[15px] font-bold text-white shadow-lg shadow-violet-200/60 transition hover:-translate-y-0.5 hover:shadow-xl"
      >
        <FiPlus className="text-xl" />
        Add Job
      </Link> */}
    </div>
  );
}
