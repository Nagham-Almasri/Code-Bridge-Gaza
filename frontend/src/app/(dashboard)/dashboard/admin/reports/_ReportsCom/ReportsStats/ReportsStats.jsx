
import {
  FiUsers,
  FiBriefcase,
  FiFileText,
  FiBookOpen,
} from "react-icons/fi";

const stats = [
  {
    title: "Total Users",
    value: "1,234",
    growth: "+12%",
    icon: FiUsers,
    gradient: "from-blue-500 to-blue-600",
  },
  {
    title: "Total Jobs",
    value: "456",
    growth: "+8%",
    icon: FiBriefcase,
    gradient: "from-violet-500 to-purple-500",
  },
  {
    title: "Total Applications",
    value: "2,891",
    growth: "+24%",
    icon: FiFileText,
    gradient: "from-blue-500 to-violet-600",
  },
  {
    title: "Total Courses",
    value: "87",
    growth: "+5%",
    icon: FiBookOpen,
    gradient: "from-blue-400 to-indigo-400",
  },
];

export default function ReportsStats() {
  return (
    <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-3xl border border-slate-100 bg-white p-7 shadow-lg shadow-slate-200/70 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} text-3xl text-white shadow-lg`}
              >
                <Icon />
              </div>

              <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-sm font-bold text-green-600">
                {item.growth}
              </span>
            </div>

            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">
              {item.value}
            </h2>

            <p className="mt-2 text-lg font-medium text-slate-600">
              {item.title}
            </p>
          </div>
        );
      })}
    </div>
  );
}
