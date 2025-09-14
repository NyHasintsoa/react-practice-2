import type { LinkIconItem } from "@/types";
import { BanIcon } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-neutral text-neutral-content pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">ServicePro</h3>
            <p className="opacity-80 mb-6">
              Providing premium services to help businesses thrive in the
              digital age.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {footerServices.map((service, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-6">Newsletter</h4>
            <p className="opacity-80 mb-4">
              Subscribe to our newsletter for the latest updates
            </p>
            <form className="space-y-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-neutral-focus border border-neutral rounded-lg px-4 py-3 placeholder-neutral-content focus:outline-none focus:border-primary"
              />
              <button type="submit" className="btn btn-primary w-full">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-neutral pt-8 text-center">
          <p className="opacity-80">
            &copy; 2024 ServicePro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

const socialLinks: LinkIconItem[] = [
  { label: "facebook", icon: BanIcon, href: "#" },
  { label: "twitter", icon: BanIcon, href: "#" },
  { label: "instagram", icon: BanIcon, href: "#" },
  { label: "linkedin", icon: BanIcon, href: "#" },
];

const footerServices = [
  "Web Development",
  "Mobile Apps",
  "Digital Marketing",
  "Cloud Solutions",
];

const companyLinks = [
  { text: "About Us", href: "#" },
  { text: "Careers", href: "#" },
  { text: "Blog", href: "#" },
  { text: "Contact", href: "#" },
];
