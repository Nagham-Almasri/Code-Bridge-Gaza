
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import Logo from "../../../_Components/Logo/Logo";

import { FiBarChart2 } from "react-icons/fi";
import { LuGraduationCap, LuBuilding2 } from "react-icons/lu";
import {
  FiGrid,
  FiUser,
  FiBriefcase,
  FiBookOpen,
  FiFileText,
  FiMessageSquare,
  FiSettings,
  FiShield,
  FiUsers,
  FiLogOut,
  FiX,
  FiHome,
} from "react-icons/fi";

const userLinks = [
  { name: "Dashboard", href: "/dashboard", icon: FiGrid },
  { name: "Profile", href: "/profile", icon: FiUser },
  { name: "Jobs", href: "/jobs", icon: FiBriefcase },
  { name: "Courses", href: "/courses", icon: FiBookOpen },
  { name: "CV Generator", href: "/cv-generator", icon: FiFileText },
  { name: "AI Assistant", href: "/ai-assistant", icon: FiMessageSquare },
  { name: "Settings", href: "/settings", icon: FiSettings },
];

const adminLinks = [
  { name: "Overview", href: "/admin", icon: FiShield },
  { name: "Users Management", href: "/admin/users", icon: FiUsers },
  { name: "Companies Management", href: "/admin/companies", icon: LuBuilding2 },
  { name: "Jobs Management", href: "/admin/jobs", icon: FiBriefcase },
  { name: "Courses Management", href: "/admin/courses", icon: LuGraduationCap },
  { name: "Reports", href: "/admin/reports", icon: FiBarChart2 },
];
const companyLinks = [
  { name: "Dashboard", href: "/company", icon: FiGrid },
  { name: "My Jobs", href: "/company/jobs", icon: FiBriefcase },
  { name: "Applications", href: "/company/applications", icon: FiUsers },
  { name: "Company Profile", href: "/company/profile", icon: FiHome },
  { name: "Settings", href: "/company/settings", icon: FiSettings },
];

export default function Sidebar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);

  const role = session?.user?.role?.toUpperCase();

  const isAdmin = role === "ADMIN";
  const isCompany = role === "COMPANY";

  const links = isAdmin
    ? adminLinks
    : isCompany
      ? companyLinks
      : userLinks;

  const displayName =
    session?.user?.name ||
    (isAdmin ? "System Admin" : isCompany ? "Company" : "User");

    const initials = displayName
  .split(" ")
  .filter(Boolean)
  .slice(0, 2)
  .map((word) => word[0])
  .join("")
  .toUpperCase();

  
 function isActive(href) {
  const exactRoutes = [
    "/dashboard",
    "/admin",
    "/dashboard/admin",
    "/company",
  ];

  if (exactRoutes.includes(href)) {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

  async function handleLogout() {
    await signOut({ callbackUrl: "/login" });
  }

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle sidebar"
        className="fixed left-0 top-1/2 z-[60] flex h-11 w-8 -translate-y-1/2 items-center justify-center rounded-r-xl bg-[#493CB2] text-white shadow-lg transition hover:w-9 lg:hidden"
      >
        {open ? <FiX size={19} /> : <span className="text-xl">›</span>}
      </button>

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-dvh w-[260px] shrink-0 flex-col
          bg-gradient-to-b from-[#263F91] via-[#4143A4] to-[#6746AC]
          text-white shadow-xl shadow-indigo-950/10
          transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:sticky lg:translate-x-0
        `}
      >

        {/* Logo */}
        <div className="px-6 pb-5 pt-7">
          <Logo variant="sidebar" />
        </div>

        <div className="mx-5 h-px bg-white/15" />

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-white/50">
           {isAdmin
  ? "Administrator"
  : isCompany
    ? "Company Account"
    : "CodeBridge Member"}
          </p>

          <nav className="space-y-1.5">
            {links.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`
                    group relative flex h-11 items-center gap-3.5
                    rounded-xl px-4 text-[13px] transition-all duration-200
                    ${
                      active
                        ? "bg-white text-[#493CB2] font-bold shadow-md shadow-indigo-950/10"
                        : "text-white/75 hover:bg-white/10 hover:text-white"
                    }
                  `}
                >
                  <Icon
                    className={`shrink-0 text-[17px] transition-transform duration-200 ${
                      active ? "" : "group-hover:scale-110"
                    }`}
                  />

                  <span>{item.name}</span>

                  {active && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#493CB2]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom User Section */}
        <div className="border-t border-white/15 p-4">
          <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 text-sm font-bold text-white ring-1 ring-white/20">
              {initials || "U"}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-bold text-white">
                {displayName}
              </p>
              <p className="mt-0.5 text-[10px] font-medium text-white/60">
{isAdmin
  ? "Administrator"
  : isCompany
    ? "Company Account"
    : "CodeBridge Member"}
              </p>
            </div>

            <button
              onClick={handleLogout}
              type="button"
              title="Logout"
              aria-label="Logout"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white/60 transition hover:bg-red-400/20 hover:text-white"
            >
              <FiLogOut size={18} />
            </button>

          </div>
        </div>
      </aside>
    </>
  );
}
