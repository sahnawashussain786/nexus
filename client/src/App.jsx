import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Layout/Navbar";
import Footer from "./components/Layout/Footer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Configurator from "./pages/Configurator";
import Contact from "./pages/Contact";
import { BikeProvider } from "./context/BikeContext";

function App() {
  return (
    <BikeProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-[var(--color-dark-bg)] text-white font-body selection:bg-[var(--color-neon-blue)] selection:text-black overflow-x-hidden">
          <Navbar />
          <main className="flex-grow relative">
            {/* Cyber Grid Background */}
            <div className="fixed inset-0 bg-cyber-grid pointer-events-none -z-20 opacity-20" />
            <div className="fixed inset-0 bg-gradient-to-tr from-blue-900/10 via-purple-900/10 to-transparent pointer-events-none -z-10" />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/configurator" element={<Configurator />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </BikeProvider>
  );
}

export default App;
