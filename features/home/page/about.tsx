import Footer from "@/components/layouts/footer";
import Header from "@/components/layouts/header";
import { BanIcon } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="hero min-h-screen bg-gradient-to-br from-primary to-secondary pt-20">
        <div className="hero-content text-center text-neutral-content">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              About ServicePro
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Learn about our mission, values, and the team behind our success
            </p>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-base-100">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-base-content mb-6">
                Our Story
              </h2>
              <p className="text-lg text-base-content opacity-70 mb-6">
                Founded in 2015, ServicePro began with a simple mission: to
                provide exceptional digital services that help businesses thrive
                in the modern world. What started as a small team of passionate
                developers has grown into a comprehensive service provider
                trusted by companies worldwide.
              </p>
              <p className="text-lg text-base-content opacity-70 mb-8">
                Today, we combine cutting-edge technology with deep industry
                expertise to deliver solutions that drive real business results.
                Our commitment to excellence and customer satisfaction remains
                at the core of everything we do.
              </p>
              <div className="grid grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">
                    500+
                  </div>
                  <div className="text-base-content opacity-70">Projects</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">
                    150+
                  </div>
                  <div className="text-base-content opacity-70">Clients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">
                    98%
                  </div>
                  <div className="text-base-content opacity-70">
                    Satisfaction
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="/images/1.webp"
                alt="Our Office"
                className="rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-base-200">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-base-content mb-4">
              Our Values
            </h2>
            <p className="text-xl text-base-content opacity-70">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mb-6">
                    <BanIcon className="text-primary" />
                  </div>
                  <h3 className="card-title text-2xl mb-4">{value.title}</h3>
                  <p className="text-base-content opacity-70">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-base-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-base-content mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-base-content opacity-70">
              The talented professionals behind ServicePro
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="card bg-base-100 shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="card-body text-center">
                  <div className="avatar mx-auto mb-6">
                    <div className="w-24 h-24 rounded-full">
                      <img src={member.image} alt={member.name} />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                  <p className="text-primary mb-4">{member.position}</p>
                  <p className="text-base-content opacity-70">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

// Data arrays
const values = [
  {
    icon: "target",
    title: "Excellence",
    description:
      "We strive for perfection in every project, delivering quality that exceeds expectations.",
  },
  {
    icon: "users",
    title: "Collaboration",
    description:
      "We work closely with our clients as partners, ensuring their vision becomes reality.",
  },
  {
    icon: "refresh-cw",
    title: "Innovation",
    description:
      "We embrace new technologies and creative solutions to stay ahead of the curve.",
  },
];

const teamMembers = [
  {
    name: "John Anderson",
    position: "CEO & Founder",
    image: "/images/4.webp",
    description: "Visionary leader with 15+ years in tech industry",
  },
  {
    name: "Sarah Mitchell",
    position: "CTO",
    image: "/images/5.webp",
    description: "Technical expert specializing in cloud architecture",
  },
  {
    name: "David Kim",
    position: "Lead Developer",
    image: "/images/6.webp",
    description: "Full-stack developer with passion for clean code",
  },
  {
    name: "Lisa Rodriguez",
    position: "Marketing Director",
    image: "/images/7.webp",
    description: "Digital marketing strategist and growth expert",
  },
];

export default About;
