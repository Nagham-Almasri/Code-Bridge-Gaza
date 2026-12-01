
import Link from "next/link";
import {
  FiUsers,
  FiBriefcase,
  FiBookOpen,
  FiArrowRight,
} from "react-icons/fi";

const cards = [
  {
    title: "Users Management",
    description: "View and manage registered users and their accounts.",
    href: "/dashboard/admin/users",
    icon: FiUsers,
  },
  {
    title: "Jobs Management",
    description: "Review submitted job opportunities and manage published jobs.",
    href: "/dashboard/admin/jobs",
    icon: FiBriefcase,
  },
  {
    title: "Courses Management",
    description: "Add, edit, and manage courses available on the platform.",
    href: "/dashboard/admin/courses",
    icon: FiBookOpen,
  },
];

export default function ManagementCards() {
  return (
    <section>
      <h2 className="mb-5 text-sm font-extrabold uppercase tracking-[0.12em] text-slate-400">
        Platform Management
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="group rounded-[26px] border border-slate-200/80 bg-white p-8 shadow-[0_10px_35px_rgba(30,50,100,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-[13px] bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-lg shadow-violet-200">
                <Icon className="text-xl" />
              </div>

              <h3 className="mt-6 text-lg font-extrabold text-slate-900">
                {card.title}
              </h3>

              <p className="mt-3 min-h-[52px] text-sm font-medium leading-5 text-slate-500">
                {card.description}
              </p>

              <Link
                href={card.href}
                className="mt-6 inline-flex items-center gap-3 font-bold text-blue-600 transition-all hover:gap-4"
              >
                Manage
                <FiArrowRight />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
