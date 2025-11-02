import SignUp from "@/features/auth/pages/sign-up";

export function meta() {
  return [
    { title: "Services Application" },
    { name: "description", content: "Project Application Descrition" },
  ];
}

function SignUpPage() {
  return <SignUp />;
}

export default SignUpPage;
