import AdminServices from "@/features/admin/pages/services";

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
