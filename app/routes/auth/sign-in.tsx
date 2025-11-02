import SignIn from "@/features/auth/pages/sign-in";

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
