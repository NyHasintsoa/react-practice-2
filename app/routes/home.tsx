import Home from "@/features/home/page/home";

export function meta() {
  return [
    { title: "Services Application" },
    { name: "description", content: "Project Application Descrition" },
  ];
}

export default function HomePage() {
  return <Home />;
}
