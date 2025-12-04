import Link from "next/link";
import { Globe, Linkedin, Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* System Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Kwara State Result Management
            </h3>
            <p className="mb-4 leading-relaxed">
              Excellence in Learning & Character
            </p>
            <p className="text-sm">
              Streamlining academic record management for schools across Kwara
              State.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-semibold text-white mb-4">
              Contact Us
            </h4>
            <ul className="space-y-2">
              <li>
                <span className="text-green-400">📧</span> Email:
                info@purplebeetech.com
              </li>
              <li>
                <span className="text-green-400">📞</span> Phone: +234 90
                6060 6527
              </li>
              <li>
                <span className="text-green-400">📱</span> Mobile: +234 91
                2220 5393
              </li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="text-xl font-semibold text-white mb-4">
              Office Address
            </h4>
            <p className="leading-relaxed">
              Ministry of Education and Human Capital Development,
              <br />
              Kwara State Secretariat,
              <br />
              Ilorin, Kwara State,
              <br />
              Nigeria
            </p>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-xl font-semibold text-white mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              {[
                {
                  name: "Website",
                  icon: Globe,
                  href: "https://www.purplebeetech.com",
                },
                {
                  name: "Linkedin",
                  icon: Linkedin,
                  href: "https://www.linkedin.com/company/purple-bee-technology/",
                },
                {
                  name: "Email",
                  icon: Mail,
                  href: "mailto:info@purplebeetech.com",
                },
                {
                  name: "Whatsapp",
                  icon: MessageCircle,
                  href: "https://wa.me/2349060606527",
                },
              ].map((social, idx) => {
                const Icon = social.icon;

                return (
                  <Link
                    key={idx}
                    href={social.href}
                    className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-green-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-110"
                    aria-label={social.name}
                  >
                    <span className="text-xl">
                      <Icon />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm mb-4 sm:mb-0">
              © {new Date().getFullYear()} Kwara State Ministry of Education.
              All rights reserved.
            </p>
            <div className="flex items-center space-x-2 text-sm">
              <span>Powered by</span>
              <span className="font-bold text-white bg-gradient-to-r from-green-400 to-purple-400 bg-clip-text text-transparent">
                Purplebee Technologies
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
