
import Link from "next/link";
import { IconBase } from "react-icons";
import { FiArrowUpRight,FiPlus } from "react-icons/fi";



const actions = [
  {
    title: "Post a New Job",
    description: "Create a new opportunity for developers.",
    href: "/company/jobs/new",
    icon: FiPlus,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Review Applications",
    description: "Check applications submitted to your jobs.",
    href: "/company/applications",
    icon: FiPlus,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Update Company Profile",
    description: "Keep your company information up to date.",
    href: "/company/profile",
    icon: FiPlus,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Account Settings",
    description: "Manage your account preferences.",
    href: "/company/settings",
    icon: FiPlus,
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
        <p className="mt-2 text-base text-[#64748B]">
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
              className="group flex items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${action.color}`}>
                  <IconBase size={25} />
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">
                    {action.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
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
