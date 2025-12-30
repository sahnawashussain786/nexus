import React, { useState, useEffect } from "react";
import Card from "../components/UI/Card";
import { motion } from "framer-motion";
import { getBikes } from "../services/api";

const Catalog = () => {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBikes = async () => {
      try {
        const data = await getBikes();
        // Transform API data to match Card component props
        const transformedBikes = data.map((bike) => ({
          id: bike._id,
          title: bike.name,
          price: `$${bike.basePrice.toLocaleString()}`,
          speed: bike.specs.speed,
          range: bike.specs.range,
          image:
            bike.images[0] ||
            "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=2070&auto=format&fit=crop",
        }));
        setBikes(transformedBikes);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching bikes:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBikes();
  }, []);

  if (loading) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[var(--color-neon-blue)] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading bikes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center glass p-8 rounded-2xl max-w-md">
          <p className="text-red-500 mb-4 text-xl font-bold">
            ⚠️ Connection Error
          </p>
          <p className="text-gray-400 mb-2">{error}</p>
          <p className="text-gray-500 text-sm">
            Make sure the backend server is running on port 5000
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 px-6 py-2 bg-[var(--color-neon-blue)] text-black font-bold rounded-lg hover:bg-white transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 min-h-screen px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-12 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black font-display mb-4"
        >
          OUR <span className="text-[var(--color-neon-blue)]">FLEET</span>
        </motion.h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Choose your weapon. Each Nexus bike is engineered for perfection.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {bikes.map((bike, index) => (
          <motion.div
            key={bike.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card {...bike} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Catalog;
