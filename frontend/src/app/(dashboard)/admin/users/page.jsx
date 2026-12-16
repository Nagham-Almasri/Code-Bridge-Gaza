
import UsersHeader from "./_UsersComp/UsersHeader/UsersHeader";
import UsersTable from "./_UsersComp/UsersTable/UsersTable";



export default function UsersManagementPage() {

  
  return (
    <div className="min-h-full bg-[#F7F8FC]">

      <div className="mx-auto max-w-[1600px] px-6 py-10 lg:px-10">

        {/* Header */}
        <UsersHeader />

     

        {/* Users Table */}
        <UsersTable />

      </div> 

      
    </div>
  );
}
