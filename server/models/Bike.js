const mongoose = require("mongoose");

const bikeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    basePrice: {
      type: Number,
      required: true,
    },
    specs: {
      speed: {
        type: String,
        required: true,
      },
      range: {
        type: String,
        required: true,
      },
      acceleration: {
        type: String,
        default: "0-60 in 2.5s",
      },
    },
    images: [
      {
        type: String,
      },
    ],
    description: {
      type: String,
      default: "",
    },
    category: {
      type: String,
      enum: ["sport", "cruiser", "urban", "racing"],
      default: "sport",
    },
    available: {
      type: Boolean,
      default: true,
    },
    colors: [
      {
        id: String,
        name: String,
        hex: String,
        price: Number,
      },
    ],
    wheels: [
      {
        id: String,
        name: String,
        price: Number,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Bike", bikeSchema);
