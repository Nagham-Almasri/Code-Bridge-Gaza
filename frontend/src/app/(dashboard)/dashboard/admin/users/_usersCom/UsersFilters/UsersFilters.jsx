
import {
  FiSearch,
  FiChevronDown,
} from "react-icons/fi";

export default function UsersFilters({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  majorFilter,
  setMajorFilter,
  sortBy,
  setSortBy,
}) {
  const selectStyle =
    "h-[58px] w-full appearance-none rounded-[20px] border border-slate-200 bg-white px-5 pr-11 text-base font-semibold text-slate-700 outline-none transition focus:border-violet-400";

  return (
    <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-[2fr_0.9fr_1fr_0.9fr]">

      {/* Search */}
      <div className="relative">
        <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl text-slate-300" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or job title..."
          className="h-[58px] w-full rounded-[20px] border border-slate-200 bg-white pl-14 pr-5 text-base font-medium text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400"
        />
      </div>

      {/* Status Filter */}
      <div className="relative">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className={selectStyle}
        >
          <option value="all">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Suspended">Suspended</option>
        </select>

        <FiChevronDown className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-lg text-slate-400" />
      </div>

      {/* Major Filter */}
      <div className="relative">
        <select
          value={majorFilter}
          onChange={(e) => setMajorFilter(e.target.value)}
          className={selectStyle}
        >
          <option value="all">All Majors</option>
          <option value="Frontend Developer">Frontend</option>
          <option value="Backend Developer">Backend</option>
          <option value="Full Stack Developer">Full Stack</option>
          <option value="Data Analyst">Data Science</option>
          <option value="UI/UX Designer">UI/UX Design</option>
        </select>

        <FiChevronDown className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-lg text-slate-400" />
      </div>

      {/* Sorting */}
      <div className="relative">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className={selectStyle}
        >
          <option value="name">Sort: Name</option>
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>

        <FiChevronDown className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-lg text-slate-400" />
      </div>

    </div>
  );
}
