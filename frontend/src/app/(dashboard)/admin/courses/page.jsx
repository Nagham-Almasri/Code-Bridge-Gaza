
import CoursesHeader from "./_CoursesCom/CoursesHeader/CoursesHeader";
import CoursesTable from "./_CoursesCom/CoursesTable/CoursesTable";

export default function CoursesManagementPage() {
  return (
    <div className="min-h-full bg-[#F7F9FD] px-5 py-8 md:px-8 lg:px-10">
      <CoursesHeader />

      <CoursesTable />
    </div>
  );
}
