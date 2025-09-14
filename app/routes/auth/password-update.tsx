import { PasswordUpdate } from "@/features/auth/pages";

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
