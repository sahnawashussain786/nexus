import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Bike, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useBike } from "../../context/BikeContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { savedBikes } = useBike();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Catalog", path: "/catalog" },
    { name: "Configurator", path: "/configurator" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed w-full z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <Bike className="h-8 w-8 text-white group-hover:text-[var(--color-neon-blue)] transition-colors duration-300" />
              <div className="absolute -inset-1 rounded-full bg-[var(--color-neon-blue)] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300" />
            </div>
            <span className="font-display font-bold text-xl tracking-wider text-white">
              NEXUS<span className="text-[var(--color-neon-blue)]">RIDE</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
                    location.pathname === link.path
                      ? "text-[var(--color-neon-blue)]"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="navbar-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-neon-blue)] neon-component"
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Saved/Cart Icon */}
            <div className="relative group cursor-pointer">
              <ShoppingBag className="h-6 w-6 text-gray-300 group-hover:text-white transition-colors" />
              {savedBikes.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-[var(--color-neon-blue)] text-black text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full animate-pulse">
                  {savedBikes.length}
                </span>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            {/* Mobile Cart Icon */}
            <div className="relative">
              <ShoppingBag className="h-6 w-6 text-gray-300" />
              {savedBikes.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-[var(--color-neon-blue)] text-black text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full">
                  {savedBikes.length}
                </span>
              )}
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-xl border-b border-gray-800"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-4 text-base font-medium border-l-2 transition-all duration-300 ${
                    location.pathname === link.path
                      ? "border-[var(--color-neon-blue)] text-[var(--color-neon-blue)] bg-white/5"
                      : "border-transparent text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
