import express from "express";
import Event from "../models/Event.js";

const router = express.Router();

// Get upcoming events
router.get("/upcoming", async (req, res) => {
  try {
    const events = await Event.find({
      date: { $gte: new Date() },
    }).sort({ date: 1 });

    res.json(events);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch events",
      error: error.message,
    });
  }
});

// Add new event
router.post("/", async (req, res) => {
  try {
    const event = await Event.create(req.body);

    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

export default router;