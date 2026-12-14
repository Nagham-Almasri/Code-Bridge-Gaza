
import AvailableCourses from "./_dashboardCom/AvailableCourses/AvailableCourses";
import LatestCourses from "./_dashboardCom/LatestCourses/LatestCourses";
import ProfileCard from "./_dashboardCom/ProfileCard/ProfileCard";
import QuickActions from "./_dashboardCom/QuickActions/QuickActions";
import RecentApplications from "./_dashboardCom/RecentApplications/RecentApplications";
import RecommendedJobs from "./_dashboardCom/RecommendedJobs/RecommendedJobs";

export default function DashboardPage() {
  return (
    <main className="min-h-screen p-4 md:p-6 space-y-6">

      {/* Welcome Section */}
      <ProfileCard />

      {/* Quick Actions */}
      <QuickActions />

      {/* Main Dashboard Content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">

        {/* Jobs Section */}
        <section className="flex min-w-0 flex-col gap-6 xl:col-span-7">
          <RecommendedJobs />
          <RecentApplications />
        </section>

        {/* Learning Section */}
        <aside className="flex min-w-0 flex-col gap-6 xl:col-span-5">
          <AvailableCourses />
          <LatestCourses />
        </aside>

      </div>
    </main>
  );
}
