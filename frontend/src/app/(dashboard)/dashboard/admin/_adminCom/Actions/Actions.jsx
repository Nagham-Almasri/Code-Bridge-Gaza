
import Link from "next/link";
import {
  FiPlus,
  FiUsers,
  FiBarChart2,
  FiSettings,
} from "react-icons/fi";

const actions = [
  {
    title: "Add Job",
    href: "/dashboard/admin/jobs",
    icon: FiPlus,
    primary: true,
  },
  {
    title: "Add Course",
    href: "/dashboard/admin/courses",
    icon: FiPlus,
    primary: true,
  },
  {
    title: "Manage Users",
    href: "/dashboard/admin/users",
    icon: FiUsers,
  },
  {
    title: "View Reports",
    href: "/dashboard/admin/reports",
    icon: FiBarChart2,
  },
];

export default function Actions() {
  return (
    <section>
      <h2 className="mb-5 text-sm font-extrabold uppercase tracking-[0.12em] text-slate-400">
        Quick Actions
      </h2>

      <div className="flex flex-wrap gap-4 text-sm">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.title}
              href={action.href}
              className={`flex items-center justify-center gap-3 rounded-[15px] px-4 py-2 font-bold shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${
                action.primary
                  ? "bg-gradient-to-r from-blue-500 to-violet-600 text-white shadow-violet-200"
                  : "border border-slate-200 bg-white text-slate-800 hover:border-violet-200 hover:text-violet-600"
              }`}
            >
              <Icon className="text-xl" />
              {action.title}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
