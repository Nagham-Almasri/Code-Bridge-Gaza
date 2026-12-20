'use client'
import { useSession } from "next-auth/react";
import Link from "next/link";
import {
  FiUsers,
  FiBriefcase,
  FiBookOpen,
  FiArrowRight,
} from "react-icons/fi";
import { FiHome } from "react-icons/fi";
const cards = [

  {
    title: "Users Management",
    description: "View and manage registered users and their accounts.",
    href: "/admin/users",
    icon: FiUsers,
  },
  {
    title: "Jobs Management",
    description: "Review submitted job opportunities and manage published jobs.",
    href: "/admin/jobs",
    icon: FiBriefcase,
  },
  {
    title: "Courses Management",
    description: "Add, edit, and manage courses available on the platform.",
    href: "/admin/courses",
    icon: FiBookOpen,
  },  {
  title: "Companies Management",
  description: "Review and manage registered companies and their accounts.",
  href: "/admin/companies",
  icon: FiHome,
}
];

export default function WelcomeBanner() {
    const { data: session } = useSession();

  const adminName = session?.user?.name ;
  return (
    <>
    {/* welcome */}
      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#294A98] to-[#6334A8] px-7 py-7 text-white shadow-lg shadow-indigo-200/40 sm:px-10">

      <div className="relative z-10">
       

        <h3 className="mt-2 text-lg font-extrabold sm:text-xl">
         Welcome Back , {adminName} 👋
        </h3>

        <p className="mt-2 text-base font-medium text-indigo-100 sm:text-md">
          Manage the CodeBridge Gaza platform from one place.
        </p>
      </div>

      <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-white/5" />
      <div className="absolute -right-5 -bottom-32 h-64 w-64 rounded-full bg-white/5" />

    </section>

    {/* management cards */}
      <section>
      <h2 className="mb-5 text-sm font-extrabold uppercase tracking-[0.12em] text-slate-400">
        Platform Management
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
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
    </>
  
  );
}
