
import EditCourse from "../../_CoursesCom/EditCourses/EditCourses";
export default async function EditCoursePage({ params }) {
  const { id } = await params;

  return (
    <div className="min-h-full bg-[#F7F9FD] px-5 py-8 md:px-8 lg:px-10">
      <EditCourse id={id} />
    </div>
  );
}
