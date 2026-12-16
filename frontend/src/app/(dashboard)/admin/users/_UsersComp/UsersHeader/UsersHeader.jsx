import { FiUsers } from "react-icons/fi";

export default function UsersHeader() {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-md shadow-violet-100">
          <FiUsers className="text-2xl" />
        </div>

        <div>
          <h1 className="bg-gradient-to-r from-[#294A98] to-[#7040C2] bg-clip-text text-2xl font-extrabold text-transparent sm:text-3xl">
            Users Management
          </h1>

          <p className="mt-1 text-sm font-medium text-slate-500 sm:text-base">
            Manage and monitor platform users
          </p>
        </div>
      </div>
    </div>
  );
}