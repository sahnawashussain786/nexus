const Bike = require("../models/Bike");

// @desc    Get all bikes
// @route   GET /api/bikes
exports.getBikes = async (req, res) => {
  try {
    const bikes = await Bike.find({ available: true });
    res.json(bikes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single bike
// @route   GET /api/bikes/:id
exports.getBikeById = async (req, res) => {
  try {
    const bike = await Bike.findById(req.params.id);
    if (!bike) {
      return res.status(404).json({ message: "Bike not found" });
    }
    res.json(bike);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a bike
// @route   POST /api/bikes
exports.createBike = async (req, res) => {
  try {
    const bike = new Bike(req.body);
    const newBike = await bike.save();
    res.status(201).json(newBike);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a bike
// @route   PUT /api/bikes/:id
exports.updateBike = async (req, res) => {
  try {
    const bike = await Bike.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!bike) {
      return res.status(404).json({ message: "Bike not found" });
    }
    res.json(bike);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a bike
// @route   DELETE /api/bikes/:id
exports.deleteBike = async (req, res) => {
  try {
    const bike = await Bike.findByIdAndDelete(req.params.id);
    if (!bike) {
      return res.status(404).json({ message: "Bike not found" });
    }
    res.json({ message: "Bike deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
