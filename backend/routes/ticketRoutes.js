const express = require("express");
const router = express.Router();
const Ticket = require("../models/Ticket");
const auth = require("../middleware/authMiddleware");

// Create Ticket
router.post("/", auth, async (req, res) => {
  const ticket = await Ticket.create(req.body);
  res.json(ticket);
});

// Get tickets by event
router.get("/event/:eventId", async (req, res) => {
  const tickets = await Ticket.find({ eventId: req.params.eventId });
  res.json(tickets);
});

module.exports = router;
