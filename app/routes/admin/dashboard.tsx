import { Dashboard } from "@/features/admin/pages";

export function meta() {
  return [
    { title: "Admin Services Application" },
    { name: "description", content: "Project Application Descrition" },
  ];
}

const DashboardPage = () => {
  return <Dashboard />;
};

export default DashboardPage;
