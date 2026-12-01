
"use client";

import { FiSearch } from "react-icons/fi";

export default function CoursesFilters({
  search,
  setSearch,
  status,
  setStatus,
  category,
  setCategory,
  sort,
  setSort,
}) {
  return (
    <div className="mb-8 grid grid-cols-1 gap-4 xl:grid-cols-[1.2fr_0.7fr_1fr_1fr]">

      <div className="relative">
        <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-slate-400" />

        <input
          type="text"
          placeholder="Search courses by title, category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-[58px] w-full rounded-[20px] border border-slate-200 bg-white pl-14 pr-5 text-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
        />
      </div>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="h-[58px] rounded-[20px] border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 outline-none focus:border-violet-400"
      >
        <option value="All">All Statuses</option>
        <option value="Active">Active</option>
        <option value="Draft">Draft</option>
      </select>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="h-[58px] rounded-[20px] border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 outline-none focus:border-violet-400"
      >
        <option value="All">All Categories</option>
        <option value="Frontend Development">Frontend Development</option>
        <option value="Backend Development">Backend Development</option>
        <option value="Data Science">Data Science</option>
        <option value="Design">Design</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="h-[58px] rounded-[20px] border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 outline-none focus:border-violet-400"
      >
        <option value="enrollments">Sort: Enrollments</option>
        <option value="title">Sort: Name</option>
        <option value="newest">Sort: Newest</option>
      </select>

    </div>
  );
}
