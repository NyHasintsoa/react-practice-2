import { PasswordRecovery } from "@/features/auth/pages";

export function meta() {
  return [
    { title: "Services Application" },
    { name: "description", content: "Project Application Descrition" },
  ];
}

function PasswordRecoveryPage() {
  return <PasswordRecovery />;
}

export default PasswordRecoveryPage;
