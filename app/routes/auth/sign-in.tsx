import { SignIn } from "@/features/auth/pages";

export function meta() {
  return [
    { title: "Services Application" },
    { name: "description", content: "Project Application Descrition" },
  ];
}

function SignInPage() {
  return <SignIn />;
}

export default SignInPage;
