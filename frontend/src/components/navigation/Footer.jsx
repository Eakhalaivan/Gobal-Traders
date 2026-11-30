
import React from "react";
import { Link } from "react-router-dom";
import {
  Globe,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-gray-950 text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Company Information */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Globe size={27} />
              </div>

              <h2 className="text-2xl font-bold">
                Global<span className="text-blue-500">Trade</span>
              </h2>
            </Link>

            <p className="text-gray-400 text-sm leading-7 mt-6">
              Connecting businesses across the world through
              reliable import, export and international
              logistics solutions.
            </p>

            {/* Social Media */}
            <div className="flex gap-4 mt-6">
              <a href="https://facebook.com" target="_blank" rel="noreferrer"
                aria-label="Facebook"
                className="bg-gray-800 p-3 rounded-full hover:bg-blue-600 transition inline-flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              <a href="https://instagram.com" target="_blank" rel="noreferrer"
                aria-label="Instagram"
                className="bg-gray-800 p-3 rounded-full hover:bg-blue-600 transition inline-flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a href="https://linkedin.com" target="_blank" rel="noreferrer"
                aria-label="LinkedIn"
                className="bg-gray-800 p-3 rounded-full hover:bg-blue-600 transition inline-flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-blue-400">Home</Link></li>
              <li><Link to="/about" className="hover:text-blue-400">About Us</Link></li>
              <li><Link to="/import" className="hover:text-blue-400">Import Services</Link></li>
              <li><Link to="/export" className="hover:text-blue-400">Export Services</Link></li>
              <li><Link to="/#contact" className="hover:text-blue-400">Contact Us</Link></li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Our Services
            </h3>

            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link to="/import" className="hover:text-blue-400">Global Import</Link></li>
              <li><Link to="/export" className="hover:text-blue-400">Global Export</Link></li>
              <li><Link to="/logistics" className="hover:text-blue-400">Logistics & Shipping</Link></li>
              <li><Link to="/global-trade" className="hover:text-blue-400">Global Trade</Link></li>
              <li><Link to="/products" className="hover:text-blue-400">Our Products</Link></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Contact Us
            </h3>

            <div className="space-y-5 text-gray-400 text-sm">

              <div className="flex gap-3 items-start">
                <Mail size={19} className="text-blue-500 shrink-0" />
                <a href="mailto:globaltrade@gmail.com"
                  className="hover:text-blue-400">
                  globaltrade@gmail.com
                </a>
              </div>

              <div className="flex gap-3 items-start">
                <Phone size={19} className="text-blue-500 shrink-0" />
                <a href="tel:+919876543210"
                  className="hover:text-blue-400">
                  +91 98765 43210
                </a>
              </div>

              <div className="flex gap-3 items-start">
                <MapPin size={19} className="text-blue-500 shrink-0" />
                <span>Chennai, Tamil Nadu, India</span>
              </div>

            </div>
          </div>

        </div>

        {/* Newsletter */}
        <div className="mt-14 border-t border-gray-800 pt-10">
          <div className="flex flex-col md:flex-row justify-between gap-6">

            <div>
              <h3 className="text-xl font-semibold">
                Stay Connected With GlobalTrade
              </h3>

              <p className="text-gray-400 text-sm mt-2">
                Get updates about international trade and business opportunities.
              </p>
            </div>

            <Link
              to="/#contact"
              className="inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition"
            >
              Send an Enquiry
              <ArrowRight size={18} />
            </Link>

          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 mt-10 pt-7 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} GlobalTrade. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-gray-500">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>

            <Link to="/terms" className="hover:text-white">
              Terms & Conditions
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
