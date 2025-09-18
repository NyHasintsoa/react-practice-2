import Contact from "@/features/home/page/contact";

export function meta() {
  return [
    { title: "Services Application" },
    { name: "description", content: "Project Application Descrition" },
  ];
}

function ContactPage() {
  return <Contact />;
}

export default ContactPage;
