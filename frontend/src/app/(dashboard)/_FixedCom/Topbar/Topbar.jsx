"use client";

import { signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";

import {
  FiSearch,
  FiBell,
  FiLogOut,
} from "react-icons/fi";


const pageTitles = {
  "/dashboard": "Dashboard",
  "/profile": "Profile",
  "/jobs": "Jobs",
  "/courses": "Courses",
  "/courses/courseDetails": "Courses",
  "/cv-generator": "CV Generator",
  "/ai-assistant": "AI Assistant",
  "/settings": "Settings",
  "/dashboard/admin": "Admin Dashboard",
  "/dashboard/admin/users": "Users Management",
  "/dashboard/admin/jobs": "Jobs Management",
  "/dashboard/admin/courses": "Courses Management",
};

export default function Topbar() {
const pathname = usePathname();
const router = useRouter();

const isAdmin = pathname.startsWith("/dashboard/admin");

const displayName = isAdmin ? "System Admin" : "Ahmed Hassan";
const initials = isAdmin ? "SA" : "AH";

const pageTitle = pageTitles[pathname] || "User Dashboard";

function handleLogout() {
  signOut({ redirect: false });
  router.push("/login");
}


  return (
    <header className="flex items-center justify-between py-4 border-b border-slate-200 bg-white px-9">
      
      {/* Page Title */}
      
        <h1 className="text-lg font-extrabold text-slate-900">
          {pageTitle}
        </h1>
    

      {/* Search */}
      <div className="hidden md:flex">
        <div className="relative max-w-md">
          <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-[18px] text-slate-400" />

          <input
            type="text"
            placeholder="Search jobs, courses..."
            className="w-full p-3 rounded-[18px] border border-slate-200 bg-slate-50 pl-13 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:bg-white"
          />
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">
        
        {/* Notifications - Hidden on mobile and tablet */}
        <button
          type="button"
          className="relative hidden lg:flex h-11 w-11 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100"
        >
          <FiBell className="text-[16px] " />

          <span className="absolute right-[9px] top-[7px] h-2 w-2 rounded-full bg-violet-600 ring-2 ring-white " />
        </button>

   {/* User / Admin */}
<div className="flex items-center gap-3">
  <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-sm font-bold text-white shadow-lg shadow-violet-200">
    {initials}
  </div>

  <p className="hidden md:block whitespace-nowrap text-base font-bold text-slate-900">
    {displayName}
  </p>
</div>
        {/* Logout - Hidden on mobile and tablet */}
        <button
        onClick={handleLogout}
          type="button"
          className="hidden lg:flex ml-2 h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-violet-600"
        >
          <FiLogOut className="text-[20px]" />
        </button>

      </div>
    </header>
  );
}