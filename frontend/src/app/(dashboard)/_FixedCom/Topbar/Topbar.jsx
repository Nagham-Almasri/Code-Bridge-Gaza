
"use client";

import { signOut, useSession } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import {
  FiSearch,
  FiBell,
  FiLogOut,
} from "react-icons/fi";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/profile": "My Profile",
  "/jobs": "Explore Jobs",
  "/courses": "Courses",
  "/cv-generator": "CV Generator",
  "/ai-assistant": "AI Assistant",
  "/settings": "Settings",
  "/dashboard/admin": "Admin Dashboard",
  "/dashboard/admin/users": "Users Management",
  "/dashboard/admin/jobs": "Jobs Management",
  "/dashboard/admin/courses": "Courses Management",
  "/dashboard/admin/reports": "Reports & Analytics",
};

export default function Topbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();

  const isAdmin = pathname.startsWith("/dashboard/admin");

  const displayName =
    session?.user?.name || (isAdmin ? "System Admin" : "User");

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const pageTitle = pageTitles[pathname] || "Dashboard";

  async function handleLogout() {
    await signOut({ redirect: false });
    router.push("/login");
  }

  return (
    <header className="sticky top-0 z-30 flex h-[76px] w-full items-center justify-between gap-4 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-9">

      {/* Page Title */}
      <div className="min-w-0 shrink-0">
        <h1 className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
          {pageTitle}
        </h1>
        <p className="hidden text-xs text-slate-400 sm:block">
          Welcome back to CodeBridge
        </p>
      </div>

 

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-4">

     

        <div className="h-8 w-px bg-slate-200" />

        {/* User */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#4143A4] to-[#7954C8] text-sm font-bold text-white shadow-sm">
            {initials || "U"}
          </div>

          <div className="hidden min-w-0 sm:block">
            <p className="max-w-[130px] truncate text-sm font-bold text-slate-800">
              {displayName}
            </p>
            <p className="text-[11px] font-medium text-slate-400">
              {isAdmin ? "Administrator" : "Member"}
            </p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          type="button"
          aria-label="Logout"
          title="Logout"
          className="ml-1 flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 transition hover:bg-red-50 hover:text-red-500"
        >
          <FiLogOut className="text-lg" />
        </button>

      </div>
    </header>
  );
}
