import React from "react";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black/80 backdrop-blur-md border-t border-gray-800 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Brand */}
          <div>
            <h3 className="font-display font-bold text-2xl text-white mb-2">
              NEXUS<span className="text-[var(--color-neon-blue)]">RIDE</span>
            </h3>
            <p className="text-gray-400 text-sm">
              Defining the future of high-performance electric motorcycles.
              Experience the thrill of next-gen engineering.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-2">
            <h4 className="font-bold text-white mb-2">Explore</h4>
            <a
              href="#"
              className="text-gray-400 hover:text-[var(--color-neon-blue)] transition-colors"
            >
              SuperBikes
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-[var(--color-neon-blue)] transition-colors"
            >
              Configurator
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-[var(--color-neon-blue)] transition-colors"
            >
              Technology
            </a>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-white mb-4">Connect</h4>
            <div className="flex justify-center md:justify-start space-x-6">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-gray-400 hover:text-[var(--color-neon-blue)] transition-colors transform hover:scale-110 duration-200"
                >
                  <Icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} NexusRide Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
