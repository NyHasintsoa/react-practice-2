import { Register } from "@/features/auth/pages";

export function meta() {
  return [
    { title: "Services Application" },
    { name: "description", content: "Project Application Descrition" },
  ];
}

function SignUpPage() {
  return <Register />;
}

export default SignUpPage;
