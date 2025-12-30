import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Card = ({ title, price, image, speed, range, id }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="glass rounded-2xl overflow-hidden group relative"
    >
      <div className="h-64 overflow-hidden relative">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <Link
            to={`/configurator?model=${id}`}
            className="text-[var(--color-neon-blue)] flex items-center gap-2 font-bold tracking-wider"
          >
            CONFIGURE <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold font-display text-white mb-2">
          {title}
        </h3>
        <p className="text-[var(--color-neon-blue)] font-mono text-xl mb-4">
          {price}
        </p>

        <div className="grid grid-cols-2 gap-4 border-t border-gray-800 pt-4">
          <div>
            <p className="text-gray-400 text-xs uppercase tracking-wider">
              Top Speed
            </p>
            <p className="text-white font-bold">{speed}</p>
          </div>
          <div>
            <p className="text-gray-400 text-xs uppercase tracking-wider">
              Range
            </p>
            <p className="text-white font-bold">{range}</p>
          </div>
        </div>
      </div>

      {/* Neon Glow on Hover */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-[var(--color-neon-blue)] rounded-2xl pointer-events-none transition-colors duration-300 opacity-50" />
    </motion.div>
  );
};

export default Card;
