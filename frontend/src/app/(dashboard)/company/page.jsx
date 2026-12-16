import CompanyHeader from "./_CompanyDashboardComp/CompanyHeader/CompanyHeader";
import QuickActions from "./_CompanyDashboardComp/QuickActions/QuickActions";
import RecentJobs from "./_CompanyDashboardComp/RecentJobs/RecentJobs";
import WelcomeBanner from "./_CompanyDashboardComp/WelcomeBanner/WelcomeBanner";


export default function CompanyDashboardPage() {
  return (
    <div className="min-h-screen bg-[#F6F8FC]">
      <CompanyHeader />

      <main className="mx-auto w-full max-w-[1600px] space-y-10 px-5 py-8 md:px-8 lg:px-10">
        <WelcomeBanner companyName="Shahed" />

        <RecentJobs jobs={[]} />


        <QuickActions />
      </main>
    </div>
  );
}
