const express = require("express");
const router = express.Router();
const {verifyToken }=require("../middleware/auth.js")
const Passenger = require("../model/passenger.js");

// GET all passengers (replaces index.ejs)
router.get("/",verifyToken, async (req, res) => {
  try {
    const passengers = await Passenger.find();
    res.json(passengers);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch passengers" });
  }
});

// GET single passenger details (used by both Show page and Edit form in React)
router.get("/:id", verifyToken,async (req, res) => {
  try {
    const { id } = req.params;
    const passenger = await Passenger.findById(id);
    if (!passenger) {
      return res.status(404).json({ error: "Passenger not found" });
    }
    res.json(passenger);
  } catch (err) {
    res.status(500).json({ error: "Invalid passenger ID" });
  }
});

// POST create a new passenger
router.post("/",verifyToken, async (req, res) => {
  try {
    // Supports either { name, email... } directly or { passengers: { name, email... } }
    const payload = req.body.passengers || req.body;
    const newPassenger = new Passenger(payload);
    await newPassenger.save();
    res.status(201).json(newPassenger);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT update an existing passenger
router.put("/:id",verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const payload = req.body.passengers || req.body;
    const updatedPassenger = await Passenger.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });
    res.json(updatedPassenger);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE a passenger
router.delete("/:id",verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    await Passenger.findByIdAndDelete(id);
    res.json({ message: "Passenger deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete passenger" });
  }
});

module.exports = router;
