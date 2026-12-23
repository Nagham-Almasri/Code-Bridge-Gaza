import DeleteCompanyAccount from "./_CompanySettingsComp/DeleteCompanyAccount/DeleteCompanyAccount";
import EditCompanyForm from "./_CompanySettingsComp/EditCompanyForm/EditCompanyForm";
import ChangePasswordForm from "@/app/(dashboard)/settings/_SettingsCom/ChangePasswordForm/ChangePasswordForm";

export default function CompanySettingsPage() {
  return (
    <div className="min-h-full bg-[#F6F8FC]">
   
   <div className="mx-auto w-full max-w-5xl space-y-6">
          <EditCompanyForm />

          <ChangePasswordForm />

          <DeleteCompanyAccount />
        </div>
    </div>
  );
}
