import SettingsHeader from "./_CompanySettingsComp/SettingsHeader/SettingsHeader";
import SettingsTitle from "./_CompanySettingsComp/SettingsTitle/SettingsTitle";
import AccountSecurity from "./_CompanySettingsComp/AccountSecurity/AccountSecurity";

export default function CompanySettingsPage() {
  return (
    <div className="min-h-full bg-[#F6F8FC]">
      <SettingsHeader />

      <div className="mx-auto w-full max-w-[1600px] space-y-8 px-5 py-8 md:px-8 lg:px-10">
        <SettingsTitle />

        <AccountSecurity />
      </div>
    </div>
  );
}