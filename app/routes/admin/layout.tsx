import DashboardLayout from "@/features/admin/components/dashboard-layout";
import { Outlet } from "react-router";

function AdminLayout() {
  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
}

export default AdminLayout;
