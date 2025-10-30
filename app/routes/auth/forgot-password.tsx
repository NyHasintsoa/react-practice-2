import { ForgotPassword } from "@/features/auth/pages";

export function meta() {
  return [
    { title: "Services Application" },
    { name: "description", content: "Project Application Descrition" },
  ];
}

function ForgotPasswordPage() {
  return <ForgotPassword />;
}

export default ForgotPasswordPage;
