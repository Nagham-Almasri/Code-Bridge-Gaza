
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const users = [
  {
    name: "Ahmed Hassan",
    role: "Frontend Development",
    date: "2024-02-10",
    initial: "AH",
  },
  {
    name: "Sara Ali",
    role: "UI/UX Design",
    date: "2024-02-09",
    initial: "SA",
  },
  {
    name: "Omar Nasser",
    role: "Backend Development",
    date: "2024-02-08",
    initial: "ON",
  },
  {
    name: "Lina Khalid",
    role: "Data Science",
    date: "2024-02-07",
    initial: "LK",
  },
];

export default function RecentUsers() {
  return (
    <section className="rounded-[26px] border border-slate-200/80 bg-white p-7 shadow-[0_10px_35px_rgba(30,50,100,0.05)]">

      <div className="mb-7 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-md font-extrabold text-slate-900">
            Recent Users
          </h2>

          <p className="mt-1 text-xs font-medium text-slate-500">
            Recently registered
          </p>
        </div>

        <Link
          href="/dashboard/admin/users"
          className="flex shrink-0 items-center gap-2 text-sm font-bold text-blue-600 hover:text-violet-600"
        >
          View All
          <FiArrowRight />
        </Link>
      </div>

      <div className="space-y-5">
        {users.map((user) => (
          <div
            key={user.name}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-sm font-bold text-white">
              {user.initial}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-bold text-slate-900">
                {user.name}
              </h3>

              <p className="truncate text-xs font-medium text-slate-500">
                {user.role}
              </p>
            </div>

            <span className="hidden shrink-0 text-xs font-medium text-slate-400 sm:block">
              {user.date}
            </span>
          </div>
        ))}
      </div>

    </section>
  );
}
