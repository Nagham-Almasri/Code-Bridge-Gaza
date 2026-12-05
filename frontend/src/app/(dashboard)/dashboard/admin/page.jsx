
import WelcomeBanner from "./_adminCom/WelcomeBanner/WelcomeBanner";
import ManagementCards from "./_adminCom/ManagementCards/ManagementCards";
import PendingJobs from "./_adminCom/PendingJobs/PendingJobs";
import RecentUsers from "./_adminCom/RecentUsers/RecentUsers";
import RecentCourses from "./_adminCom/RecentCourses/RecentCourses";
import Actions from "./_adminCom/Actions/Actions";

export default function AdminDashboardPage() {
  return (
    <div className="min-h-full bg-[#F7F8FC]">

      <div className="mx-auto max-w-[1600px] space-y-10 px-6 py-8 lg:px-8">

        {/* Welcome */}
        <WelcomeBanner />

        {/* Main Management */}
        {/* <ManagementCards /> */}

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
