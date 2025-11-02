import PasswordUpdate from "@/features/auth/pages/password-update";

export function meta() {
  return [
    { title: "Services Application" },
    { name: "description", content: "Project Application Descrition" },
  ];
}

function PasswordUpdatePage() {
  return <PasswordUpdate />;
}

export default PasswordUpdatePage;
