import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Button = ({
  children,
  to,
  variant = "primary",
  className = "",
  ...props
}) => {
  const baseStyles =
    "relative px-8 py-3 font-display font-bold tracking-wider overflow-hidden group transition-all duration-300";

  const variants = {
    primary:
      "text-black bg-[var(--color-neon-blue)] hover:bg-white hover:shadow-[0_0_20px_var(--color-neon-blue)]",
    outline:
      "text-[var(--color-neon-blue)] border border-[var(--color-neon-blue)] hover:bg-[var(--color-neon-blue)] hover:text-black hover:shadow-[0_0_20px_var(--color-neon-blue)]",
  };

  const Component = to ? Link : motion.button;

  return (
    <Component
      to={to}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {/* Glitch effect overlay could go here */}
    </Component>
  );
};

export default Button;
