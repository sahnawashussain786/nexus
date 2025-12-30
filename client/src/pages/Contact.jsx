import React from "react";
import { motion } from "framer-motion";
import Button from "../components/UI/Button";
import { Mail, MapPin, Phone } from "lucide-react";

const Contact = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-neon-blue)] rounded-full blur-[150px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600 rounded-full blur-[150px] opacity-20 pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          <h1 className="text-5xl font-display font-bold mb-6">
            GET IN <br />
            <span className="text-[var(--color-neon-blue)]">TOUCH</span>
          </h1>
          <p className="text-gray-400 mb-10 text-lg">
            Ready to ride the future? Visit our showroom or send us a message to
            schedule a test ride.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-[var(--color-neon-blue)]">
                <MapPin />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide">
                  Headquarters
                </p>
                <p className="font-bold text-lg">
                  123 Future Blvd, Neon City, NC 2077
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-[var(--color-neon-blue)]">
                <Mail />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide">
                  Email Us
                </p>
                <p className="font-bold text-lg">hello@nexusride.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-[var(--color-neon-blue)]">
                <Phone />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide">
                  Call Us
                </p>
                <p className="font-bold text-lg">+1 (888) 555-0123</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass p-8 md:p-12 rounded-3xl"
        >
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold ml-1">First Name</label>
                <input
                  type="text"
                  className="w-full bg-black/40 border border-gray-700 rounded-lg px-4 py-3 focus:border-[var(--color-neon-blue)] outline-none transition-colors"
                  placeholder="John"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold ml-1">Last Name</label>
                <input
                  type="text"
                  className="w-full bg-black/40 border border-gray-700 rounded-lg px-4 py-3 focus:border-[var(--color-neon-blue)] outline-none transition-colors"
                  placeholder="Doe"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold ml-1">Email</label>
              <input
                type="email"
                className="w-full bg-black/40 border border-gray-700 rounded-lg px-4 py-3 focus:border-[var(--color-neon-blue)] outline-none transition-colors"
                placeholder="john@example.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold ml-1">Message</label>
              <textarea
                rows="4"
                className="w-full bg-black/40 border border-gray-700 rounded-lg px-4 py-3 focus:border-[var(--color-neon-blue)] outline-none transition-colors"
                placeholder="I'm interested in the Nexus X-1..."
              ></textarea>
            </div>

            <Button className="w-full flex justify-center">SEND MESSAGE</Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
