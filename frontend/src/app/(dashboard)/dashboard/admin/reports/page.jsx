

import ReportsBreakdown from "./_ReportsCom/ReportsBreakdown/ReportsBreakdown";
import ReportsHeader from "./_ReportsCom/ReportsHeader/ReportsHeader";
import ReportsStats from "./_ReportsCom/ReportsStats/ReportsStats";
import ReportsTrends from "./_ReportsCom/ReportTrends/ReportTrends";



export default function ReportsManagementPage() {

  return (
    <div className="min-h-full *:mt-7 bg-[#F7F9FD] px-5 py-8 md:px-8 lg:px-10">

      {/* Page Header */}
      <ReportsHeader />

      {/* Statistics */}
      <ReportsStats />



    <ReportsTrends/>
    <ReportsBreakdown/>

    </div>
  );
}
