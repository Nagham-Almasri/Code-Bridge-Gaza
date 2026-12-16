import ReportsContent from "./_ReportCom/ReportContent/ReportContent";
import ReportsHeader from "./_ReportCom/ReportsHeader/ReportsHeader";




export default function page() {

  return (
    <div className="min-h-full *:mt-7 bg-[#F7F9FD] px-5 py-8 md:px-8 lg:px-10">

      {/* Page Header */}
 <ReportsHeader />
      <ReportsContent />

    </div>
  );
}
