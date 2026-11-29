
import { FiUsers } from "react-icons/fi";

export default function UsersHeader() {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-4">

        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-lg shadow-violet-200">
          <FiUsers className="text-3xl" />
        </div>

        <h1 className="bg-gradient-to-r from-[#294A98] to-[#7040C2] bg-clip-text text-4xl font-extrabold text-transparent sm:text-5xl">
          Users Management
        </h1>

      </div>

      <p className="mt-4 text-lg font-medium text-slate-600">
        Manage and monitor all platform users
      </p>
    </div>
  );
}
