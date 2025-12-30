import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Button from "../components/UI/Button";
import GlitchText from "../components/UI/GlitchText";
import ScrollReveal from "../components/UI/ScrollReveal";
import { ChevronRight } from "lucide-react";
import Card from "../components/UI/Card"; // Importing Card for Featured Section replacement

const Home = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  // Mock data for featured section
  const featuredBike = {
    id: 1,
    title: "NEXUS X-1",
    price: "$24,999",
    speed: "180 mph",
    range: "200 miles",
    image:
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=2070&auto=format&fit=crop",
  };

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Parallax Background Image */}
        <motion.div
          style={{ y: y1 }}
          className="absolute inset-0 z-0 scale-110"
        >
          <img
            src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=2070&auto=format&fit=crop"
            alt="Futuristic Motorcycle"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark-bg)] to-transparent" />
        </motion.div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-[var(--color-neon-blue)] font-display tracking-[0.3em] mb-4 block"
            >
              FUTURE PERFORMANCE
            </motion.span>

            <h1
              className="text-5xl md:text-7xl lg:text-9xl font-black text-white mb-6 leading-tight glitch-effect"
              data-text="UNLEASH THE BEAST"
            >
              UNLEASH <br />
              <GlitchText
                text="THE BEAST"
                className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500"
              />
            </h1>

            <p className="text-gray-300 text-lg md:text-xl mb-10 leading-relaxed max-w-lg glass p-6 rounded-xl border border-white/5 backdrop-blur-sm">
              Experience the pinnacle of electric engineering. Zero emissions.
              Infinite adrenaline. The NexusRide Series X is here.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button to="/configurator" variant="primary">
                CONFIGURE YOURS
              </Button>
              <Button
                to="/catalog"
                variant="outline"
                className="flex items-center justify-center gap-2"
              >
                VIEW MODELS <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity: useTransform(scrollY, [0, 200], [1, 0]) }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest text-[var(--color-neon-blue)]">
            Scroll
          </span>
          <div className="w-6 h-10 border-2 border-[var(--color-neon-blue)] rounded-full flex justify-center p-1 shadow-[0_0_15px_var(--color-neon-blue)]">
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-white rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Section */}
      <section className="py-32 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-neon-blue)] rounded-full blur-[200px] opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black mb-4">
                DNA OF{" "}
                <span className="text-[var(--color-neon-blue)]">SPEED</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Built with aerospace-grade carbon fiber and powered by our
                proprietary Quantum Drive™ motors.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div className="space-y-8">
                <div className="glass p-8 rounded-2xl hover:border-[var(--color-neon-blue)] transition-colors duration-300">
                  <h3 className="text-2xl font-bold mb-2">0-60 MPH in 1.9s</h3>
                  <p className="text-gray-400">
                    Instant torque delivery tailored for maximum acceleration
                    without compromising traction.
                  </p>
                </div>
                <div className="glass p-8 rounded-2xl hover:border-[var(--color-neon-blue)] transition-colors duration-300">
                  <h3 className="text-2xl font-bold mb-2">350 Mile Range</h3>
                  <p className="text-gray-400">
                    Next-gen solid-state battery technology delivers
                    unprecedented range and rapid charging.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.2}>
              <div className="transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <Card {...featuredBike} />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
