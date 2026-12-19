import DeleteCompanyAccount from "./_CompanySettingsComp/DeleteCompanyAccount/DeleteCompanyAccount";
import EditCompanyForm from "./_CompanySettingsComp/EditCompanyForm/EditCompanyForm";

export default function CompanySettingsPage() {
  return (
    <div className="min-h-full bg-[#F6F8FC]">
   
   <div className="mx-auto w-full max-w-5xl space-y-6">
          <EditCompanyForm />

          <DeleteCompanyAccount />
        </div>
    </div>
  );
}