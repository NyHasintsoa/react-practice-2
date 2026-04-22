import AdminLayout from "@/features/admin/components/admin-layout";
import { useAccount } from "@/hooks/useAccount";
import { Navigate, Outlet, useLocation } from "react-router";

function AdminPageLayout() {
  const { isAdmin } = useAccount();
  const location = useLocation();

  if (isAdmin)
    return (
      <AdminLayout>
        <Outlet />
      </AdminLayout>
    );

  return <Navigate to={"/"} state={{ from: location }} replace />;
}

export default AdminPageLayout;
