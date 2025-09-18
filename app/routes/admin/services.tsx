import { AdminServices } from "@/features/admin/pages";

export function meta() {
  return [
    { title: "Admin Services Application" },
    { name: "description", content: "Project Application Descrition" },
  ];
}

function AdminServicesPage() {
  return <AdminServices />;
}

export default AdminServicesPage;
