import CoursesHero from "./_CoursesCom/CoursesHero/CoursesHero";
import MainPage from "./_CoursesCom/MainPage/MainPage";
import UserCourses from "./_CoursesCom/UserCourses/UserCourses";


export default function CoursesPage() {
  return (
    <div className="p-6">
      <div className='space-y-8'>

      <CoursesHero/>
      <UserCourses/>
        <MainPage />

   

      </div>
    </div>
  );
}