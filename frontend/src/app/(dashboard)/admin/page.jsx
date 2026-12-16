import Actions from "./_AdminDashboardComp/Actions/Actions";
import PendingJobs from "./_AdminDashboardComp/PendingJobs/PendingJobs";
import RecentCourses from "./_AdminDashboardComp/RecentCourses/RecentCourses";
import RecentUsers from "./_AdminDashboardComp/RecentUsers/RecentUsers";
import WelcomeBanner from "./_AdminDashboardComp/WelcomeBanner/WelcomeBanner";



export default function AdminDashboardPage() {
  return (
    <div className="min-h-full bg-[#F7F8FC]">

      <div className="mx-auto max-w-[1600px] space-y-10 px-6 py-8 lg:px-8">

        {/* Welcome */}
        <WelcomeBanner />

      

        {/* Pending Jobs & Recent Users */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.7fr_1fr]">
          <PendingJobs />
          <RecentUsers />
        </div>

        {/* Courses */}
        <RecentCourses />

        {/* Quick Actions */}
        <Actions/>

      </div>
    </div>
  );
}
