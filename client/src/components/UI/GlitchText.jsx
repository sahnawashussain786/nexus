import React from "react";
import { motion } from "framer-motion";

const GlitchText = ({ text, className = "" }) => {
  return (
    <div className={`relative inline-block group ${className}`}>
      <span className="relative z-10">{text}</span>
      <span
        className="absolute top-0 left-0 -z-10 w-full h-full text-[var(--color-neon-blue)] opacity-0 group-hover:opacity-70 group-hover:animate-pulse transition-opacity duration-100"
        style={{ clipPath: "inset(0 0 0 0)", transform: "translate(-2px, 0)" }}
      >
        {text}
      </span>
      <span
        className="absolute top-0 left-0 -z-10 w-full h-full text-[var(--color-neon-red)] opacity-0 group-hover:opacity-70 group-hover:animate-pulse transition-opacity duration-100 delay-75"
        style={{ clipPath: "inset(0 0 0 0)", transform: "translate(2px, 0)" }}
      >
        {text}
      </span>

      {/* Scanline */}
      <motion.div
        className="absolute top-0 left-0 w-full h-0.5 bg-white/50 opacity-0 group-hover:opacity-100"
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
};

export default GlitchText;
