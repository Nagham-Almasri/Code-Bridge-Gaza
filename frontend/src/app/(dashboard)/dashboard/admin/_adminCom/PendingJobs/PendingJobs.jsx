
import {
  FiEye,
  FiCheckCircle,
  FiXCircle,
  FiArrowRight,
} from "react-icons/fi";
import Link from "next/link";

const pendingJobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechPalestine",
    date: "2024-01-15",
    initial: "T",
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "Gaza Tech",
    date: "2024-01-25",
    initial: "G",
  },
  {
    id: 3,
    title: "Data Analyst",
    company: "DataCorp",
    date: "2024-02-01",
    initial: "D",
  },
  {
    id: 4,
    title: "React Developer",
    company: "Innovation Labs",
    date: "2024-02-05",
    initial: "I",
  },
];

export default function PendingJobs() {
  return (
    <section className="rounded-[26px] border border-slate-200/80 bg-white p-7 shadow-[0_10px_35px_rgba(30,50,100,0.05)]">

      <div className="mb-7 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            Pending Job Requests
          </h2>

          <p className="mt-1 text-sm font-medium text-slate-500">
            Jobs awaiting your review
          </p>
        </div>

        <Link
          href="/dashboard/admin/jobs"
          className="flex shrink-0 items-center gap-2 text-sm font-bold text-blue-600 hover:text-violet-600"
        >
          View All
          <FiArrowRight />
        </Link>
      </div>

      <div className="space-y-3">
        {pendingJobs.map((job) => (
          <div
            key={job.id}
            className="flex flex-col gap-4 rounded-[18px] border border-slate-100 bg-slate-50/80 p-3 transition hover:border-violet-100 sm:flex-row sm:items-center"
          >
            {/* Job Info */}
            <div className="flex min-w-0 flex-1 items-center gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-md font-bold text-white">
                {job.initial}
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold text-slate-900">
                  {job.title}
                </h3>

                <p className="mt-1 truncate text-xs font-medium text-slate-500">
                  {job.company} · {job.date}
                </p>
              </div>
            </div>

            {/* Status */}
            <span className="flex w-fit items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              Pending
            </span>

            {/* Preview Actions - UI Only */}
            <div className="flex items-center gap-3 text-slate-400">
              <FiEye className="text-lg" />
              <FiCheckCircle className="text-lg" />
              <FiXCircle className="text-lg" />
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
