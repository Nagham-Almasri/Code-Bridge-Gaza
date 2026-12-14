
import CompanyHeader from "./_CompanyCom/CompanyHeader/CompanyHeader";
import WelcomeBanner from "./_CompanyCom/WelcomeBanner/WelcomeBanner";
import RecentJobs from "./_CompanyCom/RecentJobs/RecentJobs";
import QuickActions from "./_CompanyCom/QuickActions/QuickActions";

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
