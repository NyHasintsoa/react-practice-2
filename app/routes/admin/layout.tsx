import DashboardLayout from "@/features/admin/components/dashboard-layout";
import { useAccount } from "@/hooks/useAccount";
import { Navigate, Outlet, useLocation } from "react-router";

function AdminLayout() {
  const { isAdmin } = useAccount();
  const location = useLocation();

  if (isAdmin)
    return (
      <DashboardLayout>
        <Outlet />
      </DashboardLayout>
    );

  return <Navigate to={"/"} state={{ from: location }} replace />;
}

export default AdminLayout;
