
import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-codex-navy text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-white font-poppins">Codex</span>
              <span className="text-2xl font-bold text-codex-teal font-poppins">Tech</span>
            </div>
            <p className="text-gray-300 mt-2">
              Innovating the future with cutting-edge solutions. We help businesses transform 
              and thrive in the digital age.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-gray-300 hover:text-codex-teal transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-codex-teal transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-codex-teal transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-codex-teal transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-codex-teal transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-codex-teal transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-codex-teal transition-colors">Contact</Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-codex-teal transition-colors">Privacy Policy</a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li>
                <a href="/services" className="text-gray-300 hover:text-codex-teal transition-colors">Digital Transformation</a>
              </li>
              <li>
                <a href="/services" className="text-gray-300 hover:text-codex-teal transition-colors">Web Development</a>
              </li>
              <li>
                <a href="/services" className="text-gray-300 hover:text-codex-teal transition-colors">Mobile App Development</a>
              </li>
              <li>
                <a href="/services" className="text-gray-300 hover:text-codex-teal transition-colors">Cloud Solutions</a>
              </li>
              <li>
                <a href="/services" className="text-gray-300 hover:text-codex-teal transition-colors">AI & Machine Learning</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <Mail size={18} className="mr-3 text-codex-teal mt-1" />
                <span className="text-gray-300">info@codextechnologies.com</span>
              </div>
              <div className="flex items-start">
                <Phone size={18} className="mr-3 text-codex-teal mt-1" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-start">
                <MapPin size={18} className="mr-3 text-codex-teal mt-1" />
                <span className="text-gray-300">
                  1234 Innovation Drive, Tech City, TC 98765
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Codex Technologies. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
