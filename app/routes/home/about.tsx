import About from "@/features/home/page/about";

export function meta() {
  return [
    { title: "Services Application" },
    { name: "description", content: "Project Application Descrition" },
  ];
}

function AboutPage() {
  return <About />;
}

export default AboutPage;
