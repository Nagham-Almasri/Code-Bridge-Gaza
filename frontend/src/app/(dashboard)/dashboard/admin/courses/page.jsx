
"use client";

import { useMemo, useState } from "react";

import CoursesHeader from "./_CoursesCom/CoursesHeader/CoursesHeader";
import CoursesFilters from "./_CoursesCom/CoursesFilters/CoursesFilters";
import CoursesTable from "./_CoursesCom/CoursesTable/CoursesTable";
import CourseDetailsModal from "./_CoursesCom/CourseDetailsModal/CourseDetailsModal";
// Temporary UI data

const initialCourses = [
  {
    id: 1,
    title: "React Fundamentals",
    category: "Frontend Development",
    status: "Active",
    lessons: 32,
    duration: "10 weeks",
    enrolled: 245,
    instructor: "John Smith",
    publishedDate: "2024-01-15",
    description:
      "Learn React fundamentals, components, hooks, state management, and modern frontend development.",
    link: "https://codebridge.gaza/courses/react-fundamentals",
  },
  {
    id: 2,
    title: "Node.js Backend Development",
    category: "Backend Development",
    status: "Active",
    lessons: 36,
    duration: "14 weeks",
    enrolled: 189,
    instructor: "Maria Garcia",
    publishedDate: "2024-02-10",
    description:
      "Learn server-side development using Node.js, Express, APIs, databases, and authentication.",
    link: "https://codebridge.gaza/courses/nodejs-backend",
  },
  {
    id: 3,
    title: "Python for Data Science",
    category: "Data Science",
    status: "Active",
    lessons: 28,
    duration: "12 weeks",
    enrolled: 167,
    instructor: "Mohammed Khalil",
    publishedDate: "2024-01-15",
    description:
      "Comprehensive Python course covering data analysis, visualization, and machine learning basics.",
    link: "https://codebridge.gaza/courses/python-for-data-science",
  },
  {
    id: 4,
    title: "UI/UX Design Principles",
    category: "Design",
    status: "Active",
    lessons: 24,
    duration: "8 weeks",
    enrolled: 132,
    instructor: "Ahmed Ali",
    publishedDate: "2024-03-01",
    description:
      "Explore user interface design, user experience principles, wireframing, prototyping, and usability.",
    link: "https://codebridge.gaza/courses/ui-ux-design",
  },
  {
    id: 5,
    title: "JavaScript ES6+ Mastery",
    category: "Frontend Development",
    status: "Draft",
    lessons: 20,
    duration: "6 weeks",
    enrolled: 0,
    instructor: "Sara Ali",
    publishedDate: "2024-03-15",
    description:
      "Master modern JavaScript features, ES6 syntax, asynchronous programming, and advanced concepts.",
    link: "https://codebridge.gaza/courses/javascript-mastery",
  },
];

export default function CoursesManagementPage() {
  const [courses, setCourses] = useState(initialCourses);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("enrollments");

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [modalEditMode, setModalEditMode] = useState(false);

  // Search, Filter and Sort

  const filteredCourses = useMemo(() => {
    let result = [...courses];

    if (search.trim()) {
      result = result.filter((course) =>
        `${course.title} ${course.category} ${course.instructor}`
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (status !== "All") {
      result = result.filter((course) => course.status === status);
    }

    if (category !== "All") {
      result = result.filter((course) => course.category === category);
    }

    if (sort === "enrollments") {
      result.sort((a, b) => b.enrolled - a.enrolled);
    }

    if (sort === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (sort === "newest") {
      result.sort(
        (a, b) =>
          new Date(b.publishedDate) - new Date(a.publishedDate)
      );
    }

    return result;
  }, [courses, search, status, category, sort]);

  // Open Details

  const handleViewDetails = (course) => {
    setSelectedCourse(course);
    setModalEditMode(false);
  };

  // Open Edit

  const handleEditCourse = (course) => {
    setSelectedCourse(course);
    setModalEditMode(true);
  };

  // Delete Course

  const handleDeleteCourse = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmed) return;

    setCourses((prev) => prev.filter((course) => course.id !== id));
    setSelectedCourse(null);
  };

  // Update Course (UI only)

  const handleUpdateCourse = (updatedCourse) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === updatedCourse.id ? updatedCourse : course
      )
    );

    setSelectedCourse(updatedCourse);
    setModalEditMode(false);
  };

  return (
    <div className="min-h-full bg-[#F7F9FD] px-5 py-8 md:px-8 lg:px-10">

      {/* Page Header */}

      <CoursesHeader />

      {/* Filters */}

      <CoursesFilters
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
      />

      {/* Courses Table */}

      <CoursesTable
        courses={filteredCourses}
        onView={handleViewDetails}
        onEdit={handleEditCourse}
        onDelete={handleDeleteCourse}
      />

      {/* Results Count */}

      <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
        <p>
          Showing{" "}
          <span className="font-bold text-slate-800">
            {filteredCourses.length}
          </span>{" "}
          of{" "}
          <span className="font-bold text-slate-800">
            {courses.length}
          </span>{" "}
          courses
        </p>
      </div>

      {/* Course Details Modal */}

      {selectedCourse && (
        <CourseDetailsModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
          onDelete={handleDeleteCourse}
          onUpdate={handleUpdateCourse}
          startInEditMode={modalEditMode}
        />
      )}

    </div>
  );
}
