const express = require("express");
const router = express.Router();
const Review = require("../models/Review");
const auth = require("../middleware/authMiddleware");

// Add Review
router.post("/", auth, async (req, res) => {
  const review = await Review.create({
    ...req.body,
    userId: req.user.id
  });
  res.json(review);
});

// Get Reviews for Event
router.get("/event/:eventId", async (req, res) => {
  const reviews = await Review.find({ eventId: req.params.eventId });
  res.json(reviews);
});

module.exports = router;
