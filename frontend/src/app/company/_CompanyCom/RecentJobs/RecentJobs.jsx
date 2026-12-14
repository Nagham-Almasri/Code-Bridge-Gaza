
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { LuBriefcaseBusiness } from "react-icons/lu";

export default function RecentJobs({ jobs = [] }) {
  return (
    <section>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#111827] md:text-2xl">
            Recent Job Listings
          </h2>

          <p className="mt-2 text-base text-[#64748B] ">
            Your latest opportunities and their current review status.
          </p>
        </div>

        <Link
          href="/company/jobs"
          className="inline-flex items-center gap-2 font-semibold text-[#5145F5] transition hover:gap-3"
        >
          View all
          <FiArrowRight size={19} />
        </Link>
      </div>

      {jobs.length === 0 ? (
        <div className="flex min-h-[290px] flex-col items-center justify-center rounded-[24px] border border-[#E2E8F0] bg-white px-5 py-10 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50 text-[#7839F5]">
            <LuBriefcaseBusiness size={36} strokeWidth={1.8} />
          </div>

          <h3 className="text-xl font-bold text-[#111827]">
            No job listings yet
          </h3>

          <p className="mt-2 max-w-md text-sm text-[#94A3B8]">
            You haven't posted any jobs yet. Start finding
            talented developers by creating your first job.
          </p>

          <Link
            href="/company/jobs/new"
            className="mt-6 rounded-2xl bg-[#5748EF] px-4 py-3 font-semibold text-white shadow-md shadow-indigo-100 transition hover:bg-[#4738DC]"
          >
            Post your first job
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-bold text-gray-900">
                {job.title}
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                {job.status}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
