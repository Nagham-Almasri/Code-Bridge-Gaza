
import Link from "next/link";
import { FiBookOpen, FiArrowRight } from "react-icons/fi";

const courses = [
  {
    id: 1,
    title: "Advanced React Patterns",
    category: "Frontend",
    instructor: "John Smith",
  },
  {
    id: 2,
    title: "Node.js Backend Development",
    category: "Backend",
    instructor: "Maria Garcia",
  },
  {
    id: 3,
    title: "UI/UX Design Fundamentals",
    category: "Design",
    instructor: "Ahmed Ali",
  },
];

const categoryColors = {
  Frontend: "bg-blue-50 text-blue-600 border-blue-200",
  Backend: "bg-purple-50 text-purple-600 border-purple-200",
  Design: "bg-emerald-50 text-emerald-600 border-emerald-200",
};

export default function RecentCourses() {
  return (
    <section>
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Recently Added Courses
          </h2>

          <p className="mt-1 text-sm font-medium text-slate-500">
            Latest courses on the platform
          </p>
        </div>

        <Link
          href="/dashboard/admin/courses"
          className="flex shrink-0 items-center gap-2 text-sm font-bold text-blue-600 hover:text-violet-600"
        >
          View All Courses
          <FiArrowRight />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => (
          <div
            key={course.id}
            className="overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-[0_10px_35px_rgba(30,50,100,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex h-[100px] items-center justify-center bg-gradient-to-r from-blue-500 to-violet-600 text-white">
              <FiBookOpen className="text-3xl" />
            </div>

            <div className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="flex-1 text-xs font-extrabold text-slate-900">
                  {course.title}
                </h3>

                <span className={`rounded-full border px-3 py-1 text-xs font-bold ${categoryColors[course.category]}`}>
                  {course.category}
                </span>
              </div>

              <p className="mt-2 text-sm font-medium text-slate-500">
                {course.instructor}
              </p>

              <Link
                href="/dashboard/admin/courses"
                className="mt-3 text-sm inline-flex items-center gap-2 font-bold text-violet-600 hover:gap-3"
              >
                Manage
                <FiArrowRight />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
