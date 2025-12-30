import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../components/UI/Button";
import { Check, Share2, Save, ShoppingBag } from "lucide-react";
import { useBike } from "../context/BikeContext";
import { useSearchParams, useNavigate } from "react-router-dom";
import { createOrder } from "../services/api";

const Configurator = () => {
  const { saveBike, addToCart } = useBike();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const initialModel = searchParams.get("model")
    ? `Nexus Model-${searchParams.get("model")}`
    : "Nexus X-1";

  const [config, setConfig] = useState({
    model: initialModel,
    color: "neon-blue",
    wheels: "standard",
  });

  const colors = [
    { id: "neon-blue", name: "Neon Blue", hex: "#00f3ff", price: 0 },
    { id: "inferno-red", name: "Inferno Red", hex: "#ff0055", price: 500 },
    { id: "stealth-black", name: "Stealth Black", hex: "#1a1a1a", price: 1000 },
    { id: "pure-white", name: "Pure White", hex: "#ffffff", price: 0 },
  ];

  const wheels = [
    { id: "standard", name: "Standard Alloys", price: 0 },
    { id: "carbon", name: "Carbon Fiber", price: 1500 },
    { id: "aero", name: "Aero Disc", price: 800 },
  ];

  const basePrice = 24999;
  const currentPrice =
    basePrice +
    colors.find((c) => c.id === config.color).price +
    wheels.find((w) => w.id === config.wheels).price;

  const handleSave = () => {
    saveBike({ ...config, price: currentPrice });
    alert("Configuration Saved to Local Storage!");
  };

  const handleAddToCart = async () => {
    try {
      setSubmitting(true);
      // Create order with placeholder customer info
      const orderData = {
        customerInfo: {
          firstName: "Guest",
          lastName: "User",
          email: "guest@nexusride.com",
          phone: "000-000-0000",
        },
        bikeConfig: {
          model: config.model,
          color: colors.find((c) => c.id === config.color).name,
          wheels: wheels.find((w) => w.id === config.wheels).name,
          price: currentPrice,
        },
      };

      const response = await createOrder(orderData);

      if (response.success) {
        addToCart({ ...config, price: currentPrice });
        alert("Order placed successfully! Redirecting to contact page...");
        navigate("/contact");
      }
    } catch (error) {
      alert(
        "Failed to place order. Please make sure the backend server is running on port 5000."
      );
      console.error("Order error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-20 min-h-screen flex flex-col lg:flex-row overflow-hidden">
      {/* Preview Area (Left/Top) */}
      <div className="lg:w-2/3 h-[60vh] lg:h-auto bg-gradient-to-b from-gray-900 to-black relative flex items-center justify-center p-8 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 flex items-center justify-center opacity-40 pointer-events-none">
          <motion.div
            animate={{
              backgroundColor: colors.find((c) => c.id === config.color).hex,
            }}
            className="w-[800px] h-[800px] rounded-full blur-[150px] transition-colors duration-1000"
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={config.color}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.9 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 w-full max-w-5xl"
          >
            <img
              src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=2070&auto=format&fit=crop"
              alt="Bike Preview"
              className="w-full h-auto drop-shadow-2xl"
            />
            {/* Color Simulation */}
            <div
              className="absolute inset-0 mix-blend-overlay opacity-40 pointer-events-none transition-colors duration-500"
              style={{
                backgroundColor: colors.find((c) => c.id === config.color).hex,
              }}
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-10 left-10 z-20">
          <h2 className="text-5xl font-display font-bold text-white mb-2">
            {config.model}
          </h2>
          <p className="text-[var(--color-neon-blue)] tracking-widest uppercase text-sm">
            Configuration Studio
          </p>
        </div>
      </div>

      {/* Controls Area (Right/Bottom) */}
      <div className="lg:w-1/3 bg-[var(--color-card-bg)] backdrop-blur-xl border-l border-gray-800 p-8 lg:h-screen lg:overflow-y-auto box-glow">
        <div className="mb-8 flex justify-between items-end border-b border-gray-800 pb-6">
          <h3 className="text-2xl font-bold">CONFIGURE</h3>
          <div className="text-right">
            <p className="text-xs text-gray-500 uppercase mb-1">Total Price</p>
            <motion.span
              key={currentPrice}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[var(--color-neon-blue)] font-mono text-3xl font-bold"
            >
              ${currentPrice.toLocaleString()}
            </motion.span>
          </div>
        </div>

        {/* Color Selection */}
        <div className="mb-12">
          <h4 className="text-sm text-gray-400 uppercase tracking-widest mb-6">
            Paint Finish
          </h4>
          <div className="flex gap-6 flex-wrap">
            {colors.map((color) => (
              <button
                key={color.id}
                onClick={() => setConfig({ ...config, color: color.id })}
                className={`w-14 h-14 rounded-full border-2 transition-all duration-300 relative group ${
                  config.color === color.id
                    ? "border-white scale-110 shadow-[0_0_20px_rgba(255,255,255,0.4)]"
                    : "border-transparent opacity-60 hover:opacity-100 hover:scale-105"
                }`}
                style={{ backgroundColor: color.hex }}
              >
                {config.color === color.id && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    <Check
                      className={`w-8 h-8 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${
                        color.id === "pure-white" ? "text-black" : "text-white"
                      }`}
                    />
                  </motion.div>
                )}
                <span className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 whitespace-nowrap bg-black border border-gray-800 px-3 py-1 rounded-full z-50 pointer-events-none">
                  {color.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Wheels Selection */}
        <div className="mb-12">
          <h4 className="text-sm text-gray-400 uppercase tracking-widest mb-6">
            Wheel Options
          </h4>
          <div className="space-y-4">
            {wheels.map((wheel) => (
              <motion.div
                key={wheel.id}
                whileHover={{ x: 5 }}
                onClick={() => setConfig({ ...config, wheels: wheel.id })}
                className={`p-5 rounded-xl border cursor-pointer flex justify-between items-center transition-all ${
                  config.wheels === wheel.id
                    ? "border-[var(--color-neon-blue)] bg-[var(--color-neon-blue)]/5 shadow-[inset_0_0_20px_rgba(0,243,255,0.1)]"
                    : "border-white/10 hover:border-white/30 bg-white/5"
                }`}
              >
                <span className="font-bold tracking-wide">{wheel.name}</span>
                <span className="text-sm font-mono text-gray-400">
                  {wheel.price > 0 ? `+$${wheel.price}` : "INCLUDED"}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto space-y-4 pt-8 border-t border-gray-800">
          <Button
            onClick={handleAddToCart}
            variant="primary"
            className="w-full flex justify-center items-center gap-2"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                PROCESSING...
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" /> ORDER NOW
              </>
            )}
          </Button>
          <div className="grid grid-cols-2 gap-4">
            <Button
              onClick={handleSave}
              variant="outline"
              className="w-full flex justify-center items-center gap-2 text-sm"
            >
              <Save className="w-4 h-4" /> SAVE
            </Button>
            <Button
              variant="outline"
              className="w-full flex justify-center items-center gap-2 text-sm"
            >
              <Share2 className="w-4 h-4" /> SHARE
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Configurator;
