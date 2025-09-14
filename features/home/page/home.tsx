import Footer from "@/components/layouts/footer";
import PricingSection from "../components/pricing";
import Header from "@/components/layouts/header";
import { BanIcon } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="hero min-h-screen bg-gradient-to-br from-primary to-secondary pt-20">
        <div className="hero-content text-center text-neutral-content">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Premium Services for Your Business
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Transform your business with our expert services designed to drive
              growth and success
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="#services"
                className="btn btn-primary bg-base-100 text-primary hover:bg-base-200"
              >
                Our Services
              </a>
              <a
                href="#pricing"
                className="btn btn-outline btn-primary border-2 border-base-100 text-base-100 hover:bg-base-100 hover:text-primary"
              >
                View Pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-base-200">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-base-content mb-4">
              Our Services
            </h2>
            <p className="text-xl text-base-content opacity-70 max-w-2xl mx-auto">
              Comprehensive solutions tailored to meet your business needs
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow"
              >
                <div className="card-body">
                  <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mb-6">
                    <BanIcon className="text-primary" />
                  </div>
                  <h3 className="card-title text-2xl mb-4">{service.title}</h3>
                  <p className="text-base-content opacity-70">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-base-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-base-content mb-4">
              Pricing Plans
            </h2>
            <p className="text-xl text-base-content opacity-70">
              Choose the perfect plan for your business needs
            </p>
          </div>
          <PricingSection />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-base-200">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-xl opacity-80">
              Trusted by businesses worldwide
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="card bg-neutral-focus p-8 rounded-xl border border-neutral"
              >
                <div className="flex items-center mb-6">
                  <div className="avatar mr-4">
                    <div className="w-12 h-12 rounded-full">
                      <img src={testimonial.image} alt={testimonial.name} />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-primary">{testimonial.position}</p>
                  </div>
                </div>
                <p className="opacity-90">"{testimonial.quote}"</p>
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
const services = [
  {
    icon: "code",
    title: "Web Development",
    description:
      "Custom websites and web applications built with modern technologies",
  },
  {
    icon: "smartphone",
    title: "Mobile Apps",
    description:
      "Native and cross-platform mobile applications for iOS and Android",
  },
  {
    icon: "bar-chart-2",
    title: "Digital Marketing",
    description: "Strategic marketing campaigns to boost your online presence",
  },
  {
    icon: "cloud",
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and migration services",
  },
  {
    icon: "shield",
    title: "Cyber Security",
    description: "Comprehensive security solutions to protect your data",
  },
  {
    icon: "headphones",
    title: "24/7 Support",
    description: "Round-the-clock technical support and maintenance",
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    position: "CEO, TechInnovate",
    image: "/images/8.webp",
    quote:
      "ServicePro transformed our online presence. Their team is professional and delivered beyond expectations.",
  },
  {
    name: "Michael Chen",
    position: "Marketing Director",
    image: "/images/2.webp",
    quote:
      "The digital marketing campaign increased our revenue by 45% in just three months. Incredible results!",
  },
  {
    name: "Emily Rodriguez",
    position: "Startup Founder",
    image: "/images/3.webp",
    quote:
      "Their cloud solutions helped us scale seamlessly during our rapid growth phase. Highly recommended!",
  },
];

export default Home;
