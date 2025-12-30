const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    customerInfo: {
      firstName: {
        type: String,
        required: true,
      },
      lastName: {
        type: String,
        required: true,
      },
      email: {
        type: String,
        required: true,
      },
      phone: {
        type: String,
        required: true,
      },
    },
    bikeConfig: {
      model: {
        type: String,
        required: true,
      },
      color: {
        type: String,
        required: true,
      },
      wheels: {
        type: String,
        required: true,
      },
      price: {
        type: Number,
        required: true,
      },
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "processing", "completed", "cancelled"],
      default: "pending",
    },
    notes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Order", orderSchema);
