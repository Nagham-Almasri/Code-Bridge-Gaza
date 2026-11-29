import Sidebar from "./_FixedCom/Sidebar/Sidebar";
import Topbar from "./_FixedCom/Topbar/Topbar";
import { getServerSession } from "next-auth/next";
import nextAuthConfig from "@/auth";

export default async function DashboardLayout({ children }) {

  const session = await getServerSession(nextAuthConfig);
  const role = session?.user?.role;

  return (
    <div className="flex h-screen overflow-hidden bg-[#F7F8FC]">

      <Sidebar role={role} />

      <div className="flex min-w-0 flex-1 flex-col">

        <Topbar role={role} />

        <main className="min-h-0 flex-1 overflow-y-auto">
          {children}
        </main>

      </div>
    </div>
  );
}