import { Button } from "@/components/ui";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Project Application" },
    { name: "description", content: "Project Application Descrition" },
  ];
}

export default function Home() {
  return (
    <>
      <h1>Hello World !</h1>
      <Button />
    </>
  );
}
