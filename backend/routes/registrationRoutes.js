const express = require("express");
const router = express.Router();
const Registration = require("../models/Registration");
const auth = require("../middleware/authMiddleware");

// Register for Event
router.post("/", auth, async (req, res) => {
  const registration = await Registration.create({
    userId: req.user.id,
    ...req.body
  });
  res.json(registration);
});

// Get User Registrations
router.get("/my", auth, async (req, res) => {
  const registrations = await Registration.find({ userId: req.user.id });
  res.json(registrations);
});

module.exports = router;
