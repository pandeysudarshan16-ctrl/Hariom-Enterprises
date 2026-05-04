"use client";

import { Sofa, Globe, Mail, Phone, MessageCircle } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-primary">
              <Sofa className="h-8 w-8" />
              <span className="text-2xl font-bold tracking-tight text-white">
                Hariom Enterprises
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Premium furniture brand based in Sonpur, Patna. We specialize in 
              handcrafted wooden furniture that brings elegance and comfort 
              to your modern living space.
            </p>
            <div className="flex space-x-4">
              {[Globe, Mail, Phone, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-8">Quick Links</h3>
            <ul className="space-y-4 text-gray-400">
              {["Home", "Products", "About Us", "Contact", "Privacy Policy"].map((link) => (
                <li key={link}>
                  <Link href={`#${link.toLowerCase().replace(" ", "-")}`} className="hover:text-primary transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
              <li>
                <a href="mailto:u4540097@gmail.com" className="hover:text-primary transition-colors">
                  u4540097@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-8">Categories</h3>
            <ul className="space-y-4 text-gray-400">
              {["Sofas", "Beds", "Dining Tables", "Wardrobes", "Custom Work"].map((link) => (
                <li key={link}>
                  <Link href="#products" className="hover:text-primary transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-8">Newsletter</h3>
            <p className="text-gray-400 mb-6">
              Subscribe to get latest updates and offers.
            </p>
            <form className="relative">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-full focus:outline-none focus:border-primary/50"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-primary px-6 rounded-full font-bold text-sm">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Hariom Enterprises. All rights reserved.</p>
          <p className="mt-2 font-medium">Built for Premium Living.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
