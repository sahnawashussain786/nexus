require("dotenv").config();
const mongoose = require("mongoose");
const Bike = require("./models/Bike");
const connectDB = require("./config/db");

const bikes = [
  {
    name: "NEXUS X-1",
    basePrice: 24999,
    specs: {
      speed: "180 mph",
      range: "200 miles",
      acceleration: "0-60 in 2.1s",
    },
    images: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=2070&auto=format&fit=crop",
    ],
    description:
      "The perfect blend of performance and efficiency. Our flagship model.",
    category: "sport",
    colors: [
      { id: "neon-blue", name: "Neon Blue", hex: "#00f3ff", price: 0 },
      { id: "inferno-red", name: "Inferno Red", hex: "#ff0055", price: 500 },
      {
        id: "stealth-black",
        name: "Stealth Black",
        hex: "#1a1a1a",
        price: 1000,
      },
      { id: "pure-white", name: "Pure White", hex: "#ffffff", price: 0 },
    ],
    wheels: [
      { id: "standard", name: "Standard Alloys", price: 0 },
      { id: "carbon", name: "Carbon Fiber", price: 1500 },
      { id: "aero", name: "Aero Disc", price: 800 },
    ],
  },
  {
    name: "NEXUS STEALTH",
    basePrice: 32500,
    specs: {
      speed: "210 mph",
      range: "250 miles",
      acceleration: "0-60 in 1.9s",
    },
    images: [
      "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=2070&auto=format&fit=crop",
    ],
    description:
      "Maximum performance. Uncompromising speed. The ultimate racing machine.",
    category: "racing",
    colors: [
      { id: "neon-blue", name: "Neon Blue", hex: "#00f3ff", price: 0 },
      { id: "inferno-red", name: "Inferno Red", hex: "#ff0055", price: 500 },
      {
        id: "stealth-black",
        name: "Stealth Black",
        hex: "#1a1a1a",
        price: 1000,
      },
      { id: "pure-white", name: "Pure White", hex: "#ffffff", price: 0 },
    ],
    wheels: [
      { id: "standard", name: "Standard Alloys", price: 0 },
      { id: "carbon", name: "Carbon Fiber", price: 1500 },
      { id: "aero", name: "Aero Disc", price: 800 },
    ],
  },
  {
    name: "NEXUS CITY PRO",
    basePrice: 18400,
    specs: {
      speed: "130 mph",
      range: "150 miles",
      acceleration: "0-60 in 3.2s",
    },
    images: [
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=2070&auto=format&fit=crop",
    ],
    description:
      "Urban mobility redefined. Perfect for city commuting with style.",
    category: "urban",
    colors: [
      { id: "neon-blue", name: "Neon Blue", hex: "#00f3ff", price: 0 },
      { id: "inferno-red", name: "Inferno Red", hex: "#ff0055", price: 500 },
      {
        id: "stealth-black",
        name: "Stealth Black",
        hex: "#1a1a1a",
        price: 1000,
      },
      { id: "pure-white", name: "Pure White", hex: "#ffffff", price: 0 },
    ],
    wheels: [
      { id: "standard", name: "Standard Alloys", price: 0 },
      { id: "carbon", name: "Carbon Fiber", price: 1500 },
      { id: "aero", name: "Aero Disc", price: 800 },
    ],
  },
  {
    name: "NEXUS RACER",
    basePrice: 45000,
    specs: {
      speed: "240 mph",
      range: "180 miles",
      acceleration: "0-60 in 1.7s",
    },
    images: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84f3d?q=80&w=2070&auto=format&fit=crop",
    ],
    description:
      "Track-ready performance. Professional racing technology for the street.",
    category: "racing",
    colors: [
      { id: "neon-blue", name: "Neon Blue", hex: "#00f3ff", price: 0 },
      { id: "inferno-red", name: "Inferno Red", hex: "#ff0055", price: 500 },
      {
        id: "stealth-black",
        name: "Stealth Black",
        hex: "#1a1a1a",
        price: 1000,
      },
      { id: "pure-white", name: "Pure White", hex: "#ffffff", price: 0 },
    ],
    wheels: [
      { id: "standard", name: "Standard Alloys", price: 0 },
      { id: "carbon", name: "Carbon Fiber", price: 1500 },
      { id: "aero", name: "Aero Disc", price: 800 },
    ],
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing bikes
    await Bike.deleteMany({});
    console.log("Cleared existing bikes");

    // Insert new bikes
    await Bike.insertMany(bikes);
    console.log("Database seeded successfully!");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
