import Footer from "@/components/layouts/footer";
import Header from "@/components/layouts/header";
import { InfoIcon, MapIcon } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="hero min-h-screen bg-gradient-to-br from-primary to-secondary pt-20">
        <div className="hero-content text-center text-neutral-content">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Get In Touch
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Ready to transform your business? Let's start the conversation
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-base-100">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-4xl font-bold text-base-content mb-8">
                Send us a Message
              </h2>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">First Name</span>
                    </label>
                    <input
                      type="text"
                      className="input input-bordered w-full focus:input-primary"
                      required
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Last Name</span>
                    </label>
                    <input
                      type="text"
                      className="input input-bordered w-full focus:input-primary"
                      required
                    />
                  </div>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Email Address</span>
                  </label>
                  <input
                    type="email"
                    className="input input-bordered w-full focus:input-primary"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Company</span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered w-full focus:input-primary"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Service Interested In</span>
                  </label>
                  <select className="select select-bordered w-full focus:select-primary">
                    <option disabled>Select a service</option>
                    <option>Web Development</option>
                    <option>Mobile Apps</option>
                    <option>Digital Marketing</option>
                    <option>Cloud Solutions</option>
                    <option>Cyber Security</option>
                    <option>24/7 Support</option>
                  </select>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Message</span>
                  </label>
                  <textarea
                    className="textarea textarea-bordered h-32 w-full focus:textarea-primary"
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="btn btn-primary w-full py-4 text-lg"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-4xl font-bold text-base-content mb-8">
                Contact Information
              </h2>
              <div className="space-y-8">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="card bg-base-200 p-6 rounded-lg transition-all duration-300 hover:-translate-y-2"
                  >
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mr-4">
                        <InfoIcon className="text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">{info.title}</h3>
                      </div>
                    </div>
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-base-content/70">
                        {detail}
                      </p>
                    ))}
                  </div>
                ))}
              </div>

              {/* Map */}
              <div className="mt-12">
                <h3 className="text-2xl font-semibold mb-6">Find Us Here</h3>
                <div className="bg-base-200 rounded-lg h-64 flex items-center justify-center">
                  <div className="text-center">
                    <MapIcon className="w-12 h-12 text-base-content/40 mx-auto mb-4" />
                    <p className="text-base-content/70">
                      Interactive map would be here
                    </p>
                    <p className="text-sm text-base-content/50 mt-2">
                      (Map integration placeholder)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-base-200">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-base-content mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-base-content/70">
              Quick answers to common questions
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="card bg-base-100 p-8 rounded-xl shadow-lg"
              >
                <h3 className="text-xl font-semibold mb-4">{faq.question}</h3>
                <p className="text-base-content/70">{faq.answer}</p>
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
const contactInfo = [
  {
    icon: "phone",
    title: "Phone",
    details: ["+1 (555) 123-4567", "Mon-Fri: 9:00 AM - 6:00 PM EST"],
  },
  {
    icon: "mail",
    title: "Email",
    details: ["info@servicepro.com", "support@servicepro.com"],
  },
  {
    icon: "map-pin",
    title: "Office",
    details: ["123 Business Avenue", "Suite 450", "New York, NY 10001"],
  },
];

const faqs = [
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary based on complexity. Simple websites take 2-4 weeks, while complex applications can take 3-6 months. We provide detailed timelines during our initial consultation.",
  },
  {
    question: "Do you offer ongoing support?",
    answer:
      "Yes, we offer comprehensive support packages including maintenance, updates, and 24/7 technical assistance. Our support plans are tailored to your specific needs.",
  },
  {
    question: "What's included in your pricing?",
    answer:
      "Our pricing includes design, development, testing, deployment, and initial training. Additional services like ongoing maintenance and marketing are available as separate packages.",
  },
  {
    question: "Can you work with our existing team?",
    answer:
      "Absolutely! We often collaborate with in-house teams, providing expertise and support while working seamlessly with your existing staff and processes.",
  },
];

export default Contact;
