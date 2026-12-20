import ApplicationsHeader from "./_ApplicationsComp/ApplicationsHeader/ApplicationsHeader";
import ApplicationsTitle from "./_ApplicationsComp/ApplicationsTitle/ApplicationsTitle";
import ApplicationsList from "./_ApplicationsComp/ApplicationsList/ApplicationsList";

export default function ApplicationsPage() {
  return (
    <div className="min-h-full bg-[#F6F8FC]">
      <ApplicationsHeader />

      <div className="mx-auto w-full max-w-[1600px] space-y-10 px-5 py-8 md:px-8 lg:px-10">
        <ApplicationsTitle />

        <ApplicationsList />
      </div>
    </div>
  );
}
