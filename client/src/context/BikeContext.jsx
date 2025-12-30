import React, { createContext, useContext, useState, useEffect } from "react";

const BikeContext = createContext();

export const useBike = () => useContext(BikeContext);

export const BikeProvider = ({ children }) => {
  const [savedBikes, setSavedBikes] = useState(() => {
    // Persist to local storage
    const saved = localStorage.getItem("nexus_saved_bikes");
    return saved ? JSON.parse(saved) : [];
  });

  const [cart, setCart] = useState([]);

  useEffect(() => {
    localStorage.setItem("nexus_saved_bikes", JSON.stringify(savedBikes));
  }, [savedBikes]);

  const saveBike = (bikeConfig) => {
    // Add timestamp/ID
    const newSave = {
      ...bikeConfig,
      savedAt: new Date().toISOString(),
      id: Date.now(),
    };
    setSavedBikes((prev) => [newSave, ...prev]);
  };

  const removeBike = (id) => {
    setSavedBikes((prev) => prev.filter((bike) => bike.id !== id));
  };

  const addToCart = (bikeConfig) => {
    setCart((prev) => [...prev, { ...bikeConfig, id: Date.now() }]);
  };

  return (
    <BikeContext.Provider
      value={{ savedBikes, cart, saveBike, removeBike, addToCart }}
    >
      {children}
    </BikeContext.Provider>
  );
};
