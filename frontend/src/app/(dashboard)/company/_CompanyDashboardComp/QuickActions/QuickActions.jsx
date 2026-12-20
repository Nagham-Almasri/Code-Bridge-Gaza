
import Link from "next/link";
import {
  FiArrowUpRight,
  FiPlus,
  FiBriefcase,
  FiHome,
  FiSettings,
} from "react-icons/fi";

const actions = [
  {
    title: "Post a New Job",
    description: "Create and publish a new opportunity for developers.",
    href: "/company/jobs/new",
    icon: FiPlus,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Manage My Jobs",
    description: "View, update and manage your published job listings.",
    href: "/company/jobs",
    icon: FiBriefcase,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Company Profile",
    description: "Update your company information and profile details.",
    href: "/company/profile",
    icon: FiHome,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Account Settings",
    description: "Manage your account and security preferences.",
    href: "/company/settings",
    icon: FiSettings,
    color: "bg-orange-50 text-orange-600",
  },
];

export default function QuickActions() {
  return (
    <section>
      <div className="mb-6">
        <h2 className="text-xl font-extrabold text-[#111827] md:text-2xl">
          Quick Actions
        </h2>

        <p className="mt-2 text-sm text-[#64748B]">
          Quickly access your most important company tasks.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.title}
              href={action.href}
              className="group flex min-w-0 items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg sm:p-6"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${action.color}`}
                >
                  <Icon size={23} />
                </div>

                <div className="min-w-0">
                  <h3 className="font-bold text-gray-900">
                    {action.title}
                  </h3>

                  <p className="mt-1 text-sm leading-5 text-gray-500">
                    {action.description}
                  </p>
                </div>
              </div>

              <FiArrowUpRight
                size={20}
                className="shrink-0 text-gray-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-indigo-600"
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
