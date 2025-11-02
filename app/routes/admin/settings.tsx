import Settings from "@/features/admin/pages/settings";

export function meta() {
  return [
    { title: "Admin Services Application" },
    { name: "description", content: "Project Application Descrition" },
  ];
}

function SettingsPage() {
  return <Settings />;
}

export default SettingsPage;
